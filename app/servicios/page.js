'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/lib/lang';

// Lista centrada: al pasar el mouse sobre un servicio los demás se atenúan y abajo
// aparece lo que incluye. Al hacer clic lleva a Trabajos.
// Varios trazos distintos para que no parezcan sellados: cada servicio usa uno, con su propio tamaño e inclinación.
const TRAZOS = [
  'M8 22 C 6 8, 40 3, 62 4 C 88 5, 99 14, 96 24 C 93 35, 60 38, 34 36 C 14 34, 3 28, 7 17 C 9 11, 16 8, 24 7',
  'M12 28 C 2 14, 30 2, 58 3 C 84 4, 98 12, 95 22 C 92 33, 64 37, 38 35 C 18 34, 8 30, 10 22 C 12 14, 22 9, 36 8 C 48 7, 60 8, 70 10',
  'M4 20 C 8 6, 46 2, 70 6 C 94 10, 100 22, 90 30 C 78 38, 40 37, 20 33 C 6 30, 2 22, 8 14',
  'M10 14 C 22 4, 56 1, 80 7 C 98 12, 99 26, 82 33 C 62 40, 28 38, 12 30 C 2 24, 4 16, 14 11 C 22 8, 34 7, 46 7',
  'M6 24 C 4 12, 28 4, 54 4 C 80 4, 97 10, 97 21 C 97 32, 72 38, 46 37 C 22 36, 7 32, 5 22 C 4 16, 10 11, 20 9 C 30 7, 42 7, 52 8',
];
const variante = (i) => ({
  d: TRAZOS[(i * 3 + 1) % TRAZOS.length],
  ex: 10 + ((i * 7) % 5) * 6, // cuánto sobresale a los costados (px)
  ey: [2, 5, 1, 4, 3][(i * 2) % 5],
  rot: [-2.2, 1.4, -0.6, 2.4, -1.5, 0.8][i % 6],
  w: [1, 1.2, 0.9, 1.3, 1.05][(i * 4) % 5],
  dur: 0.9 + ((i * 3) % 4) * 0.18,
});

export default function Servicios() {
  const { t } = useLang();
  const [activo, setActivo] = useState(null);
  const items = t.servicios.items;

  // Al entrar, la birome circula enseguida "Consultoría de marca" (en cualquier dispositivo) para que se entienda que es dinámico.
  // Después recorre los servicios uno por uno, sola. En compu, apenas movés el mouse queda a tu mando (hover).
  const interactuo = useRef(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tactil = window.matchMedia('(hover: none)').matches;
    const n = items.length;
    setActivo(0);
    let id;
    const avanzar = () => {
      // en compu, apenas movés el mouse la birome te cede el control
      if (!tactil && interactuo.current) { clearInterval(id); return; }
      setActivo((a) => ((a ?? -1) + 1) % n);
    };
    const primero = setTimeout(() => {
      avanzar();
      id = setInterval(avanzar, 3300);
    }, 1700);
    return () => { clearTimeout(primero); clearInterval(id); };
  }, [items.length]);

  return (
    <section className="svcpage" onMouseLeave={() => { if (!window.matchMedia('(hover: none)').matches) setActivo(null); }}>
      <ul className="svclist">
        {items.map((s, i) => {
          const v = variante(i);
          return (
          <li key={s.n} className="svcitem">
            <Link
              href="/proyectos?from=servicios"
              className={activo === null ? '' : activo === i ? 'on' : 'off'}
              onMouseEnter={() => { interactuo.current = true; setActivo(i); }}
              onFocus={() => setActivo(i)}
              onBlur={() => { if (!window.matchMedia('(hover: none)').matches) setActivo(null); }}
            >
              {s.n}
            </Link>
            {/* trazo azul a mano, como los del logo */}
            <svg
              className={'scribble' + (activo === i ? ' on' : '')}
              viewBox="0 0 100 40"
              preserveAspectRatio="none"
              aria-hidden="true"
              style={{ left: -v.ex, right: -v.ex, width: `calc(100% + ${v.ex * 2}px)`, top: -v.ey, bottom: -v.ey, height: `calc(100% + ${v.ey * 2}px)`, transform: `rotate(${v.rot}deg)`, '--w': v.w, '--dur': `${v.dur}s` }}
            >
              <path pathLength="1" d={v.d} />
            </svg>
          </li>
          );
        })}
      </ul>
      <p className="svc-desc" aria-live="polite">{activo !== null ? items[activo].d : ''}</p>
    </section>
  );
}
