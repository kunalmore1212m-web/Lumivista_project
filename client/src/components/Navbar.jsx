import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Videos', href: '/videos' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-header-wrap">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Lumivista home" onClick={closeMenu}>
          <img className="brand__logo" src={logo} alt="Lumivista" />
        </Link>
        <button className="mobile-menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} aria-label="Main navigation">
          {links.map(({ label, href }) => (
            <a
              className={`nav-link${(label === 'Home' && pathname === '/') || (label === 'About' && pathname === '/about') || (label === 'Services' && pathname === '/services') || (label === 'Work' && pathname === '/work') || (label === 'Case Studies' && pathname === '/case-studies') || (label === 'Videos' && pathname === '/videos') || (label === 'Contact' && pathname === '/contact') ? ' nav-link--active' : ''}${label === 'Services' ? ' nav-link--services' : ''}`}
              href={href}
              key={label}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <a className="header-cta" href="/contact" onClick={closeMenu}>Book a Free Call</a>
        </nav>
      </header>
    </div>
  );
}
