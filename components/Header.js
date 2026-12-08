'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/lib/lang';

const links = [
  { href: '/quienes-somos', key: 'quienes' },
  { href: '/servicios', key: 'servicios' },
  { href: '/proyectos', key: 'trabajos' },
  { href: '/contacto', key: 'contacto' },
];

export default function Header() {
  const { lang, setLang, t } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const desdeLogo = useRef(false); // abierto desde el logo de la home: queda abierto hasta volver a clickear

  // Se cierra con Esc, al hacer clic afuera o al cambiar de página.
  useEffect(() => setOpen(false), [pathname]);
  // El logo de la home abre y cierra el mismo menú.
  useEffect(() => {
    const toggle = () => setOpen((o) => { desdeLogo.current = !o; return !o; });
    window.addEventListener('ed:toggle-menu', toggle);
    return () => window.removeEventListener('ed:toggle-menu', toggle);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onClick = (e) => !desdeLogo.current && ref.current && !ref.current.contains(e.target) && !(e.target.closest && e.target.closest('[data-menu-toggle]')) && setOpen(false);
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

        <div className="header-right">
        <div className="menu" ref={ref}>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu-list"
            onClick={() => { desdeLogo.current = false; setOpen(!open); }}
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
        <a className="ig-link" href="mailto:hola@estudiodistinto.com" aria-label="hola@estudiodistinto.com">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3.5 6.5 12 13l8.5-6.5" />
          </svg>
        </a>
        <a
          className="ig-link"
          href="https://instagram.com/estudio.distinto"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4.2" />
            <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
          </svg>
        </a>
        </div>
      </header>

      <div className="lang" role="group" aria-label="Idioma / Language">
        <button aria-pressed={lang === 'es'} onClick={() => setLang('es')}>ES</button>
        <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
      </div>
    </>
  );
}
