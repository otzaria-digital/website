"use client";

import { useEffect, useState } from "react";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/studio", label: "Studio" },
  { href: "/contact", label: "Contact" },
  { href: "/legal", label: "Legal" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header${menuOpen ? " menu-open" : ""}`}>
      <a className="brand" href="/" aria-label="Otzaria Digital, home">
        <span className="brand-mark">O</span>
        <span className="brand-name">OTZARIA</span>
        <span className="brand-suffix">DIGITAL</span>
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {navigation.map((item) => (
          <a href={item.href} key={item.href}>{item.label}</a>
        ))}
      </nav>

      <a className="header-cta" href="/contact">
        Start a conversation <span aria-hidden="true">↗</span>
      </a>

      <button
        aria-controls="mobile-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        className="menu-toggle"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        <span className="menu-toggle-label">{menuOpen ? "Close" : "Menu"}</span>
        <span className="menu-toggle-glyph" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      <nav
        aria-label="Mobile navigation"
        className="mobile-nav"
        hidden={!menuOpen}
        id="mobile-navigation"
      >
        <div className="mobile-nav-links">
          {navigation.map((item, index) => (
            <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.label}</strong>
              <i aria-hidden="true">↗</i>
            </a>
          ))}
        </div>
        <a
          className="mobile-nav-contact"
          href="mailto:hello@otzaria-digital.co.uk"
          onClick={() => setMenuOpen(false)}
        >
          hello@otzaria-digital.co.uk
        </a>
      </nav>
    </header>
  );
}
