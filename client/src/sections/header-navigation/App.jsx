import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/logo.png";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "#expertise"],
  ["Work", "#selected-work"],
  ["Case Studies", "#selected-work"],
  ["Videos", "#selected-work"],
  ["Contact", "#contact"],
];

export default function HeaderNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="header-navigation">
      <header className="navigation-bar">
        <div className="navigation-inner">
          <Link className="navigation-brand" to="/" aria-label="Lumivista home" onClick={closeMenu}>
            <img src={logo} alt="Lumivista — Illuminate. Inspire. Impact." />
          </Link>

          <nav id="lumivista-navigation-links" className={`navigation-links${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
            {links.map(([label, href]) => (
              <a className={(label === "Home" && pathname === "/") || (label === "About" && pathname === "/about") ? "is-current" : ""} href={href} key={label} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </nav>

          <a className="navigation-cta" href="/#contact" onClick={closeMenu}>
            Book a Free Call
          </a>

          <button
            className={`navigation-toggle${menuOpen ? " is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="lumivista-navigation-links"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
    </div>
  );
}
