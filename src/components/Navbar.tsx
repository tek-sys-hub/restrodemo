"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/data/menu";
import { ChefHatIcon } from "./Icons";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 36);

      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveId("contact");
        return;
      }

      const triggerY = window.scrollY + window.innerHeight * 0.38;
      let current = "home";

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= triggerY) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`} id="header">
      <div className="container header-inner">
        <a href="#home" className="brand" aria-label="Newa Khaja Restaurant Home">
          <ChefHatIcon />
          <span className="brand-text">
            <span className="brand-name">Newa Khaja</span>
            <span className="brand-sub">Restaurant</span>
          </span>
        </a>

        <nav
          className={`main-nav${mobileOpen ? " open" : ""}`}
          id="mainNav"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`nav-link${activeId === item.id ? " active" : ""}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href="#reservation" className="btn-reserve-nav">
            <span>Reserve a Table</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

