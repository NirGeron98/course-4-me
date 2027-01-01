// Tailwind design tokens for Course4Me. Colors live in theme/palette.js, which
// defines the light and the dark value of every one of them.
const plugin = require("tailwindcss/plugin");
const {
  themeColors,
  fills,
  lightVariables,
  darkVariables,
} = require("./theme/palette");

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Rubik Variable"',
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "sans-serif",
        ],
      },
      colors: themeColors,
      backgroundColor: fills,
      gradientColorStops: fills,
      borderRadius: {
        card: "1rem",
        "card-lg": "1.375rem",
        button: "0.875rem",
        hero: "1.875rem",
      },
      boxShadow: {
        // Resting cards rely on their border; the shadow only grounds them.
        card: "0 1px 2px 0 rgb(var(--c-shadow) / 0.05)",
        "card-hover":
          "0 6px 16px -4px rgb(var(--c-shadow) / 0.12), 0 2px 4px -2px rgb(var(--c-shadow) / 0.06)",
        "card-lg": "0 8px 20px -6px rgb(var(--c-shadow) / 0.12)",
        // Popovers, menus and modals.
        elevated:
          "0 12px 28px -6px rgb(var(--c-shadow) / 0.2), 0 4px 8px -4px rgb(var(--c-shadow) / 0.1)",
        "elevated-lg": "0 28px 60px -12px rgb(var(--c-shadow) / 0.4)",
      },
      transitionDuration: {
        ui: "200ms",
      },
      transitionTimingFunction: {
        ui: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        fadeIn: "fadeIn 200ms ease-out",
      },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({
        ":root": { ...lightVariables, colorScheme: "light" },
        ".dark": { ...darkVariables, colorScheme: "dark" },
      });
    }),
  ],
};
