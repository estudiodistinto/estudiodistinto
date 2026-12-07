'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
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

  return (
    <header className="header">
      <Link
        href="/"
        className="logo"
        aria-label="Estudio Distinto"
        onClick={() => setOpen(false)}
        style={pathname === '/' ? { visibility: 'hidden' } : undefined}
        tabIndex={pathname === '/' ? -1 : undefined}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="Estudio Distinto" />
      </Link>
      <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        {t.nav.menu}
      </button>
      <nav id="nav" className={'nav' + (open ? ' open' : '')} aria-label="Principal">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={pathname === l.href ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {t.nav[l.key]}
          </Link>
        ))}
        <div className="lang" role="group" aria-label="Idioma / Language">
          <button aria-pressed={lang === 'es'} onClick={() => setLang('es')}>ES</button>
          <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
        </div>
      </nav>
    </header>
  );
}
