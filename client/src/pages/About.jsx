import { Link } from 'react-router-dom';
import heroArt from '../assets/aboutHero.png';
import { Lightbulb, Orbit, BriefcaseBusiness, TrendingUp, Sprout, Paintbrush, HeartHandshake, Sunrise, Leaf } from 'lucide-react';
import { Card, CardBody } from '../components/ui/mors-card';

const highlights = [
  { icon: Lightbulb, text: <>Creative<br />Brand Thinking</> },
  { icon: Orbit, text: <>Multi-Industry<br />Experience</> },
  { icon: BriefcaseBusiness, text: <>Design + Marketing<br />Under One Roof</> },
  { icon: TrendingUp, text: <>Growth<br />Focused Approach</> },
];

const reasons = [
  { icon: Sprout, title: 'Budget Friendly Services', description: 'Thoughtful branding and marketing built around your goals and budget.' },
  { icon: Paintbrush, title: 'Customized Branding Solution', description: 'A distinct visual identity shaped around your business and audience.' },
  { icon: Lightbulb, title: 'Creative + Strategic Thinking', description: 'Clear strategy and original creative work, moving in the same direction.' },
  { icon: HeartHandshake, title: 'One-on-One Attention', description: 'Direct collaboration, clear communication and care at every step.' },
  { icon: Sunrise, title: 'Startup Energy, Big Ideas', description: 'Fresh thinking and practical support for brands ready to grow.' },
];

const processSteps = [
  { title: 'Discover', description: 'We learn what makes your business different, who you want to reach and where you want to go.', label: 'RESEARCH' },
  { title: 'Define', description: 'We shape your positioning, strategy and creative direction into a clear plan.', label: 'STRATEGY' },
  { title: 'Design', description: 'We build an identity, visuals and content that feel unmistakably yours.', label: 'CREATIVE' },
  { title: 'Deploy', description: 'We launch across print, digital and ad platforms with a consistent brand story.', label: 'LAUNCH' },
  { title: 'Deliver Results', description: 'We track performance, optimize campaigns and help your brand keep growing.', label: 'IMPACT & GROWTH' },
];

export default function About() {
  return (
      <main className="about-page">
        <section className="about-hero" aria-labelledby="about-title">
          <img className="about-hero__art" src={heroArt} alt="" aria-hidden="true" />
          <div className="about-hero__copy">
            <span className="about-eyebrow"><i /> ABOUT US</span>
            <h1 id="about-title">The Creative Force<br />Behind <span>Growing Brands</span></h1>
            <p>We are Lumivista a branding and digital marketing studio that blends strategy,<br className="about-hero__description-break" /> creativity and performance to build brands that stand out and last.</p>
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
          {highlights.map(({ icon: Icon, text }) => (
            <div className="about-highlight" key={Icon.displayName || Icon.name}>
              <span className="about-highlight__icon"><Icon strokeWidth={1.8} /></span>
              <strong>{text}</strong>
            </div>
          ))}
        </section>
        <section className="about-why" aria-labelledby="about-why-title">
          <span className="about-why__eyebrow"><i /> WHY LUMIVISTA</span>
          <h2 id="about-why-title">Startup Energy, <span>Big Ideas</span></h2>
          <div className="about-why__grid">
            {reasons.map(({ icon: Icon, title, description }, index) => (
              <Card as="article" className="about-why__card" elevation="raised" padding="md" key={title}>
                <CardBody>
                  <span className="about-why__icon"><Icon strokeWidth={1.8} /></span>
                  <div className="about-why__copy">
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                  <Link className="about-why__link" to="/contact">Learn more <span aria-hidden="true">→</span></Link>
                </CardBody>
              </Card>
            ))}
            <Card as="article" className="about-why__card about-why__values" elevation="raised" padding="md">
              <CardBody>
                <span className="about-why__icon"><Leaf strokeWidth={1.8} /></span>
                <div className="about-why__copy">
                  <h3>Our values</h3>
                  <p>Clarity, creativity, honesty and results guide every project we take on.</p>
                </div>
                <Link className="about-why__link" to="/contact">Learn more <span aria-hidden="true">→</span></Link>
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
            <h2>Let’s build a brand that shines.</h2>
            <p>Book a free 20-minute discovery call.</p>
          </div>
          <Link className="closing-cta__button" to="/contact">Book a Free Call</Link>
        </section>
      </main>
  );
}
