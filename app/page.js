'use client';

// Landing: solo el logo.
export default function Home() {
  return (
    <section className="hero">
      <div className="hero-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="Estudio Distinto" />
      </div>
    </section>
  );
}
