import { sobreMi } from '../data.js'

// 🎯 EJERCICIO 1 (fácil) — Pasa este componente a Tailwind.
// Clases viejas que usa: band, wrap, two-col, prose (están en legacy.css).
// Pistas: px-[max(5vw,16px)] py-16 · mx-auto max-w-275 · grid md:grid-cols-[1fr_2fr] gap-6 md:gap-14 · max-w-[62ch] text-lg
// Cuando funcione, borra de legacy.css las reglas que ya nadie usa.

export default function About() {
  return (
    <section id="sobre-mi" className="band">
      <div className="wrap two-col">
        <h2>Sobre mí</h2>
        <div className="prose">
          {sobreMi.map((parrafo, i) => <p key={i}>{parrafo}</p>)}
        </div>
      </div>
    </section>
  )
}
