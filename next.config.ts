const nextConfig = {
  turbopack: {
    // Pin the project root explicitly so Turbopack does not mis-detect it
    // and fail to resolve the local `next` package during dev.
    root: __dirname,
  },
} satisfies import("next").NextConfig;

export default nextConfig;
