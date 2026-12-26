import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Compass, Factory, Layers, MousePointerClick, Package, PanelsTopLeft, Search, Share2, Sparkles, Target, TrendingUp, UsersRound } from 'lucide-react';
import serviceHero from '../assets/service_hero.png';

const services = [
  {
    title: 'Branding & Creative Design',
    pill: 'Brand',
    description: 'Build a strong, memorable and consistent brand identity across every touchpoint.',
    image: '/portfolio/wudfactory.jpg',
    alt: 'Product packaging and branding design for WudFactory',
    kind: 'branding',
    features: ['Brand identity', 'Creative direction', 'Collateral design', 'Product & packaging'],
  },
  {
    title: 'Digital Marketing',
    pill: 'Digital',
    description: "Grow your brand's online presence with strategy-led content, social media and SEO.",
    image: '/portfolio/pacific-profile.jpg',
    alt: 'Digital and corporate branding for Pacific Solargy',
    kind: 'digital',
    features: ['Social media', 'Content strategy', 'Website', 'SEO'],
  },
  {
    title: 'Performance Marketing',
    pill: 'Performance',
    description: 'Generate real business results with high-performing ad campaigns and lead generation.',
    image: '/portfolio/everra-flyers.jpg',
    alt: 'Marketing campaign design for Everra Cleantech',
    kind: 'performance',
    features: ['Meta & Google ads', 'Lead generation', 'Landing pages', 'Reporting'],
  },
  {
    title: 'Industrial Branding',
    pill: 'Industrial',
    description: 'Create a clear, consistent identity for manufacturers, engineering and B2B businesses.',
    image: '/portfolio/ds-cables-switchgear.jpg',
    alt: 'Industrial branding for DS Cables and Switchgear',
    kind: 'industrial',
    features: ['Company profiles', 'Catalogs', 'Packaging', 'Signage & trade shows'],
  },
];

const serviceVisuals = {
  branding: { title: Sparkles, features: [Sparkles, Compass, Layers, Package] },
  digital: { title: TrendingUp, features: [Share2, Sparkles, PanelsTopLeft, Search] },
  performance: { title: Target, features: [MousePointerClick, UsersRound, PanelsTopLeft, BarChart3] },
  industrial: { title: Factory, features: [Factory, Layers, Package, Compass] },
};

