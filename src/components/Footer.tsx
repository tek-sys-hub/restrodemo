import { Fragment } from "react";
import { NAV_ITEMS } from "@/data/menu";
import { ChefHatIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-group">
            <a href="#home" className="brand">
              <ChefHatIcon />
              <span className="brand-text">
                <span className="brand-name">Newa Khaja</span>
                <span className="brand-sub">Restaurant</span>
              </span>
            </a>
            <span className="footer-divider-v" aria-hidden="true" />
            <span className="footer-tagline">Eat Well. Live Happy.</span>
          </div>

          <nav className="footer-nav" aria-label="Footer Navigation">
            {NAV_ITEMS.map((item, idx) => (
              <Fragment key={item.id}>
                <a href={item.href}>{item.label}</a>
                {idx < NAV_ITEMS.length - 1 && <span className="sep">|</span>}
              </Fragment>
            ))}
          </nav>

          <div className="social-links" aria-label="Social Media">
            <a href="#contact" aria-label="Facebook" className="social-btn">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
              </svg>
            </a>
            <a href="#contact" aria-label="Instagram" className="social-btn">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>
            <a href="#contact" aria-label="X" className="social-btn">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="#contact" aria-label="YouTube" className="social-btn">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Newa Khaja Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

