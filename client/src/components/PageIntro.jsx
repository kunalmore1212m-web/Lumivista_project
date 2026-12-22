function PageIntro({ label, title, description }) {
  return (
    <section className="content-page">
      <p className="section-label">{label}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}

export default PageIntro;
