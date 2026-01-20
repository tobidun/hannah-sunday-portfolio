/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fff0f5",
          100: "#ffdee6",
          200: "#ffc0d0",
          300: "#ff94b0",
          400: "#ff5785",
          500: "#ff1f5a", // Electric Pink/Red
          600: "#e6003d",
          700: "#c2002e",
          800: "#a0062a",
          900: "#850a28",
          950: "#490011",
        },
        secondary: {
          50: "#f0fafd",
          100: "#dbf3fc",
          200: "#bce8fa",
          300: "#8ed8f7",
          400: "#59c0f2",
          500: "#2fa2ea", // Electric Blue
          600: "#1d86ca",
          700: "#186ba4",
          800: "#185a86",
          900: "#184b6e",
          950: "#103049",
        },
        accent: {
          50: "#f8f6ff",
          100: "#f1edff",
          200: "#e4dbff",
          300: "#d0bfff",
          400: "#b596ff",
          500: "#9866ff", // Electric Purple
          600: "#8640ff",
          700: "#752ceb",
          800: "#6223c3",
          900: "#511d9e",
          950: "#340e70",
        },
        dark: {
          50: "#f6f6f6",
          100: "#e7e7e7",
          200: "#d1d1d1",
          300: "#b0b0b0",
          400: "#888888",
          500: "#6d6d6d",
          600: "#5d5d5d",
          700: "#4f4f4f",
          800: "#454545",
          900: "#3d3d3d", // Lighter dark for better contrast with electrics
          950: "#000000", // Pitch black for depth
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
        display: ["Syne", "Manrope", "system-ui", "sans-serif"],
      },
      animation: {
        gradient: "gradient 8s linear infinite",
        float: "float 6s ease-in-out infinite",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-down": "slideDown 0.5s ease-out",
        "fade-in": "fadeIn 0.6s ease-out",
        "scale-in": "scaleIn 0.5s ease-out",
      },
      keyframes: {
        gradient: {
          "0%, 100%": {
            "background-size": "200% 200%",
            "background-position": "left center",
          },
          "50%": {
            "background-size": "200% 200%",
            "background-position": "right center",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        slideUp: {
          "0%": { transform: "translateY(100px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-100px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
