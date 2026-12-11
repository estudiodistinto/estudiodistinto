'use client';
import { useState } from 'react';
import { useLang } from '@/lib/lang';

// Preguntas frecuentes: una lista centrada, sin líneas; cada pregunta despliega su respuesta.
export default function Faq() {
  const { t } = useLang();
  const [abiertas, setAbiertas] = useState([]);
  const toggle = (i) => setAbiertas((a) => (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]));

  return (
    <section className="faq" aria-labelledby="faq-titulo">
      <h2 id="faq-titulo" className="faq-title">{t.contacto.faq.titulo}</h2>
      <ul className="faq-list">
        {t.contacto.faq.items.map((it, i) => {
          const abierta = abiertas.includes(i);
          return (
            <li key={i} className={'faq-item' + (abierta ? ' open' : '')}>
              <button type="button" className="faq-q" aria-expanded={abierta} aria-controls={`faq-a-${i}`} onClick={() => toggle(i)}>
                <span>{it.q}</span>
                <span className="faq-mark" aria-hidden="true" />
              </button>
              <div className="faq-a" id={`faq-a-${i}`} role="region">
                <div><p>{it.a}</p></div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
