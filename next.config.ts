import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The legacy WordPress site used trailing-slash URLs; keeping them avoids
  // redirecting every inbound link and preserves existing search rankings.
  trailingSlash: true,
  experimental: {
    cpus: 4,
  },
};

export default nextConfig;
