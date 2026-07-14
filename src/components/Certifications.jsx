import { certifications } from "../data.js";

export default function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="section-header">
        <span className="level-tag">LEVEL 02</span>
        <h2>CERTIFICATIONS</h2>
      </div>

      <div className="cert-grid">
        {certifications.map((cert, i) => (
          <article className="pixel-card cert-card" key={cert.name}>
            <div className="cert-top">
              <span className="cert-index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="cert-issuer">{cert.issuer}</span>
            </div>

            <h3 className="cert-name">
              {cert.link ? (
                <a href={cert.link} target="_blank" rel="noreferrer">
                  {cert.name} ↗
                </a>
              ) : (
                cert.name
              )}
            </h3>

            <div className="skill-chips">
              {cert.skills.map((skill) => (
                <span className="chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
