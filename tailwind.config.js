/** Tokens approximate the live roamfi.net look (dark header, cyan buttons, light grey cards, Noto Sans).
 *  Map them to the real tailwind theme (the site already has e.g. `text-font-secondary`). */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#06E0F5", dark: "#00B8CC", soft: "#E0FBFE" },
        ink: "#0B1215",
        "font-secondary": "#5B6770",
        surface: "#F3F6F8",
        page: "#EAF7F9",
        line: "#E3E8EB",
      },
      fontFamily: { sans: ['"Noto Sans"', "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
