# carlosd — Portafolio de Carlos Andrés Díaz Vargas

Página personal hecha con **React + Vite**.

## Cómo correrla

```bash
npm install     # solo la primera vez
npm run dev     # abre http://localhost:5173
```

## Dónde editar

| Quiero cambiar…              | Archivo                         |
|------------------------------|---------------------------------|
| Textos, proyectos, repos     | `src/data.js`                   |
| Colores y estilos            | `src/index.css` (líneas 10-20)  |
| Orden o quitar secciones     | `src/App.jsx`                   |
| Una sección por dentro       | `src/components/*.jsx`          |
| Fotos                        | `public/char1.jpg`, `public/background.jpg` |

## Hooks que usa

- `useState` → menú del celular (`Navbar.jsx`), filtro y buscador (`Repos.jsx`)
- `useEffect` → pedir los repos a GitHub (`hooks/useGithubRepos.js`) y vigilar la sección visible (`hooks/useActiveSection.js`)
- `useMemo` → filtrar la lista de repos sin recalcular de más (`Repos.jsx`)

## Publicar

```bash
npm run build   # genera la carpeta dist/
```
