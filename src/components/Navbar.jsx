import { useState } from "react"

export default function Navbar() {

  const [light, setLight] = useState(false)

  const toggleTheme = () => {
    document.body.classList.toggle("light")
    setLight(!light)
  }

  return (
    <header className="navbar">
      <div className="container nav-inner">

        <div className="brand">
          <div className="logo-badge"></div>
          <div>
            <h1>Gango.dev</h1>
            <p>ShadowFox Internship • Task 1</p>
          </div>
        </div>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <button onClick={toggleTheme} className="btn small">
            {light ? "🌞" : "🌙"}
          </button>
          <a className="btn primary small" href="#contact">
            Hire Me
          </a>
        </div>

      </div>
    </header>
  )
}
