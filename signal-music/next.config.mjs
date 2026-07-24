/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'usercontent.jamendo.com' },
      { protocol: 'https', hostname: 'imgusr.jamendo.com' },
      { protocol: 'https', hostname: '**.jamendo.com' }
    ]
  }
};

export default nextConfig;
