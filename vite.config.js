import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

import { localEditor, readContent, portfolioUploads } from "./local-editor.js";

const { profile } = readContent();
const escapeHTML = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export default defineConfig({
  server: { host: "127.0.0.1", watch: { ignored: ["**/src/portfolio.json*", "**/uploads/**"] } },
  plugins: [
    react(),
    localEditor(),
    portfolioUploads(),
    {
      name: "portfolio-meta",
      transformIndexHtml(html) {
        const { profile: p } = readContent();
        const values = {
          __TITLE__: p.name + " | " + p.title,
          __DESCRIPTION__: p.introduction,
          __NAME__: p.name,
        };
        return html.replace(/__TITLE__|__DESCRIPTION__|__NAME__/g, (k) => escapeHTML(values[k]));
      },
    },
    VitePWA({
      registerType: "autoUpdate",
      workbox: {
        globPatterns: ["**/*.{js,css,html,woff2,jpg,png,webp,pdf}"],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
      },
      manifest: {
        name: profile.name + " Portfolio",
        short_name: profile.initials + " Portfolio",
        description: profile.title,
        theme_color: "#080b1c",
        background_color: "#080b1c",
        display: "standalone",
        start_url: "./",
        scope: "./",
        icons: [
          {
            src: "pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "pwa-maskable-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
    }),
  ],
});
