import { ArrowRight, Phone } from "lucide-react";
import { asset } from "@/tenants";
import type { Photo, Tenant } from "@/tenants/types";

/** Pieces shared by the default template and the per-brand skins in app/skins */

// Footer labels jump to the matching section on this page when there is one
export function anchorFor(t: Tenant, label: string) {
  const l = label.toLowerCase();
  if (t.areas.some((a) => a.name.toLowerCase() === l) || l.includes("area")) return "#where";
  if (t.services.items.some((s) => s.short.toLowerCase() === l) || l.includes("service")) return "#services";
  if (l.includes("faq")) return "#faq";
  if (l.includes("contact")) return "#start";
  if (l.includes("team") && t.team) return "#team";
  if (l.includes("aba therapy") || l.includes("approach") || l.includes("support")) return "#how";
  return "#top";
}

export function Logo({ t, onDark = false }: { t: Tenant; onDark?: boolean }) {
  if (t.logo.wordmark) {
    return (
      <a href="#top" className="flex items-center gap-3" aria-label={`${t.name}, home`}>
        <img src={asset(t.logo.src)} alt="" width={40} height={41} className="h-10 w-auto" />
        <span className={`font-display text-[1.15rem] font-semibold leading-[1.05] tracking-tight ${onDark ? "text-white" : "text-ink"}`}>
          {t.logo.wordmark.split(" ").slice(0, 2).join(" ")}
          <span className="block text-[0.82rem] font-medium tracking-[0.08em] uppercase opacity-80">{t.logo.wordmark.split(" ").slice(2).join(" ")}</span>
        </span>
      </a>
    );
  }
  return (
    <a href="#top" aria-label={`${t.name}, home`} className={`inline-block ${onDark ? "rounded-2xl bg-white px-4 py-3" : ""}`}>
      <img src={asset(t.logo.src)} alt={t.logo.alt} width={t.logo.width} height={t.logo.height} className="block h-14 w-auto" />
    </a>
  );
}

export const pos = (p?: Photo) => ({ objectPosition: p?.position ?? "center" });


export function PhoneLink({ t, className = "" }: { t: Tenant; className?: string }) {
  const cls = `inline-flex items-center gap-2 font-semibold text-brand-deep underline decoration-brand-deep/30 hover:decoration-brand-deep ${className}`;
  return t.contact.phone ? (
    <a href={t.contact.phoneHref} className={cls}><Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span></a>
  ) : (
    <a href="#start" className={cls}>{t.primaryAction} <ArrowRight aria-hidden className="size-4" /></a>
  );
}

/* ───────── v2 additions (batch 4) ───────── */

import type { SocialNetwork } from "@/tenants/types";

const SOCIAL_PATHS: Record<SocialNetwork, { label: string; d: string; fill?: boolean }> = {
  facebook: { label: "Facebook", fill: true, d: "M13.5 21v-7.5h2.6l.4-3.1h-3V8.5c0-.9.3-1.5 1.6-1.5h1.6V4.2a21 21 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.2H7.7v3.1h2.6V21h3.2Z" },
  instagram: { label: "Instagram", d: "M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Zm4.5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.2-1.6h.01" },
  linkedin: { label: "LinkedIn", fill: true, d: "M4.5 9h3.3v11H4.5V9Zm1.7-5.2a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8ZM10 9h3.2v1.5h.05c.45-.85 1.55-1.75 3.2-1.75 3.4 0 4.05 2.25 4.05 5.15V20h-3.3v-5.4c0-1.3 0-2.95-1.8-2.95s-2.08 1.4-2.08 2.86V20H10V9Z" },
  youtube: { label: "YouTube", fill: true, d: "M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.8A27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" },
  tiktok: { label: "TikTok", fill: true, d: "M16.6 3c.35 2.3 1.7 3.75 3.9 3.95v3.1a7 7 0 0 1-3.85-1.2v6.05A5.9 5.9 0 1 1 10.75 9v3.2a2.75 2.75 0 1 0 2.75 2.75V3h3.1Z" },
  x: { label: "X", fill: true, d: "M17.75 3h3.07l-6.7 7.65L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.16-8.18L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.18h1.7L7.4 4.73H5.58l11.09 14.45Z" },
  pinterest: { label: "Pinterest", fill: true, d: "M12 2a10 10 0 0 0-3.64 19.3c-.09-.79-.16-2 .03-2.87l1.18-5s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.41 0 .86-.55 2.15-.83 3.34-.24 1 .5 1.81 1.48 1.81 1.78 0 3.15-1.88 3.15-4.58 0-2.4-1.72-4.07-4.18-4.07-2.85 0-4.52 2.13-4.52 4.34 0 .86.33 1.78.74 2.28.08.1.1.19.07.29l-.28 1.13c-.04.18-.15.22-.34.13-1.25-.58-2.03-2.4-2.03-3.87 0-3.15 2.29-6.04 6.6-6.04 3.46 0 6.16 2.47 6.16 5.77 0 3.44-2.17 6.21-5.18 6.21-1.01 0-1.97-.53-2.29-1.15l-.62 2.38c-.23.87-.84 1.95-1.24 2.62A10 10 0 1 0 12 2Z" },
  google: { label: "Google reviews", fill: true, d: "M21.35 11.1H12v2.98h5.35c-.23 1.4-1.66 4.1-5.35 4.1A5.98 5.98 0 0 1 12 6.22c1.86 0 3.1.79 3.82 1.47l2.6-2.5A9.18 9.18 0 0 0 12 2.8a9.2 9.2 0 1 0 0 18.4c5.31 0 8.83-3.73 8.83-8.99 0-.6-.07-1.06-.15-1.51Z" },
};

