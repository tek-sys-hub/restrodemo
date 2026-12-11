"use client";

import { FormEvent, useState } from "react";
import { NAV_ITEMS } from "@/data/menu";
import { ChefHatIcon } from "./Icons";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="site-footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand + Bio + Socials */}
          <div className="footer-col footer-col-brand">
            <a href="#home" className="brand">
              <ChefHatIcon />
              <span className="brand-text">
                <span className="brand-name">Newa Khaja</span>
                <span className="brand-sub">Restaurant</span>
              </span>
            </a>

            <p className="footer-bio">
              A fine dining destination where time-honored Newari hospitality,
              flame-seared classics, and warm conversation come together every
              evening.
            </p>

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

          {/* Column 2: Contact */}
          <div className="footer-col">
            <h3 className="footer-heading">Contact</h3>
            <ul className="footer-list">
              <li>
                <a href="mailto:hello@newakhaja.com">hello@newakhaja.com</a>
              </li>
              <li>
                <a href="tel:+97715550192">+977 1-555-0192</a>
              </li>
              <li className="footer-address">
                Patan Durbar Road
                <br />
                Lalitpur 44700, Nepal
              </li>
              <li className="footer-hours">Daily &middot; 12:00 PM &ndash; 11:00 PM</li>
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div className="footer-col">
            <h3 className="footer-heading">Navigation</h3>
            <nav className="footer-nav-vertical" aria-label="Footer Navigation">
              {NAV_ITEMS.map((item) => (
                <a key={item.id} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 4: Subscribe */}
          <div className="footer-col footer-col-subscribe">
            <h3 className="footer-heading">Subscribe to Seasonal Menus</h3>
            <form className="footer-subscribe-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                required
                aria-label="Email address"
                className="footer-email-input"
              />
              <button type="submit" className="btn btn-burgundy-pill footer-sub-btn">
                Subscribe
              </button>
              {subscribed && (
                <p className="footer-sub-feedback" role="status">
                  Thank you for subscribing to Newa Khaja updates.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Newa Khaja Restaurant &nbsp;|&nbsp; All Rights Reserved</p>
          <div className="footer-legal">
            <a href="#contact">Privacy Policy</a>
            <span className="sep">|</span>
            <a href="#contact">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
