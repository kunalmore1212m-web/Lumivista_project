import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Layers3, Monitor, ChartNoAxesColumnIncreasing } from 'lucide-react';
import heroCollage from '../assets/heroCollage.webp';
import architectureAccent from '../assets/architecture-accent.webp';
import logo from '../assets/logo.png';

const services = [
  {
    title: <>Branding &amp;<br />Creative Design</>,
    description: 'Brand identity, collateral design, product and packaging, and more.',
    icon: <Layers3 strokeWidth={1.7} />,
    className: 'service-card--featured',
  },
  {
    title: <>Digital<br />Marketing</>,
    description: 'Social media, content strategy, website and SEO.',
    icon: <Monitor strokeWidth={1.7} />,
    className: '',
  },
  {
    title: <>Performance<br />Marketing</>,
    description: 'Meta & Google ads, lead generation, landing pages and reporting.',
    icon: <ChartNoAxesColumnIncreasing strokeWidth={1.7} />,
    className: '',
  },
];

const featuredProjects = [
  { name: 'Everra Cleantech', category: 'Branding · Corporate Identity', image: '/portfolio/everra-flyers.jpg', alt: 'Everra Cleantech branding and product flyer designs' },
  { name: 'Pacific Solargy', category: 'Branding · Company Profile', image: '/portfolio/pacific-profile.jpg', alt: 'Pacific Solargy company profile and solar project designs' },
  { name: 'DS Cables & Switchgear', category: 'Rebrand · Brand Identity', image: '/portfolio/ds-cables-switchgear.jpg', alt: 'DS Cables and Switchgear brand and product designs' },
  { name: 'WudFactory', category: 'Packaging · Brand Design', image: '/portfolio/wudfactory.jpg', alt: 'WudFactory product packaging and branding' },
  { name: 'S.I.T Solutions', category: 'Corporate Profile · Collateral', image: '/portfolio/shobhit-it-solutions.jpg', alt: 'S.I.T Solutions corporate profile and collateral' },
  { name: 'Erfolge Energy', category: 'Brochure · Marketing Collateral', image: '/portfolio/erfolge-flyer.jpg', alt: 'Erfolge Energy brochure and marketing collateral' },
];

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="Lumivista home">
      <img className="brand__logo" src={logo} alt="Lumivista — Illuminate. Inspire. Impact." />
    </a>
  );
}

export default function App() {
  return (
    <main id="home" className="site-shell">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow">BRAND <i>/</i> DESIGN <i>/</i> MARKETING</div>
          <h1 id="hero-title">Crafting Brands<br />That <span>Connect</span></h1>
          <p className="hero-description">A branding and digital marketing studio for businesses<br className="desktop-break" /> that want to stand out, grow faster and create a lasting impact.</p>
          <div className="hero-actions">
            <Link className="button button--primary" to="/contact">Book a Free Call</Link>
            <Link className="button button--secondary" to="/videos"><span className="play-icon"><Play size={11} fill="currentColor" /></span> Watch Showreel</Link>
          </div>
          <div className="specialties"><span>Industrial Branding</span><span>Digital Branding</span><span>Performance Marketing</span></div>
        </div>

        <div className="hero-visual" aria-label="Selected Lumivista branding projects">
          <div className="visual-glow visual-glow--one" />
          <div className="visual-glow visual-glow--two" />
          <img className="hero-collage" src={heroCollage} alt="Selected branding work for Everra Cleantech, Pacific Solargy, DS Cables and WudFactory" />
        </div>
      </section>

      <section className="expertise" id="services" aria-labelledby="expertise-title">
        <img className="architecture-accent" src={architectureAccent} alt="" aria-hidden="true" />
        <div className="expertise-heading">
          <div className="expertise-title-block">
            <span className="section-kicker">OUR EXPERTISE</span>
            <h2 id="expertise-title">From Brand Identity<br />to <span>Business Growth</span></h2>
          </div>
          <p className="expertise-intro">A 360° branding and marketing partner helping startups and growing businesses build strong, relevant and memorable brands.</p>
        </div>
        <div className="service-grid" id="about">
          {services.map((service, index) => (
            <Link className={`service-card ${service.className}`} to="/contact" key={index}>
              <span className="service-icon">{service.icon}</span>
              <span className="service-content">
                <strong>{service.title}</strong>
                <small>{service.description}</small>
              </span>
              <span className="service-arrow"><ArrowRight size={16} /></span>
            </Link>
          ))}
        </div>
        <div className="expertise-feature">
          <div className="expertise-feature__copy">
            <h3>Industrial Branding &amp; Digital Branding</h3>
            <p>We build strong brands for manufacturers, industrial and B2B companies, product businesses and service companies — and keep the brand consistent across print, packaging and every online platform.</p>
          </div>
          <a className="expertise-feature__button" href="#work">See Industrial Work</a>
        </div>
      </section>

      <section className="featured-work" id="work" aria-labelledby="featured-work-title">
        <div className="featured-work__heading">
          <span className="featured-work__kicker"><i /> FEATURED WORK</span>
          <h2 id="featured-work-title">Our Work Speaks. <span>Brands That Shine.</span></h2>
        </div>
        <div className="featured-work__grid">
          {featuredProjects.map((project) => (
            <Link className="project-card" to="/contact" key={project.name} aria-label={`${project.name}: ${project.category}`}>
              <img src={project.image} alt={project.alt} loading="lazy" />
              <span className="project-card__shade" />
              <span className="project-card__details">
                <strong>{project.name}</strong>
                <small>{project.category}</small>
              </span>
              <span className="project-card__arrow" aria-hidden="true"><ArrowRight size={17} /></span>
            </Link>
          ))}
        </div>
        <Link className="featured-work__button" to="/work" id="case-studies">See Full Portfolio</Link>
      </section>
      <section className="closing-cta home-closing-cta" aria-labelledby="closing-cta-title">
        <div className="closing-cta__copy">
          <h2 id="closing-cta-title">Ready to build a brand that connects?</h2>
          <p>Tell us about your business. We reply within 24 hours.</p>
        </div>
        <Link className="closing-cta__button" to="/contact">Book a Free Call</Link>
      </section>
      <span id="videos" className="anchor-marker" />
      <span id="contact" className="anchor-marker" />
    </main>
  );
}
