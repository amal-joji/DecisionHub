/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable React strict mode to avoid double-render warnings in dev
  reactStrictMode: false,
  // Silence build telemetry
  typescript: {
    ignoreBuildErrors: false,
  },
};

module.exports = nextConfig;
