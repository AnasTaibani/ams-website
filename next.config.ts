import type { NextConfig } from "next";

// Static export for Netlify / any static host.
// Cache Components and Partial Prefetching are not supported with output: 'export'.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
