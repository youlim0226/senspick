import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EAF1FF",
          100: "#DCE8FF",
          200: "#BCD3FF",
          500: "#0066FF",
          600: "#0066FF",
          700: "#0052CC",
        },
        surface: "#F7F6F2",
        line: "#E6E3DC",
        ink: {
          900: "#16161A",
          700: "#3F3F46",
          500: "#76746E",
          300: "#C9C6BE",
          100: "#EDEBE5",
        },
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Noto Sans KR",
          "Malgun Gothic",
          "sans-serif",
        ],
      },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        sheetUp: {
          from: { transform: "translateY(100%)" },
          to: { transform: "translateY(0)" },
        },
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
      },
      animation: {
        floaty: "floaty 3s ease-in-out infinite",
        sheetUp: "sheetUp .25s ease-out",
        fadeIn: "fadeIn .2s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
