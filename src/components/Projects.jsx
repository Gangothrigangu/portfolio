function Projects() {

  const projectList = [
    {
      title: "Weather App",
      description:
        "A modern weather application that shows real-time weather data using API integration. It displays temperature, humidity, wind speed, and supports city search with responsive design.",
      image: "/weather.jpg"
      
    },
    {
      title: "Zoo Management System",
      description:
        "A dashboard-based zoo management system to manage animals, staff, and visitor records. Built with clean UI and structured layout for efficient data handling.",
      image: "/zoo.png"
    }
  ]

  return (
    <section id="projects" style={{ padding: "60px 20px" }}>
      
      <h2 style={{
        textAlign: "center",
        fontSize: "32px",
        marginBottom: "40px"
      }}>
        My Projects
      </h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: "30px",
        maxWidth: "1000px",
        margin: "auto"
      }}>

        {projectList.map((project, index) => (

          <div key={index}
            style={{
              background: "rgba(255,255,255,0.08)",
              borderRadius: "16px",
              padding: "20px",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.1)",
              transition: "0.3s"
            }}
          >

            <img
              src={project.image}
              alt={project.title}
              style={{
                width: "100%",
                borderRadius: "12px",
                marginBottom: "15px"
              }}
            />

            <h3 style={{ marginBottom: "10px" }}>
              {project.title}
            </h3>

            <p style={{
              opacity: 0.8,
              marginBottom: "15px"
            }}>
              {project.description}
            </p>

           

          </div>

        ))}

      </div>

    </section>
  )
}

export default Projects