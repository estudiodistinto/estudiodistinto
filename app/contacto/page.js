'use client';
import { useState } from 'react';
import { useLang } from '@/lib/lang';
import { contacto } from '@/lib/i18n';

export default function Contacto() {
  const { t } = useLang();
  const [state, setState] = useState('idle'); // idle | sending | ok | error

  async function onSubmit(e) {
    e.preventDefault();
    setState('sending');
    const f = new FormData(e.currentTarget);
    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(f)),
      });
      if (!res.ok) throw new Error('bad status');
      e.currentTarget.reset();
      setState('ok');
    } catch {
      setState('error');
    }
  }

  return (
    <section className="block">
      <h1 className="title">{t.contacto.title}</h1>
      <p className="lead muted" style={{ marginTop: 24, maxWidth: 800 }}>{t.contacto.lead}</p>

      <form className="form" onSubmit={onSubmit} style={{ marginTop: 56 }}>
        <div className="field">
          <label htmlFor="nombre">{t.contacto.nombre}</label>
          <input id="nombre" name="nombre" required maxLength={120} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="email">{t.contacto.email}</label>
          <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="mensaje">{t.contacto.mensaje}</label>
          <textarea id="mensaje" name="mensaje" required maxLength={4000} />
        </div>
        {/* campo trampa para bots: las personas no lo ven */}
        <input className="hp" name="web" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button className="btn" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? t.contacto.enviando : t.contacto.enviar}
        </button>
        <p className="status" role="status" aria-live="polite">
          {state === 'ok' && t.contacto.ok}
          {state === 'error' && t.contacto.error}
        </p>
      </form>

      <div className="direct">
        <p className="label">{t.contacto.directo}</p>
        <a href={`mailto:${contacto.email}`}>{contacto.email}</a>
        <a href={contacto.instagramUrl} target="_blank" rel="noopener noreferrer">{contacto.instagram}</a>
        <span>{contacto.telefono}</span>
      </div>
    </section>
  );
}
