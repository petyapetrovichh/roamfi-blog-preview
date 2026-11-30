import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === "pages" ? "./" : "/",
  define: { "import.meta.env.VITE_HASH": JSON.stringify(mode === "pages" ? "1" : "") },
}));
