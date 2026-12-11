"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRightIcon, LeafArtLeft, LeafArtRight } from "./Icons";

interface StorySectionProps {
  onOpenStory: () => void;
  onOpenLightbox: (src: string, caption: string) => void;
}

const ABOUT_STATS = [
  { id: "customers", label: "Happy Customers", target: 15482 },
  { id: "staff", label: "Expert Staff", target: 48 },
  { id: "dishes", label: "Signature Dishes", target: 64 },
  { id: "years", label: "Years of Craft", target: 12 },
] as const;

function StatIcon({ id }: { id: (typeof ABOUT_STATS)[number]["id"] }) {
  switch (id) {
    case "customers":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "staff":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z" />
          <line x1="6" y1="17" x2="18" y2="17" />
        </svg>
      );
    case "dishes":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 17h18" />
          <path d="M5 17a7 7 0 0 1 14 0" />
          <path d="M12 10V7" />
          <path d="M10 7h4" />
          <path d="M2 20h20" />
        </svg>
      );
    case "years":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
  }
}

export function StorySection({
  onOpenStory,
  onOpenLightbox,
}: StorySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [counts, setCounts] = useState<number[]>(ABOUT_STATS.map(() => 0));
  const [sectionInView, setSectionInView] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSectionInView(true);
          } else if (entry.boundingClientRect.top > 0) {
            // Reset only when scrolled back above About so scrolling down replays the entrance
            setSectionInView(false);
          }
        });
      },
      { threshold: 0.18 }
    );

    observer.observe(sec);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
          } else {
            // Reset when scrolled away so it visibly counts up again on re-entry
            setInView(false);
            setCounts(ABOUT_STATS.map(() => 0));
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    const duration = 2400;
    const start = performance.now();
    let rafId = 0;

    function animate(now: number) {
      const t = Math.min(1, (now - start) / duration);
      // Smooth deceleration so the final digits clearly tick upward
      const eased = 1 - Math.pow(1 - t, 3);

      setCounts(ABOUT_STATS.map((stat) => Math.round(stat.target * eased)));

      if (t < 1) {
        rafId = window.requestAnimationFrame(animate);
      }
    }

    rafId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView]);

  return (
    <section
      className={`story-section${sectionInView ? " story-in-view" : ""}`}
      id="about"
      ref={sectionRef}
    >
      <LeafArtLeft />
      <LeafArtRight />

      <div className="container story-grid">
        <div className="story-copy story-enter-left">
          <h2 className="section-title story-title">A Place for Food Lovers</h2>

          <p className="story-desc">
            Newa Khaja Restaurant was born from a simple idea &mdash; to create a
            cozy space where food, people and stories come together. From our
            kitchen to your table, every dish is crafted with fresh seasonal
            ingredients, time-honored warmth, and unmistakable flavor. We serve
            more than just meals &mdash; we serve unforgettable moments.
          </p>

          <button
            type="button"
            className="btn btn-outline-pill"
            onClick={onOpenStory}
          >
            <span>Learn More</span>
            <ArrowRightIcon />
          </button>
        </div>

        <div className="story-collage story-enter-right" id="gallery">
          <figure
            className="polaroid polaroid-back"
            onClick={() =>
              onOpenLightbox(
                "/assets/story-interior.jpg",
                "Candlelit Dining Hall at Newa Khaja Restaurant"
              )
            }
          >
            {/* Anchor for the parallax basil leaf to land and park at the top-left corner */}
            <span
              id="about-leaf-anchor"
              className="about-leaf-anchor"
              aria-hidden="true"
            />
            <div className="polaroid-frame">
              <Image
                src="/assets/story-interior.jpg"
                alt="Warm candlelit interior of Newa Khaja Restaurant"
                width={360}
                height={450}
              />
            </div>
          </figure>

          <figure
            className="polaroid polaroid-front"
            onClick={() =>
              onOpenLightbox(
                "/assets/story-pasta.jpg",
                "Freshly Plated Artisanal Pasta"
              )
            }
          >
            <div className="polaroid-frame">
              <Image
                src="/assets/story-pasta.jpg"
                alt="Gourmet spaghetti garnished with fresh basil"
                width={320}
                height={400}
              />
            </div>
          </figure>
        </div>
      </div>

      {/* Seamless Full-Width Stats Row (vertical dividers only) */}
      <div className="container">
        <div className="about-stats reveal" ref={statsRef}>
          {ABOUT_STATS.map((stat, idx) => (
            <div key={stat.id} className="about-stat-item">
              <span className="about-stat-icon">
                <StatIcon id={stat.id} />
              </span>
              <span className="about-stat-value">
                {counts[idx].toLocaleString()}
              </span>
              <span className="about-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
