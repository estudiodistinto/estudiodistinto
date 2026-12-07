'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useLang } from '@/lib/lang';

// Lista centrada: al pasar el mouse sobre un servicio los demás se atenúan y abajo
// aparece lo que incluye. Al hacer clic lleva a Trabajos.
export default function Servicios() {
  const { t } = useLang();
  const [activo, setActivo] = useState(null);
  const items = t.servicios.items;

  return (
    <section className="svcpage" onMouseLeave={() => setActivo(null)}>
      <p className="label svc-title">{t.servicios.title}</p>
      <ul className="svclist">
        {items.map((s, i) => (
          <li key={s.n} className="svcitem">
            <Link
              href="/trabajos"
              className={activo === null ? '' : activo === i ? 'on' : 'off'}
              onMouseEnter={() => setActivo(i)}
              onFocus={() => setActivo(i)}
              onBlur={() => setActivo(null)}
            >
              {s.n}
            </Link>
            {/* trazo azul a mano, como los del logo */}
            <svg className={'scribble' + (activo === i ? ' on' : '')} viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1" d="M8 22 C 6 8, 40 3, 62 4 C 88 5, 99 14, 96 24 C 93 35, 60 38, 34 36 C 14 34, 3 28, 7 17 C 9 11, 16 8, 24 7" />
            </svg>
          </li>
        ))}
      </ul>
      <p className="svc-desc" aria-live="polite">{activo !== null ? items[activo].d : ''}</p>
    </section>
  );
}