function Services() {
  const [activeKind, setActiveKind] = useState('branding');
  const [isStacked, setIsStacked] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches
  ));

  useEffect(() => {
    const media = window.matchMedia('(max-width: 1023px)');
    const updateLayout = (event) => setIsStacked(event.matches);
    media.addEventListener('change', updateLayout);
    return () => media.removeEventListener('change', updateLayout);
  }, []);

  return (
    <main className="services-page">
      <section className="services-hero" aria-labelledby="services-title">
        <img className="services-hero__art" src={serviceHero} alt="" aria-hidden="true" />
        <div className="services-hero__copy">
          <span className="services-hero__eyebrow"><i /> OUR SERVICES</span>
          <h2 id="services-title">Complete Branding &amp; Marketing <span>Solutions</span></h2>
          <p>End-to-end creative and performance marketing services designed to build distinctive identities, strengthen your digital presence, generate qualified leads, and scale your brand with measurable, long-term business impact.</p>
        </div>
      </section>
      <section className="services-panels" aria-labelledby="services-panels-title">
        <div className="services-panels__inner">
          <header className="services-panels__header">
            <p className="services-panels__label">Full-Service Brand Partner</p>
            <h2 id="services-panels-title">What <em>we do</em>{' '}<span>360&#176;</span></h2>
            <div className="services-panels__tagline">
              <p><strong>Build it. Tell it. Grow it.</strong></p>
            </div>
          </header>
          <div className="services-panels__row">
            {services.map(({ title, kind, features }, index) => {
              const isOpen = isStacked || activeKind === kind;
              const panelId = `services-panel-${kind}`;
              return (
                <article
                  className={`services-panel${isOpen ? ' is-open' : ''}`}
                  key={kind}
                  onMouseEnter={() => { if (!isStacked) setActiveKind(kind); }}
                  onClick={() => { if (!isStacked) setActiveKind(kind); }}
                  onFocusCapture={() => { if (!isStacked) setActiveKind(kind); }}
                >
                  <button
                    className="services-panel__trigger"
                    type="button"
                    aria-label={`${title}, ${isOpen ? 'expanded' : 'expand'}`}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={(event) => {
                      event.stopPropagation();
                      if (!isStacked) setActiveKind(kind);
                    }}
                  >
                    <span className="services-panel__closed-index" aria-hidden="true">0{index + 1}</span>
                    <span className="services-panel__closed-title" aria-hidden="true">{title}</span>
                    <span className="services-panel__open-index" aria-hidden="true">0{index + 1}</span>
                    <span className="services-panel__open-title" aria-hidden="true">{title}</span>
                    <span className="services-panel__plus" aria-hidden="true">+</span>
                  </button>
                  <h3 className="services-panel__mobile-title">
                    <span>0{index + 1}</span>{title}
                  </h3>
                  <div
                    className="services-panel__body"
                    id={panelId}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                  >
                    <p className="services-panel__description">
                      {kind === 'branding' && <>Build a <strong>strong, memorable and consistent brand identity.</strong></>}
                      {kind === 'digital' && <>Grow your brand&apos;s <strong>online presence</strong> with strategy-led content.</>}
                      {kind === 'performance' && <>Generate <strong>real business results</strong> with high-performing ads.</>}
                      {kind === 'industrial' && <>Create a <strong>clear, consistent identity</strong> for manufacturers.</>}
                    </p>
                    <ul aria-label={`${title} services`}>
                      {features.map((feature, featureIndex) => {
                        const FeatureIcon = serviceVisuals[kind].features[featureIndex];
                        return (
                          <li key={feature}>
                            <ArrowRight aria-hidden="true" />
                            <span>{feature}</span>
                            <FeatureIcon className="services-panel__feature-icon" aria-hidden="true" />
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <Sparkles className="services-panel__star" aria-hidden="true" />
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="services-expertise" aria-labelledby="services-expertise-title">
        <span className="services-expertise__eyebrow"><i /> OUR EXPERTISE</span>
        <h2 id="services-expertise-title">One Brand, <span>Every Touchpoint</span></h2>
        <div className="services-expertise__grid">
          <article className="services-expertise__card services-expertise__card--industrial">
            <div className="services-expertise__card-heading">
              <h3>Industrial Branding</h3>
              <p>Branding for manufacturers, engineering and B2B businesses.</p>
            </div>
            <ul>
              <li><span aria-hidden="true">✓</span> Identity systems</li>
              <li><span aria-hidden="true">✓</span> Company profiles and catalogs</li>
              <li><span aria-hidden="true">✓</span> Packaging and collateral</li>
              <li><span aria-hidden="true">✓</span> Signage and trade-show materials</li>
            </ul>
            <Link to="/#work">See industrial work <span aria-hidden="true">→</span></Link>
          </article>
          <article className="services-expertise__card services-expertise__card--digital">
            <div className="services-expertise__card-heading">
              <h3>Digital Branding</h3>
              <p>Consistent branding across your online touchpoints.</p>
            </div>
            <ul>
              <li><span aria-hidden="true">✓</span> Social media templates</li>
              <li><span aria-hidden="true">✓</span> Ad creatives</li>
              <li><span aria-hidden="true">✓</span> Website content</li>
              <li><span aria-hidden="true">✓</span> Platform guidelines</li>
            </ul>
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
            <h2>Personalized brand solutions available</h2>
            <p>Tell us what you need.</p>
          </div>
          <Link to="/contact">Contact Us <span aria-hidden="true"></span></Link>
        </div>
      </section>
    </main>
  );
}

export default Services;
