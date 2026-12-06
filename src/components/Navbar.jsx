import { useState } from 'react'
import { perfil, secciones } from '../data.js'
import { useActiveSection } from '../hooks/useActiveSection.js'

// Se calcula una sola vez (fuera del componente) para que el hook no se repita en cada render
const ids = secciones.map((s) => s.id)

export default function Navbar() {
  // useState: ¿el menú del celular está abierto?
  const [abierto, setAbierto] = useState(false)
  // Hook propio: qué sección se está viendo
  const activa = useActiveSection(ids)

  return (
    <header className="nav">
      <a className="nav-name" href="#inicio" onClick={() => setAbierto(false)}>
        {perfil.nombreCorto}
      </a>

      <button
        className="nav-toggle"
        aria-expanded={abierto}
        aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
        onClick={() => setAbierto(!abierto)}
      >
        <span /><span /><span />
      </button>

      <nav className={abierto ? 'is-open' : ''}>
        {secciones.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={activa === s.id ? 'is-active' : ''}
            onClick={() => setAbierto(false)}
          >
            {s.titulo}
          </a>
        ))}
      </nav>
    </header>
  )
}
