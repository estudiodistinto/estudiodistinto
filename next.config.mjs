/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { remotePatterns: [{ protocol: 'https', hostname: '**.supabase.co' }] },
  // Las direcciones viejas siguen funcionando.
  async redirects() {
    return [
      { source: '/trabajos', destination: '/proyectos', permanent: true },
      // La página se llamaba /quienes-somos (ahora "El estudio").
      { source: '/quienes-somos', destination: '/el-estudio', permanent: true },
    ];
  },
};
export default nextConfig;
