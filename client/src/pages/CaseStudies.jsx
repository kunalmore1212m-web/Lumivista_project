import { useLayoutEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Target, Route, CheckCircle2 } from 'lucide-react';

const projectImages = import.meta.glob('../assets/work-projects/portfolio-*.jpg', {
  eager: true,
  import: 'default',
});

const studies = [
  { slug: 'st-solutions', client: 'S.T. Solutions', project: 'Company Profile', page: 3, category: 'Print & Collateral', galleryPages: [3, 4], tags: ['Company Profile', 'Corporate Design'], tagline: 'A clear company profile built to present S.T. Solutions and its services.' },
  { slug: 'ds-cables-switchgear', client: 'DS Cables & Switchgear', project: 'Brand Identity', page: 5, category: 'Brand Identity', galleryPages: [5, 6], tags: ['Branding', 'Visual Identity'], tagline: 'A confident visual identity for a specialist in cables and switchgear.' },
  { slug: 'wudfactory', client: 'WudFactory', project: 'Sagwan Series Packaging', page: 8, category: 'Packaging', galleryPages: [8, 9], tags: ['Packaging', 'Product Design'], tagline: 'Product packaging that brings the WudFactory Sagwan series to life.' },
  { slug: 'erfolge-energy', client: 'Erfolge Energy', project: '4-Page Flyer', page: 10, category: 'Print & Collateral', galleryPages: [10, 29], tags: ['Print Design', 'Marketing'], tagline: 'A focused four-page flyer for Erfolge Energy.' },
  { slug: 'saiprasad-engineers', client: 'Saiprasad Engineers', project: 'Product Catalogue & Profile', page: 11, category: 'Industrial Branding', galleryPages: [11, 30], tags: ['Catalogue', 'Company Profile'], tagline: 'A practical catalogue and company profile for Saiprasad Engineers.' },
  { slug: 'brk-techs', client: 'BRK / Techs Pty Ltd', project: 'Corporate Profile', page: 12, category: 'Industrial Branding', galleryPages: [12, 31], tags: ['Corporate Profile', 'Print Design'], tagline: 'A professional corporate profile for BRK / Techs Pty Ltd.' },
  { slug: 'pacific-solargy', client: 'Pacific Solargy', project: 'Company Profile', page: 13, category: 'Print & Collateral', galleryPages: [13, 14], tags: ['Company Profile', 'Energy'], tagline: 'A company profile that presents Pacific Solargy’s clean-energy work.' },
  { slug: 'everra-cleantech', client: 'Everra Cleantech', project: 'Brand Transformation & Identity', page: 16, category: 'Brand Identity', caseNumber: 1, galleryPages: [16, 21], galleryCaptions: [{ title: 'Identity System', text: 'An authentic, art-directed identity with a consistent visual system.' }, { title: 'Color & Packaging', text: 'Color palette, packaging layouts and brand guidelines.' }], tags: ['Branding', 'Corporate Identity', 'Marketing'], tagline: 'Building a strong and future-ready brand for a clean energy business.' },
  { slug: 'rohan-energy-solutions', client: 'Rohan Energy Solutions', project: 'Company Profile', page: 18, category: 'Industrial Branding', galleryPages: [18, 19], tags: ['Company Profile', 'Energy'], tagline: 'A clear company profile for Rohan Energy Solutions.' },
  { slug: 'aashwatth-growth-partners', client: 'Aashwatth Growth & Partners', project: 'Real Estate Campaign Flyers', page: 24, category: 'Ad Creatives', galleryPages: [24, 32], tags: ['Campaign', 'Real Estate'], tagline: 'Campaign flyers created for Aashwatth Growth & Partners.' },
  { slug: 'spirituall-aura', client: 'Spirituall Aura', project: 'Brand Identity', page: 25, category: 'Brand Identity', galleryPages: [25, 26], tags: ['Branding', 'Visual Identity'], tagline: 'A distinctive identity for the Spirituall Aura brand.' },
  { slug: 'multiple-businesses', client: 'Multiple Businesses', project: 'Business Card Gallery', page: 27, category: 'Print & Collateral', galleryPages: [27, 33], tags: ['Business Cards', 'Print Design'], tagline: 'A collection of business card identities designed for multiple businesses.' },
];

const imageFor = (page) => projectImages[`../assets/work-projects/portfolio-${String(page).padStart(2, '0')}.jpg`];

