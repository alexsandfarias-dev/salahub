import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// "/salahub/" é o caminho do site no GitHub Pages.
export default defineConfig({ base: "/salahub/", plugins: [react(), tailwindcss()] });
