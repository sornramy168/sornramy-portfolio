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
        // Function form works in Vite 8 / Rolldown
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

        // Keep PDF name clean without random hash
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