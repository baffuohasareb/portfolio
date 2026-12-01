import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // The Tailwind stylesheet is ~4KB, so inlining it removes the only
    // render-blocking request at negligible HTML cost.
    inlineCss: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
