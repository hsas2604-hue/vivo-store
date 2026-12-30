import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#1a1a2e", foreground: "#ffffff" },
        secondary: { DEFAULT: "#f5f5f7", foreground: "#3a3a4a" },
        muted: { DEFAULT: "#ececf0", foreground: "#8a8a9a" },
        gold: "#d4af37",
      },
      boxShadow: {
        soft: "0 8px 30px rgba(26,26,46,0.12)",
      },
    },
  },
  plugins: [],
} satisfies Config;