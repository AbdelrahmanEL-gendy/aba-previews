"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/tenants/types";

const A = (p: string) => `${process.env.NEXT_PUBLIC_ASSETS || ""}${p}`;
const lower = (s: string) => s.replace(/^([A-Z])(?![A-Z])/, (c) => c.toLowerCase());

/**
 * Services as large photo cards that pin under the header and stack as you scroll:
 * each new card slides up over the last, and the one underneath eases back and dims.
 * Without JS (or with reduced motion) the cards still stack, they just don't recede.
 */
export function ServiceStack({ items }: { items: Service[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 30%", scrub: true },
        });
        tl.to(card.querySelector("[data-stack-inner]"), { scale: 0.93, ease: "none" }, 0).to(
          card.querySelector("[data-stack-dim]"),
          { opacity: 0.55, ease: "none" },
          0,
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="grid gap-6">
      {items.map((s, i) => (
        <div
          key={s.id}
          data-stack-card
          className="sticky"
          style={{ top: `calc(6rem + ${i * 0.85}rem)` }}
        >
          <div
            data-stack-inner
            className="relative h-[min(74svh,40rem)] origin-top overflow-hidden rounded-[var(--r-media,1.75rem)] bg-ink text-white shadow-[0_30px_60px_-34px_rgba(0,0,0,0.6)]"
          >
            <img src={A(s.photo)} alt={s.alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
            <div aria-hidden className="stack-scrim absolute inset-0" />
            <div aria-hidden data-stack-dim className="absolute inset-0 bg-black opacity-0" />

            <span className="tabular absolute bottom-5 right-5 rounded-[var(--r-chip,9999px)] bg-black/45 px-3.5 py-1.5 text-[0.95rem] font-semibold backdrop-blur-sm sm:bottom-7 sm:right-7">
              {i + 1} / {items.length}
            </span>

            {/* copy sits at the top: the next card slides up from below, so it covers the photo before the words */}
            <div className="absolute inset-x-0 top-0 p-6 sm:p-10 lg:p-12">
              <h3 className="max-w-[20ch] text-[clamp(1.9rem,3.6vw,3.3rem)] font-bold">{s.title}</h3>
              <p className="mt-4 max-w-[54ch] text-[1.08rem] leading-relaxed text-white/90 sm:text-lg">{s.body}</p>
              <a
                href="#start"
                aria-label={`Ask about ${lower(s.short)}`}
                className="group mt-6 inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-[var(--r-btn,9999px)] bg-white px-5 font-semibold text-ink transition-[background-color,transform] duration-200 hover:bg-accent-soft active:scale-[0.98]"
              >
                {/* long service names wrapped inside the pill on phones; keep it to one line there */}
                <span className="sm:hidden">Ask about this</span>
                <span className="hidden sm:inline">Ask about {lower(s.short)}</span>
                <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
