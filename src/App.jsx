import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Projects from './components/Projects.jsx'
import Repos from './components/Repos.jsx'
import Hobbies from './components/Hobbies.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

// App solo arma la página: cada sección es un componente en /components.
// Para quitar una sección, borra su línea. Para moverla, cambia el orden.
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Repos />
        <Hobbies />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
