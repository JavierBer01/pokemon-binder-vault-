function Hero() {
  return (
    <section className="hero">
      <div className="hero__overlay"></div>

      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">Personal Collection Hub</p>

          <h1 className="hero__title">My Pokémon Binder Vault</h1>

          <p className="hero__subtitle">
            A premium space for tracking my binders, complete sets, missing cards,
            chase cards, and collection progress across every era.
          </p>

          <div className="hero__buttons">
            <a href="#binders" className="btn btn--primary">
              View Binders
            </a>
            <a href="#progress" className="btn btn--secondary">
              Track Progress
            </a>
          </div>

          <div className="hero__stats">
            <div className="hero-stat">
              <span className="hero-stat__number">2</span>
              <span className="hero-stat__label">Binders</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat__number">1</span>
              <span className="hero-stat__label">Active Sets</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat__number">0%</span>
              <span className="hero-stat__label">Best Completion</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero-panel">
            <div className="hero-panel__badge">Featured Binder</div>
            <h3 className="hero-panel__title">Ascended Heroes</h3>
            <p className="hero-panel__text">
              Track your complete set progress, binder order, and missing cards
              in one premium collection space.
            </p>

            <div className="hero-panel__grid">
              <div className="mini-card mini-card--gold"></div>
              <div className="mini-card mini-card--blue"></div>
              <div className="mini-card mini-card--dark"></div>
              <div className="mini-card mini-card--purple"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

