import type { NextConfig } from "next";
import { ctf } from "./content/site";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Step 2 of the hidden CTF lives in a response header.
  headers() {
    return [{ source: "/ctf", headers: [{ key: ctf.step2Header.key, value: ctf.step2Header.value }] }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
