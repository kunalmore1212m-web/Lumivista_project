import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import heroArt from '../assets/aboutHero.png';
import { Lightbulb, Orbit, BriefcaseBusiness, TrendingUp, Sprout, Paintbrush, HeartHandshake, Sunrise, Leaf } from 'lucide-react';
import { Card, CardBody } from '../components/ui/mors-card';

const highlights = [
  { icon: Lightbulb, title: 'Creative Brand Thinking', description: 'Strategic vision & identity' },
  { icon: Orbit, title: 'Multi-Industry Experience', description: 'Cross-sector insights & agility' },
  { icon: BriefcaseBusiness, title: 'Design + Marketing Under One Roof', description: 'Unified creative & strategy' },
  { icon: TrendingUp, title: 'Growth Focused Approach', description: 'Measurable, scalable outcomes' },
];

const reasons = [
  { icon: Sprout, title: 'Budget Friendly Services', description: 'Plans that fit your budget.' },
  { icon: Paintbrush, title: 'Customized Branding Solution', description: 'Identity made for your brand.' },
  { icon: Lightbulb, title: 'Creative + Strategic Thinking', description: 'Strategy meets creativity.' },
  { icon: HeartHandshake, title: 'One-on-One Attention', description: 'Direct, personal support.' },
  { icon: Sunrise, title: 'Startup Energy, Big Ideas', description: 'Fresh ideas to help you grow.' },
];

const processSteps = [
  { title: 'Discover', description: 'We study your business, audience and goals to find what sets you apart.', label: 'RESEARCH' },
  { title: 'Define', description: 'We shape your positioning, strategy and creative direction into a clear plan.', label: 'STRATEGY' },
  { title: 'Design', description: 'We create your identity, visuals and content so your brand feels truly yours.', label: 'CREATIVE' },
  { title: 'Deploy', description: 'We launch across print, digital and ad platforms with one consistent story.', label: 'LAUNCH' },
  { title: 'Deliver Results', description: 'We track performance, refine campaigns and help your brand keep growing.', label: 'IMPACT & GROWTH' },
];

