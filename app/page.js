'use client';
import { useLang } from '@/lib/lang';

// Landing: el logo se escribe solo, como con pluma, y la frase va abajo.
export default function Home() {
  const { t } = useLang();
  return (
    <section className="hero">
      <div className="hero-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-anim.svg" alt="Estudio Distinto" />
      </div>
      <p className="slogan">{t.slogan}</p>
    </section>
  );
}
