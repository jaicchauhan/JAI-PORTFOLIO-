import { education } from "../data.js";

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="section-header">
        <span className="level-tag">LEVEL 01</span>
        <h2>EDUCATION</h2>
      </div>

      <div className="pixel-card edu-card">
        <div className="edu-top">
          <div>
            <h3>{education.school}</h3>
            <p className="edu-qual">{education.qualification}</p>
          </div>
          <span className="edu-period">{education.period}</span>
        </div>

        <div className="edu-grade">
          <span className="grade-badge">{education.grades}</span>
        </div>

        <h4 className="edu-subhead">ACHIEVEMENTS &amp; ACTIVITIES</h4>
        <ul className="edu-highlights">
          {education.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
