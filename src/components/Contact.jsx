import { useState } from "react"

export default function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  })

  const [msg, setMsg] = useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setMsg("✅ Message sent successfully! (Demo)")
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section id="contact" className="section">
      <div className="container">

        <h2 className="section-title">Contact</h2>
        <p className="section-desc">
          Want to collaborate or connect? Send a message below.
        </p>

        <div className="contact-grid">

          <div className="card">
            <h3>Contact Details</h3>
            <p className="section-desc">
              📧 Email: gangu514@gmail.com <br />
              💼 LinkedIn: www.linkedin.com/in/ <br />
              🧑‍💻 GitHub: https://github.com/Gangothrigangu
            </p>

            <a className="btn primary" href="/resume.pdf" download>
              Download Resume
            </a>
          </div>

          <div className="card">
            <form className="contact-form" onSubmit={handleSubmit}>

              <input
                className="input"
                type="text"
                id="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                className="input"
                type="email"
                id="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <textarea
                className="input"
                id="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
              />

              <button className="btn primary" type="submit">
                Send Message
              </button>

              <p className="form-msg">{msg}</p>

            </form>
          </div>

        </div>

      </div>
    </section>
  )
}
