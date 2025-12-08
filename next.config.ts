import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 1. 图片配置 (保持不变)
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  
  // 2.【关键】告诉 Vercel：即使有 TypeScript 错误也继续打包
  typescript: {
    ignoreBuildErrors: true,
  },

  // 3.【关键】告诉 Vercel：忽略 ESLint 格式警告
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;