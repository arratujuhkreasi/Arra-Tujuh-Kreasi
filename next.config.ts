/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Disable static generation for dynamic routes
  output: 'standalone',
}

module.exports = nextConfig
