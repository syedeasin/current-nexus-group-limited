import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.0.150"],
  // Type-checking is the memory-hungry part of `next build` — the production
  // server has ~900MB RAM and OOMs part-way through it. `npx tsc --noEmit` is
  // already the project's real type-check gate (run separately, before every
  // push — see CLAUDE.md), so the build itself doesn't need to repeat it.
  typescript: { ignoreBuildErrors: true },
  images: {
    remotePatterns: [],
    // AVIF first, WebP as the fallback for browsers without AVIF (the
    // <picture> in components/ui/Picture.tsx carries the AVIF <source>).
    formats: ["image/avif", "image/webp"],
    // components/ui/Picture.tsx: 90 for full-width photos, 85 for the rest
    // (75 stays allowed for any explicit quality={75}).
    qualities: [75, 85, 90],
    // Optimized files are cached on the server for 31 days; new uploads get
    // new URLs, so a long cache never serves a stale image.
    minimumCacheTTL: 2678400,
    // Logo assets (footer wordmark, trusted-brand logos) are local SVGs.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // The old Dashboard-built Back-Contact page is superseded by the code-built
  // /bc page (client approval, 11 Dec 2026). Shared and indexed links to the
  // old address land on the new page.
  async redirects() {
    return [
      {
        source: "/:locale/manufacturing/solar-panels/bc-solar-panels",
        destination: "/:locale/manufacturing/solar-panels/bc",
        permanent: true,
      },
      {
        source: "/manufacturing/solar-panels/bc-solar-panels",
        destination: "/manufacturing/solar-panels/bc",
        permanent: true,
      },
    ];
  },
  experimental: {
    // forbidden() → app/dashboard/forbidden.tsx when a role opens a dashboard
    // page it has no permission for (lib/auth.ts requirePageAccess).
    authInterrupts: true,
    serverActions: {
      // Must cover the largest upload (25MB documents, lib/upload-limits.ts)
      // plus multipart overhead — at 10mb, documents over ~10MB failed even
      // though the validator allows 25MB. nginx's client_max_body_size on the
      // server has to be at least this too.
      bodySizeLimit: "26mb",
    },
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
 