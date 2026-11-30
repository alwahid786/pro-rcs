import type { NextConfig } from "next";

// The site is now a single landing page — old pages point to their section.
const removedPages: [string, string][] = [
  ["/about", "/"],
  ["/services", "/#what-we-build"],
  ["/industries", "/#who-we-help"],
  ["/industries/:slug", "/#who-we-help"],
  ["/blog", "/"],
  ["/blog/:slug", "/"],
  ["/contact", "/#contact"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return removedPages.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
