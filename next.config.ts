import type { NextConfig } from "next";

const config: NextConfig = {
  agentRules: false,
  ...(process.env.PSYCHLAB_STATIC_EXPORT === "1" ? { output: "export" } : {}),
};

export default config;
