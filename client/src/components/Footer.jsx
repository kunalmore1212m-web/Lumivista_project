import logo from "../assets/logo.png";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="footer-logo" href="/" aria-label="Lumivista home">
            <img src={logo} alt="Lumivista — Illuminate. Inspire. Impact." />
          </a>
          <p>Brand navigators, not just designers. Branding, digital and performance marketing for growing businesses.</p>
          <nav className="footer-socials" aria-label="Social media">
            <a href="https://www.instagram.com/" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="footer-social-dot" cx="17.5" cy="6.7" r="1" /></svg>
            </a>
            <a href="https://www.linkedin.com/" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v10M5 5v.1M10 19v-6a4 4 0 0 1 8 0v6M10 10v9" /></svg>
            </a>
            <a href="https://x.com/" aria-label="X">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4l14 16M19 4 5 20M5 4h4l10 16h-4z" /></svg>
            </a>
          </nav>
        </div>

        <nav className="footer-column" aria-label="Explore">
          <h2>Explore</h2>
          <a href="/about">About</a>
          <a href="/work">Work</a>
          <a href="/#case-studies">Case Studies</a>
          <a href="/#videos">Videos</a>
          <a href="/contact">Contact</a>
        </nav>

        <nav className="footer-column" aria-label="Services">
          <h2>Services</h2>
          <a href="/services">Branding &amp; Creative Design</a>
          <a href="/services">Digital Marketing</a>
          <a href="/services">Performance Marketing</a>
          <a href="/services">Industrial Branding</a>
        </nav>

        <address className="footer-column footer-contact">
          <h2>Get in touch</h2>
          <a href="tel:+917710979446">+91 77109 79446</a>
          <a href="mailto:rhitvikverma.1999@gmail.com">rhitvikverma.1999@gmail.com</a>
          <span>Pune, Maharashtra, India</span>
        </address>
      </div>

      <div className="footer-bottom">
        <p>{'\u00a9'} {new Date().getFullYear()} Lumivista. All rights reserved.</p>
        <a href="/">Back to top</a>
      </div>
    </footer>
  );
}

export default Footer;
