'use client';
import { useLang } from '@/lib/lang';

export default function Servicios() {
  const { t } = useLang();
  return (
    <>
      <section className="block">
        <p className="label">{t.servicios.title}</p>
        <h1 className="title" style={{ maxWidth: 1000, marginTop: 20 }}>{t.servicios.lead}</h1>
        <ul className="svc" style={{ marginTop: 64 }}>
          {t.servicios.items.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="split">
          <h2 className="title">{t.proceso.title}</h2>
          <div className="steps">
            {t.proceso.steps.map((s) => (
              <div className="step" key={s.t}>
                <h3>{s.t}</h3>
                <p className="body muted">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
