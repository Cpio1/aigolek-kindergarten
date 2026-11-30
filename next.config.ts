import type { NextConfig } from "next";

/**
 * Статикалық экспорт (GitHub Pages).
 * basePath GitHub Actions ішінде NEXT_PUBLIC_BASE_PATH арқылы беріледі:
 *   - https://cpio1.github.io/aigolek-kindergarten/ → "/aigolek-kindergarten"
 *   - жеке домен (CNAME) → "" (configure-pages өзі анықтайды)
 * Локалды `npm run build` / `npm run dev` кезінде бос жол.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 414, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [64, 128, 256, 384],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
