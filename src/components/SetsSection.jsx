import { useState } from "react";
import { sets } from "../data/collectionData";
import SetCard from "./cards/SetCard";

function SetsSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSets = sets
    .filter((set) => {
      if (activeFilter === "all") return true;
      return set.status === activeFilter;
    })
    .filter((set) =>
      set.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <section className="sets-section" id="sets">
      <div className="sets-section__header">
        <p className="sets-section__eyebrow">Set Tracking</p>
        <h2 className="sets-section__title">Current Set Focus</h2>
        <p className="sets-section__text">
          Follow the sets you are actively collecting, completing, or organizing
          into binder order.
        </p>
      </div>

      <div className="sets-controls">
        <div className="sets-filters">
          <button
            className={activeFilter === "all" ? "sets-filter active" : "sets-filter"}
            onClick={() => setActiveFilter("all")}
          >
            All
          </button>

          <button
            className={activeFilter === "complete" ? "sets-filter active" : "sets-filter"}
            onClick={() => setActiveFilter("complete")}
          >
            Complete
          </button>

          <button
            className={activeFilter === "progress" ? "sets-filter active" : "sets-filter"}
            onClick={() => setActiveFilter("progress")}
          >
            In Progress
          </button>

          <button
            className={activeFilter === "future" ? "sets-filter active" : "sets-filter"}
            onClick={() => setActiveFilter("future")}
          >
            Future
          </button>
        </div>

        <input
          type="text"
          placeholder="Search sets..."
          className="sets-search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="sets-grid">
        {filteredSets.map((set) => (
          <SetCard
            key={set.id}
            badge={set.badge}
            title={set.title}
            text={set.text}
            progress={set.progress}
          />
        ))}
      </div>
    </section>
  );
}

export default SetsSection;

