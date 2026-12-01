/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 420, 640, 768, 1024, 1280, 1440, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  async headers() {
    return [
      {
        source: '/_next/static/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/beneficios-flexiveis', destination: '/beneficios', permanent: true },
      { source: '/cartao', destination: '/beneficios', permanent: true },
      { source: '/gestao-de-despesas', destination: '/despesas', permanent: true },
      { source: '/expense', destination: '/despesas', permanent: true },
      { source: '/pessoas-e-engajamento', destination: '/pessoas', permanent: true },
      { source: '/seguranca', destination: '/seguranca-juridica', permanent: true },
      { source: '/pat', destination: '/seguranca-juridica', permanent: true },
      { source: '/calculadora', destination: '/calculadora-pat', permanent: true },
      { source: '/blog/flash', destination: '/blog', permanent: true },
      { source: '/quem-somos', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
