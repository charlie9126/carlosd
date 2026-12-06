import { useEffect, useState } from 'react'

/**
 * HOOK PERSONALIZADO: useActiveSection
 *
 * Mira qué sección está en pantalla mientras haces scroll
 * y devuelve su id, para resaltarla en el menú.
 */
export function useActiveSection(ids) {
  const [activa, setActiva] = useState(null)

  useEffect(() => {
    // IntersectionObserver avisa cuando un elemento entra o sale de la pantalla
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) setActiva(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' } // cuenta como "activa" la que cruza la mitad de la pantalla
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect() // limpieza
  }, [ids])

  return activa
}
