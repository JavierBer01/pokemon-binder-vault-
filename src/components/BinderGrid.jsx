import { binders } from "../data/collectionData";
import BinderCard from "./cards/BinderCard";

function BinderGrid() {
  return (
    <section className="binder-section" id="binders">
      <div className="binder-section__header">
        <p className="binder-section__eyebrow">Collection Areas</p>
        <h2 className="binder-section__title">My Binders</h2>
        <p className="binder-section__text">
          Organize complete sets, chase cards, special pages, and in-progress
          collections in one premium vault.
        </p>
      </div>

      <div className="binder-grid">
        {binders.map((binder) => (
          <BinderCard
            key={binder.id}
            image={binder.image}
            alt={binder.alt}
            label={binder.label}
            title={binder.title}
            description={binder.description}
          />
        ))}
      </div>
    </section>
  );
}

export default BinderGrid;
