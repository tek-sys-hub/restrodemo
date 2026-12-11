"use client";

import { useEffect, useState } from "react";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { LoadingScreen } from "./LoadingScreen";
import {
  FullMenuModal,
  LightboxData,
  LightboxModal,
  StoryModal,
} from "./Modals";
import { Navbar } from "./Navbar";
import { ParallaxLeaf } from "./ParallaxLeaf";
import { ReservationSection } from "./ReservationSection";
import { SignatureDishes } from "./SignatureDishes";
import { StorySection } from "./StorySection";

export function RestaurantClient() {
  const [isLoading, setIsLoading] = useState(true);
  const [fullMenuOpen, setFullMenuOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxData | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 1250);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <LoadingScreen visible={isLoading} />
      <Navbar />
      <ParallaxLeaf isLoading={isLoading} />

      <main>
        <HeroSection />

        <StorySection
          onOpenStory={() => setStoryOpen(true)}
          onOpenLightbox={(src, caption) => setLightbox({ src, caption })}
        />

        <SignatureDishes
          onOpenFullMenu={() => setFullMenuOpen(true)}
          onOpenLightbox={(src, caption) => setLightbox({ src, caption })}
        />

        <ReservationSection />

        <ContactSection />
      </main>

      <Footer />

      <FullMenuModal
        open={fullMenuOpen}
        onClose={() => setFullMenuOpen(false)}
      />

      <StoryModal open={storyOpen} onClose={() => setStoryOpen(false)} />

      <LightboxModal data={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}

