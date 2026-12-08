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

// portada fija; con el mouse encima pasan las demás imágenes del proyecto (en pantallas táctiles pasan solas)
function Rotador({ srcs }) {
  const [i, setI] = useState(0);
  const [activo, setActivo] = useState(false);
  useEffect(() => {
    const tactil = window.matchMedia && window.matchMedia('(hover: none)').matches;
    if (!activo && !tactil) { setI(0); return; }
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setI((n) => (n + 1) % srcs.length), activo ? 900 : 1800);
    return () => clearInterval(timer);
  }, [activo, srcs.length]);
  useEffect(() => { srcs.slice(1).forEach((s) => { const im = new Image(); im.src = s; }); }, [srcs]);
  return (
    <span className="wk-rot" onMouseEnter={() => { setActivo(true); setI((n) => (n + 1) % srcs.length); }} onMouseLeave={() => setActivo(false)}>
      {srcs.map((s, k) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={s} src={s} alt="" loading={k ? 'lazy' : undefined} className={k === i ? 'on' : ''} />
      ))}
    </span>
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
        // agrupado: el proyecto ocupa una sola pieza; la primera imagen es la portada y el resto pasa con el hover
        if (p.agrupado) return imgs.length ? [{ src: imgs[0], pi, k: 0, grupo: imgs }] : [];
        return imgs.map((src, k) => ({ src, pi, k }));
      }).sort((a, b) => a.k - b.k || a.pi - b.pi), // se alternan los proyectos para que se mezclen
    [proyectos]
  );
  // las verticales van de a pares: una apaisada nunca deja una vertical sola en su fila (en celular, dos columnas)
  const pareo = (lista) => {
    const out = [], espera = [];
    let n = 0;
    for (const it of lista) {
      if (esApaisada(it.src)) { if (n % 2) espera.push(it); else out.push(it); continue; }
      out.push(it); n++;
      if (n % 2 === 0) while (espera.length) out.push(espera.shift());
    }
    return out.concat(espera);
  };
  // posiciones fijas (columna `posiciones` de cada proyecto: { "/proyectos/archivo.jpg": 11 }) para ubicar a mano una pieza en la grilla
  const fijadas = useMemo(() => {
    const pos = {};
    proyectos.forEach((p) => { if (p.posiciones && typeof p.posiciones === 'object') Object.assign(pos, p.posiciones); });
    const base = pareo(piezas);
    const libres = base.filter((it) => !pos[it.src]);
    const fijas = base.filter((it) => pos[it.src]).sort((a, b) => pos[a.src] - pos[b.src]);
    for (const it of fijas) libres.splice(Math.min(pos[it.src] - 1, libres.length), 0, it);
    return libres;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [piezas, proyectos]);
  // en celular se vuelve a armar de a pares por si una posición fija dejó una vertical sola
  const [celular, setCelular] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width:700px)');
    const f = () => setCelular(mq.matches);
    f(); mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);
  const orden = useMemo(() => (celular ? pareo(fijadas) : fijadas), [fijadas, celular]);

  const tituloDe = (p) => (lang === 'es' ? p.titulo : p.titulo_en || p.titulo);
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
                aria-label={tituloDe(proyectos[it.pi])}
              >
                {esVideo(it.src) ? (
                  <video src={it.src} autoPlay muted loop playsInline preload="auto" onEnded={(e) => { const v = e.currentTarget; v.currentTime = 0; v.play().catch(() => {}); }} />
                ) : it.grupo && it.grupo.length > 1 ? (
                  <Rotador srcs={it.grupo} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.src} alt="" loading="lazy" />
                )}
                <span className="wk-n">{String(i + 1).padStart(2, '0')}.</span>
                <span className="wk-cap">
                  <span>({String(i + 1).padStart(2, '0')}.)</span>
                  <span>{proyectos[it.pi].cliente || tituloDe(proyectos[it.pi])}</span>
                  <span>{servicioDe(proyectos[it.pi])}</span>
                </span>
              </button>
            ))}
          </div>

                    {abrirP && (
            <div className="works-open" onClick={(e) => e.target === e.currentTarget && setAbierto(null)} role="dialog" aria-modal="true" aria-label={tituloDe(abrirP)}>
              <button type="button" className="works-close" onClick={() => setAbierto(null)}>{lang === 'es' ? 'Cerrar' : 'Close'}</button>
              <div className="works-center-open">
                <p className="works-meta">[{String(abierto + 1).padStart(2, '0')}] {tituloDe(abrirP)}</p>
                <p className="works-meta">{[abrirP.cliente && abrirP.cliente !== abrirP.titulo ? abrirP.cliente : null, servicioDe(abrirP)].filter(Boolean).join(' · ')}</p>
                {textoDe(abrirP) && <p className="works-desc">{textoDe(abrirP)}</p>}
                <button type="button" className="works-slide" onClick={() => setIdx((idx + 1) % total)} aria-label={lang === 'es' ? 'Siguiente imagen' : 'Next image'}>
                  {esVideo(slides[idx % total]) ? (
                    <video key={slides[idx % total]} src={slides[idx % total]} autoPlay muted loop playsInline onEnded={(e) => { const v = e.currentTarget; v.currentTime = 0; v.play().catch(() => {}); }} />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={slides[idx % total]} alt={tituloDe(abrirP) || ''} />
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
