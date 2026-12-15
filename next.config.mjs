/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["192.168.56.1", "localhost", "127.0.0.1"],
  experimental: {
    serverActions: {
      bodySizeLimit: "200mb",
    },
  },
  // Increase the limit for all server components / route handlers
  serverExternalPackages: [],
};

export default nextConfig;
