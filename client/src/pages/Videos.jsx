import { useRef, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import spiritualVideo from '../assets/spiritualvideo.mp4';

const portfolioImages = import.meta.glob('../assets/work-projects/portfolio-*.jpg', {
  eager: true,
  import: 'default',
});

const imageFor = (page) => portfolioImages[`../assets/work-projects/portfolio-${String(page).padStart(2, '0')}.jpg`];

const films = [
  { title: 'Pacific Solargy', kind: 'Campaign Film', image: 13, duration: '00:59' },
  { title: 'DS Cables', kind: 'Brand Story', image: 5, duration: '01:12' },
  { title: 'WudFactory', kind: 'Product Film', image: 8, duration: '01:05' },
];

function FilmCard({ film, featured = false, onPlay }) {
  return (
    <article className={`vid-card${featured ? ' vid-card--featured' : ''}`}>
      <button
        className="vid-card__image"
        type="button"
        style={{
          backgroundImage: featured && film.video ? 'none' : `url(${imageFor(film.image)})`,
        }}
        onClick={() => onPlay(film)}
        aria-label={`Play ${film.title} ${film.kind}`}
      >
        {featured && film.video && (
          <video
            className="vid-card__preview"
            src={film.video}
            poster={imageFor(film.image)}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        )}
        <span className="vid-card__shade" />
        <span className="vid-card__play" aria-hidden="true"><Play fill="currentColor" /></span>
        {featured && <strong className="vid-card__title">{film.title} <span>- {film.kind}</span></strong>}
        <span className="vid-card__duration">{film.duration}</span>
        {!featured && <ArrowUpRight className="vid-card__arrow" aria-hidden="true" />}
      </button>
      {!featured && <div className="vid-card__caption"><h3>{film.title}</h3><p>{film.kind}</p></div>}
    </article>
  );
}

export default function Videos() {
  const dialogRef = useRef(null);
  const [activeFilm, setActiveFilm] = useState(null);

  const openFilm = (film) => {
    setActiveFilm(film);
    dialogRef.current?.showModal();
  };

  return (
    <main className="vid-page">
      <section className="vid-hero" aria-labelledby="vid-heading">
        <div className="vid-hero__inner">
          <span className="vid-eyebrow"><i /> OUR VIDEOS</span>
          <h2 id="vid-heading">Stories, Campaigns and <span>Brand Films</span></h2>
          <p>Explore brand films, product stories and campaigns that use thoughtful visual storytelling to connect with audiences.</p>
        </div>
      </section>

      <section className="vid-showcase" aria-label="Featured films">
        <FilmCard
          featured
          film={{ title: 'Spiritual', kind: 'Brand Film', image: 16, duration: 'Video', video: spiritualVideo }}
          onPlay={openFilm}
        />
        <div className="vid-grid">
          {films.map((film) => <FilmCard key={film.title} film={film} onPlay={openFilm} />)}
        </div>
      </section>

      <dialog className="vid-dialog" ref={dialogRef} onClose={() => setActiveFilm(null)} onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current.close();
      }}>
        <div className="vid-dialog__top">
          <p>{activeFilm ? `${activeFilm.title} - ${activeFilm.kind}` : 'Film preview'}</p>
          <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close preview"><X /></button>
        </div>
        {activeFilm?.video ? (
          <video className="vid-dialog__video" src={activeFilm.video} controls autoPlay playsInline />
        ) : (
          <div className="vid-dialog__message">
            <span><Play fill="currentColor" aria-hidden="true" /></span>
            <h3>Video preview coming soon</h3>
            <p>We are preparing this film for viewing. Check back soon.</p>
          </div>
        )}
      </dialog>
    </main>
  );
}
