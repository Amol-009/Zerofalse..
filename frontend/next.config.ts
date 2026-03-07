import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Image optimization */
  images: {
    domains: [
      'avatars.githubusercontent.com',
      'github.com',
      'cdn.jsdelivr.net',
    ],
    formats: ['image/avif', 'image/webp'],
  },
  
  /* Environment variables */
  env: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  },
  
  /* Redirects and rewrites */
  async redirects() {
    return [];
  },
  
  async rewrites() {
    return [];
  },
};

export default nextConfig;
