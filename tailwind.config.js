/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                // Los valores de cada tema están en src/index.css
                ink: "rgb(var(--ink) / <alpha-value>)",
                paper: "rgb(var(--paper) / <alpha-value>)",
                muted: "rgb(var(--muted) / <alpha-value>)",
                "muted-inverse": "rgb(var(--muted-inverse) / <alpha-value>)",
            },
            fontFamily: {
                sans: ['"Archivo Variable"', "system-ui", "sans-serif"],
                serif: ['"Instrument Serif"', "Georgia", "serif"],
            },
        },
    },
    plugins: [],
};
