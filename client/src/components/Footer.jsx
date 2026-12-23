import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="footer-logo" to="/" target="_blank" rel="noopener noreferrer" aria-label="Lumivista home">
            <img src={logo} alt="Lumivista — Illuminate. Inspire. Impact." />
          </Link>
          <p>Brand navigators, not just designers. Branding, digital and performance marketing for growing businesses.</p>
          <nav className="footer-socials" aria-label="Social media">
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.2v3.2H10V21h3.4Z" /></svg>
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="footer-social-dot" cx="17.5" cy="6.7" r="1" /></svg>
            </a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v10M5 5v.1M10 19v-6a4 4 0 0 1 8 0v6M10 10v9" /></svg>
            </a>
            <a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="X">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4l14 16M19 4 5 20M5 4h4l10 16h-4z" /></svg>
            </a>
          </nav>
        </div>

        <nav className="footer-column" aria-label="Explore">
          <h2>Explore</h2>
          <Link to="/about" target="_blank" rel="noopener noreferrer">About</Link>
          <Link to="/work" target="_blank" rel="noopener noreferrer">Work</Link>
          <Link to="/case-studies" target="_blank" rel="noopener noreferrer">Case Studies</Link>
          <Link to="/videos" target="_blank" rel="noopener noreferrer">Videos</Link>
          <Link to="/contact" target="_blank" rel="noopener noreferrer">Contact</Link>
        </nav>

        <nav className="footer-column" aria-label="Services">
          <h2>Services</h2>
          <Link to="/services" target="_blank" rel="noopener noreferrer">Branding &amp; Creative Design</Link>
          <Link to="/services" target="_blank" rel="noopener noreferrer">Digital Marketing</Link>
          <Link to="/services" target="_blank" rel="noopener noreferrer">Performance Marketing</Link>
          <Link to="/services" target="_blank" rel="noopener noreferrer">Industrial Branding</Link>
        </nav>

        <address className="footer-column footer-contact">
          <h2>Get in touch</h2>
          <a href="tel:+917710979446">+91 77109 79446</a>
          <a href="mailto:rhitvikverma.1999@gmail.com?subject=Enquiry%20from%20Lumivista%20website">
            rhitvikverma.1999@gmail.com
          </a>
          <span>Pune, Maharashtra, India</span>
        </address>
      </div>

      <div className="footer-bottom">
        <p>{'\u00a9'} {new Date().getFullYear()} Lumivista. All rights reserved.</p>
        <Link to="/" target="_blank" rel="noopener noreferrer">Back to top</Link>
      </div>
    </footer>
  );
}

export default Footer;
