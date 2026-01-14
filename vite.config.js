import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      Components: path.resolve(__dirname, "./src/Components"),
      Pages: path.resolve(__dirname, "./src/Pages"),
      Assets: path.resolve(__dirname, "./src/Assets"),
      Helpers: path.resolve(__dirname, "./src/Helpers"),
      Layouts: path.resolve(__dirname, "./src/Layouts"),
      Redux: path.resolve(__dirname, "./src/Redux"),
      Routes: path.resolve(__dirname, "./src/Routes"),
    },
  },
});
