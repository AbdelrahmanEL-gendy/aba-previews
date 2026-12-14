"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * v2 page motion (batch 4). The rule: things arrive in the order you read them, once, and quickly.
 *
 * - Section heads: the heading rises first, its intro follows a beat later.
 * - Sequences ([data-seq] or any <ol> in main): step 1, then 2, then 3. Each item's number pops
 *   ([data-seq-num]) as the item lands, and a connector ([data-seq-line], x or y) draws to the next
 *   step only after the step before it is in. Nothing is scrubbed to the scrollbar.
 * - Groups ([data-stagger], card grids and lists): children come in one after another in reading
 *   order, never all at once.
 * - FAQ rows, [data-reveal] blocks: a short rise.
 * - Photos settle from a slight zoom while they scroll in; the hero photo drifts slowly.
 *
 * Anything a fast jump skips past is shown at once, anything that takes focus is shown at once, and
 * reduced motion gets native scrolling and no animation at all.
 */
export function MotionV2() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ lerp: 0.1, anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

      const skip = (el: Element) =>
        !!el.closest("#top, header, footer, nav, [data-stack-card], [data-whole], .ins-strip, [aria-hidden='true'], [data-no-motion]");
      const hidden: HTMLElement[] = [];
      const hide = (els: HTMLElement[], y: number) => {
        gsap.set(els, { opacity: 0, y });
        hidden.push(...els);
      };

      const hero = document.querySelector<HTMLElement>("[data-hero-media]");
      if (hero) {
        gsap.to(hero, { yPercent: 10, ease: "none", scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true } });
      }

      gsap.utils.toArray<HTMLImageElement>("main figure img").forEach((img) => {
        if (skip(img)) return;
        gsap.fromTo(img, { scale: 1.08 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "center 60%", scrub: true } });
      });

      // 1. Sequences: one step at a time
      const seqs = gsap.utils.toArray<HTMLElement>("[data-seq], main section:not(#top) ol").filter((s) => !skip(s) && !s.parentElement?.closest("[data-seq]"));
      const inSeq = new Set<Element>();
      seqs.forEach((seq) => {
        const items = Array.from(seq.querySelectorAll<HTMLElement>(":scope > [data-seq-item], :scope > li, :scope [data-seq-item]")).filter((el, i, a) => a.indexOf(el) === i);
        if (!items.length) return;
        items.forEach((it) => { inSeq.add(it); it.querySelectorAll("li").forEach((li) => inSeq.add(li)); });
        const lines = Array.from(seq.querySelectorAll<HTMLElement>("[data-seq-line]"));
        hide(items, 22);
        lines.forEach((l) => gsap.set(l, l.dataset.seqLine === "y" ? { scaleY: 0, transformOrigin: "top center" } : { scaleX: 0, transformOrigin: "left center" }));
        const tl = gsap.timeline({ scrollTrigger: { trigger: seq, start: "top 78%", once: true } });
        const gap = items.length > 4 ? 0.2 : 0.28;
        items.forEach((it, i) => {
          tl.to(it, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", clearProps: "transform" }, i * gap);
          const num = it.querySelector<HTMLElement>("[data-seq-num]");
          if (num) tl.fromTo(num, { scale: 0.4 }, { scale: 1, duration: 0.5, ease: "back.out(2.2)", clearProps: "transform" }, i * gap + 0.05);
          const line = lines[i];
          if (line && i < items.length - 1) tl.to(line, line.dataset.seqLine === "y" ? { scaleY: 1, duration: gap, ease: "none" } : { scaleX: 1, duration: gap, ease: "none" }, i * gap + 0.25);
        });
      });

      // 2. Section heads: heading, then its intro
      gsap.utils.toArray<HTMLElement>("main section:not(#top) h2").forEach((h) => {
        if (skip(h) || inSeq.has(h)) return;
        const intro = h.nextElementSibling instanceof HTMLParagraphElement ? h.nextElementSibling : h.parentElement?.nextElementSibling instanceof HTMLParagraphElement && h.parentElement.children.length === 1 ? h.parentElement.nextElementSibling : null;
        const els = [h, ...(intro && !skip(intro) ? [intro as HTMLElement] : [])];
        hide(els, 18);
        gsap.timeline({ scrollTrigger: { trigger: h, start: "top 88%", once: true } })
          .to(h, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", clearProps: "transform" })
          .to(els.slice(1), { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", clearProps: "transform" }, 0.12);
      });

      // 3. Groups: children in reading order
      const groups = gsap.utils.toArray<HTMLElement>("[data-stagger], main section:not(#top) ul").filter((g) => !skip(g) && !inSeq.has(g) && !g.closest("[data-seq]") && !g.parentElement?.closest("[data-stagger]"));
      groups.forEach((g) => {
        const kids = Array.from(g.children).filter((c): c is HTMLElement => c instanceof HTMLElement && !inSeq.has(c));
        if (!kids.length) return;
        hide(kids, 24);
        ScrollTrigger.batch(kids, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.09, clearProps: "transform" }),
        });
      });

      // 4. Singles
      const singles = gsap.utils.toArray<HTMLElement>("main section:not(#top) details, [data-reveal]").filter((el) => !skip(el) && !hidden.includes(el));
      hide(singles, 16);
      ScrollTrigger.batch(singles, {
        start: "top 92%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.06, clearProps: "transform" }),
      });

      // Nothing stays hidden once the page has moved past it (anchor jumps, scrollbar drags)
      const sweep = () => {
        const fold = window.innerHeight * 0.95;
        const late = hidden.filter((el) => Number(gsap.getProperty(el, "opacity")) < 1 && el.getBoundingClientRect().bottom < fold * 0.2);
        if (late.length) gsap.to(late, { opacity: 1, y: 0, duration: 0.25, overwrite: true });
      };
      lenis.on("scroll", sweep);

      const onFocus = (e: FocusEvent) => {
        const els = hidden.filter((el) => el.contains(e.target as Node));
        if (els.length) gsap.to(els, { opacity: 1, y: 0, duration: 0.2, overwrite: true });
      };
      document.addEventListener("focusin", onFocus);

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
