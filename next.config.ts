import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["172.21.96.1", "192.168.0.43"],
};

export default nextConfig;
