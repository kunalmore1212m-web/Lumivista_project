import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BadgeCheck, Building, ClipboardList, Lightbulb, Target } from 'lucide-react';
import './CaseStudies.css';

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
    tagline: 'Action-oriented company profile built to present S.T. Solutions and its services.',
    detail: {
      overview: 'S.T. Solutions presents IT, networking and reliability technology services through a company profile and branded business stationery.',
      objective: 'Introduce the company and make its materials, services, products and contact information easy to find in a clear profile.',
      challenge: 'Bring the company overview and a broad range of technology services together in one structured presentation.',
      approach: 'The profile groups the company story, service categories and supporting visuals into a coordinated layout. The identity carries through to the letterhead and envelope.',
      outcome: 'The project deliverables include a company profile, letterhead and envelope design.',
      gallery: [{ page: 4, caption: 'Letterhead and envelope' }],
    },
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
    routeSlug: 'ds-cables',
    detail: {
      overview: 'DS Cables & Switchgear presents cables, switchgear, lighting and electrical products for its customers.',
      objective: 'Refresh the brand identity and make the company stand out while presenting its product range clearly.',
      challenge: 'Organize a wide catalogue of cables, switches, accessories and lighting alongside the company identity.',
      approach: 'The work explores a new logo, a red and black palette and a RailWay font profile, then applies the identity to stationery and catalogue layouts.',
      outcome: 'The project includes a refreshed brand identity, stationery mockups and a product catalogue/profile.',
      gallery: [{ page: 6, caption: 'Product catalogue and company profile' }],
    },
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
    detail: {
      overview: 'WudFactory’s Sagwan and Premium series feature wooden chopping boards and related kitchen products.',
      objective: 'Create branded packaging that introduces each chopping board series and communicates its product information.',
      challenge: 'Fit product details, care and feature information into a tall package format while keeping the two series visually distinct.',
      approach: 'The packaging uses warm wood-inspired tones, product imagery and clear information panels, with product mockups showing how the designs sit on the boards.',
      outcome: 'The deliverables include packaging designs and product mockups for the Sagwan and Premium chopping board series.',
      gallery: [{ page: 9, caption: 'Premium series packaging and mockups' }],
    },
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
    customSections: [
      {
        title: 'The Project',
        text: 'Everra Cleantech needed a brand identity that presents the brand and its work clearly.',
      },
      {
        title: 'Our Approach',
        text: 'We shaped the visual direction and layout around the brand, keeping the design clear and consistent.',
      },
      {
        title: 'The Deliverable',
        text: "A polished identity prepared for Everra Cleantech's brand communication.",
      },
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
  },
];

