function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="navbar">
      <div className="navbar__logo">Pokémon Binder Vault</div>

      <div className="navbar__right">
        <nav className="navbar__links">
          <a href="#binders">Binders</a>
          <a href="#sets">Sets</a>
          <a href="#progress">Progress</a>
        </nav>

        <button className="theme-toggle" onClick={onToggleTheme}>
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
