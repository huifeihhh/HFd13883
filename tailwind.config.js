/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Rajdhani", "Noto Sans SC", "sans-serif"],
        sans: ["Noto Sans SC", "sans-serif"],
      },
      colors: {
        void: "#050816",
        deck: "#09111f",
        slatehud: "#0f172a",
        cyanHud: "#39f5d4",
        apexRed: "#ef3838",
        softGold: "#e2bd72",
      },
      boxShadow: {
        glass: "0 24px 70px rgba(0,0,0,.42), inset 0 1px 0 rgba(255,255,255,.06)",
        cyan: "0 0 0 1px rgba(57,245,212,.16), 0 24px 60px rgba(57,245,212,.08)",
      },
      transitionTimingFunction: {
        silk: "cubic-bezier(0.22,1,0.36,1)",
      },
    },
  },
  plugins: [],
};
