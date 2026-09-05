import "./Contact.css"

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-container">

        <p className="section-label">GET IN TOUCH</p>

        <h2>Contact Me</h2>

        <p className="contact-description">
          Have a question, opportunity, or just want to connect?
          Feel free to reach out.
        </p>

        <div className="contact-content">

          <div className="contact-info">

            <h3>Let's Connect</h3>

            <p>
              I'm always open to discussing projects, internships,
              opportunities, and new ideas.
            </p>

            <div className="contact-item">
              <strong>Email</strong>
              <a href="mailto:nivivijay2901@gmail.com">
                nivivijay2901@gmail.com
              </a>
            </div>

            <div className="contact-item">
              <strong>GitHub</strong>
              <a
                href="https://github.com/nivi-vijay"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Profile
              </a>
            </div>

            <div className="contact-item">
              <strong>LinkedIn</strong>
              <a
                href="https://www.linkedin.com/in/nivitha-vijayakumar/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn Profile
              </a>
            </div>

          </div>

          <form className="contact-form">

            <div className="form-group">
              <label htmlFor="name">Name</label>

              <input
                type="text"
                id="name"
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>

              <input
                type="email"
                id="email"
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>

              <textarea
                id="message"
                rows="6"
                placeholder="Enter your message"
              ></textarea>
            </div>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  )
}

export default Contact