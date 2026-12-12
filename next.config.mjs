/** @type {import('next').NextConfig} */
const nextConfig = {
  // NSX photographs are served at quality 90 to keep them close to the originals.
  images: { qualities: [75, 90] },
};
export default nextConfig;
