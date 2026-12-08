'use client';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useLang } from '@/lib/lang';

const esApaisada = (src) => /-h\.(jpe?g|png|webp|mp4|webm|mov)$/i.test(src || ''); // imágenes horizontales: ocupan dos columnas
const esVideo = (src) => /\.(mp4|webm|mov)(\?|#|$)/i.test(src || '');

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
  // las verticales van de a pares: una apaisada nunca deja una vertical sola en su fila (en celular, dos columnas)
  const orden = useMemo(() => {
    const out = [], espera = [];
    let n = 0;
    for (const it of piezas) {
      if (esApaisada(it.src)) { if (n % 2) espera.push(it); else out.push(it); continue; }
      out.push(it); n++;
      if (n % 2 === 0) while (espera.length) out.push(espera.shift());
    }
    return out.concat(espera);
  }, [piezas]);

  const servicioDe = (p) => (lang === 'es' ? p.servicio : p.servicio_en || p.servicio);
  const textoDe = (p) => (lang === 'es' ? p.descripcion_es : p.descripcion_en) || "";
  
  const abrirP = abierto !== null ? proyectos[abierto] : null;
  const slides = abrirP ? (Array.isArray(abrirP.imagenes) && abrirP.imagenes.length ? abrirP.imagenes : [abrirP.imagen_url]).filter(Boolean) : [];
  const total = slides.length;

  useEffect(() => {
    // en pantallas táctiles no hay hover: los videos de la grilla se reproducen solos, sin sonido
    if (typeof window === 'undefined' || !window.matchMedia('(hover: none)').matches) return;
    document.querySelectorAll('.wk video').forEach((v) => v.play().catch(() => {}));
  }, [piezas]);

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
            {orden.map((it, i) => (
              <button
                key={it.src}
                type="button"
                className={'wk' + (esApaisada(it.src) ? ' wk-h' : '')}
                onClick={() => setAbierto(it.pi)}
                onMouseEnter={(e) => { const v = e.currentTarget.querySelector('video'); if (v) v.play().catch(() => {}); }}
                onMouseLeave={(e) => { const v = e.currentTarget.querySelector('video'); if (v) { v.pause(); v.currentTime = 0.1; } }}
                aria-label={proyectos[it.pi].titulo}
              >
                {esVideo(it.src) ? (
                  <video src={it.src + '#t=0.1'} muted loop playsInline preload="metadata" data-touch-autoplay="" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.src} alt="" loading="lazy" />
                )}
                <span className="wk-n">{String(i + 1).padStart(2, '0')}.</span>
                <span className="wk-cap">
                  <span>({String(i + 1).padStart(2, '0')}.)</span>
                  <span>{proyectos[it.pi].cliente || proyectos[it.pi].titulo}</span>
                  <span>{servicioDe(proyectos[it.pi])}</span>
                  {textoDe(proyectos[it.pi]) && <span className="wk-cap-d">{textoDe(proyectos[it.pi])}</span>}
                </span>
              </button>
            ))}
          </div>

                    {abrirP && (
            <div className="works-open" onClick={(e) => e.target === e.currentTarget && setAbierto(null)} role="dialog" aria-modal="true" aria-label={abrirP.titulo}>
              <button type="button" className="works-close" onClick={() => setAbierto(null)}>{lang === 'es' ? 'Cerrar' : 'Close'}</button>
              <div className="works-center-open">
                <p className="works-meta">[{String(abierto + 1).padStart(2, '0')}] {abrirP.titulo}</p>
                <p className="works-meta">{[abrirP.cliente !== abrirP.titulo ? abrirP.cliente : null, servicioDe(abrirP)].filter(Boolean).join(' · ')}</p>
                {textoDe(abrirP) && <p className="works-desc">{textoDe(abrirP)}</p>}
                <button type="button" className="works-slide" onClick={() => setIdx((idx + 1) % total)} aria-label={lang === 'es' ? 'Siguiente imagen' : 'Next image'}>
                  {esVideo(slides[idx % total]) ? (
                    <video key={slides[idx % total]} src={slides[idx % total]} autoPlay muted loop playsInline />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={slides[idx % total]} alt={abrirP.titulo || ''} />
                  )}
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
