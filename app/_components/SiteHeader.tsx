export default function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Otzaria Digital, home">
        <span className="brand-mark">O</span>
        <span className="brand-name">OTZARIA</span>
        <span className="brand-suffix">DIGITAL</span>
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        <a href="/">Home</a>
        <a href="/capabilities">Capabilities</a>
        <a href="/studio">Studio</a>
        <a href="/contact">Contact</a>
      </nav>

      <a className="header-cta" href="/contact">
        Start a conversation <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
