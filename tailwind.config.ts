import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0078D4",
        urgent: "#D13438"
      }
    }
  },
  plugins: []
};

export default config;
