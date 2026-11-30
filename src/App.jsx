import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Hero from "./components/Hero.jsx";
import Education from "./components/Education.jsx";
import Certifications from "./components/Certifications.jsx";
import Projects from "./components/Projects.jsx";
import ProjectDetail from "./components/ProjectDetail.jsx";
import Experience from "./components/Experience.jsx";
import Footer from "./components/Footer.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Home() {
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
      <div className="dot-trail" aria-hidden="true">
        • • • • • • • • • •
      </div>
      <Experience />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
      </Routes>
    </>
  );
}