/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  transpilePackages: [
    '@repo/ui',
    '@repo/types',
    '@repo/config',
    '@repo/constants',
    '@repo/services',
    '@repo/utils',
  ],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.dummyjson.com',
      },
    ],
  },
  cacheComponents: true,
};

export default nextConfig;
