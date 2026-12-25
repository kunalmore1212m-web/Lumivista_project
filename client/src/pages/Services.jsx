import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BarChart3, Compass, Factory, Layers, MousePointerClick, Package, PanelsTopLeft, Search, Share2, Sparkles, Target, TrendingUp, UsersRound } from 'lucide-react';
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
  const hubRef = useRef(null);
  const orbitRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeKind, setActiveKind] = useState(null);
  const [hubGeometry, setHubGeometry] = useState({ width: 0, height: 0, wires: [] });

  const updateWires = useCallback(() => {
    const hubEl = hubRef.current;
    const orbitEl = orbitRef.current;
    if (!hubEl || !orbitEl) return;

    const hubRect = hubEl.getBoundingClientRect();
    const orbitRect = orbitEl.getBoundingClientRect();
    const orbitCx = orbitRect.left - hubRect.left + orbitRect.width / 2;
    const orbitCy = orbitRect.top - hubRect.top + orbitRect.height / 2;
    const orbitR = orbitRect.width / 2 + 12;

    const wires = services
      .map((service, index) => {
        const cardEl = cardRefs.current[index];
        if (!cardEl) return null;

        const cardRect = cardEl.getBoundingClientRect();
        const cardCenterX = cardRect.left - hubRect.left + cardRect.width / 2;
        const horizontalGap = Math.abs(cardCenterX - orbitCx);

        // Only draw radial side wires when cards sit on left/right sides of the center orb
        if (horizontalGap < orbitRect.width * 0.45) return null;

        const isLeft = cardCenterX < orbitCx;
        const sx = isLeft ? cardRect.right - hubRect.left : cardRect.left - hubRect.left;
        const sy = cardRect.top - hubRect.top + cardRect.height / 2;

        const dx = sx - orbitCx;
        const dy = sy - orbitCy;
        const dist = Math.hypot(dx, dy) || 1;
        const ux = dx / dist;
        const uy = dy / dist;

        const ex = orbitCx + ux * orbitR;
        const ey = orbitCy + uy * orbitR;

        const spanX = Math.max(26, Math.abs(ex - sx) * 0.45);
        const c1x = sx + (isLeft ? spanX : -spanX);
        const c1y = sy;
        const c2x = ex + ux * 36;
        const c2y = ey + uy * 36;

        return {
          kind: service.kind,
          sx,
          sy,
          ex,
          ey,
          d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`,
        };
      })
      .filter(Boolean);

    setHubGeometry({
      width: hubRect.width,
      height: hubRect.height,
      wires,
    });
  }, []);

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

  useLayoutEffect(() => {
    let active = true;
    updateWires();
    const hubEl = hubRef.current;
    let ro;
    if (typeof ResizeObserver !== 'undefined' && hubEl) {
      ro = new ResizeObserver(() => updateWires());
      ro.observe(hubEl);
    }
    document.fonts?.ready?.then(() => {
      if (active) updateWires();
    });
    window.addEventListener('resize', updateWires);
    return () => {
      active = false;
      ro?.disconnect();
      window.removeEventListener('resize', updateWires);
    };
  }, [updateWires]);

  const handlePillClick = (index, kind) => {
    setActiveKind(kind);
    const cardEl = cardRefs.current[index];
    if (cardEl) cardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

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
        <div className="services-list__inner" ref={hubRef}>
          {hubGeometry.wires.length > 0 && (
            <svg
              className="services-hub__wires"
              viewBox={`0 0 ${hubGeometry.width} ${hubGeometry.height}`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="hub-wire-base" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(16, 175, 212, 0.34)" />
                  <stop offset="50%" stopColor="rgba(18, 198, 232, 0.72)" />
                  <stop offset="100%" stopColor="rgba(16, 175, 212, 0.34)" />
                </linearGradient>
                <linearGradient id="hub-wire-active" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0898bc" />
                  <stop offset="50%" stopColor="#16e0fa" />
                  <stop offset="100%" stopColor="#0898bc" />
                </linearGradient>
              </defs>
              {hubGeometry.wires.map((wire) => {
                const isActive = activeKind === wire.kind;
                return (
                  <g key={wire.kind} className={`services-hub__wire${isActive ? ' is-active' : ''}`}>
                    <path className="services-hub__wire-glow" d={wire.d} />
                    <path className="services-hub__wire-path" d={wire.d} />
                    <circle className="services-hub__node-card" cx={wire.sx} cy={wire.sy} r={isActive ? 5.5 : 4} />
                    <circle className="services-hub__node-ring" cx={wire.ex} cy={wire.ey} r={isActive ? 8 : 5.5} />
                    <circle className="services-hub__node-core" cx={wire.ex} cy={wire.ey} r={isActive ? 3.5 : 2.5} />
                  </g>
                );
              })}
            </svg>
          )}
          <aside className="services-list__intro">
            <span className="services-list__eyebrow">OUR SERVICES</span>
            <p>Full-Service Brand Partner</p>
            <div className="services-list__visual">
              <span className="services-list__visual-label">STRATEGIC 360&#176; BRAND SOLUTIONS</span>
              <div className="services-list__visual-orbit" ref={orbitRef}>
                <span className="services-list__orbit-ring" aria-hidden="true" />
                <h2>What<br /><span>we do</span></h2>
                <span>360&#176;</span>
              </div>
              <p>Build it. Tell it. Grow it.</p>
              <ul>
                {services.map((service, index) => (
                  <li key={service.kind}>
                    <button
                      type="button"
                      className={`services-hub__pill${activeKind === service.kind ? ' is-active' : ''}`}
                      onMouseEnter={() => setActiveKind(service.kind)}
                      onMouseLeave={() => setActiveKind(null)}
                      onFocus={() => setActiveKind(service.kind)}
                      onBlur={() => setActiveKind(null)}
                      onClick={() => handlePillClick(index, service.kind)}
                    >
                      <span className="services-hub__pill-dot" aria-hidden="true" />
                      {service.pill}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
          <div className="services-list__items">
            {services.map(({ title, kind, features }, index) => {
              const TitleIcon = serviceVisuals[kind].title;
              return <article
                ref={(el) => { cardRefs.current[index] = el; }}
                className={`service-row services-list__row service-row--${kind}${activeKind === kind ? ' is-highlighted' : ''}`}
                data-number={`0${index + 1}`}
                key={title}
                onMouseEnter={() => setActiveKind(kind)}
                onMouseLeave={() => setActiveKind(null)}
              >
                <span className="services-list__number">0{index + 1}</span>
                <div className="services-list__content">
                  <h3>
                    <TitleIcon className="service-card__title-icon" aria-hidden="true" />
                    <span>{title}</span>
                  </h3>
                  <span className="service-card__title-rule" aria-hidden="true" />
                </div>
                <div className="services-list__details">
                  <p>
                    {kind === 'branding' && <>Build a <strong>strong, memorable and consistent brand identity</strong> across every touchpoint.</>}
                    {kind === 'digital' && <>Grow your brand&apos;s <strong>online presence</strong> with strategy-led content, social media and SEO.</>}
                    {kind === 'performance' && <>Generate <strong>real business results</strong> with high-performing ad campaigns and <strong>lead generation.</strong></>}
                    {kind === 'industrial' && <>Create a <strong>clear, consistent identity</strong> for manufacturers, engineering and B2B businesses.</>}
                  </p>
                  <ul>{features.map((feature, featureIndex) => {
                    const FeatureIcon = serviceVisuals[kind].features[featureIndex];
                    return <li key={feature}>
                      <FeatureIcon className="service-card__feature-icon" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>;
                  })}</ul>
                </div>
                <Link
                  className="services-list__link"
                  to="/contact"
                  state={{ service: title }}
                  aria-label={`Discuss ${title}`}
                  onFocus={() => setActiveKind(kind)}
                  onBlur={() => setActiveKind(null)}
                >
                  <span>Explore {kind}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </article>;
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
            <h3>Personalized brand solutions available.</h3>
            <p>Tell us what you need.</p>
          </div>
          <Link to="/contact">Contact Us <span aria-hidden="true"></span></Link>
        </div>
      </section>
    </main>
  );
}

export default Services;
