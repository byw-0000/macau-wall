/** @type {import('next').NextConfig} */
const nextConfig = {
  // 1. 图片配置
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  
  // 2. 忽略 TypeScript 报错
  typescript: {
    ignoreBuildErrors: true,
  },

  // 3. 忽略 ESLint 报错
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;