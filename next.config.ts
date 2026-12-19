import type { NextConfig } from 'next';
import { site } from './data/site';

// Content-Security-Policy. Next inlines its bootstrap script and the site
// emits JSON-LD, so script-src needs 'unsafe-inline' (a nonce would force every
// page dynamic); everything else is locked to same-origin. The contact form is
// a Server Action, so nothing on the client talks to a third party.
// Cloudflare's insights beacon is allowed in case Web Analytics is switched on.
const isDev = process.env.NODE_ENV !== 'production';
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://static.cloudflareinsights.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://cloudflareinsights.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Trailing-slash behaviour matches the previous Astro build so existing
  // links and the sitemap keep resolving to the same URLs.
  trailingSlash: false,
  experimental: {
    // `next/og` is used for the per-route OG images; keeping the satori
    // dependency out of the client bundle.
    optimizePackageImports: ['gsap', 'lenis'],
  },
  // URLs that search engines still hold from earlier versions of the site.
  // Each answered 404 once its file was replaced, and Search Console reports
  // those as "Not found (404)". A permanent redirect hands the old URL's
  // standing to its replacement instead of dropping it.
  async redirects() {
    // Read from data/site.ts so a new résumé never leaves these pointing at a dead file.
    const currentResume = encodeURI(site.resumes[0]!.href);
    const retiredResumes = [
      'JSD IT Manager Resume Aug 2026',
      'JSD IT Manager Resume June 2026',
      'JSD IT Security GRC Leader Resume June 2026',
      'JSD Senior Systems Engineer Resume Aug 2026',
      'JSD Systems Engineer Resume June 2026',
      'JSD Technical Program Manager Resume Sept 2026',
      'JSD Technical Program Manager Resume Oct 2026',
      'JSD Technical Program Manager Resume Nov 2026',
    ];
    return [
      // robots.txt used to name this file; the sitemap has always been /sitemap.xml.
      { source: '/sitemap-index.xml', destination: '/sitemap.xml', permanent: true },
      // The writing section moved from /blog to /writing in December 2026, so the
      // address matches the nav label. Query strings (?topic=) carry over.
      { source: '/blog', destination: '/writing', permanent: true },
      { source: '/blog/:slug*', destination: '/writing/:slug*', permanent: true },
      ...retiredResumes.map((name) => ({
        source: `/resumes/${encodeURIComponent(name)}.pdf`,
        destination: currentResume,
        permanent: true,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Content-Security-Policy', value: csp },
          // Two years, subdomains included. No `preload`: that is a commitment
          // to the hstspreload.org list that is slow to undo, so it is left to
          // a deliberate decision.
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
          // The /ai-policy page claims these are sent on every response, so
          // they are declared here rather than only in public/_headers —
          // which is a Cloudflare Pages feature and would not survive the
          // move to a Worker. Crawl-and-cite stays open; training is reserved.
          { key: 'X-Robots-Tag', value: 'noai, noimageai' },
          { key: 'Content-Usage', value: 'train-ai=n, search=y' },
          { key: 'TDM-Reservation', value: '1' },
          { key: 'TDM-Policy', value: 'https://jasvant.me/ai-policy' },
        ],
      },
      {
        // Hashed build assets are immutable.
        source: '/_next/static/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default nextConfig;
