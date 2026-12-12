import { useMemo, useState } from 'react'
import { perfil, repos as misRepos } from '../data.js'
import { useGithubRepos } from '../hooks/useGithubRepos.js'
import RepoCard from './RepoCard.jsx'

// 🎯 EJERCICIO 6 (difícil) — Pasa los filtros, el buscador y la lista a Tailwind.
// Botón de filtro activo vs inactivo: usa el mismo truco de Navbar.jsx
//   className={`... ${filtro === f.valor ? 'bg-cielo text-white' : 'bg-tarjeta'}`}
// Buscador: w-full max-w-md min-h-12 rounded-xl border border-linea bg-tarjeta px-4 focus:outline-cielo

const filtros = [
  { valor: 'todos', texto: 'Todos' },
  { valor: 'estudio', texto: 'De estudio' },
  { valor: 'propio', texto: 'Propios' },
]

export default function Repos() {
  // useState: el filtro elegido y lo que se escribe en el buscador
  const [filtro, setFiltro] = useState('todos')
  const [busqueda, setBusqueda] = useState('')

  // Hook propio: trae los datos vivos de GitHub
  const { repos, cargando, error } = useGithubRepos(perfil.github, misRepos)

  // useMemo: recalcula la lista filtrada solo cuando cambia algo de lo que depende
  const visibles = useMemo(() => {
    const texto = busqueda.trim().toLowerCase()
    return repos
      .filter((r) => filtro === 'todos' || r.tipo === filtro)
      .filter((r) => !texto || `${r.nombre} ${r.descripcion} ${r.lenguaje}`.toLowerCase().includes(texto))
  }, [repos, filtro, busqueda])

  return (
    <section id="repositorios" className="band band-tint">
      <div className="wrap">
        <div className="repos-head">
          <h2>Repositorios</h2>
          <div className="filters" role="group" aria-label="Filtrar repositorios">
            {filtros.map((f) => (
              <button
                key={f.valor}
                type="button"
                className={`chip ${filtro === f.valor ? 'is-on' : ''}`}
                onClick={() => setFiltro(f.valor)}
              >
                {f.texto}
              </button>
            ))}
          </div>
        </div>

        <input
          className="search"
          type="search"
          placeholder="Buscar por nombre, tema o lenguaje…"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <p className="status">
          {cargando && 'Cargando datos de GitHub…'}
          {!cargando && !error && `${visibles.length} repositorios · datos en vivo de GitHub`}
          {!cargando && error && `${visibles.length} repositorios`}
        </p>

        {visibles.length > 0 ? (
          <ul className="repos">
            {visibles.map((r) => <RepoCard key={r.nombre} repo={r} usuario={perfil.github} />)}
          </ul>
        ) : (
          <p className="empty">No hay repositorios con “{busqueda}”.</p>
        )}

        <p className="more">
          <a href={`https://github.com/${perfil.github}?tab=repositories`}>Ver todos en GitHub →</a>
        </p>
      </div>
    </section>
  )
}
