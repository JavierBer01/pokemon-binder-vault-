function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <h3 className="footer__title">Pokémon Binder Vault</h3>
          <p className="footer__text">
            A personal premium vault for binders, complete sets, missing cards,
            and collector progress.
          </p>
        </div>

        <div className="footer__links">
          <a href="#binders">Binders</a>
          <a href="#sets">Sets</a>
          <a href="#progress">Progress</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
