import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old pages that were replaced, so existing links don't 404.
  async redirects() {
    return [
      { source: "/tutorials", destination: "/guides", permanent: true },
      { source: "/contact", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
