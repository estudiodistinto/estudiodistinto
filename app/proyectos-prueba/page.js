import WorkStrip from '@/components/WorkStrip';
import { supabasePublic } from '@/lib/supabase';

// Vista de prueba de Proyectos (tira superior + proyecto abierto). No está enlazada desde el menú.
export const revalidate = 60;

export const metadata = {
  title: 'Proyectos (prueba) · Estudio Distinto',
  robots: { index: false, follow: false },
};

async function getTrabajos() {
  const sb = supabasePublic();
  if (!sb) return [];
  const { data, error } = await sb
    .from('trabajos')
    .select('id,titulo,titulo_en,cliente,servicio,servicio_en,descripcion_es,descripcion_en,imagen_url,imagenes,orden')
    .eq('publicado', true)
    .order('orden', { ascending: true });
  if (error) {
    console.error('Supabase trabajos:', error.message);
    return [];
  }
  return data;
}

export default async function ProyectosPrueba() {
  const trabajos = await getTrabajos();
  return <WorkStrip trabajos={trabajos} />;
}
