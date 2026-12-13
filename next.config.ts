import type { NextConfig } from "next";
import { oldStateUrls } from "./src/screens/registry";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // The old progress-state pages are now one screen per route, shown in the state from ?state=.
  redirects() {
    return Object.entries(oldStateUrls).map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default nextConfig;
