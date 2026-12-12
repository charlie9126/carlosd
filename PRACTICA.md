# Práctica: pasar la página a Tailwind

La página ya usa **Tailwind CSS v4** y la fuente **Roboto Condensed**.
Tres componentes ya están pasados como ejemplo. Los demás te tocan a ti. 💪

## Cómo trabajar

```bash
git pull          # trae lo último del repo
npm install       # instala Tailwind (solo la primera vez)
npm run dev       # abre http://localhost:5173
```

Cada vez que guardes, la página se actualiza sola.

Instala en VS Code la extensión **Tailwind CSS IntelliSense**: te autocompleta las clases y te muestra el CSS de cada una al pasar el mouse.

## ✅ Ejemplos ya hechos (léelos primero)

| Archivo | Qué aprendes ahí |
|---|---|
| `src/components/Navbar.jsx` | Menú responsive (`md:`), clases que cambian con `useState` |
| `src/components/Hero.jsx` | Tamaños por pantalla (`sm:` `lg:`), botones, animación, imagen importada |
| `src/components/Services.jsx` | Cuadrícula responsive de tarjetas (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`) |

## 🎯 Tus ejercicios (en orden)

Cada archivo tiene un comentario `🎯 EJERCICIO` con pistas.

| # | Archivo | Dificultad |
|---|---|---|
| 1 | `About.jsx` | Fácil |
| 2 | `Hobbies.jsx` | Fácil |
| 3 | `Footer.jsx` | Fácil |
| 4 | `Projects.jsx` | Medio (copia el modelo de `Services.jsx`) |
| 5 | `Contact.jsx` | Medio |
| 6 | `Repos.jsx` | Difícil |
| 7 | `RepoCard.jsx` | Difícil |

**Regla de oro:** después de pasar un componente, borra de `src/legacy.css`
las reglas que ya nadie usa. Si la página se sigue viendo igual, lo hiciste bien.
Cuando `legacy.css` quede vacío, borra el archivo, quita su `@import` y el bloque
"Puente" de `src/tailwind.css`. ¡Terminaste!

## Tus colores (definidos en `src/tailwind.css`)

| Clase | Para qué |
|---|---|
| `bg-fondo` / `bg-tinte` | Fondo blanco / fondo azulito de bandas alternas |
| `text-tinta` / `text-suave` | Texto principal / texto gris |
| `text-cielo` | Azul de títulos y enlaces |
| `bg-profundo` | Azul oscuro (Contacto) |
| `bg-acento` / `hover:bg-acento-oscuro` | Rojo de los botones |
| `border-linea` / `bg-tarjeta` | Bordes / fondo de tarjetas |

Todos cambian solos en modo oscuro. Para crear un color nuevo, agrega una línea
`--color-nombre: #hex;` dentro de `@theme` y ya puedes usar `bg-nombre`, `text-nombre`…

## Chuleta: CSS viejo → Tailwind

| CSS | Tailwind |
|---|---|
| `padding: 24px` | `p-6` (cada número = 4px) |
| `margin-top: 36px` | `mt-9` |
| `max-width: 1100px; margin: 0 auto` | `mx-auto max-w-275` |
| `display: grid; gap: 20px` | `grid gap-5` |
| `grid-template-columns: 1fr 2fr` | `grid-cols-[1fr_2fr]` |
| `border-radius: 14px` | `rounded-2xl` |
| `border: 1px solid var(--line)` | `border border-linea` |
| `font-weight: 700` | `font-bold` |
| `font-size: 18px` | `text-lg` |
| `text-align: center` | `text-center` |
| `:hover { transform: translateY(-2px) }` | `hover:-translate-y-0.5` |
| `@media (min-width: 768px) {…}` | prefijo `md:` |
| Un valor raro que no existe | corchetes: `px-[max(5vw,16px)]` |

## Subir tus cambios

```bash
git add .
git commit -m "Paso About a Tailwind"
git push
```

En 1–2 minutos se publica solo en https://charlie9126.github.io/carlosd/
