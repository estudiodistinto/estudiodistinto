'use client';
import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/lib/lang';
import { contacto } from '@/lib/i18n';
import Logos from '@/components/Logos';
import Faq from '@/components/Faq';
import ScrollCue from '@/components/ScrollCue';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Formulario "conversación": una frase por paso, se va completando de a una.
export default function Contacto() {
  const { t } = useLang();
  const pasos = t.contacto.pasos;
  const opcionesServicio = [...t.servicios.items.map((i) => i.n), t.contacto.pasos[3].otros];
  const [valores, setValores] = useState({ servicio: [], otros: '' });
  const [paso, setPaso] = useState(0);
  const [error, setError] = useState('');
  const [estado, setEstado] = useState('idle'); // idle | sending | ok | error
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, [paso]);

  const set = (k, v) => setValores((x) => ({ ...x, [k]: v }));

  function textoServicio() {
    const otros = pasos[3].otros;
    return valores.servicio
      .map((s) => (s === otros && valores.otros.trim() ? `${otros}: ${valores.otros.trim()}` : s))
      .join(', ');
  }
  function valorDe(p) {
    if (p.k === 'servicio') return textoServicio();
    return (valores[p.k] || '').trim();
  }

  function avanzar(saltear = false) {
    const p = pasos[paso];
    const v = valorDe(p);
    setError('');
    if (!saltear && !p.opcional && !v) return;
    if (p.k === 'email' && !EMAIL_RE.test(v)) return setError(t.contacto.emailInvalido);
    if (p.k === 'servicio' && !valores.servicio.length) return;
    if (saltear) set(p.k, '');
    setPaso(paso + 1);
  }

  async function enviar() {
    const v = valorDe(pasos[5]);
    if (!v) return;
    setEstado('sending');
    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: valorDe(pasos[0]),
          email: valorDe(pasos[1]),
          marca: valorDe(pasos[2]),
          servicio: textoServicio(),
          plazo: valorDe(pasos[4]),
          mensaje: v,
          web: valores.web || '',
        }),
      });
      if (!res.ok) throw new Error('bad status');
      setEstado('ok');
    } catch {
      setEstado('error');
    }
  }

  const onKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      pasos[paso].area ? enviar() : avanzar();
    }
  };

  const abajo = (
    <>
      <div className="contact-clients">
        <Logos />
      </div>
      <Faq />
      <div className="direct">
        <a href={`mailto:${contacto.email}`}>{contacto.email}</a>
        <a href={contacto.instagramUrl} target="_blank" rel="noopener noreferrer">{contacto.instagram}</a>
      </div>
    </>
  );

  if (estado === 'ok') {
    return (
      <section className="contact">
        <span className="home-azul" hidden />
        <div className="convo-wrap">
          <p className="sentence">{t.contacto.ok}</p>
        <ScrollCue />
        </div>
        {abajo}
      </section>
    );
  }

  return (
    <section className="contact">
      <span className="home-azul" hidden />
      <div className="convo-wrap">
      <div className="convo">
        <p className="body contact-title">{t.contacto.titulo}</p>
        {pasos.slice(0, paso + 1).map((p, i) => {
          const activo = i === paso;
          const v = valorDe(p);
          if (!activo) {
            return (
              <button type="button" key={p.k} className="sentence done" onClick={() => setPaso(i)}>
                {p.pre} <span className="ans">{v || '—'}</span>
                {p.post || ''}
              </button>
            );
          }
          return (
            <div key={p.k} className="sentence active">
              <span>{p.pre} </span>

              {p.opciones && (
                <span className="chips">
                  {p.opciones.map((o, idx) => (
                    <button
                      type="button"
                      key={o}
                      className={'chip' + (idx % 2 === 1 ? ' pill' : '') + (valores[p.k] === o ? ' on' : '')}
                      onClick={() => {
                        set(p.k, o);
                      }}
                    >
                      {o}
                    </button>
                  ))}
                </span>
              )}

              {p.k === 'servicio' && (
                <span className="chips">
                  {opcionesServicio.map((o, idx) => {
                    const on = valores.servicio.includes(o);
                    return (
                      <button
                        type="button"
                        key={o}
                        className={'chip' + (idx % 3 === 1 ? ' pill' : '') + (on ? ' on' : '')}
                        onClick={() =>
                          set('servicio', on ? valores.servicio.filter((x) => x !== o) : [...valores.servicio, o])
                        }
                      >
                        {o}
                      </button>
                    );
                  })}
                  {valores.servicio.includes(p.otros) && (
                    <input
                      autoFocus
                      className="fill"
                      value={valores.otros}
                                            maxLength={120}
                      onChange={(e) => set('otros', e.target.value)}
                      onKeyDown={onKey}
                      style={{ width: Math.max(14, valores.otros.length + 2) + 'ch' }}
                    />
                  )}
                </span>
              )}

              {!p.opciones && p.k !== 'servicio' && !p.area && (
                <input
                  ref={inputRef}
                  className="fill"
                  type={p.k === 'email' ? 'email' : 'text'}
                  value={valores[p.k] || ''}
                                    maxLength={200}
                  autoComplete={p.k === 'nombre' ? 'name' : p.k === 'email' ? 'email' : 'off'}
                  onChange={(e) => set(p.k, e.target.value)}
                  onKeyDown={onKey}
                  style={{ width: Math.max(14, (valores[p.k] || '').length + 2) + 'ch' }}
                />
              )}
              {p.area && (
                <textarea
                  ref={inputRef}
                  className="fill area"
                  value={valores[p.k] || ''}
                                    maxLength={4000}
                  rows={3}
                  onChange={(e) => set(p.k, e.target.value)}
                  onKeyDown={onKey}
                />
              )}
              {p.post && !p.area && !p.opciones && p.k !== 'servicio' ? <span>{p.post}</span> : null}

              <div className="actions">
                {p.area ? (
                  <button type="button" className="go" onClick={enviar} disabled={estado === 'sending' || !valorDe(p)}>
                    {estado === 'sending' ? t.contacto.enviando : t.contacto.enviar} ↗
                  </button>
                ) : (
                  <button
                    type="button"
                    className="go"
                    onClick={() => avanzar()}
                    disabled={
                      p.k === 'servicio' ? !valores.servicio.length : p.opciones ? !valores[p.k] : !p.opcional && !valorDe(p)
                    }
                  >
                    {t.contacto.siguiente} →
                  </button>
                )}
                {p.opcional && (
                  <button type="button" className="go skip" onClick={() => avanzar(true)}>
                    {t.contacto.saltear}
                  </button>
                )}
              </div>
              {error && <p className="err">{error}</p>}
              {estado === 'error' && p.area && <p className="err">{t.contacto.error}</p>}
            </div>
          );
        })}

        {/* campo trampa para bots: las personas no lo ven */}
        <input
          className="hp"
          name="web"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          onChange={(e) => set('web', e.target.value)}
        />
      </div>
      <ScrollCue />
      </div>
      {abajo}
    </section>
  );
}
