import { proyectos } from '../data.js'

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
