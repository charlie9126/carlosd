import { proyectos } from '../data.js'

// 🎯 EJERCICIO 4 (medio) — Pasa este componente a Tailwind.
// Modelo: mira Services.jsx, es casi igual (aquí son 2 columnas: md:grid-cols-2).
// Para la etiqueta (.tag): text-sm font-bold text-cielo

export default function Projects() {
  return (
    <section id="proyectos" className="band">
      <div className="wrap">
        <h2>Proyectos</h2>
        <div className="cards cards-2">
          {proyectos.map((p) => (
            <article key={p.titulo} className="card">
              <span className="tag">{p.tag}</span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
