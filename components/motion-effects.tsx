"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Blocks that fade up as they scroll into view; siblings are staggered.
const REVEAL = [
  ".section-head",
  ".architecture-main",
  ".arch-row",
  ".feature-line",
  ".ribbon-item",
  ".galaxy-points > div",
  ".audience",
  ".proof",
  ".story",
  ".resource-panel",
  ".faq-item",
  ".source",
  ".workflow-step",
  ".mission",
  ".module",
  ".product-row",
  ".case",
  ".timeline-row",
  ".person",
  ".guide",
  ".notice",
  ".direct-answer",
  ".roadmap-current",
  ".roadmap-future",
  ".counter-copy",
  ".contact-grid > div",
  ".cta-inner > div",
].join(",");

// Containers whose orange accent line draws across when they enter the view.
const DRAW = ".workflow,.feature-lines,.timeline,.story-list,.faq-list,.module-grid,.audience-grid";

const COUNT = ".proof strong";

/** Reset a "40+ years"-style figure to 0 and remember its target; returns false if it has no such figure. */
function primeCount(el: HTMLElement) {
  const m = el.textContent?.match(/^(\d+)(\+.*)$/);
  if (!m) return false;
  el.dataset.target = m[1];
  el.dataset.suffix = m[2];
  el.textContent = `0${m[2]}`;
  return true;
}

function countUp(el: HTMLElement) {
  if (!el.dataset.target) return;
  const target = Number(el.dataset.target);
  const suffix = el.dataset.suffix ?? "";
  const t0 = performance.now();
  const dur = 1400;
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - k, 3);
    el.textContent = `${Math.round(target * eased)}${suffix}`;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Page-wide motion: scroll reveals, line draws, count-ups, header state and scroll progress. */
export function MotionEffects() {
  const pathname = usePathname();

  // Header shrink and reading-progress bar.
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty("--progress", String(max > 0 ? scrollY / max : 0));
      header?.classList.toggle("scrolled", scrollY > 24);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("in");
          if (el.matches(COUNT)) countUp(el);
          io.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    // Only animate what starts below the fold, so nothing visible on load flickers.
    const below = (el: Element) => el.getBoundingClientRect().top > innerHeight * 0.9;

    document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
      if (!below(el)) return;
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [el];
      el.style.setProperty("--d", `${Math.min(siblings.indexOf(el), 6) * 80}ms`);
      el.classList.add("reveal");
      io.observe(el);
    });
    document.querySelectorAll<HTMLElement>(DRAW).forEach((el) => {
      el.classList.add("draw");
      if (below(el)) io.observe(el);
      else el.classList.add("in");
    });
    document.querySelectorAll<HTMLElement>(COUNT).forEach((el) => {
      if (below(el) && primeCount(el)) io.observe(el);
    });

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
