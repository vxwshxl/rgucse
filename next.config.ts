import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // OG images read these fonts from disk at build/request time.
  outputFileTracingIncludes: { "/**": ["./src/assets/fonts/*.ttf"] },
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
