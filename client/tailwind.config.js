/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: { 50: "#eff6ff", 100: "#dbeafe", 200: "#bfdbfe", 300: "#93c5fd", 400: "#60a5fa", 500: "#3b82f6", 600: "#2563eb", 700: "#1d4ed8", 800: "#1e40af", 900: "#1e3a8a" },
        sport: { football: "#16a34a", cricket: "#ea580c", basketball: "#dc2626" },
        dark: { 100: "#1e293b", 200: "#0f172a", 300: "#020617" }
      },
      animation: {
        "pulse-live": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "slide-in": "slideIn 0.3s ease-out"
      },
      keyframes: {
        slideIn: { "0%": { transform: "translateY(-10px)", opacity: "0" }, "100%": { transform: "translateY(0)", opacity: "1" } }
      }
    }
  },
  plugins: []
};

/*
 * ===========================================
 * REQUIREMENTS & STEPS TO RUN
 * ===========================================
 * Tailwind CSS configuration.
 * Dependencies: tailwindcss, postcss, autoprefixer
 * Custom colors for sports themes and dark mode.
 * To run: Automatically used by Next.js build process.
 */
