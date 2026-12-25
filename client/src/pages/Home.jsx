import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers3, Monitor, ChartNoAxesColumnIncreasing } from 'lucide-react';
import hero1 from '../assets/Hero1.png';
import hero2 from '../assets/Hero2.png';
import logo from '../assets/logo.png';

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
      <section className="home-hero-image" aria-label="Lumivista brand and creative services">
        <div className="home-hero-top">
          <div className="home-hero-copy">
            <div className="home-hero-copy__eyebrow"><i /> BRAND <span>/</span> DESIGN <span>/</span> MARKETING</div>
            <h1>Crafting Brands<br />That <span>Connect</span></h1>
            <p>A branding and digital marketing studio for businesses that want to stand out, grow faster and create a lasting impact.</p>
            <div className="home-hero-copy__actions">
              <Link className="button button--primary" to="/contact">Book a Free Call </Link>
              <Link className="button button--secondary" to="/videos">Watch Showreel</Link>
            </div>
            <div className="home-hero-copy__specialties"><span>Industrial Branding</span><span>Digital Branding</span><span>Performance Marketing</span></div>
          </div>
          <div className="home-hero-art-collage">
            <img src={hero1} alt="Lumivista brand and creative services" />
          </div>
        </div>
        <div className="home-hero-bottom">
          <div className="home-hero-art-building" aria-hidden="true">
            <img src={hero2} alt="" />
          </div>
          <div className="home-hero-services" aria-labelledby="home-hero-services-title">
            <div className="home-hero-services__heading">
              <div>
                <span className="home-hero-services__eyebrow"><i /> OUR EXPERTISE</span>
                <h2 id="home-hero-services-title">From Brand Identity to <span>Business Growth</span></h2>
              </div>
              <p>A 360° branding and marketing partner helping startups and growing businesses build strong, relevant and memorable brands.</p>
            </div>
            <div className="home-hero-services__grid">
              <Link to="/contact" className="home-hero-service-card">
                <Layers3 aria-hidden="true" />
                <span><h3>Branding &amp; Creative Design</h3><small>Distinctive identities, creative direction, collateral and packaging that make your brand recognizable and consistent.</small></span>
              </Link>
              <Link to="/contact" className="home-hero-service-card">
                <Monitor aria-hidden="true" />
                <span><h3>Digital Marketing</h3><small>Useful content, social media, websites and SEO that build visibility and help your audience find you.</small></span>
              </Link>
              <Link to="/contact" className="home-hero-service-card">
                <ChartNoAxesColumnIncreasing aria-hidden="true" />
                <span><h3>Performance Marketing</h3><small>Focused ad campaigns, landing pages and lead generation, guided by clear reporting and ongoing optimization.</small></span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-work" id="work" aria-labelledby="featured-work-title">
        <div className="featured-work__heading">
          <div className="featured-work__heading-copy">
            <span className="featured-work__kicker"><i /> FEATURED WORK</span>
            <h2 id="featured-work-title">Our Work Speaks. <span>Brands That Shine</span></h2>
          </div>
          <Link className="featured-work__button" to="/work" id="case-studies">See Full Portfolio</Link>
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
      </section>
      <section className="closing-cta home-closing-cta" aria-labelledby="closing-cta-title">
        <div className="closing-cta__copy">
          <h2 id="closing-cta-title">Ready to build a brand that connects?</h2>
          <div className="home-closing-cta__details">
            <p>Tell us about your business. We reply within 24 hours.</p>
            {/* <span>✓ 30-min strategy call · No obligation</span> */}
          </div>
        </div>
        <Link className="closing-cta__button" to="/contact">Book a Free Call </Link>
      </section>
      <span id="videos" className="anchor-marker" />
      <span id="contact" className="anchor-marker" />
    </main>
  );
}
