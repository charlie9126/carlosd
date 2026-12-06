import { sobreMi } from '../data.js'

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
