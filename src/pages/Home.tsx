import "../styles/Home.css";

function Home() {
  return (
    <main className="home">
      <nav className="navbar">
        <div className="logo">CV Builder</div>

        <button className="nav-button">Get Started</button>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Build a better resume.</h1>

            <p>
              Create, customize, and improve your resume for the jobs you want.
            </p>

            <button className="hero-button">Build My Resume</button>
          </div>

          <div className="resume-preview">
            <div className="resume-header">
              <h2>John Smith</h2>
              <p>Software Developer</p>
            </div>

            <div className="resume-line"></div>

            <h3>Experience</h3>

            <div className="resume-item">
              <strong>Frontend Developer</strong>
              <span>2024 — Present</span>
            </div>

            <div className="resume-item">
              <strong>Web Developer</strong>
              <span>2022 — 2024</span>
            </div>

            <h3>Skills</h3>

            <p>React · TypeScript · JavaScript · HTML · CSS</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;