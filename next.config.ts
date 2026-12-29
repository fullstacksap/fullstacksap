import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old pages that were replaced, so existing links don't 404.
  async redirects() {
    return [
      { source: "/tutorials", destination: "/guides", permanent: true },
      { source: "/contact", destination: "/about", permanent: true },
      // The address from before the site had its own. Search engines should know only one.
      { source: "/:path*", has: [{ type: "host", value: "ariffazman.vercel.app" }], destination: "https://www.fullstacksap.com/:path*", permanent: true },
    ];
  },
  async headers() {
    // 1 MB of ABAP engine: keep it for an hour, then check in the background.
    return [{ source: "/engine/:file*", headers: [{ key: "cache-control", value: "public, max-age=3600, stale-while-revalidate=604800" }] }];
  },
};

export default nextConfig;
