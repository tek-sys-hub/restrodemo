"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

interface ParallaxLeafProps {
  isLoading: boolean;
}

export function ParallaxLeaf({ isLoading }: ParallaxLeafProps) {
  const leafRef = useRef<HTMLDivElement | null>(null);
  const loadingRef = useRef(isLoading);
  loadingRef.current = isLoading;

  useEffect(() => {
    const el = leafRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let currentT = 0;
    let targetT = 0;
    // 0 = smaller in-place during color fill, 1 = enlarged to full hero size
    let enlargeMix = prefersReduced ? 1 : 0;
    let rafId = 0;
    const startTime = performance.now();

    function computeTarget() {
      const aboutEl = document.getElementById("about");
      if (!aboutEl) {
        targetT = 0;
        return;
      }
      // Progress from Hero (scrollY = 0) to when About section reaches the viewport top
      const aboutTop = aboutEl.getBoundingClientRect().top + window.scrollY;
      const travelDistance = Math.max(1, aboutTop - window.innerHeight * 0.12);
      targetT = Math.max(0, Math.min(1, window.scrollY / travelDistance));
    }

    function applyTransform(t: number, timeMs: number) {
      if (!el) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isCompact = vw < 1024;

      // Hero pose (exact screenshot alignment & size)
      const heroX = vw * 0.48;
      const heroY = vh * 0.49;
      const heroScale = isCompact ? 0.8 : 1.55;
      const heroRot = -22;

      // About pose: top-left corner of the left polaroid image
      const anchorEl = document.getElementById("about-leaf-anchor");
      let endX = vw * 0.55;
      let endY = vh * 0.32;
      if (anchorEl) {
        const rect = anchorEl.getBoundingClientRect();
        endX = rect.left;
        endY = rect.top;
      }
      const endScale = isCompact ? 0.34 : 0.46;
      const endRot = -18;

      const easedT = easeInOut(Math.max(0, Math.min(1, t)));
      const enlargeEased = easeOutCubic(Math.min(1, enlargeMix));

      // During loading, stay locked at hero center while filling with color
      const x = loadingRef.current ? heroX : lerp(heroX, endX, easedT);
      const y = loadingRef.current ? heroY : lerp(heroY, endY, easedT);

      const baseScale = lerp(heroScale, endScale, easedT);
      const scale = lerp(heroScale * 0.36, baseScale, enlargeEased);
      const rot = lerp(-12, lerp(heroRot, endRot, easedT), enlargeEased);

      const floatY = prefersReduced ? 0 : Math.sin(timeMs * 0.0016) * 6;
      const floatRot = prefersReduced ? 0 : Math.cos(timeMs * 0.0012) * 2.5;

      el.style.transform = `translate3d(${x}px, ${y + floatY}px, 0) translate(-50%, -50%) scale(${scale}) rotate(${rot + floatRot}deg)`;
      el.style.opacity = String(
        loadingRef.current ? 1 : isCompact ? 0.65 : 0.9
      );
    }

    function tick(now: number) {
      if (!prefersReduced) {
        const enlargeTarget = loadingRef.current ? 0 : 1;
        enlargeMix = lerp(enlargeMix, enlargeTarget, 0.075);
        currentT = lerp(currentT, targetT, 0.12);
      } else {
        enlargeMix = 1;
        currentT = targetT;
      }

      applyTransform(currentT, now - startTime);
      rafId = window.requestAnimationFrame(tick);
    }

    computeTarget();
    currentT = targetT;
    applyTransform(currentT, 0);

    window.addEventListener("scroll", computeTarget, { passive: true });
    window.addEventListener("resize", computeTarget, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", computeTarget);
      window.removeEventListener("resize", computeTarget);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={leafRef}
      className={`parallax-leaf${isLoading ? " is-loading" : " is-ready"}`}
      aria-hidden="true"
    >
      <Image
        src="/assets/basil-leaves.jpg"
        alt=""
        width={520}
        height={520}
        priority
        className="parallax-leaf-base"
      />
      <div className="parallax-leaf-fill">
        <Image
          src="/assets/basil-leaves.jpg"
          alt=""
          width={520}
          height={520}
          priority
          className="parallax-leaf-img"
        />
      </div>
    </div>
  );
}
