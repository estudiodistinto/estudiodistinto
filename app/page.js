'use client';
import { useLang } from '@/lib/lang';

// Landing: logo en el centro y el slogan chico, abajo, separado del logo.
export default function Home() {
  const { t } = useLang();
  return (
    <section className="hero">
      <div className="hero-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="Estudio Distinto" />
      </div>
      <p className="slogan">{t.slogan}</p>
    </section>
  );
}
