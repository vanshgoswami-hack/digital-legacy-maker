import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Neo-Brutalist palette
        neo: {
          bg: "#FFFDF0", // Off-white paper
          primary: "#FF3B30", // Vibrant Red
          secondary: "#FFD60A", // Cyber Yellow
          tertiary: "#32ADE6", // Electric Blue
          accent: "#30D158", // Cyber Green
          black: "#000000",
        }
      },
      boxShadow: {
        neo: "4px 4px 0px 0px rgba(0,0,0,1)",
        "neo-hover": "2px 2px 0px 0px rgba(0,0,0,1)",
        "neo-active": "0px 0px 0px 0px rgba(0,0,0,1)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
