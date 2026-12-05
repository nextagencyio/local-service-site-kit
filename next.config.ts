import type { NextConfig } from 'next'

const config: NextConfig = {
  devIndicators: false,
  turbopack: { root: process.cwd() },
  poweredByHeader: false,
  experimental: { inlineCss: true },
  images: { formats: ['image/avif', 'image/webp'], qualities: [60, 70, 75], deviceSizes: [420, 640, 828, 1080, 1280, 1600, 1920] },
}
export default config
