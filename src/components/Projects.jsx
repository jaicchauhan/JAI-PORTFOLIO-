import { Link } from "react-router-dom";
import { projects } from "../data.js";
 
export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-header">
        <span className="level-tag">LEVEL 03</span>
        <h2>PROJECTS</h2>
      </div>
 
      {projects.length === 0 ? (
        <div className="pixel-card coming-soon">
          <p className="pixel-text blink">NEW LEVEL LOADING…</p>
          <p>Projects are in the works. Check back soon.</p>
        </div>
      ) : (
        <div className="project-grid">
          {projects.map((p, i) => {
            const card = (
              <>
                <div className="cert-top">
                  <span className="cert-index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {p.slug && <span className="cert-issuer">READ MORE →</span>}
                </div>
                <h3 className="cert-name">{p.name}</h3>
                <p className="project-tagline">{p.tagline}</p>
                <p className="project-desc">{p.description}</p>
                <div className="skill-chips">
                  {p.tech?.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </>
            );
 
            // Projects with a slug link to their own detail page
            return p.slug ? (
              <Link
                className="pixel-card project-card project-link"
                to={`/projects/${p.slug}`}
                key={p.name}
              >
                {card}
              </Link>
            ) : (
              <article className="pixel-card project-card" key={p.name}>
                {card}
                {p.demo && (
                  <a
                    className="pill-btn small"
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    VISIT SITE
                  </a>
                )}
                {p.link && (
                  <a
                    className="pill-btn small"
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    VIEW CODE
                  </a>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
 