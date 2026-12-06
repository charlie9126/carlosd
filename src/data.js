// =============================================================
//  TODO EL CONTENIDO DE LA PÁGINA ESTÁ AQUÍ.
//  Cambia los textos en este archivo y la página se actualiza sola.
// =============================================================

export const perfil = {
  nombre: 'Carlos Andrés Díaz Vargas',
  nombreCorto: 'Carlos Díaz',
  subtitulo: 'Técnico IT · Estudiante de la UNAD · Zipaquirá, Colombia',
  foto: './char1.jpg',
  github: 'charlie9126',
  // Pon tu correo y tu WhatsApp (con 57 adelante). Si los dejas vacíos, no se muestran.
  correo: '',
  whatsapp: '',
}

// Las secciones que aparecen en el menú (el id debe coincidir con el de cada <section>)
export const secciones = [
  { id: 'sobre-mi', titulo: 'Sobre mí' },
  { id: 'que-hago', titulo: 'Qué hago' },
  { id: 'proyectos', titulo: 'Proyectos' },
  { id: 'repositorios', titulo: 'Repositorios' },
  { id: 'contacto', titulo: 'Contacto' },
]

export const sobreMi = [
  'Soy técnico IT senior. Doy soporte técnico remoto y optimizo equipos y redes de pequeños negocios. Hoy vivo y trabajo en Zipaquirá.',
  'Estudio en la UNAD y estoy aprendiendo Python, SQL, Git y React para pasar del soporte a construir mis propias herramientas: bots, automatizaciones y aplicaciones web.',
]

export const servicios = [
  { titulo: 'Soporte remoto', texto: 'Diagnóstico y solución de problemas en equipos de oficina sin que el cliente tenga que moverse.' },
  { titulo: 'Optimización y mantenimiento', texto: 'Equipos más rápidos y estables: limpieza, actualizaciones, respaldo y puesta a punto.' },
  { titulo: 'Redes e internet', texto: 'Configuración de routers, redes mesh y Wi-Fi para casas y negocios.' },
  { titulo: 'Automatización con IA', texto: 'Flujos en n8n y bots de WhatsApp que atienden clientes y toman reservas.' },
]

export const herramientas = ['Python', 'SQL / PostgreSQL', 'Git y GitHub', 'React', 'n8n', 'Ollama', 'Linux', 'Windows']

export const proyectos = [
  { tag: 'Web · Datos', titulo: 'Dashboard del Mundial 2026', texto: 'App web en un solo archivo HTML con tabla de grupos, goleadores y mapas de tiros interactivos, alimentada con datos de partidos desde GitHub.' },
  { tag: 'Automatización · IA', titulo: 'Bot de reservas por WhatsApp', texto: 'Asistente para un negocio local de Zipaquirá que agenda pedidos por WhatsApp, hecho con n8n, un agente de IA y Evolution API.' },
  { tag: 'Homelab', titulo: 'Servidor multimedia y Linux', texto: 'Plex Media Server con acceso remoto y un mini PC con Linux Mint, incluido el rescate de un arranque GRUB que no iniciaba.' },
  { tag: 'Emprendimiento', titulo: 'Cellphonline', texto: 'Mi negocio propio, donde pruebo automatizaciones para captar y atender clientes.' },
]

// Repositorios que se muestran. Para agregar uno, copia una línea.
//   nombre: el nombre EXACTO del repo en GitHub
//   tipo:   'estudio' o 'propio'
// El lenguaje, la fecha y las estrellas se traen solos desde GitHub (ver hooks/useGithubRepos.js).
// "lenguaje" y "anio" de aquí solo se usan si GitHub no responde.
export const repos = [
  { nombre: 'Grupo213022_819_Fase5_CarlosDiaz', tipo: 'estudio', lenguaje: 'Python', anio: 2026, descripcion: 'UNAD · Fundamentos de Programación, Fase 5: clasifica el compromiso de sesiones de clientes a partir de una matriz.' },
  { nombre: 'reto2_problema3_fundamentos_programacion_unad', tipo: 'estudio', lenguaje: 'Python', anio: 2026, descripcion: 'UNAD · Registro de ventas diarias de una tienda de café.' },
  { nombre: 'python_class_2026_mouredev', tipo: 'estudio', lenguaje: 'Python', anio: 2026, descripcion: 'Curso de Python de MoureDev: listas, diccionarios, funciones, clases, excepciones y módulos.' },
  { nombre: 'mysqlclass', tipo: 'estudio', lenguaje: 'SQL', anio: 2026, descripcion: 'Práctica de MySQL: consultas SELECT, DISTINCT, WHERE y modelo en MySQL Workbench.' },
  { nombre: 'curso-js', tipo: 'estudio', lenguaje: 'JavaScript', anio: 2025, descripcion: 'Curso de JavaScript: tipos, operadores, control de flujo, objetos y ejercicios.' },
  { nombre: 'python-random-quote', tipo: 'estudio', lenguaje: 'Python', anio: 2020, descripcion: 'Bot de frases aleatorias por consola, del Learning Lab de GitHub.' },
  { nombre: 'vite-react-tailwind-todo-webpractica-frontendmentor', tipo: 'propio', lenguaje: 'React', anio: 2025, descripcion: 'App de tareas con Vite, React y Tailwind, basada en un reto de Frontend Mentor.' },
  { nombre: 'rest-country', tipo: 'propio', lenguaje: 'React', anio: 2021, descripcion: 'App de países en React con componentes, servicios y navegación.' },
  { nombre: 'APIRESTEMPLEADO', tipo: 'propio', lenguaje: 'C#', anio: 2021, descripcion: 'API REST de empleados en .NET Core.' },
  { nombre: 'technews', tipo: 'propio', lenguaje: 'HTML', anio: 2021, descripcion: 'Página de noticias de tecnología.' },
  { nombre: 'tvboxco', tipo: 'propio', lenguaje: 'HTML', anio: 2021, descripcion: 'Página de ventas para TVBOX Colombia.' },
  { nombre: 'studiodev', tipo: 'propio', lenguaje: 'HTML', anio: 2021, descripcion: 'Página para un estudio de desarrollo de aplicaciones.' },
]

export const fueraDelTrabajo = 'Fútbol desde niño. También estoy arrancando con transmisiones en vivo y sigo armando proyectos en casa por pura curiosidad.'
