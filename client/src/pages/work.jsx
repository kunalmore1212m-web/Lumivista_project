import { useLayoutEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import workHero from '../assets/work_hero.png';

const projectImages = import.meta.glob('../assets/work-projects/portfolio-*.jpg', {
  eager: true,
  import: 'default',
});

const filters = [
  'All',
  'Logos & Identity',
  'Packaging',
  'Print & Collateral',
  'Ad Creatives',
  'Industrial Branding',
];

const projects = [
  { page: 3, slug: 'st-solutions', client: 'S.T. Solutions', title: 'Company Profile', categories: ['Print & Collateral'] },
  { page: 5, slug: 'ds-cables-switchgear', client: 'DS Cables & Switchgear', title: 'Brand Identity', categories: ['Logos & Identity', 'Industrial Branding'] },
  { page: 8, slug: 'wudfactory', client: 'WudFactory', title: 'Sagwan Series Packaging', categories: ['Packaging'] },
  { page: 10, slug: 'erfolge-energy', client: 'Erfolge Energy', title: '4-Page Flyer', categories: ['Print & Collateral', 'Ad Creatives', 'Industrial Branding'] },
  { page: 11, slug: 'saiprasad-engineers', client: 'Saiprasad Engineers', title: 'Product Catalogue & Profile', categories: ['Industrial Branding'] },
  { page: 12, slug: 'brk-techs', client: 'BRK / Techs Pty Ltd', title: 'Corporate Profile', categories: ['Industrial Branding'] },
  { page: 13, slug: 'pacific-solargy', client: 'Pacific Solargy', title: 'Company Profile', categories: ['Print & Collateral', 'Industrial Branding'] },
  { page: 16, slug: 'everra-cleantech', client: 'Everra Cleantech', title: 'Brand Identity', categories: ['Logos & Identity', 'Industrial Branding'] },
  { page: 18, slug: 'rohan-energy-solutions', client: 'Rohan Energy Solutions', title: 'Company Profile', categories: ['Industrial Branding'] },
  { page: 24, slug: 'aashwatth-growth-partners', client: 'Aashwatth Growth & Partners', title: 'Real Estate Campaign Flyers', categories: ['Ad Creatives'] },
  { page: 25, slug: 'spirituall-aura', client: 'Spirituall Aura', title: 'Brand Identity', categories: ['Logos & Identity'] },
  { page: 27, slug: 'multiple-businesses', client: 'Multiple Businesses', title: 'Business Card Gallery', categories: ['Print & Collateral', 'Logos & Identity'] },
];

const packagingOrder = [8];
const collateralOrder = [13, 3, 10, 27];

function Work() {
  const [activeFilter, setActiveFilter] = useState('All');
  useLayoutEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);
  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((project) => project.categories.includes(activeFilter));
  const visibleProjects = activeFilter === 'Packaging'
    ? [...filteredProjects].sort((a, b) => packagingOrder.indexOf(a.page) - packagingOrder.indexOf(b.page))
    : activeFilter === 'Print & Collateral'
      ? [...filteredProjects].sort((a, b) => collateralOrder.indexOf(a.page) - collateralOrder.indexOf(b.page))
    : filteredProjects;

  return (
    <main className="work-page">
      <section className="work-hero" aria-labelledby="work-title">
        <img className="work-hero__art" src={workHero} alt="" aria-hidden="true" />
        <div className="work-hero__copy">
          <span className="work-hero__eyebrow"><i /> OUR WORK</span>
          <h2 id="work-title">A Showcase of Brands <span>We&apos;ve Built</span></h2>
          <p>A curated collection of our branding, visual identity, packaging, and marketing projects crafted across diverse industries—each built to help ambitious businesses communicate clearly, stand out, and grow with confidence.</p>
        </div>
      </section>

      <section className="work-gallery" aria-label="Portfolio projects">
        <div className="work-filters" role="group" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              className={`work-filter${activeFilter === filter ? ' work-filter--active' : ''}`}
              type="button"
              aria-pressed={activeFilter === filter}
              key={filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="work-grid" aria-live="polite">
          {visibleProjects.map((project) => {
            const imagePath = `../assets/work-projects/portfolio-${String(project.page).padStart(2, '0')}.jpg`;
            return (
              <Link className="work-project" key={project.page} to={`/case-study/${project.slug}`} aria-label={`View ${project.client} case study`}>
                <img
                  className="work-project__image"
                  src={projectImages[imagePath]}
                  alt={`${project.client}: ${project.title}`}
                  loading="lazy"
                />
                <div className="work-project__shade" />
                <div className="work-project__copy">
                  <span>{project.categories[0]}</span>
                  <h3>{project.client}</h3>
                  <p>{project.title}</p>
                </div>
                <span className="work-project__arrow" aria-hidden="true"><ArrowRight size={17} /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="closing-cta work-closing-cta" aria-label="Start a project">
        <div className="closing-cta__copy">
          <h2>Like what you see?</h2>
          <p>Let&apos;s talk about your brand.</p>
        </div>
        <Link className="closing-cta__button" to="/contact">Book a Free Call</Link>
      </section>
    </main>
  );
}

export default Work;
