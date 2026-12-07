'use client';
import { useLang } from '@/lib/lang';

// trabajos: filas de la tabla `trabajos` de Supabase. Si está vacío, muestra espacios "Próximamente".
export default function WorkGrid({ trabajos }) {
  const { lang, t } = useLang();
  const hay = trabajos && trabajos.length > 0;
  const items = hay ? trabajos : Array.from({ length: 6 }, (_, i) => ({ id: 'ph' + i, placeholder: true }));

  return (
    <>
      <h1 className="title">{t.trabajos.title}</h1>
      <div className="grid">
        {items.map((w) => (
          <article className="card" key={w.id}>
            <div className="img">
              {w.imagen_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={w.imagen_url} alt={w.titulo || ''} loading="lazy" />
              ) : (
                <span>{t.trabajos.empty}</span>
              )}
            </div>
            {!w.placeholder && (
              <>
                <h3>{w.titulo}</h3>
                <p className="meta">
                  {[w.cliente, w.servicio].filter(Boolean).join(' · ')}
                </p>
                {(lang === 'es' ? w.descripcion_es : w.descripcion_en) && (
                  <p className="meta" style={{ marginTop: 6 }}>
                    {lang === 'es' ? w.descripcion_es : w.descripcion_en}
                  </p>
                )}
              </>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
