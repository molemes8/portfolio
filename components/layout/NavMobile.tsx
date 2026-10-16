"use client";

import { useState, useEffect } from "react";
import { NAV_ITEMS, CONTACT } from "@/lib/constants";
import { useActiveSection } from "@/hooks/useActiveSection";

export default function NavMobile() {
  const [isOpen, setIsOpen] = useState(false);
  const activeSection = useActiveSection();

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  // Prevent background scrolling when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 280);
  };

  const currentItem = NAV_ITEMS.find((item) => item.id === activeSection);

  return (
    <>
      {/* Top bar with logo and active indicator */}
      <header className="nav-mobile-bar" role="banner">
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "#hero")}
          className="nav-mobile-bar__logo-link"
          aria-label="Voltar ao início"
        >
          <span className="nav-mobile-bar__logo">
            <span aria-hidden="true" className="text-muted">{"{"}</span>
            <span>ML</span>
            <span aria-hidden="true" className="text-muted">{"}"}</span>
          </span>
        </a>

        {/* Current active section badge for mobile orientation */}
        {currentItem && (
          <span className="nav-mobile-bar__current-tag" aria-label={`Seção atual: ${currentItem.label}`}>
            <span className="nav-mobile-bar__current-dot" aria-hidden="true" />
            {currentItem.label}
          </span>
        )}

        <button
          className={`nav-mobile-bar__toggle ${isOpen ? "nav-mobile-bar__toggle--open" : ""}`}
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          id="nav-mobile-toggle"
          type="button"
        >
          <span className="hamburger-line" aria-hidden="true" />
          <span className="hamburger-line" aria-hidden="true" />
          <span className="hamburger-line" aria-hidden="true" />
        </button>
      </header>

      {/* Backdrop overlay */}
      <div
        className={`nav-mobile-overlay ${isOpen ? "nav-mobile-overlay--open" : ""}`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <nav
        id="mobile-nav-menu"
        className={`nav-mobile-drawer ${isOpen ? "nav-mobile-drawer--open" : ""}`}
        aria-label="Navegação mobile"
        role="navigation"
      >
        <div className="nav-mobile-drawer__header">
          <span className="nav-mobile-drawer__badge">menu.sh</span>
          <button
            type="button"
            className="nav-mobile-drawer__close"
            onClick={() => setIsOpen(false)}
            aria-label="Fechar menu"
          >
            ✕
          </button>
        </div>

        <ul className="nav-mobile-drawer__list" role="list">
          {NAV_ITEMS.map((item, i) => {
            const isActive = activeSection === item.id;
            return (
              <li
                key={item.id}
                className="nav-mobile-drawer__item"
                style={{ transitionDelay: isOpen ? `${i * 45}ms` : "0ms" }}
              >
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`nav-mobile-drawer__link ${isActive ? "nav-mobile-drawer__link--active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  id={`nav-mobile-${item.id}`}
                >
                  <span className="nav-mobile-drawer__num" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span className="nav-mobile-drawer__label">{item.label}</span>
                  {isActive && (
                    <span className="nav-mobile-drawer__active-indicator" aria-hidden="true">
                      ●
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Drawer footer: CV and Socials */}
        <div className="nav-mobile-drawer__footer">
          <a
            href={CONTACT.cv}
            download="cv-matheus-lemes.pdf"
            className="btn btn--secondary nav-mobile-drawer__cv-btn"
            id="nav-mobile-cv"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Baixar currículo
          </a>

          <div className="nav-mobile-drawer__socials" aria-label="Redes sociais">
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-mobile-drawer__social-link"
              aria-label="GitHub"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span>GitHub</span>
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-mobile-drawer__social-link"
              aria-label="LinkedIn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
