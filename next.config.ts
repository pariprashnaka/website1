import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: https:",
      "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://api.emailjs.com https://generativelanguage.googleapis.com https://api.groq.com",
      "frame-src 'self' https://cal.com",
      "frame-ancestors 'none'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    const m: Record<string, string> = {
      "sf-inventory-system": "sf-inventory",
      sfhms: "sf-hms",
      "smart-cafe-platform": "sf-cafe",
      "smart-hrms-platform": "sf-hrms",
      "smart-agriculture-platform": "sf-agriculture",
      "drone-tea-estate": "sf-drone",
    };
    return Object.entries(m).flatMap(([o, n]) => [
      { source: `/products/${o}`, destination: `/products/${n}`, permanent: true },
      { source: `/v2/products/${o}`, destination: `/v2/products/${n}`, permanent: true },
      { source: `/en/products/${o}`, destination: `/products/${n}`, permanent: true },
      { source: `/products/${o}/:path*`, destination: `/products/${n}/:path*`, permanent: true },
      { source: `/brochures/${o}-brochure.pdf`, destination: `/brochures/${n}-brochure.pdf`, permanent: true },
      { source: `/brochures/${o}-cover.webp`, destination: `/brochures/${n}-cover.webp`, permanent: true },
    ]);
  },
  async headers() {
    const longCache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache, max-age=0" }, { key: "Service-Worker-Allowed", value: "/" }] },
      { source: "/videos/:path*", headers: longCache },
      { source: "/blog/:path*", headers: longCache },
      { source: "/screenshots/:path*", headers: longCache },
    ];
  },
};

export default withNextIntl(nextConfig);
