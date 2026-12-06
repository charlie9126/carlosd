import { perfil } from '../data.js'

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {perfil.nombre} · Zipaquirá, Colombia</p>
    </footer>
  )
}
