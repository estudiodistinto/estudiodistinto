'use client';
import { useState } from 'react';
import { useLang } from '@/lib/lang';

const personas = ['milena', 'shirly'];

export default function QuienesSomos() {
  const { t } = useLang();
  const [activa, setActiva] = useState(null);

  return (
    <section className="about" onMouseLeave={() => setActiva(null)}>
      <div className="intro">
        <p className="body">{t.quienes.title}</p>
        <p className="body muted">{t.quienes.body}</p>
        <p className="body" style={{ marginTop: 20 }}>{t.fundadoras.intro}</p>
      </div>

      <div className="group">
        <span className="label">{t.fundadoras.label}</span>
        {personas.map((k) => (
          <button
            key={k}
            type="button"
            className={'person' + (activa === k ? ' on' : '')}
            onMouseEnter={() => setActiva(k)}
            onFocus={() => setActiva(k)}
            onBlur={() => setActiva(null)}
            onClick={() => setActiva(activa === k ? null : k)}
          >
            <strong>{t.fundadoras[k].name}</strong> — {t.fundadoras[k].role}. {t.fundadoras[k].text}
          </button>
        ))}
      </div>

      {personas.map((k) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={k}
          className={'person-photo' + (activa === k ? ' on' : '')}
          src={`/fundadoras/${k}.jpg`}
          alt={t.fundadoras[k].name}
        />
      ))}
    </section>
  );
}
