import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import serviceHero from '../assets/service_hero.png';

const services = [
  { title: 'Branding & Creative Design', description: 'Build a strong, memorable and consistent brand identity across every touchpoint.', image: '/portfolio/wudfactory.jpg', alt: 'Product packaging and branding design for WudFactory', kind: 'branding' },
  { title: 'Digital Marketing', description: "Grow your brand's online presence with strategy-led content, social media and SEO.", image: '/portfolio/pacific-profile.jpg', alt: 'Digital and corporate branding for Pacific Solargy', kind: 'digital' },
  { title: 'Performance Marketing', description: 'Generate real business results with high-performing ad campaigns and lead generation.', image: '/portfolio/everra-flyers.jpg', alt: 'Marketing campaign design for Everra Cleantech', kind: 'performance' },
  { title: 'Industrial Branding', description: 'Create a clear, consistent identity for manufacturers, engineering and B2B businesses.', image: '/portfolio/ds-cables-switchgear.jpg', alt: 'Industrial branding for DS Cables and Switchgear', kind: 'industrial' },
];

function Services() {
  useEffect(() => {
    const rows = document.querySelectorAll('.service-row');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      rows.forEach((row) => row.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="services-page">
      <section className="services-hero" aria-labelledby="services-title">
        <img className="services-hero__art" src={serviceHero} alt="" aria-hidden="true" />
        <div className="services-hero__copy">
          <span className="services-hero__eyebrow"><i /> OUR SERVICES</span>
          <h1 id="services-title">Complete Branding &amp;<br />Marketing <span>Solutions</span></h1>
          <p>End-to-end creative and performance services to build, grow and scale your brand.</p>
        </div>
      </section>
      <section className="services-list" aria-label="Our services">
        {services.map(({ title, description, image, alt, kind }, index) => (
          <article className={`service-row service-row--${kind} service-row--image-${index % 2 === 0 ? 'left' : 'right'}`} data-number={`0${index + 1}`} key={title}>
            <div className="service-row__visual"><img src={image} alt={alt} loading="lazy" /></div>
            <div className="service-row__content" data-number={`0${index + 1}`}>
              <h2>{title}</h2>
              <p>{description}</p>
              <Link className="service-row__link" to="/contact">More</Link>
            </div>
          </article>
        ))}
      </section>
      <section className="services-expertise" aria-labelledby="services-expertise-title">
        <span className="services-expertise__eyebrow"><i /> OUR EXPERTISE</span>
        <h2 id="services-expertise-title">One Brand, <span>Every Touchpoint</span></h2>
        <div className="services-expertise__grid">
          <article className="services-expertise__card services-expertise__card--industrial">
            <h3>Industrial Branding</h3>
            <p>Identity systems, profiles, catalogs, packaging, signage and trade-show materials for manufacturing, engineering and B2B brands.</p>
            <Link to="/#work">See industrial work <span aria-hidden="true">→</span></Link>
          </article>
          <article className="services-expertise__card services-expertise__card--digital">
            <h3>Digital Branding</h3>
            <p>Consistent online branding through social media templates, ad creatives, website content and platform guidelines.</p>
            <Link to="/#work">See digital work <span aria-hidden="true">→</span></Link>
          </article>
        </div>
      </section>
      <section className="services-performance" aria-labelledby="services-performance-title">
        <span className="services-expertise__eyebrow"><i /> PERFORMANCE MARKETING</span>
        <h2 id="services-performance-title">Plan. Launch. Optimize. <span>Scale</span></h2>
        {/* <p className="services-performance__intro">We report what matters: leads, cost per lead, ROAS and<br className="services-performance__break" /> conversions.</p> */}
        <div className="services-performance__cta">
          <div>
            <h3>Personalized brand solutions available.</h3>
            <p>Tell us what you need.</p>
          </div>
          <Link to="/contact">Contact Us <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}

export default Services;
