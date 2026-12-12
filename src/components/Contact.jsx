import { perfil } from '../data.js'

// 🎯 EJERCICIO 5 (medio) — Pasa este componente a Tailwind.
// Fondo azul oscuro: bg-profundo text-white
// Los botones: copia las clases de los botones de Hero.jsx
// Reto extra: haz que el botón de WhatsApp sea verde (bg-[#25d366])

export default function Contact() {
  return (
    <section id="contacto" className="band band-deep">
      <div className="wrap contact">
        <h2>Hablemos</h2>
        <p>¿Tienes un proyecto o necesitas soporte técnico? Escríbeme.</p>
        <div className="contact-links">
          <a className="btn btn-solid" href={`https://github.com/${perfil.github}`} target="_blank" rel="noreferrer">
            GitHub · {perfil.github}
          </a>
          {/* Estos botones solo aparecen si llenas correo / whatsapp en data.js */}
          {perfil.correo && (
            <a className="btn btn-ghost" href={`mailto:${perfil.correo}`}>{perfil.correo}</a>
          )}
          {perfil.whatsapp && (
            <a className="btn btn-ghost" href={`https://wa.me/${perfil.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
          )}
        </div>
      </div>
    </section>
  )
}
