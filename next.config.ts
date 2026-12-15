import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },
  async redirects() {
    // Former public pages with a matching destination on the current site.
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/best-seo-services-in-lucknow", destination: "/services/seo-lucknow", permanent: true },
      { source: "/best-digital-marketing-company-in-india", destination: "/services/digital-marketing-lucknow", permanent: true },
      { source: "/digital-marketing-services", destination: "/services/digital-marketing-lucknow", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
      {
        // 7 days for static images and brand assets (file names aren't hashed,
        // so not immutable; stale-while-revalidate keeps repeat visits fast).
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/:file(logo.png|icon.png|og-image.png|hostinger-partner-badge.jpg)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
      {
        // 30 Days Cache for Instagram Reel Videos (2592000 seconds)
        source: "/videos/reels/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, immutable",
          },
          {
            key: "Accept-Ranges",
            value: "bytes",
          },
        ],
      },
      {
        // 30 Days Cache for Reel Thumbnail Posters (2592000 seconds)
        source: "/images/reels/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
