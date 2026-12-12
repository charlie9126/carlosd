// 🎯 EJERCICIO 7 (difícil) — Pasa la tarjeta a Tailwind.
// El puntito de color del lenguaje: <span className="size-2.5 rounded-full" style={{ background: color }} />
// Reto: crea en data.js un objeto coloresLenguaje = { Python: '#3572a5', ... } y úsalo aquí.

// Componente pequeño: recibe un repo por "props" y lo dibuja
export default function RepoCard({ repo, usuario }) {
  const fecha = repo.actualizado
    ? repo.actualizado.toLocaleDateString('es-CO', { month: 'short', year: 'numeric' })
    : repo.anio

  return (
    <li className="repo">
      <a href={`https://github.com/${usuario}/${repo.nombre}`} target="_blank" rel="noreferrer">
        <span className="repo-meta">
          <span className="lang" data-l={repo.lenguaje}>{repo.lenguaje}</span>
          <span>{fecha}</span>
          <span>{repo.tipo === 'estudio' ? 'Estudio' : 'Propio'}</span>
          {repo.estrellas > 0 && <span>★ {repo.estrellas}</span>}
        </span>
        <strong>{repo.nombre}</strong>
        <span className="repo-d">{repo.descripcion}</span>
      </a>
    </li>
  )
}
