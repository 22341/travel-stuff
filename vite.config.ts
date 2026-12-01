import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import { readFileSync } from "node:fs";

const { version } = JSON.parse(readFileSync("./package.json", "utf8")) as {
  version: string;
};

export default defineConfig({
  // Shown on Home, so you can tell which build an installed app is running
  define: { __APP_VERSION__: JSON.stringify(version) },
  plugins: [
    react(),
    // Installable app ("Install app" in Chrome on Android, "Add to Home Screen"
    // on iOS). Every itinerary is precached so all trips open offline; each
    // deploy ships a new service worker that refreshes the cache and reloads.
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: false, // registered in src/main.tsx via virtual:pwa-register
      includeManifestIcons: false, // already matched by globPatterns below
      manifest: {
        id: "/",
        name: "Travel Itineraries",
        short_name: "Travel",
        description: "Trip itineraries and maps",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#f0eef8",
        theme_color: "#f0eef8",
        icons: [
          { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
          {
            src: "/icons/icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,md}"],
        // Gitignored on purpose, so never deployed; keep local builds the same.
        globIgnores: [
          "**/itineraries/mum.md",
          "**/itineraries/andalucia-backup.md",
        ],
        navigateFallback: "/index.html",
        // autoUpdate only sets these itself when injectRegister is "auto".
        // Without them a new worker waits until every tab and the installed
        // app are closed, which on Android can be never.
        skipWaiting: true,
        clientsClaim: true,
      },
    }),
  ],
  assetsInclude: ["**/*.md"],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/setupTests.ts"],
  },
});
