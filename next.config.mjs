const nextConfig = {
  /* config options here */
  transpilePackages: ["three"],
  images: {
    domains: ["assets.aceternity.com", "media.licdn.com"],
  },
  // vrtech.me/namecard → the standalone 3D namecard page in public/
  async rewrites() {
    return [{ source: "/namecard", destination: "/namecard.html" }];
  },
};

export default nextConfig;
