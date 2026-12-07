import react from "@vitejs/plugin-react";
// Tailwind CSS 플러그인
import tailwindcss from "@tailwindcss/vite";

import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tailwindcss()],
});
