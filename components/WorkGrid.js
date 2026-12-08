'use client';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useLang } from '@/lib/lang';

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

// trabajos: filas de la tabla `trabajos` de Supabase. Cada fila es un proyecto con varias imágenes (`imagenes`).
export default function WorkGrid({ trabajos }) {
  const { lang, t } = useLang();
  const [hover, setHover] = useState(null); // índice de proyecto bajo el mouse
  const [abierto, setAbierto] = useState(null); // índice de proyecto abierto
  const [idx, setIdx] = useState(0);

  const proyectos = trabajos || [];
  const piezas = useMemo(
    () =>
      proyectos.flatMap((p, pi) => {
        const imgs = (Array.isArray(p.imagenes) && p.imagenes.length ? p.imagenes : [p.imagen_url]).filter(Boolean);
        return imgs.map((src, k) => ({ src, pi, k }));
      }).sort((a, b) => a.k - b.k || a.pi - b.pi), // se alternan los proyectos para que se mezclen
    [proyectos]
  );

  const servicioDe = (p) => (lang === 'es' ? p.servicio : p.servicio_en || p.servicio);
  const textoDe = (p) => (lang === 'es' ? p.descripcion_es : p.descripcion_en) || "";
  const ver = hover !== null && piezas[hover] ? proyectos[piezas[hover].pi] : null;

  const abrirP = abierto !== null ? proyectos[abierto] : null;
  const slides = abrirP ? (Array.isArray(abrirP.imagenes) && abrirP.imagenes.length ? abrirP.imagenes : [abrirP.imagen_url]).filter(Boolean) : [];
  const total = slides.length;

  useEffect(() => {
    setIdx(0);
    slides.forEach((src) => { const im = new Image(); im.src = src; });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [abierto]);

  useEffect(() => {
    if (abierto === null || total < 2) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setIdx((i) => (i + 1) % total), 3200);
    return () => clearInterval(timer);
  }, [abierto, total, idx]);

  useEffect(() => {
    if (abierto === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setAbierto(null);
      if (e.key === 'ArrowRight') setIdx((i) => (i + 1) % total);
      if (e.key === 'ArrowLeft') setIdx((i) => (i - 1 + total) % total);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [abierto, total]);

  return (
    <div className="works">
      <Suspense fallback={null}><Volver /></Suspense>

      {proyectos.length === 0 ? (
        <p className="works-empty">{t.trabajos.empty}</p>
      ) : (
        <>
          <div className="works-field">
            {piezas.map((it, i) => (
              <button
                key={it.src}
                type="button"
                className={'wk' + (hover !== null && hover !== i ? ' dim' : '')}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                onClick={() => setAbierto(it.pi)}
                aria-label={proyectos[it.pi].titulo}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.src} alt="" loading="lazy" />
                <span className="wk-n">{String(i + 1).padStart(2, '0')}.</span>
              </button>
            ))}
          </div>

          <div className="works-epi" aria-live="polite">
            {ver && (
              <>
                <p className="works-epi-n">({String(hover + 1).padStart(2, '0')}.)</p>
                <p className="works-meta">{ver.cliente || ver.titulo}</p>
                <p className="works-meta">{servicioDe(ver)}</p>
                {textoDe(ver) && <p className="works-epi-desc">{textoDe(ver)}</p>}
              </>
            )}
          </div>

          {abrirP && (
            <div className="works-open" onClick={(e) => e.target === e.currentTarget && setAbierto(null)} role="dialog" aria-modal="true" aria-label={abrirP.titulo}>
              <button type="button" className="works-close" onClick={() => setAbierto(null)}>{lang === 'es' ? 'Cerrar' : 'Close'}</button>
              <div className="works-center-open">
                <p className="works-meta">[{String(abierto + 1).padStart(2, '0')}] {abrirP.titulo}</p>
                <p className="works-meta">{[abrirP.cliente !== abrirP.titulo ? abrirP.cliente : null, servicioDe(abrirP)].filter(Boolean).join(' · ')}</p>
                {textoDe(abrirP) && <p className="works-desc">{textoDe(abrirP)}</p>}
                <button type="button" className="works-slide" onClick={() => setIdx((idx + 1) % total)} aria-label={lang === 'es' ? 'Siguiente imagen' : 'Next image'}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={slides[idx % total]} alt={abrirP.titulo || ''} />
                  {total > 1 && <span className="works-count">{String((idx % total) + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>}
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
