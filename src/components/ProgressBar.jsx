function ProgressBar({ value }) {
  return (
    <div className="progress">
      <div className="progress__top">
        <span className="progress__label">Completion</span>
        <span className="progress__value">{value}%</span>
      </div>

      <div className="progress__track">
        <div
          className="progress__fill"
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressBar;
