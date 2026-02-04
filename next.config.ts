import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	// SSG: export estático (gera HTML/CSS/JS em build, sem servidor Node)
	output: "export",
	images: { unoptimized: true },
};

export default nextConfig;
