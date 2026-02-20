export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <p className="section-desc">
          Here are some of my current skills and progress levels.
        </p>

        <div className="skills-grid">

          <div className="card skill-item">
            <h4>HTML</h4>
            <div className="progress">
              <div style={{ width: "90%" }}></div>
            </div>
          </div>

          <div className="card skill-item">
            <h4>CSS</h4>
            <div className="progress">
              <div style={{ width: "80%" }}></div>
            </div>
          </div>

          <div className="card skill-item">
            <h4>JavaScript</h4>
            <div className="progress">
              <div style={{ width: "70%" }}></div>
            </div>
          </div>

          <div className="card skill-item">
            <h4>Git & GitHub</h4>
            <div className="progress">
              <div style={{ width: "65%" }}></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
