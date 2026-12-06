import { perfil } from '../data.js'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div>
        <img className="avatar" src={perfil.foto} alt={`Foto de ${perfil.nombre}`} width="180" height="180" />
        <h1>{perfil.nombre}</h1>
        <p className="tagline">{perfil.subtitulo}</p>
        <div className="hero-cta">
          <a className="btn btn-solid" href="#proyectos">Ver proyectos</a>
          <a className="btn btn-ghost" href="#contacto">Contacto</a>
        </div>
      </div>
    </section>
  )
}
