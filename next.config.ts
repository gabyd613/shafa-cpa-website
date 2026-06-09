import type { NextConfig } from "next";

/**
 * Next.js compares the browser `Origin` host to the incoming `Host` / forwarded host.
 * If they differ (common with tunnels, some proxies, or 127.0.0.1 vs localhost), Server Actions abort
 * unless the origin is allowlisted. Allowlist localhost, the configured site host, and Vercel previews.
 */
function parseHostFromSiteUrl(): string[] {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return [];
  try {
    const withProto = raw.startsWith("http://") || raw.startsWith("https://") ? raw : `https://${raw}`;
    const { host } = new URL(withProto);
    return host ? [host] : [];
  } catch {
    return [];
  }
}

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: [
        "localhost:3000",
        "127.0.0.1:3000",
        "[::1]:3000",
        ...parseHostFromSiteUrl(),
        // Vercel preview deployments (subdomain.vercel.app)
        "*.vercel.app",
      ],
    },
  },
};

export default nextConfig;
