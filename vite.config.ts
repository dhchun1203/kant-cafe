import react from "@vitejs/plugin-react";
// Tailwind CSS 플러그인
import tailwindcss from "@tailwindcss/vite";

import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tailwindcss()],
    server: {
        proxy: {
            // 파이썬 서버로 요청할 주소
            "/api": "http://127.0.0.1:8000",
        },
    },
});
