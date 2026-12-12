import { servicios, herramientas } from '../data.js'

// ✅ EJEMPLO YA PASADO A TAILWIND
//
// La cuadrícula responsive:
//   grid-cols-1            → 1 columna en celular
//   sm:grid-cols-2         → 2 columnas desde 640px
//   lg:grid-cols-4         → 4 columnas desde 1024px
//
// 💡 Projects.jsx es casi igual a este componente: úsalo como modelo.

export default function Services() {
  return (
    <section id="que-hago" className="bg-tinte px-[max(5vw,16px)] py-16 md:py-24">
      <div className="mx-auto max-w-275">
        <h2 className="text-3xl font-bold text-cielo md:text-4xl">Qué hago</h2>

        <ul className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {servicios.map((s) => (
            <li
              key={s.titulo}
              className="rounded-2xl border border-linea bg-tarjeta p-6 transition
                         hover:-translate-y-1 hover:shadow-xl hover:shadow-profundo/10"
            >
              <h3 className="mb-2 text-xl font-bold">{s.titulo}</h3>
              <p className="text-base text-suave">{s.texto}</p>
            </li>
          ))}
        </ul>

        <p className="mt-7 text-base text-suave">
          <span className="font-bold text-tinta">Herramientas:</span> {herramientas.join(' · ')}
        </p>
      </div>
    </section>
  )
}
