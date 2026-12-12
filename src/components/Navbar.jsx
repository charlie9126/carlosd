import { useState } from 'react'
import { perfil, secciones } from '../data.js'
import { useActiveSection } from '../hooks/useActiveSection.js'

// ✅ EJEMPLO YA PASADO A TAILWIND — úsalo como guía para los tuyos.
//
// Cómo leer las clases:
//   md:flex      → "desde 768px de ancho en adelante, display:flex"
//   hover:...    → solo cuando pasas el mouse
//   max-md:...   → solo en pantallas MENORES a 768px (celular)

// Se calcula una sola vez (fuera del componente) para que el hook no se repita en cada render
const ids = secciones.map((s) => s.id)

export default function Navbar() {
  // useState: ¿el menú del celular está abierto?
  const [abierto, setAbierto] = useState(false)
  // Hook propio: qué sección se está viendo
  const activa = useActiveSection(ids)

  return (
    <header
      className="fixed inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-x-6
                 bg-[#08122c]/60 px-[max(5vw,16px)] py-3 text-white backdrop-blur-md"
    >
      {/* Nombre (logo) */}
      <a href="#inicio" onClick={() => setAbierto(false)} className="text-xl font-bold tracking-wide">
        {perfil.nombreCorto}
      </a>

      {/* Botón hamburguesa: md:hidden = se esconde en pantallas grandes */}
      <button
        className="flex size-11 cursor-pointer flex-col justify-between p-2.5 md:hidden"
        aria-expanded={abierto}
        aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
        onClick={() => setAbierto(!abierto)}
      >
        {/* Las 3 rayitas. Cuando "abierto" es true, giran y forman una X */}
        <span className={`h-0.5 rounded bg-white transition ${abierto ? 'translate-y-2.5 rotate-45' : ''}`} />
        <span className={`h-0.5 rounded bg-white transition ${abierto ? 'opacity-0' : ''}`} />
        <span className={`h-0.5 rounded bg-white transition ${abierto ? '-translate-y-2.5 -rotate-45' : ''}`} />
      </button>

      {/* Enlaces:
          - En celular: columna que se muestra solo si "abierto" (flex o hidden)
          - En pantalla grande (md:): siempre en fila */}
      <nav
        className={`${abierto ? 'flex' : 'hidden'} w-full flex-col pb-2
                    md:flex md:w-auto md:flex-row md:gap-6 md:pb-0`}
      >
        {secciones.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={() => setAbierto(false)}
            className={`border-t border-white/10 py-3 text-lg transition md:border-0 md:py-1.5 md:text-base
                        ${activa === s.id
                          ? 'font-bold opacity-100 md:shadow-[inset_0_-2px_0_var(--color-acento)]'
                          : 'opacity-85 hover:opacity-100'}`}
          >
            {s.titulo}
          </a>
        ))}
      </nav>
    </header>
  )
}
