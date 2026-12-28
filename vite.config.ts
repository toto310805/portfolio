import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/portfolio/",
  server: { port: 5173 },
  plugins: [
      tailwindcss(),
  ]
});
