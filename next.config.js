/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['img.clerk.com', 'i.ytimg.com', 'yt3.ggpht.com']
  },
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000', 'yourdomain.com']
    }
  }
};

module.exports = nextConfig;