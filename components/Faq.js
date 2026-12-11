'use client';
import { useRef, useState } from 'react';
import { useLang } from '@/lib/lang';

// Preguntas frecuentes: el título (con su flecha) abre y cierra toda la lista; cada pregunta despliega su respuesta.
export default function Faq() {
  const { t } = useLang();
  const [abierto, setAbierto] = useState(false);
  const [abiertas, setAbiertas] = useState([]);
  const ref = useRef(null);
  const toggle = (i) => setAbiertas((a) => (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]));
  const toggleTodo = () => {
    const abrir = !abierto;
    setAbierto(abrir);
    if (abrir) setTimeout(() => ref.current && ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };

  return (
    <section className={'faq' + (abierto ? ' open' : '')} ref={ref} aria-labelledby="faq-titulo">
      <h2 id="faq-titulo" className="faq-title">
        <button type="button" className="faq-toggle" aria-expanded={abierto} aria-controls="faq-cuerpo" onClick={toggleTodo}>
          <span>{t.contacto.faq.titulo}</span>
          <svg className="faq-arrow" width="22" height="12" viewBox="0 0 22 12" aria-hidden="true">
            <polyline points="1,1 11,11 21,1" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>
      </h2>
      <div className="faq-body" id="faq-cuerpo" inert={!abierto}>
        <div>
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
        </div>
      </div>
    </section>
  );
}
