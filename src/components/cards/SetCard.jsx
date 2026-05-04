import ProgressBar from "../ProgressBar";

function SetCard({ badge, title, text, progress }) {
  return (
    <article className="set-card">
      <div className="set-card__badge">{badge}</div>
      <h3 className="set-card__title">{title}</h3>
      <p className="set-card__text">{text}</p>
      <ProgressBar value={progress} />
    </article>
  );
}

export default SetCard;
