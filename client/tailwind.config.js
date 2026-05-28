/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172033",
        ocean: "#0F6A8A",
        mint: "#2BBF9A",
        amber: "#F2B84B",
        rose: "#D94F70",
        cloud: "#F5F7FB"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(23, 32, 51, 0.08)"
      }
    }
  },
  plugins: []
};
