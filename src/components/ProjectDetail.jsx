import { useParams, Link } from "react-router-dom";
import { projects } from "../data.js";
import Footer from "./Footer.jsx";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="section detail-page">
        <p className="pixel-text">404 — LEVEL NOT FOUND</p>
        <Link className="pill-btn small" to="/">
          ← BACK TO HOME
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="section detail-page">
        <Link className="back-link" to="/">
          ← BACK TO HOME
        </Link>

        <div className="section-header detail-header">
          <span className="level-tag">PROJECT FILE</span>
          <h2>{project.name}</h2>
          <p className="detail-tagline">{project.tagline}</p>
        </div>

        {project.stats && (
          <div className="stat-grid">
            {project.stats.map((s) => (
              <div className="pixel-card stat-card" key={s.label}>
                <span className="stat-card-value">{s.value}</span>
                <span className="stat-card-label">{s.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className="skill-chips detail-chips">
          {project.tech?.map((t) => (
            <span className="chip" key={t}>
              {t}
            </span>
          ))}
        </div>

        {project.details.map((section) => (
          <div className="detail-section" key={section.heading}>
            <h3>{section.heading}</h3>
            {section.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            {section.images?.map((img) => (
              <figure className="detail-figure" key={img.src}>
                <img src={img.src} alt={img.caption} loading="lazy" />
                <figcaption>{img.caption}</figcaption>
              </figure>
            ))}
          </div>
        ))}

        <Link className="pill-btn" to="/">
          ← BACK TO HOME
        </Link>
      </section>
      <Footer />
    </>
  );
}