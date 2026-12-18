import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="footer-logo">VK<span>.</span></div>
      <p className="footer-copy">© 2026 Vangapandu Kundan. All Rights Reserved. Built with ♥ in Hyderabad.</p>
      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/certificates">Certificates</Link>
        <Link to="/education">Education</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div className="footer-socials">
        <a href="https://github.com/vangapandukundan" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="footer-social-btn"><i className="fab fa-github"></i></a>
        <a href="https://www.linkedin.com/in/kundan-student" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="footer-social-btn"><i className="fab fa-linkedin"></i></a>
      </div>
    </footer>
  );
}
