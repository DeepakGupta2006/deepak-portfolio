/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // mapped to the active palette (see src/palettes.ts)
        cyan: { 300: "rgb(var(--fa-300) / <alpha-value>)", 400: "rgb(var(--fa-400) / <alpha-value>)", 500: "rgb(var(--fa-500) / <alpha-value>)", 600: "rgb(var(--fa-600) / <alpha-value>)" },
        indigo: { 400: "rgb(var(--fi-400) / <alpha-value>)", 500: "rgb(var(--fi-500) / <alpha-value>)", 600: "rgb(var(--fi-600) / <alpha-value>)" },
        purple: { 400: "rgb(var(--fp-400) / <alpha-value>)", 500: "rgb(var(--fp-500) / <alpha-value>)", 600: "rgb(var(--fp-600) / <alpha-value>)" },
      },
      perspective: {
        800: "800px",
        1000: "1000px",
        1500: "1500px",
      },
    },
  },
  plugins: [],
  colors: {
  'cyan-soft': '#22d3ee',
},
animation: {
  blink: 'blink 1s step-end infinite',
},
keyframes: {
  blink: {
    '0%, 100%': { opacity: 1 },
    '50%': { opacity: 0 },
  },
},
};
