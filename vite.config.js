import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2020",
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // Replace manualChunks with advancedChunks
        advancedChunks: {
          groups: [
            {
              name: "react-vendor",
              test: /\/node_modules\/(react|react-dom)\//,
            },
            {
              name: "motion-vendor",
              test: /\/node_modules\/framer-motion\//,
            },
          ],
        },
      },
    },
  },
  assetsInclude: ['**/*.pdf'],
});