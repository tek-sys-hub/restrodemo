"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRightIcon } from "./Icons";

const HERO_DISHES = [
  {
    id: "hero-steak",
    name: "Seared Filet Mignon",
    tag: "Chef's Signature",
    price: "$32",
    rating: "4.9",
    description:
      "Prime tenderloin seared with rosemary herb butter, roasted garlic, cherry tomatoes, and glossy demi-glace.",
    image: "/assets/hero-steak.jpg",
  },
  {
    id: "alfredo-pasta",
    name: "Creamy Alfredo Pasta",
    tag: "House Favorite",
    price: "$14",
    rating: "4.8",
    description:
      "Silky fettuccine tossed in aged parmesan cream, crushed black pepper, and fresh garden sweet basil.",
    image: "/assets/dish-alfredo-pasta.jpg",
  },
  {
    id: "margherita-pizza",
    name: "Margherita Pizza",
    tag: "Wood-Fired",
    price: "$16",
    rating: "4.8",
    description:
      "Blistered artisan sourdough crust topped with San Marzano tomato sauce, melted mozzarella, and fresh basil.",
    image: "/assets/dish-margherita-pizza.jpg",
  },
  {
    id: "grilled-steak",
    name: "Char-Grilled Steak",
    tag: "Flame Seared",
    price: "$28",
    rating: "4.9",
    description:
      "Juicy char-grilled cuts finished with smoky herb-butter glaze, rosemary sprigs, and sea salt flakes.",
    image: "/assets/dish-grilled-steak.jpg",
  },
  {
    id: "lava-cake",
    name: "Chocolate Lava Cake",
    tag: "Sweet Finale",
    price: "$10",
    rating: "4.9",
    description:
      "Warm cocoa-dusted dark chocolate cake with a molten center, topped with fresh raspberries and blackberries.",
    image: "/assets/dish-chocolate-lava-cake.jpg",
  },
] as const;

// Relative orbital slot classes around the circular track
const ORBIT_SLOTS = [
  "slot-active",
  "slot-next",
  "slot-bottom",
  "slot-back-left",
  "slot-prev",
] as const;

