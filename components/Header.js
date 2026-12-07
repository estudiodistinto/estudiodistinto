'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/lib/lang';

const links = [
  { href: '/quienes-somos', key: 'quienes' },
  { href: '/servicios', key: 'servicios' },
  { href: '/trabajos', key: 'trabajos' },
  { href: '/clientes', key: 'clientes' },
  { href: '/contacto', key: 'contacto' },
];

export default function Header() {
  const { lang, setLang, t } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Se cierra con Esc, al hacer clic afuera o al cambiar de página.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  return (
    <>
      <header className="header">
        <Link
          href="/"
          className="logo"
          aria-label="Estudio Distinto"
          style={pathname === '/' ? { visibility: 'hidden' } : undefined}
          tabIndex={pathname === '/' ? -1 : undefined}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Estudio Distinto" />
        </Link>

        <div className="menu" ref={ref}>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu-list"
            onClick={() => setOpen(!open)}
          >
            {open ? t.nav.cerrar : t.nav.menu}
          </button>
          <nav id="menu-list" className={'fan' + (open ? ' open' : '')} aria-label="Principal">
            {links.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                style={{ '--i': i }}
                className={pathname === l.href ? 'current' : undefined}
                aria-current={pathname === l.href ? 'page' : undefined}
                tabIndex={open ? undefined : -1}
              >
                {t.nav[l.key]}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <div className="lang" role="group" aria-label="Idioma / Language">
        <button aria-pressed={lang === 'es'} onClick={() => setLang('es')}>ES</button>
        <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
      </div>
    </>
  );
}
