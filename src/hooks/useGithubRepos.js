import { useEffect, useState } from 'react'

/**
 * HOOK PERSONALIZADO: useGithubRepos
 *
 * Usa dos hooks de React:
 *  - useState  → guarda datos que, al cambiar, hacen que el componente se vuelva a dibujar.
 *  - useEffect → ejecuta código "por fuera" del dibujo (aquí: pedir datos a la API de GitHub).
 *
 * Recibe tu lista de repos (de data.js) y la completa con los datos reales de GitHub:
 * lenguaje, estrellas y fecha de la última actualización.
 */
export function useGithubRepos(usuario, misRepos) {
  const [repos, setRepos] = useState(misRepos) // arranca con tu lista local
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // AbortController cancela la petición si el componente se desmonta antes de terminar
    const controller = new AbortController()

    fetch(`https://api.github.com/users/${usuario}/repos?per_page=100`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub respondió ${res.status}`)
        return res.json()
      })
      .then((deGithub) => {
        // Mezclamos: tu descripción y tipo + los datos vivos de GitHub
        const combinados = misRepos.map((mio) => {
          const real = deGithub.find((r) => r.name === mio.nombre)
          if (!real) return mio
          return {
            ...mio,
            lenguaje: real.language || mio.lenguaje,
            estrellas: real.stargazers_count,
            actualizado: new Date(real.pushed_at),
          }
        })
        // Los más recientes primero
        combinados.sort((a, b) => (b.actualizado ?? new Date(b.anio, 0)) - (a.actualizado ?? new Date(a.anio, 0)))
        setRepos(combinados)
      })
      .catch((err) => {
        // Si no hay internet o GitHub limita las peticiones, se queda con tu lista local
        if (err.name !== 'AbortError') setError(err.message)
      })
      .finally(() => setCargando(false))

    // Función de limpieza: React la llama cuando el componente desaparece
    return () => controller.abort()
  }, [usuario, misRepos]) // el efecto se repite solo si cambian estos valores

  return { repos, cargando, error }
}
