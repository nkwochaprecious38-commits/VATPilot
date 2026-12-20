import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 50: "#EEF3FF", 100: "#DCE7FF", 200: "#BCD0FF", 300: "#8FAEFB", 400: "#5C86F0", 500: "#3A63E3", 600: "#2A4FD0", 700: "#2240AB", 800: "#1E3687", 900: "#162660" },
        teal: { 50: "#E9FBF5", 100: "#C8F4E6", 400: "#2CC3A0", 500: "#1FA58A", 600: "#188A74", 700: "#146E5E" },
        ink: { 900: "#0B1630", 800: "#14213F", 700: "#2B3A5C", 600: "#4B5878", 500: "#6B7794", 400: "#98A1B8", 300: "#C7CDDC", 200: "#E3E7F0", 100: "#F1F4F9", 50: "#F7F9FC" },
      },
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"] },
      boxShadow: { card: "0 1px 2px rgba(11,22,48,.04), 0 8px 24px -8px rgba(11,22,48,.10)", lift: "0 2px 4px rgba(11,22,48,.06), 0 18px 40px -12px rgba(34,64,171,.25)" },
      backgroundImage: { "brand-gradient": "linear-gradient(135deg,#2A4FD0 0%,#2A86DA 55%,#1FB594 100%)" },
    },
  },
  plugins: [],
};
export default config;
