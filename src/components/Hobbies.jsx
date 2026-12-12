import { fueraDelTrabajo } from '../data.js'

// 🎯 EJERCICIO 2 (fácil) — Igual que About.jsx. Si ya hiciste el 1, este es copiar y pegar.

export default function Hobbies() {
  return (
    <section className="band">
      <div className="wrap two-col">
        <h2>Fuera del trabajo</h2>
        <div className="prose"><p>{fueraDelTrabajo}</p></div>
      </div>
    </section>
  )
}
