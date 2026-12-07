/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { remotePatterns: [{ protocol: 'https', hostname: '**.supabase.co' }] },
  // La página se llamaba /trabajos: la dirección vieja sigue funcionando.
  async redirects() {
    return [{ source: '/trabajos', destination: '/proyectos', permanent: true }];
  },
};
export default nextConfig;
