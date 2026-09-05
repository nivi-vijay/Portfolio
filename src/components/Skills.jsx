import "./Skills.css"

const skills = [
  "C++",
  "Java",
  "Python",
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "MySQL",
  "Git",
  "GitHub"
]

function Skills() {
  return (
    <section className="skills" id="skills">

      <div className="skills-container">

        <p className="section-label">WHAT I WORK WITH</p>

        <h2>Technical Skills</h2>

        <p className="skills-description">
          Technologies and tools I use to build projects and
          solve programming problems.
        </p>

        <div className="skills-grid">

          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Skills