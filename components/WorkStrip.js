'use client';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useLang } from '@/lib/lang';
import { textoDe } from '@/lib/textos-prueba';

// Vista de prueba de Proyectos:
// · arriba, una tira fija de miniaturas que se recorre con flechas;
// · en su estado inicial la tira muestra una portada por proyecto (todos distintos);
//   al avanzar aparecen las otras imágenes de cada proyecto;
// · al elegir una, la imagen crece desde su miniatura, aparece la ficha del proyecto
//   y abajo se puede scrollear por el resto de sus imágenes.

const esVideo = (src) => /\.(mp4|webm|mov)(\?|#|$)/i.test(src || '');

function Media({ src, className, thumb, onLoad, refEl }) {
  if (esVideo(src)) {
    return thumb ? (
      <video ref={refEl} className={className} src={`${src}#t=0.1`} muted playsInline preload="metadata" onLoadedMetadata={onLoad} />
    ) : (
      <video ref={refEl} className={className} src={src} muted playsInline autoPlay loop onLoadedMetadata={onLoad} />
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={refEl} className={className} src={src} alt="" loading={thumb ? 'lazy' : undefined} onLoad={onLoad} />;
}

function Flecha({ dir, onClick, disabled, label }) {
  return (
    <button type="button" className="ps-arrow" onClick={onClick} disabled={disabled} aria-label={label}>
      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
        {dir === 'prev' ? (
          <path d="M7.5 2.5 4 6l3.5 3.5M4 6h6" fill="none" stroke="currentColor" strokeWidth="1" />
        ) : (
          <path d="M4.5 2.5 8 6 4.5 9.5M8 6H2" fill="none" stroke="currentColor" strokeWidth="1" />
        )}
      </svg>
    </button>
  );
}

export default function WorkStrip({ trabajos }) {
  const { lang } = useLang();
  const proyectos = trabajos || [];
  const tr = (es, en) => (lang === 'es' ? es : en);

  const imgsDe = (p) => (Array.isArray(p.imagenes) && p.imagenes.length ? p.imagenes : [p.imagen_url]).filter(Boolean);

  // ronda 1: una portada por proyecto; después, el resto de las imágenes de cada uno
  const tira = useMemo(() => {
    const listas = proyectos.map(imgsDe);
    const max = Math.max(0, ...listas.map((l) => l.length));
    // si dos proyectos tienen el mismo nombre (p. ej. dos de The Chemist Look), en la primera ronda va uno solo
    const vistos = new Set();
    const desfase = proyectos.map((p) => { const d = vistos.has(p.titulo) ? 1 : 0; vistos.add(p.titulo); return d; });
    const out = [];
    for (let k = 0; k < max + 1; k++) listas.forEach((l, pi) => { const j = k - desfase[pi]; if (j >= 0 && l[j]) out.push({ src: l[j], pi, k: j }); });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [proyectos]);

  const [sel, setSel] = useState(null); // índice en la tira
  const [ini, setIni] = useState(0); // primera miniatura visible
  const [geo, setGeo] = useState({ x: [], w: [], ancho: 0 }); // posición y ancho de cada miniatura
  const [heroH, setHeroH] = useState(0);
  const [abierto, setAbierto] = useState(false); // "Más info" desplegado
  const [cerrando, setCerrando] = useState(false);
  // proporción de cada imagen de la galería, para que las dos de cada fila tengan el mismo alto
  const [prop, setProp] = useState({});
  const medirProp = (src, el) => {
    const w = el.naturalWidth || el.videoWidth, h = el.naturalHeight || el.videoHeight;
    if (w && h) setProp((p) => (p[src] ? p : { ...p, [src]: w / h }));
  };
  const track = useRef(null);
  const thumbs = useRef([]);
  const hero = useRef(null);
  const origen = useRef(null);

  // medidas de la tira: posición de cada miniatura y ancho visible
  const medir = () => {
    const t = track.current;
    if (!t) return;
    const x = [], w = [];
    thumbs.current.slice(0, tira.length).forEach((el) => { x.push(el ? el.offsetLeft : 0); w.push(el ? el.offsetWidth : 0); });
    setGeo({ x, w, ancho: t.clientWidth });
  };
  useEffect(() => {
    medir();
    window.addEventListener('resize', medir);
    return () => window.removeEventListener('resize', medir);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tira.length]);

  // última miniatura que entra completa a partir de `ini`
  const base = geo.x[ini] || 0;
  let fin = ini;
  while (fin + 1 < tira.length && geo.w.length && geo.x[fin + 1] + geo.w[fin + 1] - base <= geo.ancho + 0.5) fin++;
  // el plano de la tira termina donde termina la última miniatura completa: lo que se corre más allá queda recortado por ese borde
  const recorte = geo.w.length ? Math.max(0, geo.ancho - (geo.x[fin] + geo.w[fin] - base)) : 0;
  const puedeAtras = ini > 0;
  const puedeAdelante = geo.w.length ? fin < tira.length - 1 : true;

  // las flechas corren la tira de a una miniatura
  const correr = (dir) => setIni((i) => Math.max(0, Math.min(tira.length - 1, i + dir)));
  // la imagen grande vuelve a su miniatura y se cierra el proyecto
  const cerrar = (despues) => {
    if (sel === null || cerrando) return;
    const h = hero.current;
    const th = thumbs.current[sel];
    const fin = () => { setCerrando(false); setSel(null); if (despues) despues(); };
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'instant' });
    if (!h || !th) return fin();
    const o = th.getBoundingClientRect();
    h.style.transform = 'none';
    const d = h.getBoundingClientRect();
    setCerrando(true);
    requestAnimationFrame(() => {
      h.style.transition = 'transform .4s cubic-bezier(.4,0,.2,1)';
      h.style.transformOrigin = 'top left';
      h.style.transform = `translate(${o.left - d.left}px, ${o.top - d.top}px) scale(${o.width / d.width}, ${o.height / d.height})`;
    });
    setTimeout(fin, 420);
  };
  const mover = (dir) => (sel !== null ? cerrar(() => correr(dir)) : correr(dir));

  const elegir = (i) => {
    if (cerrando) return;
    if (i === sel) return cerrar();
    const el = thumbs.current[i];
    origen.current = el ? el.getBoundingClientRect() : null;
    setAbierto(false);
    setSel(i);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // la imagen grande crece desde la miniatura elegida
  useLayoutEffect(() => {
    const h = hero.current;
    const o = origen.current;
    if (sel === null || !h || !o) return;
    const d = h.getBoundingClientRect();
    if (!d.width) return;
    h.style.transition = 'none';
    h.style.transformOrigin = 'top left';
    h.style.transform = `translate(${o.left - d.left}px, ${o.top - d.top}px) scale(${o.width / d.width}, ${o.height / d.height})`;
    requestAnimationFrame(() => {
      h.style.transition = 'transform .45s cubic-bezier(.2,.7,.2,1)';
      h.style.transform = 'none';
    });
    origen.current = null;
  }, [sel, heroH]);

  // alto de la imagen grande (sin la transformación de la animación), para ubicar la línea y la ficha
  useEffect(() => {
    const h = hero.current;
    if (!h || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => setHeroH(h.offsetHeight));
    ro.observe(h);
    return () => ro.disconnect();
  }, [sel]);

  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') document.querySelector('.ps-hero-img')?.click();
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  const it = sel !== null ? tira[sel] : null;
  const p = it ? proyectos[it.pi] : null;
  const imgs = p ? imgsDe(p) : [];
  const resto = it ? imgs.filter((s) => s !== it.src) : [];
  const tx = p ? textoDe(p.titulo) : null;
  const titulo = p ? (lang === 'es' ? p.titulo : p.titulo_en || p.titulo) : '';
  const servicio = p ? (lang === 'es' ? p.servicio : p.servicio_en || p.servicio) : '';

  return (
    <section className="ps">
      <div className="ps-strip">
        <Flecha dir="prev" onClick={() => mover(-1)} disabled={!puedeAtras} label={tr('Anteriores', 'Previous')} />
        <div className="ps-track" ref={track} style={{ clipPath: `inset(0 ${recorte}px 0 0)` }}>
          <div className="ps-rail" style={{ transform: `translateX(${-base}px)` }}>
          {tira.map((t, i) => (
            <button
              key={t.src + i}
              type="button"
              ref={(el) => (thumbs.current[i] = el)}
              className={`ps-thumb${sel === i ? ' on' : ''}${sel !== null && sel !== i ? ' dim' : ''}${i < ini || i > fin ? ' fuera' : ''}`}
              tabIndex={i < ini || i > fin ? -1 : 0}
              onClick={() => elegir(i)}
              aria-label={proyectos[t.pi].titulo}
            >
              <Media src={t.src} thumb onLoad={medir} />
            </button>
          ))}
          </div>
        </div>
        <Flecha dir="next" onClick={() => mover(1)} disabled={!puedeAdelante} label={tr('Siguientes', 'Next')} />
      </div>

      {!it && <p className="ps-hint">{tr('Elegí un proyecto', 'Choose a project')}</p>}

      {it && (
        <div className={`ps-open${cerrando ? ' cerrando' : ''}`} key={sel}>
          <div className="ps-hero" style={{ '--hh': `${heroH}px` }}>
            <div className="ps-side">
              <div className="ps-side-top">
                {tx.fotografia && <p className="ps-credit muted">© {tx.fotografia}</p>}
              </div>
              <div className="ps-side-bottom">
                <p className="ps-t">{titulo}</p>
                {p.cliente && p.cliente !== p.titulo && <p className="ps-c">{p.cliente}</p>}
                <p className="ps-s muted">{servicio}</p>
              </div>
            </div>
            <div className="ps-hero-img" onClick={() => cerrar()} role="button" tabIndex={0} aria-label={tr('Cerrar proyecto', 'Close project')} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && cerrar()}>
              <Media src={it.src} refEl={hero} onLoad={() => hero.current && setHeroH(hero.current.offsetHeight)} />
            </div>
            <div className="ps-side-r" />
          </div>

          <div className="ps-info">
            <dl className="ps-dl">
              <dt>{tr('Cliente', 'Client')}</dt>
              <dd>{p.cliente || p.titulo}</dd>
              <dt>{tr('Servicios', 'Services')}</dt>
              <dd>{servicio}</dd>
              <dt>{tr('Año', 'Year')}</dt>
              <dd>{tx.anio}</dd>
              <dt>{tr('Lugar', 'Location')}</dt>
              <dd>{tx.lugar[lang]}</dd>
              <dt>{tr('Equipo', 'Team')}</dt>
              <dd>{tx.equipo[lang]}</dd>
              {tx.fotografia && (
                <>
                  <dt>{tr('Fotografía', 'Photography')}</dt>
                  <dd>{tx.fotografia}</dd>
                </>
              )}
            </dl>
            <dl className="ps-dl ps-more">
              <dt>{tr('Más info', 'More info')}</dt>
              <dd>
                <p className={abierto ? '' : 'clamp'}>{tx.info[lang]}</p>
                <button type="button" className="ps-mas" onClick={() => setAbierto((v) => !v)}>
                  {abierto ? tr('[ menos ]', '[ less ]') : '[ … ]'}
                </button>
              </dd>
            </dl>
          </div>

          {resto.length > 0 && (
            <div className="ps-gallery">
              <p className="ps-scroll muted">{tr('Más imágenes del proyecto', 'More from this project')} ↓</p>
              <div className="ps-grid">
                {Array.from({ length: Math.ceil(resto.length / 2) }, (_, f) => resto.slice(f * 2, f * 2 + 2)).map((fila) => (
                  <div key={fila[0]} className={`ps-row${fila.length === 1 ? ' solo' : ''}`}>
                    {fila.map((s) => (
                      <figure key={s} style={fila.length > 1 ? { flex: `${prop[s] || 1} 1 0%` } : undefined}>
                        <Media src={s} onLoad={(e) => medirProp(s, e.currentTarget)} />
                      </figure>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
