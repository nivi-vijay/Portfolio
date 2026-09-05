import "./Hero.css"
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-intro">Hi, I'm</p>

        <h1>Nivitha</h1>

        <h2>Computer Science Engineering Student</h2>

        <p className="hero-description">
          I build web applications, solve programming problems,
          and enjoy learning new technologies.
        </p>

        <div className="hero-buttons">
          <button>View My Projects</button>
          <button>Download Resume</button>
        </div>
      </div>
    </section>
  )
}

export default Hero