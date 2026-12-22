import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  assetsInclude: ["**/*.pdf"],
  build: {
    target: "es2020",
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // ✅ Fixed: manualChunks must be a function in Vite 8 / Rolldown
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("framer-motion")) {
              return "motion";
            }
            if (id.includes("react-dom") || id.includes("/react/")) {
              return "react";
            }
          }
        },

        // ✅ Fixed: keep PDF filename as SornRamyCV.pdf (no random hash)
        assetFileNames(assetInfo) {
          const fileName = assetInfo.names?.[0] || assetInfo.name || "";
          if (fileName.endsWith(".pdf")) {
            return "[name][extname]";
          }
          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },
});