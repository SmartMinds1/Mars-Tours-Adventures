import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import svgr from "vite-plugin-svgr"; //install using : npm install -D vite-plugin-svgr

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), svgr()], //add svgr for icons - for them to respond to colors
});
