import { useLayoutEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const projectImages = import.meta.glob('../assets/work-projects/portfolio-*.jpg', {
  eager: true,
  import: 'default',
});

const imageFor = (page) =>
  projectImages[`../assets/work-projects/portfolio-${String(page).padStart(2, '0')}.jpg`];

const studies = [
  {
    slug: 'st-solutions',
    client: 'S.T. Solutions',
    project: 'Company Profile',
    page: 3,
    category: 'Print & Collateral',
    galleryPages: [3, 4],
    tags: ['Company Profile', 'Corporate Design'],
    tagline: 'A clear company profile built to present S.T. Solutions and its services.',
    logoCrop: { page: 3, x1: 0.04, y1: 0.04, x2: 0.22, y2: 0.28 },
    artCrop: { page: 3, x1: 0.025, y1: 0.45, x2: 0.975, y2: 0.875 },
    artTheme: 'light',
  },
  {
    slug: 'ds-cables-switchgear',
    client: 'DS Cables & Switchgear',
    project: 'Brand Identity',
    page: 5,
    category: 'Brand Identity',
    galleryPages: [5, 6],
    tags: ['Branding', 'Visual Identity'],
    tagline: 'A confident visual identity for a specialist in cables and switchgear.',
    logoCrop: { page: 5, x1: 0.055, y1: 0.03, x2: 0.165, y2: 0.285 },
    artCrop: { page: 6, x1: 0.02, y1: 0.43, x2: 0.985, y2: 0.9 },
    artTheme: 'light',
  },
  {
    slug: 'wudfactory',
    client: 'WudFactory',
    project: 'Sagwan Series Packaging',
    page: 8,
    category: 'Packaging',
    galleryPages: [8, 9],
    tags: ['Packaging', 'Product Design'],
    tagline: 'Product packaging that brings the WudFactory Sagwan series to life.',
    brandTagline: 'Handcrafted Premium Teak Wood',
    colors: ['#755237', '#6E9A38'],
    logoCrop: { page: 8, x1: 0.008, y1: 0.015, x2: 0.165, y2: 0.155 },
    artCrop: { page: 8, x1: 0.48, y1: 0.32, x2: 0.95, y2: 0.89 },
    artTheme: 'studio',
  },
  {
    slug: 'erfolge-energy',
    client: 'Erfolge Energy',
    project: '4-Page Flyer',
    page: 10,
    category: 'Print & Collateral',
    galleryPages: [10, 29],
    tags: ['Print Design', 'Marketing'],
    tagline: 'A focused four-page flyer for Erfolge Energy.',
    brandTagline: 'Sustainable DEF Energy Solutions',
    colors: ['#00A878', '#0B4F3E'],
    logoCrop: { page: 10, x1: 0.045, y1: 0.03, x2: 0.175, y2: 0.285 },
    artCrop: { page: 10, x1: 0.02, y1: 0.435, x2: 0.985, y2: 0.915 },
    artTheme: 'light',
  },
  {
    slug: 'saiprasad-engineers',
    client: 'Saiprasad Engineers',
    project: 'Product Catalogue & Profile',
    page: 11,
    category: 'Industrial Branding',
    galleryPages: [11, 30],
    tags: ['Catalogue', 'Company Profile'],
    tagline: 'A practical catalogue and company profile for Saiprasad Engineers.',
    brandTagline: 'Driven by Quality, Powered by Trust',
    colors: ['#E31E24', '#008752'],
    logoCrop: { page: 11, x1: 0.018, y1: 0.03, x2: 0.315, y2: 0.165 },
    artCrop: { page: 11, x1: 0.015, y1: 0.415, x2: 0.985, y2: 0.895 },
    artTheme: 'light',
  },
  {
    slug: 'brk-techs',
    client: 'BRK / Techs Pty Ltd',
    project: 'Corporate Profile',
    page: 12,
    category: 'Industrial Branding',
    galleryPages: [12, 31],
    tags: ['Corporate Profile', 'Print Design'],
    tagline: 'A professional corporate profile for BRK / Techs Pty Ltd.',
    brandTagline: 'Builders, Construction & Developers',
    colors: ['#D9381E', '#0B3D91'],
    logoCrop: { page: 12, x1: 0.005, y1: 0.03, x2: 0.245, y2: 0.165 },
    artCrop: { page: 12, x1: 0.018, y1: 0.405, x2: 0.985, y2: 0.885 },
    artTheme: 'light',
  },
  {
    slug: 'pacific-solargy',
    client: 'Pacific Solargy',
    project: 'Company Profile',
    page: 13,
    category: 'Print & Collateral',
    galleryPages: [13, 14],
    tags: ['Company Profile', 'Energy'],
    tagline: 'A company profile that presents Pacific Solargy’s clean-energy work.',
    brandTagline: 'Turnkey Solar Energy Solutions',
    colors: ['#163A70', '#E61E25'],
    logoCrop: { page: 13, x1: 0.01, y1: 0.025, x2: 0.385, y2: 0.17 },
    artCrop: { page: 13, x1: 0.018, y1: 0.415, x2: 0.982, y2: 0.895 },
    artTheme: 'light',
  },
  {
    slug: 'everra-cleantech',
    client: 'Everra Cleantech',
    project: 'Brand Transformation & Identity',
    page: 16,
    category: 'Brand Identity',
    caseNumber: 1,
    galleryPages: [16, 21],
    tags: ['Branding', 'Corporate Identity', 'Marketing'],
    tagline: 'Building a strong and future-ready brand for a clean energy business.',
    logoCrop: { page: 21, x1: 0.012, y1: 0.025, x2: 0.305, y2: 0.155 },
    artCrop: { page: 21, x1: 0.035, y1: 0.415, x2: 0.975, y2: 0.81 },
    artTheme: 'dark',
    customSections: [
      { title: 'The Project', text: 'Everra Cleantech needed a brand identity that presents the brand and its work clearly.' },
      { title: 'Our Approach', text: 'We shaped the visual direction and layout around the brand, keeping the design clear and consistent.' },
      { title: 'The Deliverable', text: 'A polished identity prepared for Everra Cleantech’s brand communication.' },
    ],
  },
  {
    slug: 'rohan-energy-solutions',
    client: 'Rohan Energy Solutions',
    project: 'Company Profile',
    page: 18,
    category: 'Industrial Branding',
    galleryPages: [18, 19],
    tags: ['Company Profile', 'Energy'],
    tagline: 'A clear company profile for Rohan Energy Solutions.',
    brandTagline: 'Creating Healthier Tomorrow',
    colors: ['#006837', '#F26522'],
    logoCrop: { page: 18, x1: 0.018, y1: 0.025, x2: 0.112, y2: 0.175 },
    artCrop: { page: 18, x1: 0.02, y1: 0.385, x2: 0.98, y2: 0.89 },
    artTheme: 'light',
  },
  {
    slug: 'aashwatth-growth-partners',
    client: 'Aashwatth Growth & Partners',
    project: 'Real Estate Campaign Flyers',
    page: 24,
    category: 'Ad Creatives',
    galleryPages: [24, 32],
    tags: ['Campaign', 'Real Estate'],
    tagline: 'Campaign flyers created for Aashwatth Growth & Partners.',
    brandTagline: 'Real Estate Growth & Campaigns',
    colors: ['#122D4F', '#D9A036'],
    logoCrop: null,
    artCrop: { page: 24, x1: 0.068, y1: 0.13, x2: 0.922, y2: 0.955 },
    artTheme: 'light',
  },
  {
    slug: 'spirituall-aura',
    client: 'Spirituall Aura',
    project: 'Brand Identity',
    page: 25,
    category: 'Brand Identity',
    galleryPages: [25, 26],
    tags: ['Branding', 'Visual Identity'],
    tagline: 'A distinctive identity for the Spirituall Aura brand.',
    brandTagline: 'Sacred Solutions for Modern Souls',
    colors: ['#170E4E', '#F9D88A'],
    logoCrop: { page: 25, x1: 0.055, y1: 0.465, x2: 0.285, y2: 0.9 },
    artCrop: { page: 25, x1: 0.57, y1: 0.47, x2: 0.935, y2: 0.865 },
    artTheme: 'studio',
  },
  {
    slug: 'multiple-businesses',
    client: 'Multiple Businesses',
    project: 'Business Card Gallery',
    page: 27,
    category: 'Print & Collateral',
    galleryPages: [27, 33],
    tags: ['Business Cards', 'Print Design'],
    tagline: 'A collection of business card identities designed for multiple businesses.',
    brandTagline: 'Identity & Visiting Card Suite',
    colors: ['#0D748B', '#14263B'],
    logoCrop: null,
    artCrop: { page: 27, x1: 0.045, y1: 0.135, x2: 0.975, y2: 0.92 },
    artTheme: 'dark',
  },
];

/**
 * Aspect-ratio-safe crop frame that isolates a clean region of a portfolio
 * slide without stretching or showing slide headers/watermarks.
 */
function SlideCrop({ crop, alt, className = '', frameRatio }) {
  const [imgRatio, setImgRatio] = useState(1.42);
  let { x1, y1, x2, y2 } = crop;
  let wFrac = x2 - x1;
  let hFrac = y2 - y1;
  if (frameRatio) {
    const targetCropRatio = frameRatio / imgRatio;
    const currentCropRatio = wFrac / hFrac;
    if (currentCropRatio > targetCropRatio) {
      const nextWidth = hFrac * targetCropRatio;
      const centerX = (x1 + x2) / 2;
      x1 = Math.max(0, Math.min(1 - nextWidth, centerX - nextWidth / 2));
      x2 = x1 + nextWidth;
      wFrac = nextWidth;
    } else {
      const nextHeight = wFrac / targetCropRatio;
      const centerY = (y1 + y2) / 2;
      y1 = Math.max(0, Math.min(1 - nextHeight, centerY - nextHeight / 2));
      y2 = y1 + nextHeight;
      hFrac = nextHeight;
    }
  }
  const boxRatio = frameRatio || (wFrac / hFrac) * imgRatio;

  return (
    <div
      className={`cs-crop ${className}`.trim()}
      style={{ aspectRatio: `${boxRatio}` }}
    >
      <img
        src={imageFor(crop.page)}
        alt={alt}
        loading="eager"
        onLoad={(event) => {
          const { naturalWidth, naturalHeight } = event.currentTarget;
          if (naturalWidth > 0 && naturalHeight > 0) {
            setImgRatio(naturalWidth / naturalHeight);
          }
        }}
        style={{
          left: `${(-x1 / wFrac) * 100}%`,
          top: `${(-y1 / hFrac) * 100}%`,
          width: `${(1 / wFrac) * 100}%`,
          height: `${(1 / hFrac) * 100}%`,
        }}
      />
    </div>
  );
}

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
      <span className="cs-card__arrow" aria-hidden="true"><ArrowRight /></span>
    </button>
  );
}

