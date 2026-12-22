import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import serviceHero from '../assets/service_hero.png';
import { Layers3, ChartNoAxesCombined, Megaphone, ArrowRight, Check } from 'lucide-react';

const services = [
  { title: 'Branding & Creative Design', description: 'Build a strong, memorable and consistent brand identity across every touchpoint.', points: ['Logo & visual identity', 'Brand guidelines', 'Packaging & print design'], icon: Layers3, kind: 'branding' },
  { title: 'Digital Marketing', description: "Grow your brand's online presence with strategy-led content, social media and SEO.", points: ['Social media management', 'Content strategy', 'SEO & website growth'], icon: ChartNoAxesCombined, kind: 'digital' },
  { title: 'Performance Marketing', description: 'Generate real business results with high-performing ad campaigns and lead generation.', points: ['Meta & Google Ads', 'Lead generation funnels', 'Conversion tracking & reporting'], icon: Megaphone, kind: 'performance' },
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
        {services.map(({ title, description, points = [], icon: Icon, kind }, index) => (
          <article className={`service-row service-row--${kind} service-row--image-${index % 2 === 0 ? 'left' : 'right'}`} data-number={`0${index + 1}`} key={title}>
            {/* Replace this visual panel with an img element when a service photo is ready. */}
            <div className="service-row__visual" aria-hidden="true"><Icon strokeWidth={1.25} /></div>
            <div className="service-row__content" data-number={`0${index + 1}`}>
              <div className="service-row__eyebrow">
                <span className="service-row__mini-icon" aria-hidden="true"><Icon strokeWidth={1.8} /></span>
                <span>0{index + 1} / SERVICE</span>
              </div>
              <h2>{title}</h2>
              <p>{description}</p>
              <ul>
                {(points.length ? points : ['Social media management', 'Content strategy', 'SEO & website growth']).map((point) => <li key={point}><Check size={17} aria-hidden="true" />{point}</li>)}
              </ul>
              <Link className="service-row__link" to="/contact">Learn more <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </article>
        ))}
      </section>
      <section className="services-expertise" aria-labelledby="services-expertise-title">
        <span className="services-expertise__eyebrow"><i /> OUR EXPERTISE</span>
        <h2 id="services-expertise-title">Industrial Branding &amp; <span>Digital Branding</span></h2>
        <div className="services-expertise__grid">
          <article className="services-expertise__card services-expertise__card--industrial">
            <h3>Industrial Branding</h3>
            <p>Identity systems, profiles, catalogs, packaging, signage and trade-show materials for manufacturing, engineering and B2B brands.</p>
            <Link to="/#work">See industrial work <span aria-hidden="true">→</span></Link>
          </article>
          <article className="services-expertise__card">
            <h3>Digital Branding</h3>
            <p>Consistent online branding through social media templates, ad creatives, website content and platform guidelines.</p>
            <Link to="/#work">See digital work <span aria-hidden="true">→</span></Link>
          </article>
        </div>
      </section>
      <section className="services-performance" aria-labelledby="services-performance-title">
        <span className="services-expertise__eyebrow"><i /> PERFORMANCE MARKETING</span>
        <h2 id="services-performance-title">Plan. Launch. Optimize. <span>Scale.</span></h2>
        <p className="services-performance__intro">We report what matters: leads, cost per lead, ROAS and<br className="services-performance__break" /> conversions.</p>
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
