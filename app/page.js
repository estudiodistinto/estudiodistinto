'use client';
import { useLang } from '@/lib/lang';

// Landing: el logo y la frase se alternan para siempre, en el mismo lugar.
export default function Home() {
  const { t, lang } = useLang();
  return (
    <section className="hero">
      <div className="alt" role="img" aria-label={`Estudio Distinto. ${t.slogan}`}>
        <div className="alt-a">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" />
        </div>
        <div className="alt-b">
          {lang === 'es' ? (
            <span className="phrase" style={{ '--m': 'url(/slogan.png)' }} />
          ) : (
            <span className="phrase-text">{t.slogan}</span>
          )}
        </div>
      </div>
    </section>
  );
}
