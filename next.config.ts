import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "192.168.0.43"],
  distDir: process.env.PLAYWRIGHT_PORT ? ".next-playwright" : ".next",
  trailingSlash: false,
  images: { unoptimized: true },
  reactStrictMode: true,
  async headers() {
    return [
      {
        // 동영상, 이미지, 폰트 등 정적 에셋에 대한 장기 캐시 정책 (1년 = 31536000초)
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_generated/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source:
          "/:path*\\.(ico|png|svg|jpg|jpeg|webp|avif|gif|mp4|webm|ogg|mov|woff|woff2|ttf|otf|eot)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
