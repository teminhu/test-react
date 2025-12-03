import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import Pages from "vite-plugin-pages";
import AutoImport from "unplugin-auto-import/vite";
import path from "path";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    Pages({
      dirs: "src/pages", // 頁面資料夾路徑
      exclude: ["**/components/**"], // 排除 components 資料夾
    }),
    AutoImport({
      imports: ["react", "react-router-dom"],
      dts: "src/types/auto-imports.d.ts", // 生成類型定義檔
      dirs: [
        "src/components/ui", // 自動 import UI 組件
        "src/lib", // 自動 import lib 工具函式
        "src/hooks", // 自動 import hooks 鉤子
      ],
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      types: path.resolve(__dirname, "./src/types"),
    },
  },
  // 開發伺服器設定
  server: {
    port: 3000,
    strictPort: false, // 若 3000 埠被佔用，則自動嘗試下一個可用Port
    open: true, // 自動開啟瀏覽器
    proxy: {
      "/api": {
        // target: "https://test/AppApi",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
