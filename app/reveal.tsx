"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// One scroll moment for the whole page: blocks below the fold fade in and rise into place
// as they enter, in small staggered batches. Content is visible by default (no JS, reduced
// motion, or a background tab whose ticker never runs all leave the page fully readable).
const SELECTORS = [
  "main section:not(#top) h2",
  "main section:not(#top) h2 ~ p",
  "main section:not(#top) h2 ~ a",
  "main section:not(#top) ul > li",
  "main section:not(#top) ol > li",
  "main section:not(#top) article",
  "main section:not(#top) figure",
  "main section:not(#top) details",
  "main section:not(#top) form",
  "[data-reveal]",
].join(",");

export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: gsap.Context | undefined;
    const cleanups: (() => void)[] = [];

    const start = () => {
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const all = Array.from(document.querySelectorAll<HTMLElement>(SELECTORS));
        // keep only outermost matches so a card and its own children don't animate twice
        const els = all.filter((el) => !all.some((o) => o !== el && o.contains(el)));
        // anything already on screen at load stays put
        const below = els.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
        if (!below.length) return;

        // opacity, not autoAlpha: visibility:hidden would pull these blocks out of the Tab order
        gsap.set(below, { opacity: 0, y: 42, filter: "blur(6px)" });

        // a keyboard user tabbing ahead of the scroll sees the block they land in at once
        const onFocus = (e: FocusEvent) => {
          const host = below.find((el) => el.contains(e.target as Node));
          if (host) gsap.to(host, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.2, overwrite: true, clearProps: "filter,transform" });
        };
        document.addEventListener("focusin", onFocus);
        cleanups.push(() => document.removeEventListener("focusin", onFocus));

        ScrollTrigger.batch(below, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.09,
              overwrite: true,
              clearProps: "filter,transform",
            }),
        });
      });

      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);
      window.addEventListener("load", refresh, { once: true });
    };

    // a background tab never ticks, and hidden-then-frozen content would stay invisible
    if (document.visibilityState === "visible") {
      start();
    } else {
      const onVis = () => {
        if (document.visibilityState === "visible") {
          document.removeEventListener("visibilitychange", onVis);
          start();
        }
      };
      document.addEventListener("visibilitychange", onVis);
      return () => {
        document.removeEventListener("visibilitychange", onVis);
        ctx?.revert();
        cleanups.forEach((f) => f());
      };
    }

    return () => {
      ctx?.revert();
      cleanups.forEach((f) => f());
    };
  }, []);

  return null;
}
