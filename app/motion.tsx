"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Page motion: Lenis smooth scrolling driven by the GSAP ticker (so ScrollTrigger and the
 * service card stack stay in sync), a slow parallax on the hero photo, photos that settle
 * from a slight zoom as they scroll in, and headings and list items that rise in quickly.
 * Text is only ever hidden for the short moment before it enters, and anything that takes
 * keyboard focus is shown at once. Reduced motion gets native scrolling and no animation.
 */
export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // The CSS scroll-padding-top already clears the fixed header, so anchors need no extra offset.
      const lenis = new Lenis({ lerp: 0.1, anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

      const hero = document.querySelector<HTMLElement>("[data-hero-media]");
      if (hero) {
        gsap.to(hero, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
        });
      }

      gsap.utils.toArray<HTMLImageElement>("main figure img").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.14 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "center 55%", scrub: true } },
        );
      });

      const rise = gsap.utils.toArray<HTMLElement>(
        "main section:not(#top) h2, main section:not(#top) li, main section:not(#top) details, [data-reveal]",
      ).filter((el) => !el.closest("[data-stack-card]") && !el.closest("[data-whole]"));
      // A grid whose gaps are its own background reads as an empty frame if its cells fade in alone, so it rises as one piece
      rise.push(...gsap.utils.toArray<HTMLElement>("[data-whole]"));
      gsap.set(rise, { opacity: 0, y: 26 });
      const show = (batch: Element[]) =>
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.05, overwrite: true, clearProps: "transform" });
      // A fast jump (nav link, scrollbar drag) can skip straight past an element, so leaving or
      // coming back into range reveals it too: nothing stays hidden once the page has moved past it.
      ScrollTrigger.batch(rise, { start: "top 92%", onEnter: show, onLeave: show, onEnterBack: show });

      const onFocus = (e: FocusEvent) => {
        const hidden = rise.filter((el) => el.contains(e.target as Node));
        if (hidden.length) gsap.to(hidden, { opacity: 1, y: 0, duration: 0.2, overwrite: true });
      };
      document.addEventListener("focusin", onFocus);

      // Fonts and lazy images change heights after load; re-measure so triggers stay accurate.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);

      return () => {
        document.removeEventListener("focusin", onFocus);
        window.removeEventListener("load", refresh);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}
