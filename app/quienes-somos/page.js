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

      <div className="duo">
        {personas.map((k) => (
          <button
            key={k}
            type="button"
            className={'fig' + (activa === k ? ' on' : '')}
            onMouseEnter={() => setActiva(k)}
            onFocus={() => setActiva(k)}
            onBlur={() => setActiva(null)}
            onClick={() => setActiva(activa === k ? null : k)}
          >
            <span className="fig-text">
              <strong>{t.fundadoras[k].name}</strong>
              <span>{t.fundadoras[k].role}</span>
              <span>{t.fundadoras[k].text}</span>
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/fundadoras/${k}.jpg`} alt={t.fundadoras[k].name} />
          </button>
        ))}
      </div>
    </section>
  );
}
