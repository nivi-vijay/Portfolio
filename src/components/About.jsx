import "./About.css"
import profileImage from "../assets/profile.png"
function About() {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <div className="about-image">
          <img src={profileImage} alt="Nivitha" />
        </div>
        <div className="about-text">
          <p className="section-label">GET TO KNOW ME</p>
          <h2>About Me</h2>
          <p>
            I'm a Computer Science Engineering student interested
            in software development and modern web technologies.
          </p>
          <p>
            I enjoy building projects, solving programming problems,
            and continuously improving my technical skills.
          </p>
          <div className="about-details">
            <div>
              <strong>Education</strong>
              <p>Computer Science Engineering</p>
            </div>
            <div>
              <strong>Focus</strong>
              <p>Software Development</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default About