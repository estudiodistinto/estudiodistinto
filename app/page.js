'use client';
import { useLang } from '@/lib/lang';
// Landing: el logo se escribe solo, como con pluma, y la frase va abajo.
export default function Home() {
  const { t } = useLang();
  return (
    <section className="hero">
      <span className="home-azul" hidden />
      <div className="hero-logo">
        <button
          type="button"
          className="hero-logo-btn"
          data-menu-toggle
          aria-label="Menú"
          onClick={() => window.dispatchEvent(new Event('ed:toggle-menu'))}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Estudio Distinto" />
        </button>
      </div>
      <p className="descriptor definicion">
        Del lat. <i>distinctus</i>, part. pas. de <i>distinguĕre</i> ‘distinguir’. 1. adj. Que no es lo mismo, que tiene realidad o existencia diferente de aquello otro de que se trata. Sin.: * diferente, desigual, contrario, opuesto, otro. Ant.: * igual, idéntico, exacto, indistinto. 2. adj. Que no es parecido, que tiene diferentes cualidades. Sin.: * diferente, desemejante, peculiar, diverso, vario. Ant.: * igual, idéntico, exacto, indistinto. 3. adj. Inteligible, claro, sin confusión.
      </p>
      <p className="slogan">{t.descriptor}</p>
    </section>
  );
}
