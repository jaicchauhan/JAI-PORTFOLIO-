import Hero from "./components/Hero.jsx";
import Education from "./components/Education.jsx";
import Certifications from "./components/Certifications.jsx";
import Projects from "./components/Projects.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Hero />
      <div className="dot-trail" aria-hidden="true">
        • • • • • • • • • •
      </div>
      <Education />
      <div className="dot-trail" aria-hidden="true">
        • • • • • • • • • •
      </div>
      <Certifications />
      <div className="dot-trail" aria-hidden="true">
        • • • • • • • • • •
      </div>
      <Projects />
      <Footer />
    </>
  );
}
