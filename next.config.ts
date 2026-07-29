import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,

  basePath: '/ocube',
  assetPrefix: '/ocube/',

  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  allowedDevOrigins: ["172.21.96.1", "192.168.0.43"],
};

export default nextConfig;
