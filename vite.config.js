import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
      Components: path.resolve(import.meta.dirname, "./src/Components"),
      Pages: path.resolve(import.meta.dirname, "./src/Pages"),
      Assets: path.resolve(import.meta.dirname, "./src/Assets"),
      Helpers: path.resolve(import.meta.dirname, "./src/Helpers"),
      Layouts: path.resolve(import.meta.dirname, "./src/Layouts"),
      Redux: path.resolve(import.meta.dirname, "./src/Redux"),
      Routes: path.resolve(import.meta.dirname, "./src/Routes"),
    },
  },
});