function CaseStudyDetail({ study }) {
  const caseNumber = String(
    study.caseNumber || studies.findIndex((item) => item.slug === study.slug) + 1
  ).padStart(2, '0');
  const [primaryColor, secondaryColor] = study.colors || [];

  const sections = study.customSections || [
    {
      title: 'The Project',
      text: `${study.client} needed a ${study.project.toLowerCase()} that presents the brand and its work clearly.`,
    },
    {
      title: 'Our Approach',
      text: `We shaped the visual direction and layout around ${study.category.toLowerCase()}, keeping the design clear and consistent.`,
    },
    {
      title: 'The Deliverable',
      text: `A polished ${study.project.toLowerCase()} prepared for ${study.client}’s brand communication.`,
    },
  ];

  return (
    <section
      className="cs-selected cs-selected--showcase"
      aria-label={`${study.client} case study`}
    >
      <div className="cs-editorial">
        <div className="cs-editorial__left">
          <header className="cs-editorial__header">
            <span className="cs-editorial__eyebrow">CASE STUDY / {caseNumber}</span>
            <h2 className="cs-editorial__title">{study.client}</h2>
            <p className="cs-editorial__subtitle">{study.project}</p>
          </header>

          <hr className="cs-editorial__rule" />

          <div className="cs-editorial__story" aria-label={`${study.client} project details`}>
            {sections.map(({ title, text }, index) => (
              <article className="cs-editorial__step" key={title}>
                <h3>
                  <span className="cs-editorial__num">
                    {String(index + 1).padStart(2, '0')} /{' '}
                  </span>
                  {title}
                </h3>
                <p>{text}</p>
              </article>
            ))}
          </div>

          {(study.colors || study.brandTagline) && (
            <div className="cs-editorial__meta" aria-label={`${study.client} brand palette and tagline`}>
              {study.colors?.length > 0 && (
                <div className="cs-editorial__swatches">
                  {[primaryColor, secondaryColor].filter(Boolean).map((color) => (
                    <span className="cs-editorial__hex" key={color}>
                      <i style={{ backgroundColor: color }} aria-hidden="true" />
                      {color.toUpperCase()}
                    </span>
                  ))}
                </div>
              )}
              {study.colors?.length > 0 && study.brandTagline && (
                <span className="cs-editorial__sep" aria-hidden="true" />
              )}
              {study.brandTagline && (
                <span className="cs-editorial__tagline">
                  Brand Tagline: <strong>{study.brandTagline}</strong>
                </span>
              )}
            </div>
          )}
        </div>

        <div className="cs-editorial__right">
          <article className="cs-case-card">
            <div className={`cs-editorial__visual cs-editorial__visual--${study.artTheme || 'light'}`}>
              <SlideCrop
                crop={study.artCrop}
                alt={`${study.client} — ${study.project}`}
                className="cs-crop--art"
                frameRatio={2.35}
              />
            </div>
            <div className="cs-case-card__content">
              <span className="cs-case-card__category">{study.category}</span>
              <h3>{study.client}</h3>
              <h4 className="cs-case-card__project">{study.project}</h4>
              <p>{study.tagline}</p>
              {study.tags?.length > 0 && (
                <ul className="cs-case-card__tags" aria-label="Project services">
                  {study.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default function CaseStudies() {
  const [showAllStudies, setShowAllStudies] = useState(false);
  const { slug } = useParams();
  const navigate = useNavigate();
  const selectedStudy =
    studies.find((item) => item.slug === slug) ||
    studies.find((item) => item.slug === 'everra-cleantech');

  useLayoutEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [slug]);

  return (
    <main className="cs">
      <div className="cs-shell">
        <CaseStudyDetail key={selectedStudy.slug} study={selectedStudy} />
        <section className="cs-selector" aria-labelledby="cs-selector-title">
          <header className="cs-index__heading">
            <span className="cs-badge"><i /> SELECTED PROJECTS</span>
            <h2 id="cs-selector-title">Explore more <span>case studies</span></h2>
          </header>
          <div className="cs-grid">
            {studies.slice(0, showAllStudies ? studies.length : 3).map((study) => (
              <CaseStudyCard
                key={study.slug}
                study={study}
                selected={selectedStudy.slug === study.slug}
                onSelect={(selected) => navigate(`/case-study/${selected.slug}`)}
              />
            ))}
          </div>
          {!showAllStudies && studies.length > 3 && (
            <div className="cs-show-more-wrap">
              <button className="cs-show-more" type="button" onClick={() => setShowAllStudies(true)}>
                Show more case studies
              </button>
            </div>
          )}
          <section className="closing-cta cs-closing-cta" aria-label="Book a discovery call">
            <div className="closing-cta__copy">
              <h2>Want results like this?</h2>
              <p>Book a free 20-minute discovery call.</p>
            </div>
            <Link className="closing-cta__button" to="/contact">Book a Free Call</Link>
          </section>
        </section>
      </div>
    </main>
  );
}
