/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "climate-green": "#2E8B57",
        "climate-light": "#E9F5EC",
      },
    },
  },
  plugins: [],
};
