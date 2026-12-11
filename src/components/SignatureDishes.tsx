"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SIGNATURE_DISHES } from "@/data/menu";
import { ArrowRightIcon } from "./Icons";

interface SignatureDishesProps {
  onOpenFullMenu: () => void;
  onOpenLightbox: (src: string, caption: string) => void;
}

export function SignatureDishes({
  onOpenFullMenu,
  onOpenLightbox,
}: SignatureDishesProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
          } else if (entry.boundingClientRect.top > 0) {
            setInView(false);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(sec);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`menu-section${inView ? " menu-in-view" : ""}`}
      id="menu"
      ref={sectionRef}
    >
      <div className="container">
        <div className="menu-header menu-enter-header">
          <h2 className="section-title">Signature Dishes</h2>

          <button
            type="button"
            className="text-link-arrow"
            onClick={onOpenFullMenu}
          >
            <span>View Full Menu</span>
            <ArrowRightIcon />
          </button>
        </div>

        <div className="dishes-grid-2col">
          {SIGNATURE_DISHES.map((dish, idx) => (
            <article
              key={dish.id}
              className="dish-plate-card"
              style={{ "--card-i": idx } as CSSProperties}
              onClick={() =>
                onOpenLightbox(dish.image, `${dish.name} — ${dish.price}`)
              }
            >
              <div className="dish-card-top">
                <div className="dish-card-meta">
                  <div className="dish-stars" aria-label="5 out of 5 stars">
                    &#9733;&#9733;&#9733;&#9733;&#9733;
                  </div>
                  <span className="dish-plate-price">{dish.price}</span>
                </div>

                {/* Bigger Floating Circular Dish Plate */}
                <div className="dish-plate-circle">
                  <Image
                    src={dish.image}
                    alt={dish.alt}
                    fill
                    sizes="160px"
                  />
                </div>
              </div>

              {/* Full-Width Dish Content */}
              <div className="dish-plate-body">
                <h3 className="dish-plate-title">{dish.name}</h3>
                <p className="dish-plate-desc">{dish.description}</p>
              </div>

              {/* Static Circular Burgundy Arrow Button */}
              <span className="dish-action-badge" aria-hidden="true">
                <ArrowRightIcon />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
