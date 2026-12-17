import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: { "/r/[slug]/card": ["./assets/fonts/**"] },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "zonkey-phi.vercel.app" }],
        destination: "https://zonkey.io/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
