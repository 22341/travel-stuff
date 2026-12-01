import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import { Analytics } from "@vercel/analytics/react";
import { registerSW } from "virtual:pwa-register";
import "./styles/index.css";

// Installed app: when a new deploy's service worker takes over, the page
// reloads itself (autoUpdate). Android often resumes the app from memory
// rather than relaunching it, so also check for an update on every resume.
registerSW({
  immediate: true,
  onRegisteredSW(_swUrl, registration) {
    if (!registration) return;
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && navigator.onLine) {
        registration.update().catch(() => {
          // Offline or server unreachable: try again on the next resume
        });
      }
    });
  },
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    <Analytics />
  </React.StrictMode>,
);
