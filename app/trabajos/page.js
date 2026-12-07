import WorkGrid from '@/components/WorkGrid';
import { supabasePublic } from '@/lib/supabase';

// Se vuelve a leer de Supabase cada 60 segundos: subís un trabajo y aparece solo.
export const revalidate = 60;

export const metadata = { title: 'Trabajos · Estudio Distinto' };

async function getTrabajos() {
  const sb = supabasePublic();
  if (!sb) return [];
  const { data, error } = await sb
    .from('trabajos')
    .select('id,titulo,cliente,servicio,descripcion_es,descripcion_en,imagen_url,orden')
    .eq('publicado', true)
    .order('orden', { ascending: true });
  if (error) {
    console.error('Supabase trabajos:', error.message);
    return [];
  }
  return data;
}

export default async function Trabajos() {
  const trabajos = await getTrabajos();
  return (
    <section className="block">
      <WorkGrid trabajos={trabajos} />
    </section>
  );
}
