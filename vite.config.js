// import {defineConfig} from 'vite';
// import react from '@vitejs/plugin-react';
// export default defineConfig({plugins:[react()]});


import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { randomUUID } from "node:crypto";
import { fileURLToPath, URL } from "node:url";

// Unique version for every build
const BUILD_VERSION = randomUUID();

export default defineConfig({
  base: "/",

  // Application version
  define: {
    __APP_VERSION__: JSON.stringify(BUILD_VERSION),
  },

  plugins: [
    react(),

    // Automatically generate version.json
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
            2
          ),
        });
      },
    },
  ],

  // Clean import paths
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),

      "@components": fileURLToPath(
        new URL("./src/components", import.meta.url)
      ),

      "@pages": fileURLToPath(
        new URL("./src/pages", import.meta.url)
      ),

      "@hooks": fileURLToPath(
        new URL("./src/hooks", import.meta.url)
      ),

      "@utils": fileURLToPath(
        new URL("./src/utils", import.meta.url)
      ),

      "@api": fileURLToPath(
        new URL("./src/api", import.meta.url)
      ),

      "@config": fileURLToPath(
        new URL("./src/config", import.meta.url)
      ),

      "@context": fileURLToPath(
        new URL("./src/context", import.meta.url)
      ),

      "@assets": fileURLToPath(
        new URL("./src/assets", import.meta.url)
      ),
    },
  },

  // Local development server
  server: {
    port: 5173,
    strictPort: true,
  },

  // Production build
  build: {
    outDir: "dist",
    assetsDir: "assets",

    sourcemap: false,

    cssCodeSplit: true,

    reportCompressedSize: true,

    emptyOutDir: true,
  },

  // Test production build locally
  preview: {
    port: 4173,
    strictPort: true,
  },
});