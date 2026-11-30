import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "./router";
import "./index.css";

// The static shell has <title data-prerender> and <meta data-prerender>; the site removes them on mount (same here).
for (const n of document.head.querySelectorAll("[data-prerender]")) n.remove();

createRoot(document.getElementById("app")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
