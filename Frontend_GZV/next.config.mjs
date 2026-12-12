/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET, POST, PUT, DELETE, OPTIONS",
          },
          {
            key: "Access-Control-Allow-Headers",
            value: "Content-Type, Authorization",
          },
        ],
      },
    ]
  },
  async redirects() {
    return [
      // Trang quản trị chạy ở admin.gzv.one (Backend_GZV)
      { source: "/admin", destination: "https://admin.gzv.one/admin", permanent: false },
      { source: "/admin/:path*", destination: "https://admin.gzv.one/admin/:path*", permanent: false },
    ]
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "fowjalibpmzyeyjcgbrx.supabase.co",
      },
    ],
  },
  allowedDevOrigins: ['*'],
  experimental: {
    outputFileTracingExcludes: {
      '*': [
        './public/**/*',
        './public/Intro.mp4',
        './public/media/**/*',
      ],
    },
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.cache = {
        type: "memory",
      }
    }
    return config
  },
}

export default nextConfig
