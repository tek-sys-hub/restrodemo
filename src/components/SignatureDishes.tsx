"use client";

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
  return (
    <section className="menu-section" id="menu">
      <div className="container">
        <div className="menu-header reveal">
          <div className="menu-header-spacer" aria-hidden="true" />

          <div className="menu-title-group">
            <div className="eyebrow eyebrow-center">
              <span className="eyebrow-rule" />
              <span>OUR MENU</span>
              <span className="eyebrow-rule" />
            </div>
            <h2 className="section-title">Signature Dishes</h2>
          </div>

          <div className="menu-header-action">
            <button
              type="button"
              className="text-link-arrow"
              onClick={onOpenFullMenu}
            >
              <span>View Full Menu</span>
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        <div className="dishes-grid">
          {SIGNATURE_DISHES.map((dish) => (
            <article
              key={dish.id}
              className="dish-card reveal"
              onClick={() =>
                onOpenLightbox(dish.image, `${dish.name} — ${dish.price}`)
              }
            >
              <div className="dish-media">
                <Image
                  src={dish.image}
                  alt={dish.alt}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="dish-info">
                <h3 className="dish-name">{dish.name}</h3>
                <span className="dish-price">{dish.price}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

