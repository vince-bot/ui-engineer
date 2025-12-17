/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{tsx,ts}"],
  theme: {
    extend: {
      colors: {
        "deep-teal": "#0f282d",
        "lime-green": "#d1ff3b",
        "light-sky-blue": "#7af1ff",
        purple: "#544ae5",
      },
      screens: {
        "4sm": "361px",
        "3sm": "375px",
        "2sm": "426px",
        sm: "640px",
        md: "768px",
        "2md": "876px",
        // lg: "1024px",
        // xl: "1280px",
        // "2xl": "1345px",
        // "3xl": "1536px",
        "h-4xl": { raw: "(min-width: 1080px) and (min-height: 1080px)" },
        "h-5xl": { raw: "(min-width: 1080px) and (min-height: 1920px)" },
        "h-6xl": { raw: "(min-width: 1080px) and (min-height: 1081px)" },
      },
      fontFamily: {
        sans: ["ESRebondGrotesque", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        "4xl": "2.5rem",
        "5xl": "3.125rem",
        "6xl": "3.75rem",
        "7xl": "4.5rem",
        "8xl": "5rem",
        "10xl": "6.25rem",
        "9xl": "8.125rem",
      },
      aspectRatio: {
        "bg-xl-ratio": "1080 / 455",
        "bg-2xl-ratio": "1080 / 480",
        "bg-tall-ratio": "1080 / 620",
      },
      height: {
        "bg-xl": "23.75rem",
        "bg-2xl": "31.25rem",
        "sports-car-lg": "32.5rem",
        "hero-lg": "60vh",
        "hero-xl": "35vh",
        "hero-2xl": "80vh",
      },
    },
  },
  plugins: [],
};
