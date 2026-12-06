import { servicios, herramientas } from '../data.js'

export default function Services() {
  return (
    <section id="que-hago" className="band band-tint">
      <div className="wrap">
        <h2>Qué hago</h2>
        <ul className="cards cards-4">
          {servicios.map((s) => (
            <li key={s.titulo} className="card">
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
            </li>
          ))}
        </ul>
        <p className="stack-line">
          <span>Herramientas:</span> {herramientas.join(' · ')}
        </p>
      </div>
    </section>
  )
}
