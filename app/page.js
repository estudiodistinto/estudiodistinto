'use client';
import LogoAnimado from '@/components/LogoAnimado';
// Landing: el logo se escribe solo, como con pluma, y la frase va abajo.
export default function Home() {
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
          <LogoAnimado />
        </button>
      </div>
      <p className="slogan">Yo veo el futuro, y es distinto.</p>
    </section>
  );
}
