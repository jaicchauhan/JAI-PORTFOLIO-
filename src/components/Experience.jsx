import { experience } from "../data.js";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-header">
        <span className="level-tag">LEVEL 04</span>
        <h2>EXPERIENCE</h2>
      </div>

      <div className="cert-grid">
        {experience.map((job, i) => (
          <article className="pixel-card cert-card" key={job.org}>
            <div className="cert-top">
              <span className="cert-index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="cert-issuer">{job.period}</span>
            </div>

            <h3 className="cert-name">{job.org}</h3>
            <p className="project-tagline">{job.role}</p>

            <ul className="edu-highlights exp-points">
              {job.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>

            {job.link && (
              <a className="pill-btn small" href={job.link} target="_blank" rel="noreferrer">
                VISIT SITE
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
