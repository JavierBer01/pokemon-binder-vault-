function BinderCard({ image, alt, label, title, description }) {
  return (
    <article className="binder-card">
      <img src={image} alt={alt} className="binder-card__image" />
      <div className="binder-card__content">
        <p className="binder-card__label">{label}</p>
        <h3 className="binder-card__title">{title}</h3>
        <p className="binder-card__desc">{description}</p>
      </div>
    </article>
  );
}

export default BinderCard;
