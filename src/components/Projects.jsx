import ProjectCard from "./ProjectCard"
import "./Projects.css"

const projects = [
  {
    title: "StudySync – Student Study Analytics Dashboard",
    description:
      "Developed a full-stack Student Study Analytics Dashboard using React.js, Node.js, Express.js, and MySQL with secure JWT authentication. Implemented CRUD-based study logs, task management, automated revision scheduling, and a responsive dashboard for tracking academic progress.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MySQL",
      "JWT"
    ],
    github: "#",
    demo: "#"
  },

  {
    title: "Travel Tracker Application",
    description:
      "Built a travel tracking web application that allows users to log and manage visited locations, implementing dynamic UI updates and integrating external data sources to enhance user interaction and usability.",
    technologies: [
      "JavaScript",
      "Web APIs",
      "HTML",
      "CSS"
    ],
    github: "#",
    demo: "#"
  },

  {
    title: "Simon Game Challenge",
    description:
      "Developed an interactive web-based memory game using HTML5, CSS3, and JavaScript to replicate the classic Simon arcade experience. Implemented random color sequences, user input validation, game state management, and progressive difficulty.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript"
    ],
    github: "#",
    demo: "#"
  },

  {
    title: "Portfolio Website",
    description:
      "Designed and developed a responsive personal portfolio website to showcase projects, technical skills, education, and contact information with a clean layout, intuitive navigation, and modern user interface.",
    technologies: [
      "React",
      "JavaScript",
      "CSS",
      "Vite"
    ],
    github: "#",
    demo: "#"
  }
]

function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="projects-container">

        <p className="section-label">MY WORK</p>

        <h2>Featured Projects</h2>

        <p className="projects-description">
          Here are some of the projects I have built while developing
          my skills in web development and software engineering.
        </p>

        <div className="projects-grid">

          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}

        </div>

      </div>

    </section>
  )
}

export default Projects