/** Every social profile the practice links from its own site, as round icon links. */
export function Socials({ t, className = "", tone = "light" }: { t: Tenant; className?: string; tone?: "light" | "dark" }) {
  if (!t.socials?.length) return null;
  const ring = tone === "dark"
    ? "border-white/25 text-white hover:bg-white hover:text-ink"
    : "border-current/20 text-ink hover:bg-ink hover:text-white";
  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`} aria-label={`${t.name} on social media`}>
      {t.socials.map((s) => {
        const p = SOCIAL_PATHS[s.network];
        return (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener" aria-label={`${t.name} on ${p.label}`}
              className={`grid size-10 place-items-center rounded-full border transition-[background-color,color,transform] duration-200 ease-out hover:-translate-y-0.5 active:scale-95 ${ring}`}>
              <svg viewBox="0 0 24 24" aria-hidden className="size-[18px]" fill={p.fill ? "currentColor" : "none"} stroke={p.fill ? "none" : "currentColor"} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d={p.d} /></svg>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

const GRID_COLS: Record<number, string> = { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5", 6: "lg:grid-cols-6" };

/**
 * Insurers the practice accepts, as an endless logo strip (paused on hover, static for reduced motion).
 * variant "marquee": one moving row. "grid": a calm static wall, for short lists (6 or fewer).
 * Names without a logo file are set as quiet wordmarks so the row still reads as a row of brands.
 */
export function InsuranceStrip({ t, variant, tone = "light", className = "" }: { t: Tenant; variant?: "marquee" | "grid"; tone?: "light" | "dark"; className?: string }) {
  const ins = t.insurance;
  if (!ins?.items.length) return null;
  const v = variant ?? (ins.items.length > 6 ? "marquee" : "grid");
  const fg = tone === "dark" ? "text-white/85" : "text-ink/75";
  const cell = (it: { name: string; logo?: string }, i: number, hidden = false) => (
    <li key={`${it.name}-${i}`} aria-hidden={hidden || undefined}
      className={`flex h-16 shrink-0 items-center justify-center px-7 ${v === "grid" ? "rounded-2xl border border-current/10 bg-white/60" : ""}`}>
      {it.logo ? (
        <img src={asset(it.logo)} alt={hidden ? "" : it.name} className={`max-h-9 w-auto max-w-[9.5rem] object-contain ${tone === "dark" ? "brightness-0 invert opacity-85" : "opacity-80 grayscale-[35%]"}`} loading="lazy" />
      ) : (
        <span className={`whitespace-nowrap font-display text-[1.05rem] font-semibold tracking-tight ${fg}`}>{it.name}</span>
      )}
    </li>
  );
  if (v === "grid") {
    return <ul className={`grid grid-cols-2 gap-3 sm:grid-cols-3 ${GRID_COLS[Math.min(ins.items.length, 6)]} ${className}`} aria-label="Insurance accepted">{ins.items.map((it, i) => cell(it, i))}</ul>;
  }
  return (
    <div className={`ins-strip group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}>
      <ul className="ins-track flex w-max items-center" aria-label="Insurance accepted">
        {ins.items.map((it, i) => cell(it, i))}
        {ins.items.map((it, i) => cell(it, i + ins.items.length, true))}
      </ul>
    </div>
  );
}
