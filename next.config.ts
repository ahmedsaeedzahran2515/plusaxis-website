import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: { globalNotFound: true, inlineCss: true },
};
export default config;
