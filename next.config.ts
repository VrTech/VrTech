import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  transpilePackages: ["three"],
  images: {
    domains: ["assets.aceternity.com", "media.licdn.com"],
  },
};

export default nextConfig;