export default function CaseStudies() {
  const [galleryEdges, setGalleryEdges] = useState({ start: true, end: false });
  const [visualIndex, setVisualIndex] = useState(0);
  const galleryRef = useRef(null);
  const dragRef = useRef({ active: false, moved: false, startX: 0, scrollLeft: 0 });
  const visualCarouselRef = useRef(null);
  const visualDragRef = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const { slug } = useParams();

  const defaultStudy = studies.find((item) => item.slug === 'everra-cleantech');
  const selectedStudy = studies.find((item) => item.slug === slug || item.routeSlug === slug) || defaultStudy;
  const selectedIndex = studies.indexOf(selectedStudy);
  const previousStudy = studies[(selectedIndex - 1 + studies.length) % studies.length];
  const nextStudy = studies[(selectedIndex + 1) % studies.length];
  const isDetailPage = Boolean(slug);
  const caseNumber = String(
    selectedStudy.caseNumber || studies.findIndex((item) => item.slug === selectedStudy.slug) + 1
  ).padStart(2, '0');

  const visualItems = (selectedStudy.galleryPages?.length ? selectedStudy.galleryPages : [selectedStudy.page]).map((page, index) => ({
    page,
    caption: selectedStudy.slug === 'st-solutions'
      ? (index === 0 ? 'Company Profile Brochure' : 'Letterhead & Envelope')
      : (index === 0 ? selectedStudy.project : selectedStudy.tags?.[index] || `Project Visual ${index + 1}`),
  }));
  const deliverables = selectedStudy.slug === 'st-solutions'
    ? 'Company Profile, Letterhead & Envelope'
    : selectedStudy.project;

  const sections = selectedStudy.detail
    ? [
        { title: 'Client overview', text: selectedStudy.detail.overview },
        { title: 'Project objectives', text: selectedStudy.detail.objective },
        { title: 'Challenges', text: selectedStudy.detail.challenge },
        { title: 'Our approach', text: selectedStudy.detail.approach },
        { title: 'Outcome and deliverables', text: selectedStudy.detail.outcome },
      ]
    : [
        { title: 'Client overview', text: `${selectedStudy.client} needed a ${selectedStudy.project.toLowerCase()} to present its work and brand clearly.` },
        { title: 'Project objectives', text: selectedStudy.customSections?.[0]?.text || `Create a ${selectedStudy.project.toLowerCase()} that makes ${selectedStudy.client}'s work easy to understand.` },
        { title: 'Challenges', text: `Bring the key messages and visual elements together in a focused, cohesive ${selectedStudy.category.toLowerCase()} presentation.` },
        { title: 'Our approach', text: selectedStudy.customSections?.[1]?.text || `We shaped the ${selectedStudy.category.toLowerCase()} direction around the project, keeping visuals and messaging consistent.` },
        { title: 'Outcome and deliverables', text: selectedStudy.customSections?.[2]?.text || `The deliverable is a polished ${selectedStudy.project.toLowerCase()} prepared for ${selectedStudy.client}.` },
      ];

  const phaseIcons = [Building, Target, ClipboardList, Lightbulb, BadgeCheck];

  // Keep every other existing project in the gallery, without duplicating the active one.
  const moreStudies = studies.filter((item) => item.slug !== selectedStudy.slug);

  useEffect(() => {
    const rail = galleryRef.current;
    if (!rail) return undefined;
    rail.scrollLeft = 0;

    const updateEdges = () => {
      const start = rail.scrollLeft <= 2;
      const end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
      setGalleryEdges((current) => (
        current.start === start && current.end === end ? current : { start, end }
      ));
    };

    updateEdges();
    rail.addEventListener('scroll', updateEdges, { passive: true });
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(updateEdges) : null;
    resizeObserver?.observe(rail);

    const cards = rail.querySelectorAll('.cs-ed__project');
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { root: rail, threshold: 0.12 });
      cards.forEach((card) => revealObserver.observe(card));
      return () => {
        rail.removeEventListener('scroll', updateEdges);
        resizeObserver?.disconnect();
        revealObserver.disconnect();
      };
    }

    cards.forEach((card) => card.classList.add('is-visible'));
    return () => {
      rail.removeEventListener('scroll', updateEdges);
      resizeObserver?.disconnect();
    };
  }, [slug, moreStudies.length]);

  const moveGallery = (direction) => {
    const rail = galleryRef.current;
    if (!rail) return;

    const cards = [...rail.querySelectorAll('.cs-ed__project')];
    const current = rail.scrollLeft;
    const positions = cards.map((card) => card.offsetLeft);
    const target = direction > 0
      ? positions.find((position) => position > current + 8) ?? rail.scrollWidth
      : [...positions].reverse().find((position) => position < current - 8) ?? 0;

    rail.scrollTo({ left: target, behavior: 'smooth' });
  };

  const startGalleryDrag = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const rail = galleryRef.current;
    if (!rail) return;
    dragRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      scrollLeft: rail.scrollLeft,
    };
    rail.classList.add('is-dragging');
  };

  const moveGalleryDrag = (event) => {
    const drag = dragRef.current;
    const rail = galleryRef.current;
    if (!drag.active || !rail) return;
    const delta = event.clientX - drag.startX;
    if (Math.abs(delta) > 8) drag.moved = true;
    if (drag.moved) {
      event.preventDefault();
      rail.scrollLeft = drag.scrollLeft - delta;
    }
  };

  const stopGalleryDrag = () => {
    dragRef.current.active = false;
    galleryRef.current?.classList.remove('is-dragging');
    if (dragRef.current.moved) {
      window.setTimeout(() => {
        dragRef.current.moved = false;
      }, 0);
    }
  };

  useEffect(() => {
    const handlePointerMove = (event) => {
      moveGalleryDrag(event);
      moveVisualDrag(event);
    };
    const handlePointerUp = () => {
      stopGalleryDrag();
      stopVisualDrag();
    };
    const handlePointerCancel = () => {
      stopGalleryDrag();
      stopVisualDrag();
      dragRef.current.moved = false;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerCancel);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerCancel);
    };
  }, []);

  const preventDraggedLinkClick = (event) => {
    if (!dragRef.current.moved) return;
    event.preventDefault();
    event.stopPropagation();
    dragRef.current.moved = false;
  };

  const handleGalleryWheel = (event) => {
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.currentTarget.scrollLeft += event.deltaY;
      event.preventDefault();
    }
  };

  const moveVisualCarousel = (direction) => {
    const rail = visualCarouselRef.current;
    if (!rail) return;
    const slides = [...rail.querySelectorAll('.cs-ed__visual-slide')];
    if (!slides.length) return;
    const nextIndex = (visualIndex + direction + slides.length) % slides.length;
    const slide = slides[nextIndex];
    const targetLeft = rail.scrollLeft + slide.getBoundingClientRect().left - rail.getBoundingClientRect().left;
    rail.scrollTo({ left: targetLeft, top: 0, behavior: 'smooth' });
  };

  const goToVisual = (index) => {
    const rail = visualCarouselRef.current;
    const slide = rail?.querySelectorAll('.cs-ed__visual-slide')[index];
    if (!rail || !slide) return;
    const targetLeft = rail.scrollLeft + slide.getBoundingClientRect().left - rail.getBoundingClientRect().left;
    rail.scrollTo({ left: targetLeft, top: 0, behavior: 'smooth' });
  };

  const updateVisualIndex = (event) => {
    const rail = event.currentTarget;
    const slides = [...rail.querySelectorAll('.cs-ed__visual-slide')];
    if (!slides.length) return;
    const railStart = rail.getBoundingClientRect().left;
    const nearest = slides.reduce((best, slide, index) => {
      const distance = Math.abs(slide.getBoundingClientRect().left - railStart);
      return distance < best.distance ? { index, distance } : best;
    }, { index: 0, distance: Infinity });
    setVisualIndex(nearest.index);
  };

  const startVisualDrag = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const rail = visualCarouselRef.current;
    if (!rail) return;
    visualDragRef.current = { active: true, startX: event.clientX, scrollLeft: rail.scrollLeft };
    rail.classList.add('is-dragging');
  };

  const moveVisualDrag = (event) => {
    const drag = visualDragRef.current;
    const rail = visualCarouselRef.current;
    if (!drag.active || !rail) return;
    rail.scrollLeft = drag.scrollLeft - (event.clientX - drag.startX);
  };

  const stopVisualDrag = () => {
    visualDragRef.current.active = false;
    visualCarouselRef.current?.classList.remove('is-dragging');
  };

  useEffect(() => {
    setVisualIndex(0);
    if (visualCarouselRef.current) visualCarouselRef.current.scrollLeft = 0;
  }, [slug]);

  useEffect(() => {
    if (visualItems.length < 2) return undefined;
    const timer = window.setInterval(() => moveVisualCarousel(1), 4500);
    return () => window.clearInterval(timer);
  }, [visualIndex, visualItems.length]);

  useLayoutEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [slug]);

  return (
    <main className="cs-ed cs-ed--showcase">
      {/* 2. Full-width navy hero band */}
      <section className="cs-ed__hero" aria-labelledby="cs-ed-title">
        <div className="cs-ed__container">
          <p className="cs-ed__eyebrow">
            CASE STUDY {caseNumber} <span aria-hidden="true">·</span> {selectedStudy.category.toUpperCase()}
          </p>
          <h1 id="cs-ed-title" className="cs-ed__title">
            {selectedStudy.client}
          </h1>
          {/* <p className="cs-ed__project-type">{selectedStudy.project}</p> */}
          <p className="cs-ed__lead">{selectedStudy.tagline}</p>
          {selectedStudy.tags?.length > 0 && (
            <ul className="cs-ed__tags" aria-label="Services provided">
              {selectedStudy.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
          {/* <div className="cs-ed__metadata" aria-label="Project details">
            <span><strong>Client:</strong> {selectedStudy.client}</span>
            <span><strong>Category:</strong> {selectedStudy.category}</span>
            <span><strong>Deliverables:</strong> {deliverables}</span>
          </div> */}
        </div>
      </section>

      <section className="cs-ed__visuals" aria-labelledby="cs-ed-visuals-title">
          <div className="cs-ed__container cs-ed__container--wide">
            <header className="cs-ed__visuals-header">
              <div className="cs-ed__visuals-heading">
                <h2 id="cs-ed-visuals-title" className="cs-ed__section-heading">
                  Project <span className="cs-ed__accent">visuals</span>
                </h2>
                <p className="cs-ed__visuals-subtitle">
                  A closer look at the work created for {selectedStudy.client}.
                </p>
                {/* <span className="cs-ed__visuals-count">• SWIPE TO EXPLORE • 0{visualIndex + 1} / 02</span> */}
              </div>
              {/* <button className="cs-ed__visuals-swipe" type="button" onClick={() => moveVisualCarousel(1)}>
                &lt; Swipe to Explore &gt;
              </button> */}
            </header>
            <div className="cs-ed__visuals-stage">
              <button
                className="cs-ed__visuals-arrow cs-ed__visuals-arrow--previous"
                type="button"
                aria-label="Previous deliverable"
                onClick={() => moveVisualCarousel(-1)}
              >
                <ArrowLeft aria-hidden="true" />
              </button>
              <div
                className="cs-ed__visuals-viewport"
                ref={visualCarouselRef}
                aria-label={`${selectedStudy.client} project deliverables`}
                tabIndex={0}
                onScroll={updateVisualIndex}
                onPointerDown={startVisualDrag}
              >
                <div className="cs-ed__visuals-track">
                  {visualItems.map(({ page, caption }) => (
                    <figure className="cs-ed__visual-slide" key={page}>
                      <img
                        src={imageFor(page)}
                        alt={`${selectedStudy.client} ${caption.toLowerCase()} design`}
                        draggable="false"
                      />
                    </figure>
                  ))}
                </div>
              </div>
              <button
                className="cs-ed__visuals-arrow cs-ed__visuals-arrow--next"
                type="button"
                aria-label="Next deliverable"
                onClick={() => moveVisualCarousel(1)}
              >
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
            <footer className="cs-ed__visuals-footer">
              <div className="cs-ed__visuals-dots" role="group" aria-label="Choose a project visual">
                {visualItems.map((item, index) => (
                  <button
                    className={`cs-ed__visual-dot${visualIndex === index ? ' is-active' : ''}`}
                    key={item.page}
                    type="button"
                    aria-label={`Show project visual ${index + 1}`}
                    aria-pressed={visualIndex === index}
                    onClick={() => goToVisual(index)}
                  />
                ))}
              </div>
              <span className="cs-ed__visuals-hint" aria-live="polite">
                {/* <span aria-hidden="true">▶</span> 0{visualIndex + 1} / 0{visualItems.length} · Auto-playing */}
              </span>
            </footer>
          </div>
        </section>

      {/* 4. Responsive five-phase brief-to-brand overview */}
      <section className="cs-ed__brief" aria-labelledby="cs-ed-brief-title">
        <div className="cs-ed__container">
          <header className="cs-ed__brief-header">
            <h2 id="cs-ed-brief-title" className="cs-ed__section-heading">
              From brief <span className="cs-ed__accent">to brand</span>
            </h2>
            {/* <p>Five key phases behind {selectedStudy.project.toLowerCase()}, from the first brief to the final deliverables.</p> */}
          </header>
          <div className="cs-ed__brief-layout">
            <aside className="cs-ed__brief-summary" aria-label="Project phases summary">
              <h3><span>5</span> PHASES</h3>
              <p>How the brief became a cohesive, ready-to-use {selectedStudy.project.toLowerCase()}.</p>
            </aside>
            <ol className="cs-ed__rows">
              {sections.map(({ title, text }, index) => {
                const Icon = phaseIcons[index];
                return (
                  <li className="cs-ed__row" key={title}>
                    <span className="cs-ed__row-marker">
                      <Icon aria-hidden="true" />
                    </span>
                    <h3 className="cs-ed__row-title">{title}</h3>
                    <p className="cs-ed__row-text">{text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {isDetailPage && (
        <nav className="cs-ed__project-nav" aria-label="Previous and next projects">
          <div className="cs-ed__container cs-ed__container--wide">
            <Link className="cs-ed__project-nav-link" to={`/case-studies/${previousStudy.routeSlug || previousStudy.slug}`}>
              <span><ArrowLeft aria-hidden="true" /> Previous project</span>
              <strong>{previousStudy.client}</strong>
            </Link>
            <Link className="cs-ed__project-nav-link cs-ed__project-nav-link--next" to={`/case-studies/${nextStudy.routeSlug || nextStudy.slug}`}>
              <span>Next project <ArrowRight aria-hidden="true" /></span>
              <strong>Let's work together</strong>
            </Link>
          </div>
        </nav>
      )}

      {/* 6. Explore more case studies: horizontal project gallery */}
      <section className="cs-ed__more" aria-labelledby="cs-ed-more-title">
        <div className="cs-ed__container cs-ed__container--wide">
          <header className="cs-ed__gallery-header">
            <div className="cs-ed__gallery-heading">
              <p className="cs-ed__gallery-label">Our selected work</p>
              <h2 id="cs-ed-more-title" className="cs-ed__section-heading">
                Explore more <span className="cs-ed__accent">case studies</span>
              </h2>
              <p className="cs-ed__gallery-intro">
                A closer look at identities, campaigns and work built for ambitious brands.
              </p>
            </div>
            <div className="cs-ed__gallery-controls" aria-label="Project gallery controls">
              <button
                className="cs-ed__gallery-arrow"
                type="button"
                aria-label="Previous projects"
                onClick={() => moveGallery(-1)}
                disabled={galleryEdges.start}
              >
                <ArrowLeft aria-hidden="true" />
              </button>
              <button
                className="cs-ed__gallery-arrow"
                type="button"
                aria-label="Next projects"
                onClick={() => moveGallery(1)}
                disabled={galleryEdges.end}
              >
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </header>
          <div className="cs-ed__gallery-viewport">
            <ul
              className="cs-ed__gallery-track"
              ref={galleryRef}
              aria-label="More case studies"
              onWheel={handleGalleryWheel}
              onPointerDown={startGalleryDrag}
              onClickCapture={preventDraggedLinkClick}
            >
              {moreStudies.map((item, index) => (
                <li className="cs-ed__project" key={item.slug} style={{ '--card-index': index }}>
                  <Link className="cs-ed__project-link" to={`/case-studies/${item.routeSlug || item.slug}`}>
                    <span className="cs-ed__project-image-wrap">
                      <img
                        className="cs-ed__project-image"
                        src={imageFor(item.page)}
                        alt={`${item.client} ${item.project} project preview`}
                        loading="lazy"
                      />
                      <span className="cs-ed__project-shade" />
                      <span className="cs-ed__project-copy">
                        <span className="cs-ed__project-work-category">
                          {item.category === 'Brand Identity' ? 'Logos & Identity' : item.category}
                        </span>
                        <span className="cs-ed__project-title">{item.client}</span>
                        <span className="cs-ed__project-category">{item.project}</span>
                      </span>
                      <span className="cs-ed__project-open" aria-hidden="true">
                        <ArrowRight />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Full-width navy booking band */}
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