function CountUp({ value, minDigits = 1 }) {
  const [count, setCount] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      ? value
      : 0
  ));
  const numberRef = useRef(null);

  useEffect(() => {
    const node = numberRef.current;
    if (!node) return undefined;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let frame;
    let startedAt;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const animate = (timestamp) => {
        startedAt ??= timestamp;
        const progress = Math.min((timestamp - startedAt) / 1400, 1);
        setCount(Math.round(value * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }, { threshold: 0.45 });

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={numberRef}>{String(count).padStart(minDigits, '0')}</span>;
}

export default function About() {
  return (
      <main className="about-page">
        <section className="about-hero" aria-labelledby="about-title">
          <div className="about-hero__backdrop" aria-hidden="true">
            <span className="about-hero__glow" />
            <span className="about-hero__blob about-hero__blob--one" />
            <span className="about-hero__blob about-hero__blob--two" />
            <span className="about-hero__blob about-hero__blob--three" />
            <span className="about-hero__dots" />
            <svg className="about-hero__lines" viewBox="0 0 800 420" preserveAspectRatio="xMaxYMid slice" fill="none">
              <path d="M 300 360 C 420 180, 560 120, 820 150" stroke="rgba(18, 184, 220, 0.24)" strokeWidth="1.2" />
              <path d="M 340 410 C 480 230, 620 180, 840 215" stroke="rgba(18, 184, 220, 0.16)" strokeWidth="1" />
              <path d="M 260 310 C 410 110, 590 48, 830 88" stroke="rgba(11, 143, 190, 0.15)" strokeWidth="1" strokeDasharray="4 7" />
            </svg>
          </div>
          <img className="about-hero__art" src={heroArt} alt="" aria-hidden="true" />
          <div className="about-hero__copy">
            <span className="about-eyebrow"><i /> ABOUT US</span>
            <h2 id="about-title">The Creative Force Behind <span>Growing Brands</span></h2>
            <p>We blend strategy, creativity and performance marketing to build distinctive brands, earn customer trust and support lasting growth.</p>
            <div className="about-hero__metrics" aria-label="Lumivista experience and impact">
              <div className="about-hero__metric">
                <strong><CountUp value={20} /><span className="about-hero__plus">+</span></strong>
                <span>Projects Delivered</span>
              </div>
              <div className="about-hero__metric">
                <strong><CountUp value={15} /><span className="about-hero__plus">+</span></strong>
                <span>Brands Supported</span>
              </div>
              <div className="about-hero__metric">
                <strong><CountUp value={5} minDigits={2} /></strong>
                <span>Core Process Steps</span>
              </div>
              <div className="about-hero__metric">
                <strong><CountUp value={3} minDigits={2} /></strong>
                <span>Service Categories</span>
              </div>
            </div>
          </div>
        </section>
        <section className="about-story" aria-labelledby="about-story-title">
          <figure className="about-story__photo">
            <img src="/founder.jpg" alt="Rhitvik Verma, Founder of Lumivista" />
            <figcaption><strong>Rhitvik Verma</strong><small>Founder, Lumivista</small></figcaption>
          </figure>
          <div className="about-story__copy">
            <h2 id="about-story-title">Our Story</h2>
            <p>Founded by Rhitvik Verma, Lumivista was built on a simple belief that great design and smart marketing can truly transform a business.
               Every business, no matter how small, deserves to be seen, heard and remembered.</p>
            <p>Rhitvik holds an MBA in Digital Marketing and combines strategic thinking with creative execution.
              What started as a creative passion is now a growing studio, partnering with startups and small and mid-sized businesses across industries.</p>
            <ul className="about-story__values">
              <li>Branding builds trust</li>
              <li>Consistent branding drives growth</li>
              <li>Small businesses deserve big ideas</li>
            </ul>
          </div>
        </section>
        <section className="about-highlights" aria-label="What makes Lumivista different">
          {highlights.map(({ icon: Icon, title, description }, index) => (
            <article className="about-highlight" key={title}>
              <span className="about-highlight__step">STEP {String(index + 1).padStart(2, '0')}</span>
              <span className="about-highlight__icon"><Icon strokeWidth={1.8} /></span>
              <strong>{title}</strong>
              <small>{description}</small>
            </article>
          ))}
        </section>
        <section className="about-why" aria-labelledby="about-why-title">
          <span className="about-why__eyebrow"><i /> WHY LUMIVISTA</span>
          <h2 id="about-why-title">Startup Energy, <span>Big Ideas</span></h2>
          <div className="about-why__grid">
            {reasons.map(({ icon: Icon, title, description }) => (
              <Card as="article" className="about-why__card" elevation="raised" padding="md" key={title}>
                <CardBody>
                  <span className="about-why__icon"><Icon strokeWidth={1.8} /></span>
                  <div className="about-why__copy">
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </CardBody>
              </Card>
            ))}
            <Card as="article" className="about-why__card about-why__values" elevation="raised" padding="md">
              <CardBody>
                <span className="about-why__icon"><Leaf strokeWidth={1.8} /></span>
                <div className="about-why__copy">
                  <h3>Our values</h3>
                  <p>Clarity, honesty and results.</p>
                </div>
              </CardBody>
            </Card>
          </div>
        </section>
        <section className="about-process" aria-labelledby="about-process-title">
          <span className="about-process__eyebrow"><i /> OUR PROCESS</span>
          <h2 id="about-process-title">From Idea to <span>Impact</span></h2>
          <ol className="about-process__steps">
            {processSteps.map(({ title, description, label }, index) => (
              <Card as="li" className="about-process__step" elevation="raised" padding="md" key={title}>
                <CardBody>
                  <span className="about-process__number">{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <small>{label}</small>
                </CardBody>
              </Card>
            ))}
          </ol>
        </section>
        <section className="closing-cta about-process__cta" aria-label="Book a discovery call">
          <div className="closing-cta__copy">
            <h2>Let’s build a brand that shines</h2>
            <p>Book a free 20-minute discovery call</p>
          </div>
          <Link className="closing-cta__button" to="/contact">Book a Free Call</Link>
        </section>
      </main>
  );
}
