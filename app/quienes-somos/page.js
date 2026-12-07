'use client';
import { useLang } from '@/lib/lang';

export default function QuienesSomos() {
  const { t } = useLang();
  return (
    <>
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
      </section>
    </>
  );
}
