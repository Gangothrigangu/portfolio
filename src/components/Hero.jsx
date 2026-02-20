import { useEffect, useState } from "react"

export default function Hero() {

  const roles = [
    "Web Applications",
    "Interactive Dashboards",
    "Responsive Websites",
    "Modern UI Systems"
  ]

  const [text, setText] = useState("")
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setText(roles[index])
      setIndex((prev) => (prev + 1) % roles.length)
    }, 2000)

    return () => clearInterval(interval)
  }, [index])

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">

        {/* LEFT CARD */}
        <div className="card">

          <div className="tag">
            🚀 React Developer • ShadowFox Intern
          </div>

          <h2 className="hero-title">
            Hi, I'm <span className="highlight">Gangothri</span>
          </h2>

          <p className="typing">
            I build <b>{text}</b>
          </p>

          <p className="hero-sub">
            Passionate frontend developer focused on building clean,
            structured and user-friendly web experiences using React.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn primary">
              View Projects
            </a>

            <a href="#contact" className="btn ghost">
              Contact Me
            </a>
          </div>

        </div>

    </div>
    </section>
  )
}