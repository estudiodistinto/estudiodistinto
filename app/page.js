'use client';
import Link from 'next/link';
import { useLang } from '@/lib/lang';
import Logos from '@/components/Logos';

export default function Home() {
  const { t } = useLang();
  return (
    <>
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="Estudio Distinto" />
        <p className="body muted">{t.hero.tagline}</p>
      </section>

      <section className="block">
        <div className="split">
          <h1 className="title">{t.quienes.title}</h1>
          <p className="body">{t.quienes.body}</p>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <p className="lead" style={{ maxWidth: 1100 }}>{t.fundadoras.intro}</p>
        <div className="founders">
          {['milena', 'shirly'].map((k) => (
            <div className="founder" key={k}>
              <div className="photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/fundadoras/${k}.jpg`} alt={t.fundadoras[k].name} />
              </div>
              <h3>{t.fundadoras[k].name}. {t.fundadoras[k].role}</h3>
              <p className="body muted">{t.fundadoras[k].text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="block" style={{ borderTop: '1px solid var(--line)' }}>
        <h2 className="title" style={{ maxWidth: 900 }}>{t.afinidad.title}</h2>
        <p className="lead" style={{ maxWidth: 1100, marginTop: 32 }}>{t.afinidad.lead}</p>
        <p className="body muted" style={{ marginTop: 20 }}>{t.afinidad.list}</p>
        <p className="label" style={{ marginTop: 64 }}>{t.afinidad.clientes}</p>
        <Logos />
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <Link href="/trabajos" className="lead" style={{ borderBottom: '1px solid var(--ink)' }}>
          {t.nav.trabajos} →
        </Link>
      </section>
    </>
  );
}
