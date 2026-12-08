'use client';
import { useLang } from '@/lib/lang';
// Landing: el logo se escribe solo, como con pluma, y la frase va abajo.
export default function Home() {
  const { t } = useLang();
  return (
    <section className="hero">
      <span className="home-azul" hidden />
      <div className="hero-logo">
        <button
          type="button"
          className="hero-logo-btn"
          data-menu-toggle
          aria-label="Menú"
          onClick={() => window.dispatchEvent(new Event('ed:toggle-menu'))}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Estudio Distinto" />
        </button>
      </div>
      <p className="descriptor">{t.descriptor}</p>
      <p className="slogan">{t.slogan}</p>
    </section>
  );
}
