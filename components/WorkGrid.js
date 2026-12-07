'use client';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useLang } from '@/lib/lang';

const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.';

function Volver() {
  const { lang } = useLang();
  const desde = useSearchParams().get('from');
  if (desde !== 'servicios') return null;
  return (
    <Link href="/servicios" className="back" aria-label={lang === 'es' ? 'Volver a servicios' : 'Back to services'}>
      ← {lang === 'es' ? 'Servicios' : 'Services'}
    </Link>
  );
}

// trabajos: filas de la tabla `trabajos` de Supabase. Si está vacío, muestra 10 casilleros de ejemplo.
export default function WorkGrid({ trabajos }) {
  const { lang } = useLang();
  const [activo, setActivo] = useState(null);
  const hay = trabajos && trabajos.length > 0;
  const items = hay
    ? trabajos
    : Array.from({ length: 10 }, (_, i) => ({
        id: 'ph' + i,
        titulo: 'Nombre del proyecto',
        cliente: 'Cliente',
        servicio: 'Servicio',
      }));
  const w = activo !== null ? items[activo] : null;
  const descripcion = w && ((lang === 'es' ? w.descripcion_es : w.descripcion_en) || LOREM);

  return (
    <div className="works" onMouseLeave={() => setActivo(null)}>
      <Suspense fallback={null}><Volver /></Suspense>
      <div className="works-center" aria-live="polite">
        {w && (
          <>
            <p className="works-meta">
              [{String(activo + 1).padStart(2, '0')}] {w.titulo}
            </p>
            <p className="works-meta">{[w.cliente, w.servicio].filter(Boolean).join(' · ')}</p>
            <p className="works-desc">{descripcion}</p>
          </>
        )}
      </div>

      <ol className="strip">
        {items.map((it, i) => (
          <li key={it.id}>
            <button
              type="button"
              className={'thumb' + (activo === i ? ' on' : '')}
              onMouseEnter={() => setActivo(i)}
              onFocus={() => setActivo(i)}
              onClick={() => setActivo(i)}
              aria-label={`${String(i + 1).padStart(2, '0')} ${it.titulo || ''}`}
            >
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
              <span className="img">
                {it.imagen_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.imagen_url} alt="" loading="lazy" />
                )}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
