import { perfil } from '../data.js'
// En Vite puedes importar una imagen: "fondo" queda con la ruta correcta del archivo
import fondo from '../assets/background.jpg'

// ✅ EJEMPLO YA PASADO A TAILWIND
//
// Tamaños que cambian con la pantalla:
//   text-4xl sm:text-5xl lg:text-6xl → el título crece en pantallas más grandes
//   (sm = 640px, md = 768px, lg = 1024px, xl = 1280px)

export default function Hero() {
  return (
    <section
      id="inicio"
      className="grid min-h-svh place-items-center bg-cover bg-[center_40%] px-4 pb-20 pt-28 text-center text-white"
      // La imagen de fondo va en style porque viene de una variable de JavaScript
      style={{
        backgroundImage: `linear-gradient(180deg, rgb(6 16 40 / .35), rgb(6 16 40 / .55) 60%, rgb(6 16 40 / .85)), url(${fondo})`,
      }}
    >
      <div>
        <img
          src={perfil.foto}
          alt={`Foto de ${perfil.nombre}`}
          width="180"
          height="180"
          className="mx-auto aspect-square w-36 animate-subir rounded-full border-[5px] border-white object-cover
                     shadow-2xl motion-reduce:animate-none sm:w-44"
        />

        <h1 className="mt-6 text-4xl font-bold leading-tight tracking-wide text-balance text-shadow-lg sm:text-5xl lg:text-6xl">
          {perfil.nombre}
        </h1>

        <p className="mx-auto mt-3 max-w-[40ch] text-base opacity-90 sm:text-lg">{perfil.subtitulo}</p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#proyectos"
            className="inline-flex min-h-12 items-center rounded-full bg-acento px-6 font-bold transition
                       hover:-translate-y-0.5 hover:bg-acento-oscuro"
          >
            Ver proyectos
          </a>
          <a
            href="#contacto"
            className="inline-flex min-h-12 items-center rounded-full border-2 border-white px-6 font-bold transition
                       hover:-translate-y-0.5 hover:bg-white hover:text-profundo"
          >
            Contacto
          </a>
        </div>
      </div>
    </section>
  )
}
