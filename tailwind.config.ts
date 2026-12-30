import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#241d1c", foreground: "#ffffff" },
        secondary: { DEFAULT: "#f7efec", foreground: "#916f67" },
        muted: { DEFAULT: "#f3eeeb", foreground: "#aa8c83" },
        gold: "#cda754",
      },
      boxShadow: {
        soft: "0 12px 35px rgba(67, 43, 36, 0.08)",
      },
    },
  },
  plugins: [],
} satisfies Config;