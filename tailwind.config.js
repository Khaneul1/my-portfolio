/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        /** 토스 블루 */
        toss: {
          DEFAULT: "#0064FF",
          /** 호버/강조 */
          deep: "#0052D4",
          /** 배경용 연한 블루 */
          soft: "#E8F1FF",
          surface: "#F5F9FF",
          /** 링크 보조 톤 */
          muted: "#4D8FFF",
        },
        /** 토스 그레이 */
        "toss-gray": {
          DEFAULT: "#202632",
          muted: "#4B5563",
          /** 배경용 */
          surface: "#ECEEF2",
        },
      },
    },
  },
  plugins: [
    function portfolioSolutionEmphasisPlugin({ addComponents }) {
      addComponents({
        ".portfolio-solution-emphasis": {
          "@apply font-semibold text-toss-gray": {},
        },
      });
    },
  ],
};
