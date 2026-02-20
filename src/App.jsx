import { useEffect } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {

  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show")
          }
        })
      },
      { threshold: 0.2 }
    )

    elements.forEach((el) => observer.observe(el))
  }, [])

  return (
    <>
      <Navbar />
      <div className="fade-in"><Hero /></div>
      <div className="fade-in"><About /></div>
      <div className="fade-in"><Skills /></div>
      <div className="fade-in"><Projects /></div>
      <div className="fade-in"><Contact /></div>
      <Footer />
    </>
  )
}

export default App