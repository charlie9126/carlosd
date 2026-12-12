import { perfil } from '../data.js'

// 🎯 EJERCICIO 3 (fácil) — Pasa .footer a Tailwind.
// Pistas: px-4 py-6 text-center text-sm text-suave

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {perfil.nombre} · Zipaquirá, Colombia</p>
    </footer>
  )
}
