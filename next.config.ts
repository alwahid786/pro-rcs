import type { NextConfig } from "next";

// Old site addresses with no page of their own point to the closest one. Temporary (307) so browsers
// don't cache them; remove each entry when its page exists.
const removedPages: [string, string][] = [
  ["/industries/:slug", "/industries"],
  ["/blog", "/"],
  ["/blog/:slug", "/"],
  ["/contact", "/#contact"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return removedPages.map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default nextConfig;