function CaseStudyCard({ study, selected, onSelect }) {
  return (
    <button className="cs-card" type="button" aria-pressed={selected} onClick={() => onSelect(study)}>
      <img src={imageFor(study.page)} alt={`${study.client}: ${study.project}`} loading="lazy" />
      <span className="cs-card__shade" />
      <span className="cs-card__copy">
        <small>{study.category}</small>
        <strong>{study.client}</strong>
        <span>{study.project}</span>
      </span>
      <span className="cs-card__arrow" aria-hidden="true"><ArrowUpRight /></span>
    </button>
  );
}

function CaseStudyDetail({ study }) {
  const galleryPages = study.galleryPages || [study.page];
  const galleryCaptions = study.galleryCaptions || [
    { title: study.category, text: study.project },
    { title: 'Project Detail', text: study.tagline },
  ];
  const caseNumber = String(study.caseNumber || studies.findIndex((item) => item.slug === study.slug) + 1).padStart(2, '0');
  const sections = [
    { icon: Target, title: 'The Project', text: `${study.client} needed a ${study.project.toLowerCase()} that presents the brand and its work clearly.` },
    { icon: Route, title: 'Our Approach', text: `We shaped the visual direction and layout around the needs of ${study.category.toLowerCase()}, keeping the design clear and consistent.` },
    { icon: CheckCircle2, title: 'The Deliverable', text: `A polished ${study.project.toLowerCase()} prepared for ${study.client}'s brand communication.` },
  ];

  return (
    <section className="cs-selected" aria-label={`${study.client} case study`}>
      <nav className="cs-crumbs" aria-label="Breadcrumb">
        <ChevronLeft aria-hidden="true" className="cs-crumbs__back" />
        <Link to="/work">Work</Link>
        <ChevronRight aria-hidden="true" className="cs-crumbs__sep" />
        <span aria-current="page">{study.client}</span>
      </nav>
      <div className="cs-detail-layout">
        <div className="cs-detail-copy">
          <header className="cs-project-heading">
            <span className="cs-badge"><i /> CASE STUDY / {caseNumber}</span>
            <h1>{study.client}</h1>
            <p className="cs-project-heading__subtitle">{study.project}</p>
            <p className="cs-project-heading__tagline">{study.tagline}</p>
            <ul className="cs-tags" aria-label="Services provided">
              {study.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </header>
          <div className="cs-story" aria-label={`${study.client} project details`}>
            {sections.map(({ icon: Icon, title, text }) => (
              <article className="cs-item" key={title}>
                <span className="cs-item__icon" aria-hidden="true"><Icon /></span>
                <div><h2>{title}</h2><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
        <div className={`cs-gallery${galleryPages.length > 1 ? ' cs-gallery--multiple' : ''}`}>
          {galleryPages.map((page, index) => (
            <figure className="cs-kit" key={`${study.slug}-${page}-${index}`}>
              <img src={imageFor(page)} alt={`${study.client} ${study.project} portfolio artwork`} loading="lazy" />
              {galleryCaptions[index] && (
                <figcaption>
                  <strong>{galleryCaptions[index].title}</strong>
                  <span>{galleryCaptions[index].text}</span>
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CaseStudies() {
  const [showAllStudies, setShowAllStudies] = useState(false);
  const { slug } = useParams();
  const navigate = useNavigate();
  const selectedStudy = studies.find((item) => item.slug === slug) || studies.find((item) => item.slug === 'everra-cleantech');
  useLayoutEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [slug]);

  return (
    <main className="cs">
      <div className="cs-shell">
        <CaseStudyDetail study={selectedStudy} />
        <section className="cs-selector" aria-labelledby="cs-selector-title">
          <header className="cs-index__heading">
            <span className="cs-badge"><i /> SELECTED PROJECTS</span>
            <h2 id="cs-selector-title">Explore more case studies</h2>
            {/* <p>Select a company to see its project details above.</p> */}
          </header>
          <div className="cs-grid">
            {studies.slice(0, showAllStudies ? studies.length : 3).map((study) => (
              <CaseStudyCard
                key={study.slug}
                study={study}
                selected={selectedStudy.slug === study.slug}
                onSelect={(study) => navigate(`/case-study/${study.slug}`)}
              />
            ))}
          </div>
          {!showAllStudies && studies.length > 3 && (
            <button className="cs-show-more" type="button" onClick={() => setShowAllStudies(true)}>
              Show more case studies <ChevronRight aria-hidden="true" />
            </button>
          )}
          <section className="closing-cta cs-closing-cta" aria-label="Book a discovery call">
            <div className="closing-cta__copy">
              <h2>Want results like this?</h2>
              <p>Book a free 20-minute discovery call.</p>
            </div>
            <Link className="closing-cta__button" to="/contact">Book a Free Call ↗</Link>
          </section>
        </section>
      </div>
    </main>
  );
}
