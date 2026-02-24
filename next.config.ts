import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? "/smartfactory-web" : "",
  assetPrefix: isProd ? "/smartfactory-web/" : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: isProd ? "/smartfactory-web" : "",
  },
  images: {
    unoptimized: true, // required for static export
  },
};

export default nextConfig;
