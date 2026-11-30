import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The old IDE-style site had these as separate pages; they are now
  // sections of the home page.
  async redirects() {
    return [
      { source: "/skills", destination: "/#skills", permanent: true },
      { source: "/experience", destination: "/#experience", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
