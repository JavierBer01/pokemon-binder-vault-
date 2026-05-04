function Features() {
  return (
    <section className="features-section" id="progress">
      <div className="features-section__header">
        <p className="features-section__eyebrow">Why It Works</p>
        <h2 className="features-section__title">Built for a Real Collector</h2>
        <p className="features-section__text">
          Keep every binder organized with a premium layout that helps you track
          complete sets, missing cards, special pages, and progress over time.
        </p>
      </div>

      <div className="features-grid">
        <article className="feature-card">
          <h3 className="feature-card__title">Binder Tracking</h3>
          <p className="feature-card__text">
            Keep each collection separated by set, era, promo page, or personal
            category.
          </p>
        </article>

        <article className="feature-card">
          <h3 className="feature-card__title">Missing Cards</h3>
          <p className="feature-card__text">
            See what you still need so your complete sets are easier to finish.
          </p>
        </article>

        <article className="feature-card">
          <h3 className="feature-card__title">Collection Progress</h3>
          <p className="feature-card__text">
            Follow the completion status of each binder with a clean visual
            dashboard.
          </p>
        </article>
      </div>
    </section>
  );
}

export default Features;
