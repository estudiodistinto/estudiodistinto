'use client';
// Landing: el logo se escribe solo, como con pluma, y la frase va abajo.
export default function Home() {
  return (
    <section className="hero">
      <div className="hero-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-anim.svg" alt="Estudio Distinto" />
      </div>
      <p className="slogan">Yo veo el futuro, y es distinto.</p>
    </section>
  );
}
