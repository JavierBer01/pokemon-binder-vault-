import { sets } from "../data/collectionData";

function StatsRow() {
  const totalSets = sets.length;
  const completeSets = sets.filter((set) => set.status === "complete").length;
  const inProgressSets = sets.filter((set) => set.status === "progress").length;
  const averageProgress = Math.round(
    sets.reduce((sum, set) => sum + set.progress, 0) / sets.length
  );

  return (
    <section className="stats-row" aria-label="Collection summary">
      <div className="stat-box">
        <span className="stat-box__value">{totalSets}</span>
        <span className="stat-box__label">Tracked Sets</span>
      </div>

      <div className="stat-box">
        <span className="stat-box__value">{completeSets}</span>
        <span className="stat-box__label">Complete Sets</span>
      </div>

      <div className="stat-box">
        <span className="stat-box__value">{inProgressSets}</span>
        <span className="stat-box__label">In Progress</span>
      </div>

      <div className="stat-box">
        <span className="stat-box__value">{averageProgress}%</span>
        <span className="stat-box__label">Average Progress</span>
      </div>
    </section>
  );
}

export default StatsRow;
