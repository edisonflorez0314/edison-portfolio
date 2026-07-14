/** @type {import('next').NextConfig} */
// `EXPORT=1 npm run build` genera `out/` estático para Firebase; sin la env, dev/start normal.
const nextConfig = {
  output: process.env.EXPORT ? "export" : undefined,
  images: { unoptimized: true },
};

export default nextConfig;
