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
          <li key={s.n}>
            <Link
              href="/trabajos"
              className={activo === null ? '' : activo === i ? 'on' : 'off'}
              onMouseEnter={() => setActivo(i)}
              onFocus={() => setActivo(i)}
              onBlur={() => setActivo(null)}
            >
              {s.n}
            </Link>
          </li>
        ))}
      </ul>
      <p className="svc-desc" aria-live="polite">{activo !== null ? items[activo].d : ''}</p>
    </section>
  );
}
