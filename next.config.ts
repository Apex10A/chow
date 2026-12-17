import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Small, modern formats for slow mobile data.
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75],
    // Phone-heavy audience: skip the very large breakpoints.
    deviceSizes: [360, 414, 640, 768, 1080, 1280, 1600],
  },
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
