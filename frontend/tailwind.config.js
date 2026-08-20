/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
        accent: "#0ea5e9",
        ink: "#0b1220",
        muted: "#dce3f0",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px rgba(12,18,28,0.12)",
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at 20% 20%, rgba(14,165,233,0.12), transparent 25%), radial-gradient(circle at 80% 0%, rgba(99,102,241,0.18), transparent 35%), radial-gradient(circle at 50% 60%, rgba(168,85,247,0.16), transparent 32%)",
      },
    },
  },
  plugins: [],
};

