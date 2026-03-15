/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['framer-motion'],
  },
  serverExternalPackages: ['three', '@react-three/fiber', '@react-three/drei'],
};

export default nextConfig;
