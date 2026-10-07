"use client";

import { useState, useEffect } from "react";
import { NAV_ITEMS } from "@/lib/constants";

export default function NavMobile() {
  const [isOpen, setIsOpen] = useState(false);

  // Close on route change / escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <>
      {/* Top bar */}
      <div className="nav-mobile-bar">
        <span className="nav-mobile-bar__logo">
          <span aria-hidden="true">{"{"}</span>ML<span aria-hidden="true">{"}"}</span>
        </span>
        <button
          className={`nav-mobile-bar__toggle ${isOpen ? "nav-mobile-bar__toggle--open" : ""}`}
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          id="nav-mobile-toggle"
        >
          <span className="hamburger-line" aria-hidden="true" />
          <span className="hamburger-line" aria-hidden="true" />
          <span className="hamburger-line" aria-hidden="true" />
        </button>
      </div>

      {/* Overlay */}
      <div
        className={`nav-mobile-overlay ${isOpen ? "nav-mobile-overlay--open" : ""}`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer */}
      <nav
        id="mobile-nav-menu"
        className={`nav-mobile-drawer ${isOpen ? "nav-mobile-drawer--open" : ""}`}
        aria-label="Navegação mobile"
        role="navigation"
      >
        <ul className="nav-mobile-drawer__list" role="list">
          {NAV_ITEMS.map((item, i) => (
            <li
              key={item.id}
              className="nav-mobile-drawer__item"
              style={{ transitionDelay: isOpen ? `${i * 60}ms` : "0ms" }}
            >
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="nav-mobile-drawer__link"
                id={`nav-mobile-${item.id}`}
              >
                <span className="nav-mobile-drawer__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
