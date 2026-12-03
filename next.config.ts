import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.matusiak.legal" }],
        destination: "https://matusiak.legal/:path*",
        permanent: true,
      },
      {
        source: "/of-counsel",
        destination: "/daria-meysztowicz-matusiak",
        permanent: true,
      },
      {
        source: "/en/of-counsel",
        destination: "/en/daria-meysztowicz-matusiak",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
