import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/materials/[file]": [
      "./docs/Zephyr-Nexura-Landscaping-Capabilities-Portfolio.pdf",
      "./docs/Zephyr-Nexura-Landscaping-Capabilities-Portfolio-Free.pdf",
      "./docs/Zephyr-Nexura-Landscaping-Capabilities-Portfolio-Free.txt",
      "./docs/Zephyr-Nexura-Landscaping-Capabilities-Portfolio-Free.docx",
    ],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
