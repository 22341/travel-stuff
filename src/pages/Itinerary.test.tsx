import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { vi } from "vitest";
import Itinerary from "./Itinerary";

vi.mock("marked", () => ({
  marked: {
    parse: (md: string) =>
      Promise.resolve(
        md ? md.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>') : "",
      ),
  },
}));

vi.mock("../data/trips", async () => {
  const data = await import("../data/trips.mock");
  return { trips: data.mockTrips };
});

let mockSlug: string | undefined = "test-trip-future";
const mockNavigate = vi.fn();

vi.mock("react-router", async () => ({
  ...(await vi.importActual("react-router")),
  useParams: () => ({ slug: mockSlug }),
  useNavigate: () => mockNavigate,
}));

describe("Itinerary", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    document.title = "";
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows loading state initially when slug is valid", () => {
    mockSlug = "test-trip-future";
    vi.stubGlobal(
      "fetch",
      vi.fn(
        () =>
          new Promise<Response>((resolve) => {
            setTimeout(
              () =>
                resolve({
                  ok: true,
                  text: () => Promise.resolve("# Porto"),
                } as Response),
              10,
            );
          }),
      ),
    );

    render(
      <MemoryRouter>
        <Itinerary />
      </MemoryRouter>,
    );

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it("navigates to home when slug is invalid", async () => {
    mockSlug = "nonexistent";

    render(
      <MemoryRouter>
        <Itinerary />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });

  it("renders back to home links above and below the content once it loads", async () => {
    mockSlug = "test-trip-future";
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          text: () => Promise.resolve("# Porto"),
        }),
      ),
    );

    render(
      <MemoryRouter>
        <Itinerary />
      </MemoryRouter>,
    );

    await screen.findByText("# Porto");
    const backLinks = screen.getAllByRole("link", { name: /back to home/i });
    expect(backLinks).toHaveLength(2);
    for (const link of backLinks) {
      expect(link).toHaveAttribute("href", "/");
    }
  });

  it("shows only the top back to home link while loading", () => {
    mockSlug = "test-trip-future";
    vi.stubGlobal(
      "fetch",
      vi.fn(() => new Promise(() => {})),
    );

    render(
      <MemoryRouter>
        <Itinerary />
      </MemoryRouter>,
    );

    expect(screen.getAllByRole("link", { name: /back to home/i })).toHaveLength(
      1,
    );
  });

  it("sets document title when trip is loaded", async () => {
    mockSlug = "test-trip-future";
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          text: () => Promise.resolve("# Future Trip"),
        }),
      ),
    );

    render(
      <MemoryRouter>
        <Itinerary />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(document.title).toBe("Future Trip - Travel Itineraries");
    });
  });

  it("shows error message when fetch fails", async () => {
    mockSlug = "test-trip-future";
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.reject(new Error("Network error"))),
    );

    render(
      <MemoryRouter>
        <Itinerary />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText(/error loading itinerary/i)).toBeInTheDocument();
    });
  });

  it("shows error message when fetch returns not ok (e.g. 404)", async () => {
    mockSlug = "test-trip-future";
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve({ ok: false })),
    );

    render(
      <MemoryRouter>
        <Itinerary />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText(/error loading itinerary/i)).toBeInTheDocument();
    });
  });

  it("does not show an error when switching trips cancels the previous load", async () => {
    mockSlug = "test-trip-future";
    let resolveSecondTrip: (value: Partial<Response>) => void = () => {};
    vi.stubGlobal(
      "fetch",
      vi.fn((url: string, init: RequestInit) =>
        url.includes("test-trip-future")
          ? // First trip never arrives; it rejects like a real fetch when aborted
            new Promise((_, reject) => {
              init.signal?.addEventListener("abort", () =>
                reject(new DOMException("Aborted", "AbortError")),
              );
            })
          : new Promise((resolve) => {
              resolveSecondTrip = resolve;
            }),
      ),
    );

    const { rerender } = render(
      <MemoryRouter>
        <Itinerary />
      </MemoryRouter>,
    );

    // Switch trips mid-load: the first fetch is aborted and rejects
    mockSlug = "test-trip-past";
    rerender(
      <MemoryRouter>
        <Itinerary />
      </MemoryRouter>,
    );

    await waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
    expect(
      screen.queryByText(/error loading itinerary/i),
    ).not.toBeInTheDocument();
    expect(screen.getByText(/loading/i)).toBeInTheDocument();

    resolveSecondTrip({
      ok: true,
      text: () => Promise.resolve("# Past Trip"),
    });
    expect(await screen.findByText("# Past Trip")).toBeInTheDocument();
    expect(
      screen.queryByText(/error loading itinerary/i),
    ).not.toBeInTheDocument();
  });

  describe("links in itinerary content", () => {
    // Stops jsdom attempting (unimplemented) navigation for clicks we don't intercept
    const blockNavigation = (e: MouseEvent) => e.preventDefault();

    beforeEach(() => {
      document.addEventListener("click", blockNavigation);
    });

    afterEach(() => {
      document.removeEventListener("click", blockNavigation);
    });

    async function renderWithMarkdown(markdown: string, linkName: RegExp) {
      mockSlug = "test-trip-future";
      vi.stubGlobal(
        "fetch",
        vi.fn(() =>
          Promise.resolve({
            ok: true,
            text: () => Promise.resolve(markdown),
          }),
        ),
      );

      render(
        <MemoryRouter>
          <Itinerary />
        </MemoryRouter>,
      );

      return screen.findByRole("link", { name: linkName });
    }

    it("opens external links in a new tab", async () => {
      const link = await renderWithMarkdown(
        "[External site](https://example.com)",
        /external site/i,
      );

      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");

      fireEvent.click(link);
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it("routes same-site links through the router", async () => {
      const link = await renderWithMarkdown(
        "[Other trip](/other-page?x=1#day-2)",
        /other trip/i,
      );

      expect(link).not.toHaveAttribute("target");

      fireEvent.click(link);
      expect(mockNavigate).toHaveBeenCalledWith("/other-page?x=1#day-2");
    });

    it("leaves modifier clicks on same-site links to the browser", async () => {
      const link = await renderWithMarkdown(
        "[Other trip](/other-page)",
        /other trip/i,
      );

      fireEvent.click(link, { ctrlKey: true });
      fireEvent.click(link, { metaKey: true });
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it("leaves in-page anchor links to the browser", async () => {
      const link = await renderWithMarkdown(
        "[Jump to section](#section)",
        /jump to section/i,
      );

      expect(link).not.toHaveAttribute("target");

      fireEvent.click(link);
      expect(mockNavigate).not.toHaveBeenCalled();
    });
  });
});
