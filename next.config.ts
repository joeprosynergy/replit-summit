import type { NextConfig } from "next";
import { productStyleRedirects, productStyleRewrites } from "./shared/productStyleRoutes";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    // Pre-existing type issues from the Vite codebase. Safe to enable once
    // all types are gradually tightened up.
    ignoreBuildErrors: true,
  },
  eslint: {
    // ESLint is run separately via `npm run lint`
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/**",
      },
    ],
  },
  // Preserve trailing slashes to match existing URL structure
  trailingSlash: false,
  // Phase 3: old product URLs 301 to /styles/{slug} (single hop).
  // WordPress /our-models rows live in productStyleRedirects so they do not
  // chain through /cabin or /types/.../garage. Ads LPs and /barn are untouched.
  async redirects() {
    const legacySeoRedirects: Array<{
      source: string;
      destination: string;
      statusCode: 301;
    }> = [
      // S3: single-hop 301s for real legacy WordPress URLs, external backlinks (aocr.org),
      // typos, and the broken /basic-storage CMS shell. Bot/WP demo probes stay 404.
      {
        source: "/summit-portable-buildings-upgraded-accessory-structures",
        destination: "/styles",
        statusCode: 301,
      },
      {
        source: "/tiny-homes-for-young-professionals",
        destination: "/types/deluxe-storage-cabins",
        statusCode: 301,
      },
      {
        source: "/basic-accessory-structure-offerings",
        destination: "/types/basic-storage",
        statusCode: 301,
      },
      {
        source: "/basic-storage",
        destination: "/types/basic-storage",
        statusCode: 301,
      },
      {
        source: "/styles/garages",
        destination: "/styles/garage",
        statusCode: 301,
      },
      {
        source: "/styles/carport",
        destination: "/styles/carports",
        statusCode: 301,
      },
      {
        source: "/contact",
        destination: "/contact-us",
        statusCode: 301,
      },
      {
        source: "/about",
        destination: "/about-us",
        statusCode: 301,
      },
      {
        source: "/location",
        destination: "/farmington-mo",
        statusCode: 301,
      },
      {
        source: "/poplar-bluff",
        destination: "/farmington-mo",
        statusCode: 301,
      },
      {
        source: "/faq",
        destination: "/buyers-guide",
        statusCode: 301,
      },
      {
        source: "/career-opportunities",
        destination: "/contact-us",
        statusCode: 301,
      },
      {
        source: "/contact-us/career-opportunities",
        destination: "/contact-us",
        statusCode: 301,
      },
      {
        source: "/crafting-bliss-transforming-your-summit-portable-building-into-a-hobby-haven",
        destination: "/styles/cabin",
        statusCode: 301,
      },
      {
        source: "/a-guide-to-navigating-delivery-expectations-with-summit-portable-buildings",
        destination: "/buyers-guide",
        statusCode: 301,
      },
      {
        source: "/transforming-summit-portable-buildings-into-tiny-homes-for-solo-freelancers",
        destination: "/types/deluxe-storage-cabins",
        statusCode: 301,
      },
      {
        source: "/designing-spaces",
        destination: "/styles",
        statusCode: 301,
      },
      {
        source: "/enhancing-urban-gardens-and-rural-farms-during-winter",
        destination: "/styles/greenhouse",
        statusCode: 301,
      },
      {
        source: "/the-ultimate-guide-to-building-and-maintaining-a-hunting-lodge-in-missouri",
        destination: "/styles/cabin",
        statusCode: 301,
      },
      {
        source: "/summit-portable-buildings-welcomes-jenny-heady",
        destination: "/about-us",
        statusCode: 301,
      },
    ];
    return [
      ...productStyleRedirects(),
      { source: "/farmington", destination: "/farmington-mo", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      ...legacySeoRedirects,
    ];
  },
  // Phase 2: beforeFiles so /styles/{product} is not swallowed by the [...slug] CMS catch-all.
  async rewrites() {
    return {
      beforeFiles: [
        ...productStyleRewrites(),
        { source: "/.well-known/agents.txt", destination: "/agents.txt" },
      ],
    };
  },
  // Powered-by header is unnecessary and reveals tech stack
  poweredByHeader: false,
  // Security headers
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self' https://app.gohighlevel.com https://*.gohighlevel.com https://*.leadconnectorhq.com https://summit-ai-nextjs.vercel.app",
          },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/admin",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: blob: https://res.cloudinary.com https://*.supabase.co",
              "connect-src 'self' https://*.supabase.co https://api.cloudinary.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: blob: https://res.cloudinary.com https://*.supabase.co",
              "connect-src 'self' https://*.supabase.co https://api.cloudinary.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
        ],
      },
      {
        // Prevent API responses from being cached by browsers sharing a computer
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
        ],
      },
    ];
  },
};

export default nextConfig;
