import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily:{
        valkerpixel: ["var(--font-valkerpixel)",],  
        sheilinapixel: ["var(--font-sheilinapixel)",],
        savairapixel: ["var(--font-savairapixel)",],
        helvinepixel: ["var(--font-helvinepixel)",],
        guavinepixel: ["var(--font-guavinepixel)",],
        genidapixel: ["var(--font-genidapixel)",],
      
      },
    },
  },
  plugins: [],
};

export default config;
