'use client';
import { useRef, useState } from 'react';
import { useLang } from '@/lib/lang';

const personas = ['milena', 'shirly'];

export default function ElEstudio() {
  const { t } = useLang();
  const [activa, setActiva] = useState(null);
  const [visto, setVisto] = useState(false);
  const tipo = useRef('mouse');

  return (
    <div className="estudio">
      <section className="manifiesto">
        <div className="manif">
          {t.quienes.manifiesto.split('\n\n').map((par, i) => (
            <p key={i} className="body par">{par}</p>
          ))}
        </div>
      </section>

      <section className="about" onPointerLeave={(e) => e.pointerType === 'mouse' && setActiva(null)}>
        <div className="duo">
          {personas.map((k) => (
            <button
              key={k}
              type="button"
              className={'fig' + (activa === k ? ' on' : '')}
              onPointerDown={(e) => { tipo.current = e.pointerType; }}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') { setActiva(k); setVisto(true); } }}
              onFocus={(e) => e.currentTarget.matches(':focus-visible') && setActiva(k)}
              onBlur={() => setActiva(null)}
              onClick={() => { if (tipo.current !== 'mouse') { setActiva(activa === k ? null : k); setVisto(true); } }}
            >
              <span className="fig-text">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={`firma ${k}`} src={`/fundadoras/firma-${k}.png`} alt={t.fundadoras[k].name} />
                <span>{t.fundadoras[k].role}</span>
                <span>{t.fundadoras[k].text}</span>
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/fundadoras/${k}.jpg`} alt={t.fundadoras[k].name} />
            </button>
          ))}
          {!visto && <p className="fig-hint"><span className="h-touch">{t.fundadoras.hint}</span><span className="h-mouse">{t.fundadoras.hintMouse}</span></p>}
        </div>
      </section>

      <section className="cierre">
        <div className="manif">
          {t.quienes.body.split('\n\n').map((par, i) => (
            <p key={i} className="body muted par">{par}</p>
          ))}
        </div>
      </section>
    </div>
  );
}
