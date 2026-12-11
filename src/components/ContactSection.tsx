"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "./Icons";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setInView(entry.isIntersecting);
        });
      },
      { threshold: 0.14 },
    );

    observer.observe(sec);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`contact-section${inView ? " contact-in-view" : ""}`}
      id="contact"
      ref={sectionRef}
    >
      <div className="container contact-grid">
        {/* Left: Interactive Embedded Dark-Themed Map */}
        <div className="contact-map-wrap contact-enter-left">
          <iframe
            title="Newa Khaja Restaurant Location Map   Patan Durbar Road, Lalitpur"
            src="https://www.openstreetmap.org/export/embed.html?bbox=85.3195%2C27.6690%2C85.3315%2C27.6765&layer=mapnik&marker=27.6727%2C85.3253"
            className="contact-map-iframe"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          <a
            href="https://www.google.com/maps/search/?api=1&query=27.6727,85.3253"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-burgundy-pill contact-map-cta"
          >
            <span>Get Directions</span>
            <ArrowRightIcon />
          </a>
        </div>

        {/* Right: Location & Contact Details */}
        <div className="contact-details">
          <h2
            className="section-title contact-stagger"
            style={{ "--ct-i": 0 } as CSSProperties}
          >
            Find Us Here
          </h2>

          <p
            className="contact-intro contact-stagger"
            style={{ "--ct-i": 1 } as CSSProperties}
          >
            Located in the historic heart of Patan, just steps from Durbar
            Square. Drop in for lunch, sunset drinks on the terrace, or an
            intimate candlelit dinner.
          </p>

          <div className="contact-info-list">
            <div
              className="contact-info-row contact-stagger"
              style={{ "--ct-i": 2 } as CSSProperties}
            >
              <span className="contact-info-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div>
                <h3>Address</h3>
                <p>Patan Durbar Road, Mangal Bazar, Lalitpur 44700, Nepal</p>
              </div>
            </div>

            <div
              className="contact-info-row contact-stagger"
              style={{ "--ct-i": 3 } as CSSProperties}
            >
              <span className="contact-info-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="9" />
                  <polyline points="12 7 12 12 15.5 14" />
                </svg>
              </span>
              <div>
                <h3>Opening Hours</h3>
                <p>Mon &ndash; Fri: 12:00 PM &ndash; 10:30 PM</p>
                <p>Sat &ndash; Sun: 11:30 AM &ndash; 11:30 PM</p>
              </div>
            </div>

            <div
              className="contact-info-row contact-stagger"
              style={{ "--ct-i": 4 } as CSSProperties}
            >
              <span className="contact-info-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
              </span>
              <div>
                <h3>Phone</h3>
                <p>
                  <a href="tel:+97715550192">+977 1-555-0192</a>{" "}
                  &nbsp;&middot;&nbsp;{" "}
                  <a href="tel:+9779801234567">+977 980-123-4567</a>
                </p>
              </div>
            </div>

            <div
              className="contact-info-row contact-stagger"
              style={{ "--ct-i": 5 } as CSSProperties}
            >
              <span className="contact-info-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <div>
                <h3>Email</h3>
                <p>
                  <a href="mailto:hello@newakhaja.com">hello@newakhaja.com</a>
                </p>
              </div>
            </div>

            <div
              className="contact-info-row contact-stagger"
              style={{ "--ct-i": 6 } as CSSProperties}
            >
              <span className="contact-info-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 17H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h11l5 4h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2" />
                  <circle cx="7.5" cy="17.5" r="2.5" />
                  <circle cx="17.5" cy="17.5" r="2.5" />
                </svg>
              </span>
              <div>
                <h3>Parking &amp; Access</h3>
                <p>Complimentary valet parking at the Mangal Bazar entrance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