export function HeroSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const outerRingRef = useRef<HTMLDivElement | null>(null);
  const innerRingRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % HERO_DISHES.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [paused]);

  // Smooth 60fps scroll-driven parallax & ring rotation on the hero circle showcase
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let currentP = 0;
    let targetP = 0;
    let rafId = 0;

    function onScroll() {
      const vh = Math.max(1, window.innerHeight);
      targetP = Math.max(0, Math.min(1.2, window.scrollY / vh));
    }

    function tick() {
      currentP += (targetP - currentP) * 0.1;

      if (stageRef.current) {
        const shiftX = currentP * 54;
        const shiftY = currentP * -42;
        const scale = 1 - currentP * 0.12;
        const rotate = currentP * 14;
        const opacity = Math.max(0.15, 1 - currentP * 0.75);
        stageRef.current.style.transform = `translate3d(${shiftX}px, ${shiftY}px, 0) scale(${scale}) rotate(${rotate}deg)`;
        stageRef.current.style.opacity = String(opacity);
      }

      if (outerRingRef.current) {
        outerRingRef.current.style.transform = `translate(-50%, -50%) rotate(${currentP * 55}deg)`;
      }

      if (innerRingRef.current) {
        innerRingRef.current.style.transform = `translate(-50%, -50%) rotate(${-currentP * 75}deg)`;
      }

      if (cardRef.current) {
        // Counter-rotate & parallax offset so the info card stays upright and floats at its own depth
        cardRef.current.style.transform = `translate3d(${-currentP * 24}px, ${-currentP * 28}px, 0) rotate(${-currentP * 14}deg)`;
      }

      rafId = window.requestAnimationFrame(tick);
    }

    onScroll();
    currentP = targetP;
    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const currentDish = HERO_DISHES[selectedIndex];
  const total = HERO_DISHES.length;

  return (
    <section className="hero" id="home">
      <div className="hero-bg-layer" aria-hidden="true">
        <Image
          src="/assets/hero-bg.jpg"
          alt=""
          fill
          priority
          className="hero-bg-img"
          sizes="100vw"
        />
        <div className="hero-ambient" />
      </div>

      <div className="container hero-split-grid">
        {/* Left Column: Bold Editorial Copy */}
        <div className="hero-copy reveal">
          <p className="hero-kicker">Good Food &nbsp; Good Mood</p>

          <h1 className="hero-title">
            WELCOME TO{" "}
            <span className="hero-title-highlight">NEWA KHAJA</span>
            <br />
            FINE DINING{" "}
            <span className="hero-title-accent">RESTAURANT</span>
          </h1>

          <p className="hero-subtitle">
            &ldquo;Experience the art of fine dining with every plate. Fresh
            ingredients, bold flavors, and warm hospitality crafted just for
            you.&rdquo;
          </p>

          <div className="hero-cta-group">
            <a href="#menu" className="btn btn-burgundy-pill">
              <span>Explore Menu</span>
              <ArrowRightIcon />
            </a>
            <a href="#reservation" className="btn btn-outline-pill">
              <span>Book a Table</span>
            </a>
          </div>
        </div>

        {/* Right Column: Auto-Scrolling Orbital Dish Showcase + Floating Dish Info Card */}
        <div
          className="hero-showcase reveal"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="hero-orbit-stage" ref={stageRef}>
            {/* Decorative Concentric Orbit Rings */}
            <div
              className="orbit-ring orbit-ring-outer"
              ref={outerRingRef}
              aria-hidden="true"
            />
            <div
              className="orbit-ring orbit-ring-inner"
              ref={innerRingRef}
              aria-hidden="true"
            />

            {/* Orbiting Circular Dish Plates */}
            {HERO_DISHES.map((dish, idx) => {
              const offset = (idx - selectedIndex + total) % total;
              const slotClass = ORBIT_SLOTS[offset];
              const isActive = offset === 0;

              return (
                <button
                  key={dish.id}
                  type="button"
                  className={`orbit-dish ${slotClass}`}
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Show ${dish.name}`}
                  aria-pressed={isActive}
                >
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 900px) 220px, 280px"
                  />
                </button>
              );
            })}

            {/* Floating Frosted Glass Dish Description Card */}
            <div className="hero-dish-card-wrap" ref={cardRef}>
              <div className="hero-dish-card" key={currentDish.id}>
              <div className="hero-dish-card-top">
                <div className="hero-dish-avatar">
                  <Image
                    src={currentDish.image}
                    alt={currentDish.name}
                    fill
                    sizes="44px"
                  />
                </div>
                <div className="hero-dish-meta">
                  <div className="hero-dish-rating">
                    <span className="stars" aria-hidden="true">
                      &#9733;&#9733;&#9733;&#9733;&#9733;
                    </span>
                    <span className="rating-num">{currentDish.rating}</span>
                    <span className="dish-tag-dot">&middot;</span>
                    <span className="dish-tag">{currentDish.tag}</span>
                  </div>
                  <div className="hero-dish-title-row">
                    <h3>{currentDish.name}</h3>
                    <span className="hero-dish-price">{currentDish.price}</span>
                  </div>
                </div>
              </div>

              <p className="hero-dish-desc">
                <span className="quote-mark" aria-hidden="true">&ldquo;</span>
                {currentDish.description}
              </p>

              <div className="hero-dish-dots" role="tablist" aria-label="Featured dishes">
                {HERO_DISHES.map((dish, idx) => (
                  <button
                    key={dish.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === selectedIndex}
                    aria-label={dish.name}
                    className={`hero-dot${idx === selectedIndex ? " active" : ""}`}
                    onClick={() => setSelectedIndex(idx)}
                  />
                ))}
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
