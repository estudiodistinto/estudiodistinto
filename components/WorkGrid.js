'use client';
import { Suspense, useEffect, useState } from 'react';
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
  const [idx, setIdx] = useState(0);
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
  const slides = w ? ((Array.isArray(w.imagenes) && w.imagenes.length ? w.imagenes : [w.imagen_url]).filter(Boolean)) : [];
  const total = slides.length;

  // Al cambiar de proyecto, vuelve a la primera imagen y precarga las demás.
  useEffect(() => {
    setIdx(0);
    slides.forEach((src) => { const im = new Image(); im.src = src; });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activo]);

  // Pasa sola cada unos segundos (si hay más de una imagen y no hay "reducir movimiento").
  useEffect(() => {
    if (total < 2) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % total), 3200);
    return () => clearInterval(t);
  }, [activo, total, idx]);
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
            {total > 0 && (
              <button type="button" className="works-slide" onClick={() => setIdx((idx + 1) % total)} aria-label={lang === 'es' ? 'Siguiente imagen' : 'Next image'}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={slides[idx % total]} alt={w.titulo || ''} />
                {total > 1 && <span className="works-count">{String((idx % total) + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>}
              </button>
            )}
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
