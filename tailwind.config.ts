import type { Config } from "tailwindcss"

export default {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: {
    extend: {
      colors: {
        sheet: "#f4f7f5",
        rule: "#dfe6e2",
        ink: { DEFAULT: "#14201b", soft: "#46564e", dim: "#64736b" },
        green: { DEFAULT: "#0c6b4c", dark: "#09543c", pale: "#d3e6dc" },
      },
      fontFamily: { sans: ["var(--font-body)", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config
