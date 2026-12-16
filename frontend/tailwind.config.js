// OffKai Expo 2027 Style Guide, p. 9. Use darker shades for text on white.
const brand = {
  primary: "#783590",
  sakura: "#EF5D7E",
  blue: "#3D60AB",
  stem: "#8CC361",
  orange: "#F7981D",
  magenta: "#A42F72",
  yellow: "#FDD253",
  ink: "#171717",
}

module.exports = {
  content: [
    "./index.html",
    "./public/**/*.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  important: true,
  theme: {
    extend: {
      fontSize: {
        xs: ["0.813rem", "1rem"],
      },
    },
    colors: {
      transparent: "transparent",
      current: "currentColor",
      ...brand,
      // Existing green utilities style primary actions throughout the app.
      "pale-green": "#EBD9F0",
      "light-green": brand.primary,
      "ligher-green": "#F8F1FA",
      green: brand.primary,
      "dark-green": "#622975",
      "darkest-green": "#4B1F59",
      "light-blue": brand.blue,
      "dark-stem": "#416A25",
      "dark-yellow": "#795000",
      white: "#FFFFFF",
      "off-white": "#F2F2F2",
      black: brand.ink,
      gray: "#BDBDBD",
      "dark-gray": "#6B6B6B",
      "very-dark-gray": "#4F4F4F",
      "light-gray": "#f3f4f6",
      "light-gray-stroke": "#dfdfdf",
      red: brand.magenta,
    },
    screens: {
      sm: "640px",
      md: "768px",
      mdlg: "896px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
  },
  plugins: [],
  prefix: "tw-",
  safelist: [],
}
