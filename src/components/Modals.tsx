"use client";

import { useEffect, useState } from "react";
import { FULL_MENU_ITEMS, MenuCategory } from "@/data/menu";

interface FullMenuModalProps {
  open: boolean;
  onClose: () => void;
}

const TABS: { id: MenuCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "signature", label: "Signature" },
  { id: "starters", label: "Khaja & Starters" },
  { id: "desserts", label: "Desserts" },
];

export function FullMenuModal({ open, onClose }: FullMenuModalProps) {
  const [category, setCategory] = useState<MenuCategory>("all");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const filtered =
    category === "all"
      ? FULL_MENU_ITEMS
      : FULL_MENU_ITEMS.filter((item) => item.category === category);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fullMenuTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card modal-menu">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>

        <div className="eyebrow eyebrow-center">
          <span className="eyebrow-rule" />
          <span>NEWA KHAJA RESTAURANT</span>
          <span className="eyebrow-rule" />
        </div>

        <h2 className="section-title modal-title" id="fullMenuTitle">
          Full Dining Menu
        </h2>

        <div className="menu-tabs" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={category === tab.id}
              className={`menu-tab${category === tab.id ? " active" : ""}`}
              onClick={() => setCategory(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="full-menu-list">
          {filtered.map((item) => (
            <div key={item.id} className="menu-row">
              <div>
                <h4>{item.name}</h4>
                <p>{item.description}</p>
              </div>
              <span className="menu-row-price">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface StoryModalProps {
  open: boolean;
  onClose: () => void;
}

export function StoryModal({ open, onClose }: StoryModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="storyModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>

        <div className="eyebrow">
          <span>OUR HERITAGE</span>
          <span className="eyebrow-rule" />
        </div>

        <h2 className="section-title modal-title" id="storyModalTitle">
          About Newa Khaja Restaurant
        </h2>

        <p className="modal-body-text">
          Inspired by the warmth of traditional Newari hospitality and elevated
          fine dining, Newa Khaja Restaurant brings together time-honored
          flavors and contemporary culinary craft.
        </p>

        <p className="modal-body-text">
          Every evening, our candlelit dining room welcomes friends, families,
          and food lovers to linger over flame-seared steaks, handcrafted
          pastas, wood-fired classics, and authentic house specialties.
        </p>

        <div className="story-hours">
          <div>
            <strong>Hours</strong>
            <span>Daily &middot; 12:00 PM &ndash; 11:00 PM</span>
          </div>
          <div>
            <strong>Reservations</strong>
            <span>+977 1-555-0192</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface LightboxData {
  src: string;
  caption: string;
}

interface LightboxModalProps {
  data: LightboxData | null;
  onClose: () => void;
}

export function LightboxModal({ data, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!data) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [data, onClose]);

  if (!data) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-content">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close preview"
        >
          &times;
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={data.src} alt={data.caption} />
        <p>{data.caption}</p>
      </div>
    </div>
  );
}

