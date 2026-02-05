/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['@atproto/api'],
  },
}

module.exports = nextConfig
