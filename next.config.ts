import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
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
  // Add middleware configuration
  // webpack(config) {
  //   config.experiments = {
  //     asyncWeb Workers: true,
  //   };
  //   return config;
  // },
};

export default nextConfig;