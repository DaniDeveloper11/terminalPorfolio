import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site → `out/` (Cloudflare Pages: build `npm run build`, output `out`).
  // Note: cacheComponents / partialPrefetching are not supported with `export`.
  output: "export",
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
