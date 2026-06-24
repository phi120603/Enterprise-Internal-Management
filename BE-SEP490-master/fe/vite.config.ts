import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import path from "node:path";
import { type Plugin } from "vite";

// Cache control plugin
const cacheControlPlugin = (): Plugin => ({
  name: "cache-control",
  apply: "serve",
  configureServer(server) {
    return () => {
      server.middlewares.use((req, res, next) => {
        if (!req.url) return next();

        const url = req.url;

        // Don't cache HTML files
        if (url.endsWith(".html") || url === "/") {
          res.setHeader("Cache-Control", "no-cache, must-revalidate");
          res.setHeader("Pragma", "no-cache");
          return next();
        }

        // Cache hashed assets for 1 year (safe because hash changes with content)
        if (
          /\.[a-f0-9]{8}\.(js|css|woff2|woff|ttf|eot|svg|png|jpg|jpeg|gif)$/.test(
            url,
          )
        ) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          return next();
        }

        // Cache unhashed assets for 1 day
        if (
          /\.(js|css|woff2|woff|ttf|eot|svg|png|jpg|jpeg|gif|json|webmanifest)$/.test(
            url,
          )
        ) {
          res.setHeader("Cache-Control", "public, max-age=86400");
          return next();
        }

        // Default: no cache
        res.setHeader("Cache-Control", "no-cache");
        next();
      });
    };
  },
});

export default defineConfig({
  plugins: [react(), svgr(), cacheControlPlugin()],
  server: {
    proxy: {
      "/api": "http://localhost:8080",
    },
  },

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // ExcelJS is intentionally large and lazy-loaded; suppress warning noise for that chunk.
    chunkSizeWarningLimit: 1000,
    // Asset file naming with hash for long-term caching
    assetsDir: "assets",
    rollupOptions: {
      output: {
        // Ensure hashed filenames for cache busting
        entryFileNames: "assets/[name]-[hash].js",
        chunkFileNames: "assets/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash][extname]",
        manualChunks(id) {
          if (!id.includes("node_modules")) return;

          const inPackage = (pkgName: string) =>
            id.includes(`/node_modules/${pkgName}/`) ||
            id.includes(`\\node_modules\\${pkgName}\\`);

          if (inPackage("exceljs")) {
            return "excel";
          }

          if (inPackage("read-excel-file")) {
            return "excel-read";
          }

          if (inPackage("dompurify")) {
            return "sanitizer";
          }

          if (inPackage("prosemirror") || inPackage("@tiptap/pm")) {
            return "editor-engine";
          }

          if (inPackage("@tiptap")) {
            return "editor-kit";
          }

          if (
            inPackage("react-select") ||
            inPackage("react-day-picker") ||
            inPackage("@dnd-kit")
          ) {
            return "ui-widgets";
          }

          if (
            inPackage("react") ||
            inPackage("react-dom") ||
            inPackage("scheduler")
          ) {
            return "react-core";
          }

          if (inPackage("react-router") || inPackage("react-router-dom")) {
            return "router";
          }

          if (inPackage("@tanstack")) {
            return "query";
          }

          if (inPackage("axios")) {
            return "http";
          }

          if (inPackage("date-fns")) {
            return "date";
          }

          if (inPackage("react-toastify")) {
            return "toast";
          }
        },
      },
    },
  },
});
