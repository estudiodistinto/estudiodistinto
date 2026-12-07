'use client';
import Logos from '@/components/Logos';

// Landing: solo el logo y, abajo, los logos de clientes.
export default function Home() {
  return (
    <section className="hero">
      <div className="hero-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="Estudio Distinto" />
      </div>
      <Logos />
    </section>
  );
}
