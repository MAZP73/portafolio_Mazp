/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                ink: "#0a0a0a",
                paper: "#ffffff",
            },
            fontFamily: {
                sans: ['"Archivo Variable"', "system-ui", "sans-serif"],
                serif: ['"Instrument Serif"', "Georgia", "serif"],
            },
        },
    },
    plugins: [],
};
