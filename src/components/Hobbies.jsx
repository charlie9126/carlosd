import { fueraDelTrabajo } from '../data.js'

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
