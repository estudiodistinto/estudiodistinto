'use client';
import { Suspense, useEffect, useMemo, useState } from 'react';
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

// Posiciones "sueltas" pero siempre iguales (sin azar real, para que servidor y navegador coincidan).
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function disponer(n) {
  const r = rng(20241207);
  const cols = n <= 6 ? 4 : Math.ceil(Math.sqrt(n * 2.4));
  const rows = n <= 9 ? 3 : Math.ceil((n * 2.2) / cols);
  const celdas = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const cx = (x + 0.5) / cols;
      const cy = (y + 0.5) / rows;
      if (cx > 0.3 && cx < 0.7 && cy > 0.34 && cy < 0.66) continue; // el centro queda libre para el texto
      celdas.push({ x, y });
    }
  }
  for (let i = celdas.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [celdas[i], celdas[j]] = [celdas[j], celdas[i]];
  }
  const hmax = Math.min(30, 68 / rows); // alto máximo (vh): baja cuando hay más filas
  return Array.from({ length: n }, (_, i) => {
    const c = celdas[i % celdas.length];
    return {
      fx: (c.x + 0.05 + 0.7 * r()) / cols, // 0..1 dentro del espacio libre
      fy: (c.y + 0.05 + 0.6 * r()) / rows,
      h: hmax * (0.78 + 0.22 * r()), // alto en vh
      d: 7 + 8 * r(), // duración de la deriva (s)
      de: -10 * r(), // desfase
    };
  });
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
      }),
    [proyectos]
  );
  const pos = useMemo(() => disponer(piezas.length), [piezas.length]);

  const servicioDe = (p) => (lang === 'es' ? p.servicio : p.servicio_en || p.servicio);
  const textoDe = (p) => (lang === 'es' ? p.descripcion_es : p.descripcion_en) || "";
  const ver = hover !== null ? proyectos[hover] : null;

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
                className={'wk' + (hover === it.pi ? ' on' : '')}
                style={{ left: `calc((100% - var(--h) / 1.414) * ${pos[i].fx})`, top: `calc((100% - var(--h) - 16px) * ${pos[i].fy})`, '--h': pos[i].h + 'vh', '--ox': pos[i].fx < 0.3 ? '0%' : pos[i].fx > 0.7 ? '100%' : '50%', '--oy': pos[i].fy < 0.34 ? '0%' : pos[i].fy > 0.66 ? '100%' : '50%', '--d': pos[i].d + 's', '--de': pos[i].de + 's' }}
                onMouseEnter={() => setHover(it.pi)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(it.pi)}
                onBlur={() => setHover(null)}
                onClick={() => setAbierto(it.pi)}
                aria-label={proyectos[it.pi].titulo}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>

          <div className="works-epi" aria-live="polite">
            {ver && (
              <>
                <p className="works-meta">{[ver.cliente || ver.titulo, servicioDe(ver)].filter(Boolean).join(' · ')}</p>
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
