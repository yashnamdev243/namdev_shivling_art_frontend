import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { randomUUID } from "node:crypto";
import { fileURLToPath, URL } from "node:url";

// Unique version identifier embedded into both the bundle and dist/version.json.
const BUILD_VERSION = process.env.BUILD_VERSION || randomUUID();

export default defineConfig({
  base: "/",

  define: {
    __APP_VERSION__: JSON.stringify(BUILD_VERSION),
  },

  plugins: [
    react(),

    {
      name: "app-version",
      apply: "build",
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "version.json",
          source: JSON.stringify(
            {
              version: BUILD_VERSION,
              buildTime: new Date().toISOString(),
            },
            null,
            2,
          ),
        });
      },
    },
  ],

  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "@components": fileURLToPath(new URL("./src/components", import.meta.url)),
      "@pages": fileURLToPath(new URL("./src/pages", import.meta.url)),
      "@hooks": fileURLToPath(new URL("./src/hooks", import.meta.url)),
      "@utils": fileURLToPath(new URL("./src/utils", import.meta.url)),
      "@api": fileURLToPath(new URL("./src/api", import.meta.url)),
      "@config": fileURLToPath(new URL("./src/config", import.meta.url)),
      "@context": fileURLToPath(new URL("./src/context", import.meta.url)),
      "@assets": fileURLToPath(new URL("./src/assets", import.meta.url)),
    },
  },

  server: {
    port: 5173,
    strictPort: true,
  },

  build: {
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: false,
    cssCodeSplit: true,
    reportCompressedSize: true,
    emptyOutDir: true,
    target: "es2020",
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (id.includes("react-dom") || id.includes("react-router") || id.includes("/react/")) {
            return "vendor-react";
          }
          if (id.includes("antd") || id.includes("@ant-design") || id.includes("rc-")) {
            return "vendor-antd";
          }
          if (id.includes("framer-motion")) {
            return "vendor-motion";
          }
          if (id.includes("swiper")) {
            return "vendor-swiper";
          }
          if (id.includes("socket.io-client") || id.includes("engine.io-client")) {
            return "vendor-socket";
          }
          if (id.includes("@tanstack/react-query") || id.includes("@reduxjs") || id.includes("react-redux")) {
            return "vendor-state";
          }
          return undefined;
        },
      },
    },
  },

  preview: {
    port: 4173,
    strictPort: true,
  },
});
