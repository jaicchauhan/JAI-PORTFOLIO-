export default function Hero() {
  return (
    <header className="hero">
      {/* top bar */}
      <nav className="hero-nav">
        <div className="logo-circle">J</div>
        <div className="nav-links">
          <a href="#education">EDUCATION</a>
          <a href="#certifications">CERTIFICATIONS</a>
          <a href="#projects">PROJECTS</a>
          <a href="#experience">EXPERIENCE</a>
        </div>
      </nav>

      {/* big title */}
      <div className="hero-title">
        <h1>
          <span className="line1">HI, I&rsquo;M </span>
          <span className="line2">JAI CHAUHAN</span>
        </h1>
      </div>

    

      {/* giant outline word behind the photo */}
      <div className="hero-ghost-word" aria-hidden="true">
        BUILDER
      </div>

      {/* portrait in the orange blob */}
      <div className="hero-blob">
        <img src="/jai2.png" alt="Jai Chauhan" />
      </div>

      {/* bottom row: tagline + CTA */}
      <div className="hero-bottom">
        <p className="hero-tagline">
          Full-stack developer &amp; AI builder — turning ideas into shipped,
          working software.
        </p>
        <a className="pill-btn" href="#projects">
          VIEW WORK
        </a>
      </div>

      {/* arcade scroll cue */}
      <a className="press-start" href="#education">
        ▼ PRESS START TO SCROLL ▼
      </a>
    </header>
  );
}
