/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{html,js,svelte,ts}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "Inter", "sans-serif"]
      },
      colors: {
        ink: {
          900: "#050816",
          800: "#070b1a"
        }
      },
      boxShadow: {
        "soft-card": "0 18px 35px rgba(0,0,0,0.45)"
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at top, rgba(56,189,248,0.18), transparent 55%), radial-gradient(circle at bottom, rgba(147,51,234,0.23), transparent 60%)"
      }
    }
  },
  plugins: []
};
