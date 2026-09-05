function ProjectCard({ project }) {
  return (
    <div className="project-card">

      <div className="project-image">
        <div className="project-image-placeholder">
          {project.title}
        </div>
      </div>

      <div className="project-content">

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="project-tech">
          {project.technologies.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}
        </div>

        <div className="project-links">

          <a href={project.github}>
            GitHub
          </a>

          <a href={project.demo}>
            Live Demo
          </a>

        </div>

      </div>

    </div>
  )
}

export default ProjectCard