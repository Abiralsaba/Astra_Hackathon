import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="academy academy-footer">
      <div className="academy-wrap">
        <div className="footer-main">
          <div>
            <Link to="/" className="footer-brand">✚ ASTRA</Link>
            <p>
              Vision-based surgical education concept<br />
              for students and educators.
            </p>
          </div>
          <nav aria-label="Prototype previews">
            <h2>Explore Previews</h2>
            <Link to="/library">Training catalog mockup</Link>
            <Link to="/briefing/cardio-anatomy-lab">Cardiac anatomy preview</Link>
            <Link to="/library/basic-skills">Basic surgical skills</Link>
            <Link to="/preview/cardio-cabg-anastomosis">CABG UI mockup (mock data)</Link>
          </nav>
          <nav aria-label="Project status and legal">
            <h2>Round 1 Submission</h2>
            <Link to="/#about">About ASTRA</Link>
            <Link to="/roadmap">Development status &amp; roadmap</Link>
            <a href="/models/cardiac-hero-credit.txt">3D Model credits (CC-BY-4.0)</a>
          </nav>
        </div>
        <div className="footer-legal">
          <span>© 2026 ASTRA · MIT License</span>
          <p>
            Aethermind 2026 Round 1 Frontend Prototype — static landing page, visual 3D previews, and clickable UI mockups using mock data only. No computer vision, physics simulation, AI/ML, or backend services are active in this build.
          </p>
          <a href="/models/cardiac-hero-credit.txt">Model credits</a>
        </div>
      </div>
    </footer>
  );
}
