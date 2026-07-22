import type { NextConfig } from "next";

const isTauriBuild = process.env.TAURI_BUILD === "1";

const nextConfig: NextConfig = {
  reactCompiler: true,
  ...(isTauriBuild && { output: "export" }),
};

export default nextConfig;
