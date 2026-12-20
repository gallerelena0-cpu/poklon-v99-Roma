export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        // Светлая палитра «небо» по новой шапке: белый, холодный светло-голубой, тёмно-синий, золото. Без бежевого.
        ink: "#18202C",
        muted: "#5E6878",
        canvas: "#F7F9FC",
        mist: "#F2F6FA",
        stone: "#E7EEF6",
        line: "#DCE4EE",
        evergreen: "#1F3354",
        "evergreen-light": "#2C4670",
        gold: "#C9A45C",
        "gold-dark": "#9B7634",
        granite: "#181B1B",
      },
      fontFamily: {
        sans: ["Roboto", "Arial", "sans-serif"],
        logo: ["PT Serif", "Times New Roman", "Georgia", "serif"],
      },
      maxWidth: {
        site: "1280px",
      },
      boxShadow: {
        header: "0 1px 0 rgba(25, 36, 35, 0.08)",
        slab: "-10px 10px 24px rgba(25, 36, 35, 0.18)",
      },
    },
  },
  plugins: [],
}