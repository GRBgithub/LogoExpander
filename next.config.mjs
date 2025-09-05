/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // Désactiver en production
  poweredByHeader: false,
  compress: true,
  productionBrowserSourceMaps: false,
  optimizeFonts: true,
  swcMinify: true,
  images: {
    remotePatterns: [
      {
        hostname: "**",
      },
    ],
  },
  experimental: {
    optimizeCss: true,
    turbo: true,
  },
};

export default nextConfig;
