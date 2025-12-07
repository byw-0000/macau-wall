import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 关键：关闭服务器端优化，直接由浏览器加载图片
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;