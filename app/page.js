'use client';
import { useLang } from '@/lib/lang';

// Landing: el logo fijo en el centro y la frase chica, abajo.
export default function Home() {
  const { t, lang } = useLang();
  return (
    <section className="hero">
      <div className="hero-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="Estudio Distinto" />
      </div>
      <div className="slogan" role="img" aria-label={t.slogan}>
        {lang === 'es' ? (
          <span className="phrase" style={{ '--m': 'url(/slogan.png)' }} />
        ) : (
          <span className="phrase-text">{t.slogan}</span>
        )}
      </div>
    </section>
  );
}
