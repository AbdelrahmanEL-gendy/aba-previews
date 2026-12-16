/* eslint-disable @next/next/no-img-element */
import { B5, wrapCls, EmailText, SpaceBreaks, b5Attr } from "../b5";
import {
  ArrowRight,
  ArrowUpRight,
  Baby,
  ClipboardCheck,
  Hand,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Music,
  Phone,
  Plus,
  Printer,
  Puzzle,
  Quote,
  School,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { asset } from "@/tenants";
import type { Photo, SectionKey, Service, Tenant } from "@/tenants/types";
import { AreaFinder, CallbackForm, MobileMenu } from "../client";
import { Icon } from "../icons";
import { InsuranceStrip, Logo, Socials, anchorFor, pos } from "../kit";

/**
 * Bloomtalk: a playful pediatric clinic. Warm cream paper, heavy tight headlines with the key word
 * set in a pill, sticker-like photo frames with dark outlines and offset shadows, a dark band of tilted
 * chips, pastel bento cards and hand-drawn squiggles. Every colour is a tenant token.
 */

/* ───────────── Shared pieces ───────────── */

const wrap = "mx-auto w-full max-w-[76rem] px-5 sm:px-8";
const h2 = "font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.04em]";
const h3 = "font-display font-bold leading-[1.08] tracking-[-0.025em]";

// Warm cream paper, and the deeper peach used for banded sections
const CREAM = "bg-[color-mix(in_oklab,var(--t-accent-soft)_55%,white)]";
const PEACH = "bg-[color-mix(in_oklab,var(--t-accent)_16%,var(--t-accent-soft))]";

// Pastel fills for cards and chips, mixed from the tenant's own colours
const TINT = [
  "bg-[color-mix(in_oklab,var(--t-accent)_42%,white)]",
  "bg-[color-mix(in_oklab,var(--t-brand-deep)_22%,white)]",
  "bg-[color-mix(in_oklab,var(--t-brand)_15%,white)]",
  "bg-[color-mix(in_oklab,var(--t-accent)_24%,var(--t-soft))]",
  "bg-[color-mix(in_oklab,var(--t-brand-deep)_13%,var(--t-accent-soft))]",
];
const ROT = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "rotate-[-3deg]", "rotate-[2.5deg]"];

const shadowInk = "shadow-[4px_4px_0_var(--t-ink)] hover:shadow-[6px_6px_0_var(--t-ink)] active:shadow-[1px_1px_0_var(--t-ink)]";
const shadowLight = "shadow-[4px_4px_0_rgba(255,255,255,0.28)] hover:shadow-[6px_6px_0_rgba(255,255,255,0.28)] active:shadow-[1px_1px_0_rgba(255,255,255,0.28)]";
// Chunky pill buttons: dark outline, offset shadow that grows on hover and presses flat on click
function btn(fill: "accent" | "white" | "ink", onDark = false) {
  const base =
    "group inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-full border-2 px-7 font-display text-[1.06rem] font-semibold transition-[translate,box-shadow,background-color] duration-150 ease-out hover:-translate-x-px hover:-translate-y-px active:translate-x-[3px] active:translate-y-[3px]";
  const f =
    fill === "accent" ? "bg-accent text-on-accent hover:bg-accent-hover" : fill === "white" ? "bg-white text-ink" : "bg-ink text-white";
  return `${base} ${onDark ? "border-white/0" : "border-ink"} ${onDark ? shadowLight : shadowInk} ${f}`;
}

const SPARK = "M12 1C12.9 7.6 16.4 11.1 23 12C16.4 12.9 12.9 16.4 12 23C11.1 16.4 7.6 12.9 1 12C7.6 11.1 11.1 7.6 12 1Z";

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path d={SPARK} className="fill-accent stroke-ink" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function Heart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d="M12 20.5s-7.4-4.5-9.4-9C1.2 8.2 3.2 4.5 6.7 4.5c2.1 0 3.5 1.2 4.3 2.6.8-1.4 2.2-2.6 4.3-2.6 3.5 0 5.5 3.7 4.1 7-2 4.5-7.4 9-7.4 9z"
        className="fill-accent stroke-ink"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A loose hand-drawn arrow with one loop in it */
function CurlyArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 70" fill="none" aria-hidden className={className}>
      <path
        d="M4 44C26 20 54 14 68 32C79 47 63 60 55 47C47 33 82 22 110 33C124 39 136 45 149 44"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path d="M137 34L150 44L136 53" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 12" preserveAspectRatio="none" fill="none" aria-hidden className={className}>
      <path d="M2 7C12 1 20 1 30 7S48 13 58 7S76 1 86 7S104 13 118 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Round sticker with the practice's own call to action running around its edge */
function Stamp({ text, id, className = "" }: { text: string; id: string; className?: string }) {
  const label = `${text} · `.toUpperCase();
  const r = 44;
  const c = 2 * Math.PI * r;
  const fs = Math.min(12.5, c / (label.length * 0.74));
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={className}>
      <circle cx="60" cy="60" r="57" className="fill-accent stroke-ink" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="31" fill="none" className="stroke-ink" strokeWidth="1.5" strokeDasharray="3 4" />
      <path id={id} d="M16,60a44,44 0 1,1 88,0a44,44 0 1,1 -88,0" fill="none" />
      <text className="fill-ink font-display" fontSize={fs} fontWeight="700">
        <textPath href={`#${id}`} textLength={c - 3} lengthAdjust="spacing">
          {label}
        </textPath>
      </text>
      <path d={SPARK} className="fill-ink" transform="translate(48 48)" />
    </svg>
  );
}

/** Photo in a sticker frame: dark outline, white mat, offset shadow. The figure clips the photo for the scroll zoom. */
function StickerPhoto({
  src,
  alt,
  className = "",
  ratio = "aspect-[4/3]",
  style,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  ratio?: string;
  style?: React.CSSProperties;
  eager?: boolean;
}) {
  return (
    <div className={`rounded-[1.5rem] border-[3px] border-ink bg-white p-1.5 shadow-[6px_6px_0_var(--t-ink)] ${className}`}>
      <figure className={`relative overflow-hidden rounded-[1.1rem] ${ratio}`}>
        <img src={asset(src)} alt={alt} className="absolute inset-0 size-full object-cover" style={style} loading={eager ? undefined : "lazy"} />
      </figure>
    </div>
  );
}

function SectionHead({ title, intro, dark = false }: { title: string; intro?: string; dark?: boolean }) {
  return (
    <div className="mx-auto max-w-[50rem] text-center">
      <h2 className={`mx-auto max-w-[20ch] ${h2}`}>{title}</h2>
      <Squiggle className={`mx-auto mt-4 h-3 w-28 ${dark ? "text-accent" : "text-brand-deep"}`} />
      {intro && <p className={`mx-auto mt-5 max-w-[52ch] text-lg ${dark ? "text-on-deep-muted" : "text-ink-2"}`}>{intro}</p>}
    </div>
  );
}

/* Service icons come from the service's own name */
const SVC_ICONS: [RegExp, LucideIcon][] = [
  [/speech|language|communicat/i, MessageCircle],
  [/occupational|motor/i, Hand],
  [/music/i, Music],
  [/diagnos|testing|evaluat|assess/i, ClipboardCheck],
  [/parent|family|caregiver/i, Users],
  [/school|academ/i, School],
  [/home/i, Home],
  [/early|infant|toddler/i, Baby],
  [/play|social|friend/i, Puzzle],
];
function SvcIcon({ s, className }: { s: Service; className?: string }) {
  const C = SVC_ICONS.find(([re]) => re.test(`${s.short} ${s.title}`))?.[1] ?? Sparkles;
  return <C aria-hidden className={className} strokeWidth={2} />;
}

/** A value is "Name. Short line from their site" or just "Name" */
function splitValue(x: string) {
  const i = x.indexOf(". ");
  return i < 0 ? { name: x.replace(/\.$/, ""), line: "" } : { name: x.slice(0, i), line: x.slice(i + 2) };
}
const isStatement = (t: Tenant) => !!t.values?.items.length && t.values.items.every((x) => !splitValue(x).line);

const lower = (x: string) => x.replace(/^([A-Z])(?![A-Z])/, (c) => c.toLowerCase());

/* ───────────── Header ───────────── */

function Ticker({ t }: { t: Tenant }) {
  return (
    <div className="bt-ticker h-[2.625rem] overflow-hidden border-b-2 border-ink bg-accent text-on-accent">
      <style>{`
        @keyframes bt-marquee { to { transform: translateX(-50%); } }
        .bt-marquee { animation: bt-marquee 46s linear infinite; }
        .bt-ticker:hover .bt-marquee { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .bt-ticker { overflow-x: auto; scrollbar-width: none; }
          .bt-marquee { animation: none; }
          .bt-dup { display: none; }
        }
      `}</style>
      <div className="bt-marquee flex h-full w-max">
        {[0, 1].map((k) => (
          <ul key={k} aria-hidden={k === 1 ? true : undefined} className={`flex shrink-0 items-center ${k ? "bt-dup" : ""}`}>
            {t.proofs.map((p) => (
              <li key={p.label} className="flex items-center gap-2.5 whitespace-nowrap pl-7 font-display text-[0.98rem] font-semibold">
                <Icon name={p.icon} className="size-4" />
                {p.label}
                <svg viewBox="0 0 12 12" aria-hidden className="ml-4 size-3">
                  <path d="M6 0.8L11.2 6L6 11.2L0.8 6Z" className="fill-white stroke-ink" strokeWidth="1.4" />
                </svg>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function Header({ t, ticker }: { t: Tenant; ticker: boolean }) {
  return (
    // The ticker scrolls away and the floating pill stays
    <header className={`sticky z-40 ${ticker ? "top-[-2.625rem]" : "top-0"}`}>
      {ticker && <Ticker t={t} />}
      <div className={`${wrap} pt-3`}>
        <div className="relative flex h-[4.5rem] items-center justify-between gap-4 rounded-full border-2 border-ink bg-white pl-5 pr-2.5 shadow-[0_5px_0_var(--t-ink)] sm:pl-7">
          <Logo t={t} />
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {t.nav.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="whitespace-nowrap rounded-full px-3 py-2.5 font-display text-[1.02rem] font-medium text-ink transition-colors hover:bg-[color-mix(in_oklab,var(--t-accent)_30%,white)]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            {t.contact.phone && (
              <a href={t.contact.phoneHref} className="hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-3 font-display font-semibold text-ink hover:underline lg:flex xl:min-w-11 xl:justify-center xl:border-2 xl:border-ink xl:px-0 2xl:border-0 2xl:px-3">
                <Phone aria-hidden className="size-4 text-brand-deep" />
                <span className="tabular xl:sr-only 2xl:not-sr-only">{t.contact.phone}</span>
              </a>
            )}
            <a
              href="#start"
              className="hidden min-h-12 items-center gap-2 whitespace-nowrap rounded-full border-2 border-ink bg-accent px-5 font-display font-semibold text-on-accent shadow-[3px_3px_0_var(--t-ink)] transition-[translate,box-shadow,background-color] duration-150 hover:-translate-y-px hover:bg-accent-hover hover:shadow-[4px_4px_0_var(--t-ink)] active:translate-y-[2px] active:shadow-[1px_1px_0_var(--t-ink)] sm:inline-flex"
            >
              {t.primaryAction}
            </a>
            <MobileMenu t={t} />
          </div>
        </div>
      </div>
    </header>
  );
}

/* ───────────── Hero ───────────── */

function Hero({ t }: { t: Tenant }) {
  const bg = t.hero.background;
  const extras: Photo[] = t.hero.photos?.length
    ? t.hero.photos.slice(0, 2)
    : t.services.items.slice(1, 3).map((s) => ({ src: s.photo, alt: s.alt }));
  const setting = t.settings[0];
  const proof = t.proofs[0];
  return (
    <section id="top" className="relative">
      <div className={`${wrap} grid items-center gap-14 pb-16 pt-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10 lg:pb-20 lg:pt-16`}>
        <div>
          <div className="flex flex-wrap items-center gap-3">
            {t.settings.length > 0 && t.settings.map((s) => s.label).join(" · ").length <= 34 && (
              <span className="-rotate-2 rounded-[0.7rem] border-2 border-ink bg-accent px-3 py-1 font-display text-[0.85rem] font-semibold uppercase tracking-[0.1em] text-on-accent shadow-[2px_2px_0_var(--t-ink)]">
                {t.settings.map((s) => s.label).join(" · ")}
              </span>
            )}
            {proof && (
              <span className="inline-flex rotate-1 items-center gap-2 rounded-full border-2 border-ink bg-white px-3.5 py-1 text-[0.92rem] font-semibold text-ink">
                <Icon name={proof.icon} className="size-4 text-brand-deep" />
                {proof.label}
              </span>
            )}
          </div>
          <h1 className="mt-8 font-display text-[clamp(2.7rem,5.2vw,4.75rem)] font-bold leading-[1.04] tracking-[-0.04em] text-ink">
            {t.hero.lead}{" "}
            <span className="relative mt-2 inline-block -rotate-1 whitespace-nowrap rounded-[0.32em] border-[3px] border-ink bg-accent px-[0.2em] pb-[0.04em] text-on-accent shadow-[6px_6px_0_var(--t-ink)]">
              {t.hero.highlight}
              <Sparkle className="absolute -right-9 top-1/2 size-8 -translate-y-1/2 rotate-12 sm:-right-12 sm:size-10" />
            </span>
            {t.hero.tail ? ` ${t.hero.tail}` : ""}
          </h1>
          <p className="mt-8 max-w-[46ch] text-[1.15rem] leading-relaxed text-ink-2">{t.hero.sub}</p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <a href="#start" className={btn("accent")}>
              {t.primaryAction}
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            {t.contact.phone && (
              <a href={t.contact.phoneHref} className={btn("white")}>
                <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
              </a>
            )}
          </div>
        </div>

        {/* Photo cluster: one large tilted frame, two small stickers, a setting chip, a heart and the stamp */}
        <div className="relative mx-auto w-full max-w-[33rem] pb-10 pr-10 pt-8 sm:pr-20 lg:pb-14">
          <div data-hero-media className="relative">
            <div className="-rotate-2 rounded-[1.75rem] border-[3px] border-ink bg-white p-2 shadow-[8px_8px_0_var(--t-ink)]">
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-[1.25rem]">
                <img src={asset(bg.src)} alt={bg.alt} className="hero-photo absolute inset-0 size-full object-cover" style={{ objectPosition: bg.position ?? "center" }} fetchPriority="high" />
              </div>
            </div>
          </div>
          {extras[0] && (
            <div className="absolute -right-1 top-0 w-[40%] rotate-[5deg] rounded-[1.35rem] border-[3px] border-ink bg-white p-1.5 shadow-[6px_6px_0_var(--t-ink)]">
              <div className="relative aspect-square overflow-hidden rounded-[1rem]">
                <img src={asset(extras[0].src)} alt={extras[0].alt} className="hero-photo absolute inset-0 size-full object-cover" style={pos(extras[0])} />
              </div>
            </div>
          )}
          {extras[1] && (
            <div className="absolute -right-3 bottom-2 w-[44%] rotate-[-4deg] rounded-[1.35rem] border-[3px] border-ink bg-white p-1.5 shadow-[6px_6px_0_var(--t-ink)]">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[1rem]">
                <img src={asset(extras[1].src)} alt={extras[1].alt} className="hero-photo absolute inset-0 size-full object-cover" style={pos(extras[1])} />
              </div>
            </div>
          )}
          {setting && (
            <span className="absolute -left-2 top-2 inline-flex -rotate-6 items-center gap-2 rounded-[0.9rem] border-2 border-ink bg-white px-4 py-2 font-display text-[1.05rem] font-semibold text-ink shadow-[3px_3px_0_var(--t-ink)] sm:-left-6">
              <Icon name={setting.icon} className="size-4 text-brand-deep" />
              {setting.label}
            </span>
          )}
          <Heart className="absolute right-[44%] top-0 size-11 rotate-12 sm:size-12" />
          <Stamp text={t.primaryAction} id={`${t.slug}-stamp-hero`} className="absolute -left-3 bottom-4 size-24 rotate-[-10deg] sm:-left-10 sm:size-28" />
        </div>
      </div>

      {/* Where-we-serve finder, introduced by a hand-drawn note */}
      <div className={`${wrap} grid items-center gap-6 pb-20 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-12 lg:pb-28`}>
        <div className="relative">
          <p className="-rotate-2 font-display text-[clamp(1.9rem,3vw,2.6rem)] font-bold leading-none tracking-[-0.03em] text-brand-deep">Start here</p>
          <p className="mt-3 max-w-[30ch] text-[1.05rem] text-ink-2">Pick your town to see where therapy can happen.</p>
          <CurlyArrow className="mt-3 hidden w-40 text-ink lg:block" />
        </div>
        <div className="overflow-hidden rounded-[1.75rem] border-2 border-ink shadow-[6px_6px_0_var(--t-ink)] lg:rotate-1 [&>div]:shadow-none">
          <AreaFinder t={t} />
        </div>
      </div>
    </section>
  );
}

/* ───────────── Dark band of tilted chips: services, settings and towns, all from the tenant file ───────────── */

const CHIP_FILL = [
  "bg-accent text-on-accent",
  "bg-[color-mix(in_oklab,var(--t-brand-deep)_30%,white)] text-ink",
  "bg-white text-ink",
  "bg-[color-mix(in_oklab,var(--t-accent)_45%,white)] text-ink",
  "bg-[color-mix(in_oklab,var(--t-brand)_18%,white)] text-ink",
];

function ChipBand({ t }: { t: Tenant }) {
  const statement = isStatement(t) && t.values;
  return (
    <section aria-label={statement ? statement.title : `What ${t.name} offers`} className="relative isolate py-16 lg:py-24">
      <div aria-hidden className="absolute inset-0 -z-10 bg-deep [clip-path:polygon(0_8%,100%_0,100%_92%,0_100%)]" />
      <div className={wrap}>
        {statement ? (
          // Their own homepage line, set big: the first word of each phrase in the accent colour
          <ul className="flex flex-col items-center gap-y-1 text-center lg:flex-row lg:flex-wrap lg:justify-center lg:gap-x-10">
            {statement.items.map((x) => {
              const [first, ...rest] = splitValue(x).name.split(" ");
              return (
                <li key={x} className="font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-[1.15] tracking-[-0.035em] text-white">
                  <span className="text-accent">{first}</span> {rest.join(" ")}
                  <span className="text-accent">.</span>
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-5">
            {t.services.items.map((s, i) => (
              <li
                key={s.id}
                className={`${i % 2 ? "rotate-1" : "-rotate-1"} rounded-[1rem] px-5 py-2.5 font-display text-[clamp(1.15rem,1.9vw,1.6rem)] font-bold tracking-[-0.02em] shadow-[0_5px_0_rgba(0,0,0,0.28)] ${CHIP_FILL[i % CHIP_FILL.length]}`}
              >
                {s.short}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/* ───────────── Services: pastel bento ───────────── */

// The first card spans two columns, the last stretches over whatever is left of its row
function spans(n: number, cols: number) {
  const out: number[] = [];
  let p = 0;
  for (let i = 0; i < n; i++) {
    let s = i === 0 ? Math.min(2, cols) : 1;
    if (i === n - 1) s = cols - p;
    out.push(s);
    p = (p + s) % cols;
  }
  return out;
}
const MD = ["", "md:col-span-1", "md:col-span-2"];
const LG = ["", "lg:col-span-1", "lg:col-span-2", "lg:col-span-3"];

function Services({ t, featurePhoto = true }: { t: Tenant; featurePhoto?: boolean }) {
  const items = t.services.items;
  const md = spans(items.length, 2);
  const lg = spans(items.length, 3);
  return (
    <section id="services" className={`border-y-2 border-ink ${PEACH}`}>
      <div className={`${wrap} py-20 lg:py-28`}>
        <SectionHead title={t.services.title} intro={t.services.intro} />
        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {items.map((s, i) => {
            const feature = i === 0 && items.length > 1;
            const featureImg = feature && featurePhoto;
            const wide = i > 0 && lg[i] === 3;
            return (
              <li
                key={s.id}
                className={`relative flex flex-col rounded-[1.75rem] border-2 border-ink p-7 text-ink shadow-[5px_5px_0_var(--t-ink)] lg:p-8 ${TINT[i % TINT.length]} ${MD[md[i]]} ${LG[lg[i]]} ${
                  featureImg ? "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.78fr)] lg:items-center lg:gap-10" : ""
                } ${wide ? "lg:flex-row lg:items-center lg:gap-8" : ""}`}
              >
                <div className={`flex flex-1 flex-col ${wide ? "lg:flex-row lg:items-center lg:gap-8" : ""}`}>
                  <span className="grid size-14 shrink-0 -rotate-6 place-items-center rounded-[1rem] border-2 border-ink bg-white">
                    <SvcIcon s={s} className="size-6 text-brand-deep" />
                  </span>
                  <div className={wide ? "mt-6 lg:mt-0 lg:flex-1" : "mt-6 flex flex-1 flex-col"}>
                    <h3 className={`${h3} ${feature ? "text-[clamp(1.9rem,3vw,2.6rem)]" : wide ? "text-[clamp(1.7rem,2.6vw,2.3rem)]" : "text-[1.55rem]"}`}>{s.title}</h3>
                    <p className={`mt-3 text-ink-2 ${feature ? "max-w-[46ch] text-[1.1rem]" : "max-w-[62ch]"}`}>{s.body}</p>
                    {!wide && (
                      <a href="#start" className="group mt-auto inline-flex items-center gap-1.5 pt-6 font-display font-semibold text-ink underline decoration-2 underline-offset-[5px] hover:decoration-brand-deep">
                        Ask about {lower(s.short)}
                        <ArrowUpRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </a>
                    )}
                  </div>
                </div>
                {featureImg && <StickerPhoto src={s.photo} alt={s.alt} className="mt-8 rotate-2 lg:mt-0" />}
                {wide && (
                  <a href="#start" className={`${btn("ink")} mt-7 self-start lg:mt-0 lg:self-center`}>
                    Ask about {lower(s.short)}
                    <ArrowRight aria-hidden className="size-4" />
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── Approach: tilted photo on a big circle, points in outlined rows ───────────── */

function Approach({ t }: { t: Tenant }) {
  const a = t.approach;
  return (
    <section className="relative">
      <div className={`${wrap} grid items-start gap-16 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28`}>
        <div className="relative px-3 py-10 sm:px-8 lg:sticky lg:top-32">
          <span aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[84%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-[color-mix(in_oklab,var(--t-brand-deep)_26%,white)]" />
          <div className="relative -rotate-3 rounded-[1.6rem] border-[3px] border-ink bg-white p-2 shadow-[8px_8px_0_var(--t-ink)]">
            <figure className="overflow-hidden rounded-[1.1rem]">
              <img src={asset(a.photo.src)} alt={a.photo.alt} className="block h-auto w-full" loading="lazy" />
            </figure>
          </div>
          {a.points[0] && (
            <span className="absolute -bottom-1 right-0 max-w-[80%] rotate-3 rounded-[0.9rem] border-2 border-ink bg-accent px-4 py-2 font-display text-[1.05rem] font-semibold leading-snug text-on-accent shadow-[3px_3px_0_var(--t-ink)] sm:right-2">
              {a.points[0][0]}
            </span>
          )}
          <Sparkle className="absolute -left-1 bottom-6 size-10 rotate-12" />
          <Sparkle className="absolute right-4 top-2 size-6" />
        </div>
        <div>
          <h2 className={`max-w-[18ch] ${h2}`}>{a.title}</h2>
          <p className="mt-6 max-w-[54ch] text-lg text-ink-2">{a.body}</p>
          <ul className="mt-9 grid gap-3.5">
            {a.points.map(([title, d], i) => (
              <li key={title} className="flex gap-4 rounded-[1.25rem] border-2 border-ink bg-white p-5 shadow-[3px_3px_0_var(--t-ink)]">
                <span className={`mt-0.5 grid size-10 shrink-0 place-items-center rounded-full border-2 border-ink ${TINT[i % TINT.length]}`}>
                  <svg viewBox="0 0 24 24" aria-hidden className="size-5 text-ink" fill="none">
                    <path d="M5 12.5l4.2 4.2L19 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <h3 className={`${h3} text-[1.2rem]`}>{title}</h3>
                  <p className="mt-1.5 text-ink-2">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────── How it works: dark band, gently tilted step cards that land 1, 2, 3, then the insurers ───────────── */

const STEP_ROT = ["-rotate-[1.5deg]", "rotate-1", "-rotate-1", "rotate-[1.5deg]", "-rotate-[0.75deg]"];
const STEP_COLS: Record<number, string> = { 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };

function How({ t }: { t: Tenant }) {
  const n = t.steps.items.length;
  const tight = n >= 5;
  const ins = t.insurance;
  return (
    <section id="how" className="on-dark relative bg-deep text-white">
      <div className={`${wrap} py-20 lg:py-28`}>
        <SectionHead title={t.steps.title} intro={t.steps.intro} dark />
        <ol data-seq className={`mt-16 grid gap-8 sm:grid-cols-2 ${STEP_COLS[n] ?? "lg:grid-cols-3"} ${tight ? "lg:gap-5" : "lg:gap-8"}`}>
          {t.steps.items.map((s, i) => (
            <li
              key={s.title}
              data-seq-item
              className={`relative ${STEP_ROT[i % STEP_ROT.length]} rounded-[1.6rem] border-2 border-ink text-ink shadow-[6px_6px_0_rgba(255,255,255,0.24)] ${tight ? "p-6" : "p-7"} ${TINT[i % TINT.length]}`}
            >
              <span data-seq-num className="tabular grid size-12 place-items-center rounded-full border-2 border-ink bg-white text-[1.4rem] font-bold">{i + 1}</span>
              <h3 className={`${h3} mt-5 ${tight ? "text-[1.3rem]" : "text-[1.45rem]"}`}>{s.title}</h3>
              <p className={`mt-2.5 text-ink-2 ${tight ? "text-[0.97rem]" : ""}`}>{s.body}</p>
              {i < n - 1 && (
                <span aria-hidden data-seq-line="x" className={`absolute top-[2.9rem] z-10 hidden h-[3px] rounded-full bg-accent lg:block ${tight ? "-right-[1.45rem] w-[1.4rem]" : "-right-[2.1rem] w-8"}`} />
              )}
            </li>
          ))}
        </ol>
        {ins?.items.length ? (
          <div data-reveal className="mt-16 rounded-[1.75rem] border-2 border-ink bg-white p-6 text-ink shadow-[6px_6px_0_rgba(255,255,255,0.24)] sm:p-8 lg:mt-20">
            <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <h3 className={`${h3} max-w-[24ch] text-[clamp(1.5rem,2.4vw,2rem)]`}>{ins.title}</h3>
              {ins.intro && <p className="max-w-[46ch] text-ink-2 lg:text-right">{ins.intro}</p>}
            </div>
            <InsuranceStrip t={t} variant="marquee" className="mt-6 border-t-2 border-dashed border-ink/15 pt-5" />
            {ins.note && <p className="mt-4 text-[0.95rem] text-ink-2">{ins.note}</p>}
          </div>
        ) : null}
        <div data-reveal className="mt-14 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          <a href="#start" className={btn("accent", true)}>
            {t.primaryAction}
            <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
          {t.contact.phone && (
            <a href={t.contact.phoneHref} className={btn("white", true)}>
              <Phone aria-hidden className="size-4" /> Call <span className="tabular">{t.contact.phone}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Story: the founders' words beside a taped-down photo ───────────── */

function Story({ t }: { t: Tenant }) {
  const st = t.story;
  if (!st) return null;
  const tape = "absolute h-7 w-24 border border-ink/10 bg-[color-mix(in_oklab,var(--t-accent)_65%,transparent)]";
  return (
    <section id="story" className="border-y-2 border-ink bg-[color-mix(in_oklab,var(--t-accent)_22%,white)]">
      <div className={`${wrap} grid items-center gap-16 py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20 lg:py-28`}>
        <div>
          <h2 className={`max-w-[17ch] ${h2}`}>{st.title}</h2>
          <div className="mt-7 grid max-w-[60ch] gap-5 text-[1.08rem] text-ink-2">
            {st.paragraphs.map((x) => (
              <p key={x.slice(0, 40)}>{x}</p>
            ))}
          </div>
          {st.signoff && (
            <p className="mt-9">
              <span className="relative inline-block font-display text-[1.6rem] font-bold tracking-[-0.02em] text-ink">
                {st.signoff.name}
                <Squiggle className="absolute -bottom-2.5 left-0 h-2.5 w-full text-brand-deep" />
              </span>
              <span className="mt-3 block text-ink-2">{st.signoff.role}</span>
            </p>
          )}
        </div>
        <div className="relative mx-auto w-full max-w-[28rem] py-6">
          <StickerPhoto src={st.photo.src} alt={st.photo.alt} ratio="aspect-[4/5]" style={pos(st.photo)} className="rotate-3" />
          <span aria-hidden className={`${tape} -top-0 left-8 -rotate-12`} />
          <span aria-hidden className={`${tape} -right-4 bottom-10 rotate-[70deg]`} />
          {st.photo.caption && (
            <span className="absolute -left-3 bottom-14 -rotate-3 rounded-[0.9rem] border-2 border-ink bg-white px-4 py-2 font-display font-semibold text-ink shadow-[3px_3px_0_var(--t-ink)]">
              {st.photo.caption}
            </span>
          )}
          <Heart className="absolute -left-4 top-6 size-12 -rotate-12" />
        </div>
      </div>
    </section>
  );
}

/* ───────────── Gallery: a wall of sticker photos ───────────── */

function Gallery({ t }: { t: Tenant }) {
  const g = t.gallery;
  if (!g) return null;
  return (
    <section id="gallery" className="relative">
      <div className={`${wrap} py-20 lg:py-28`}>
        <SectionHead title={g.title} intro={g.intro} />
        <ul className="mt-14 flex flex-wrap justify-center gap-6 lg:gap-8">
          {g.items.map((p, i) => (
            <li key={p.src} className={`w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] ${g.items.length % 4 === 0 ? "lg:w-[calc(25%-1.5rem)]" : "lg:w-[calc(33.333%-1.35rem)]"} ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
              <div className="rounded-[1.4rem] border-2 border-ink bg-white p-2 shadow-[5px_5px_0_var(--t-ink)]">
                <figure className="relative aspect-square overflow-hidden rounded-[1rem]">
                  <img src={asset(p.src)} alt={p.alt} className="absolute inset-0 size-full object-cover" style={pos(p)} loading="lazy" />
                </figure>
                {p.caption && <p className="px-2 pb-1 pt-2.5 font-display font-semibold leading-snug text-ink">{p.caption}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── Voice: the practice's own words in a big speech bubble ───────────── */

function Voice({ t }: { t: Tenant }) {
  const v = t.voice;
  if (!v) return null;
  return (
    <section className="relative">
      <div className={`${wrap} py-20 lg:py-28`}>
        <figure className="relative mx-auto max-w-[56rem] -rotate-1 rounded-[2rem] border-2 border-ink bg-[color-mix(in_oklab,var(--t-brand-deep)_18%,white)] p-8 shadow-[7px_7px_0_var(--t-ink)] sm:p-12">
          <Quote aria-hidden className="size-10 text-brand-deep" />
          <blockquote className="mt-5">
            <p className="font-display text-[clamp(1.7rem,3vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.025em] text-ink">{v.quote}</p>
          </blockquote>
          <figcaption className="mt-7 text-lg">
            <span className="font-display font-semibold">{v.name}</span>
            <span className="text-ink-2">, {v.role}</span>
          </figcaption>
          <Sparkle className="absolute -right-4 -top-5 size-11" />
        </figure>
      </div>
    </section>
  );
}

/* ───────────── Team: framed portraits on pastel mats ───────────── */

function splitName(full: string) {
  const [name, ...rest] = full.split(", ");
  return { name, creds: rest.join(", ") };
}

function teamCols(n: number) {
  if (n % 4 === 0 || n === 7) return "grid-cols-2 lg:grid-cols-4";
  if (n % 3 === 0) return "grid-cols-2 lg:grid-cols-3";
  if (n % 5 === 0) return "grid-cols-2 lg:grid-cols-5";
  return "grid-cols-2 lg:grid-cols-3";
}

/**
 * Even cards only: a photo, the name, credentials and role. No bios on cards (some people have one, some
 * don't, and mixed heights look broken). People without a real headshot are listed by name and role
 * under the grid, never as initials tiles.
 */
function Team({ t }: { t: Tenant }) {
  const tm = t.team;
  if (!tm) return null;
  const pictured = tm.people.filter((p) => p.photo);
  const listed = tm.people.filter((p) => !p.photo);
  const n = pictured.length;
  const round = tm.style === "round";
  const few = n > 0 && n <= 3;
  return (
    <section id="team" className="relative">
      <div className={`${wrap} py-20 lg:py-28`}>
        <SectionHead title={tm.title} intro={tm.intro} />
        {n > 0 && (
          <ul className={`mt-14 grid gap-4 sm:gap-6 ${few ? `mx-auto grid-cols-1 ${n === 1 ? "max-w-[22rem]" : n === 2 ? "max-w-[46rem] sm:grid-cols-2" : "max-w-[68rem] sm:grid-cols-3"}` : teamCols(n)}`}>
            {pictured.map((p, i) => {
              const { name, creds } = splitName(p.name);
              return (
                <li key={p.name} className="flex flex-col rounded-[1.4rem] border-2 border-ink bg-white p-2 shadow-[4px_4px_0_var(--t-ink)] sm:rounded-[1.6rem] sm:p-2.5 sm:shadow-[5px_5px_0_var(--t-ink)]">
                  <div className={`rounded-[1rem] p-1.5 sm:p-2 ${TINT[i % TINT.length]}`}>
                    <figure className="relative aspect-[4/5] overflow-hidden rounded-[0.75rem] border-2 border-ink bg-white">
                      <img src={asset(p.photo!)} alt={p.alt ?? name} className={`absolute inset-0 size-full ${round ? "object-contain p-3" : "object-cover"}`} style={{ objectPosition: "50% 22%" }} loading="lazy" />
                    </figure>
                  </div>
                  <div className="px-2 pb-2 pt-3.5 sm:px-2.5">
                    <h3 className={`${h3} ${few ? "text-[1.45rem]" : "text-[1.08rem] sm:text-[1.2rem]"}`}>{name}</h3>
                    {creds && <p className="mt-1 font-display text-[0.88rem] font-semibold tracking-[0.02em] text-brand-deep">{creds}</p>}
                    <p className="mt-1 text-[0.92rem] font-semibold leading-snug text-ink-2 sm:text-[0.97rem]">{p.role}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        {listed.length > 0 && (
          <div className="mx-auto mt-10 max-w-[60rem] rounded-[1.6rem] border-2 border-dashed border-ink/30 px-6 py-6 sm:px-8">
            <p className="text-center font-display text-[0.92rem] font-semibold uppercase tracking-[0.1em] text-brand-deep">{n > 0 ? "Also on the team" : "Our team"}</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-3 text-center">
              {listed.map((p) => {
                const { name, creds } = splitName(p.name);
                return (
                  <li key={p.name}>
                    <span className="block font-display text-[1.1rem] font-bold tracking-[-0.01em] text-ink">{name}{creds ? `, ${creds}` : ""}</span>
                    <span className="block text-[0.95rem] text-ink-2">{p.role}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────────── Values: one card per value, each with the line their site gives it ───────────── */

function Values({ t }: { t: Tenant }) {
  const v = t.values;
  if (!v || isStatement(t)) return null;
  const items = v.items.map(splitValue);
  return (
    <section className="border-y-2 border-ink bg-[color-mix(in_oklab,var(--t-brand-deep)_12%,white)]">
      <div className={`${wrap} py-20 lg:py-28`}>
        <SectionHead title={v.title} />
        <ul className={`mx-auto mt-14 grid max-w-[68rem] gap-6 ${items.length % 3 === 0 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {items.map((x, i) => (
            <li key={x.name} className="flex flex-col rounded-[1.6rem] border-2 border-ink bg-white p-7 shadow-[5px_5px_0_var(--t-ink)] lg:p-8">
              <span aria-hidden className={`grid size-14 place-items-center rounded-full border-2 border-ink ${TINT[i % TINT.length]}`}>
                <Sparkle className="size-7" />
              </span>
              <h3 className={`${h3} mt-6 text-[1.6rem]`}>{x.name}</h3>
              {x.line && <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-2">{x.line}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── Reviews: families' own words on tilted cards ───────────── */

function Reviews({ t }: { t: Tenant }) {
  const r = t.reviews;
  if (!r) return null;
  return (
    <section id="reviews" className="border-y-2 border-ink bg-[color-mix(in_oklab,var(--t-brand)_14%,white)]">
      <div className={`${wrap} py-20 lg:py-28`}>
        <SectionHead title={r.title} intro={r.intro} />
        <ul className={`mt-14 grid gap-8 ${r.items.length >= 3 ? "lg:grid-cols-3" : "mx-auto max-w-[60rem] lg:grid-cols-2"}`}>
          {r.items.map((q, i) => (
            <li key={q.name + q.quote.slice(0, 20)} className={`${ROT[i % ROT.length]} flex flex-col`}>
              <blockquote className={`flex-1 rounded-[1.5rem] border-2 border-ink p-7 text-[1.08rem] leading-relaxed text-ink shadow-[5px_5px_0_var(--t-ink)] ${i % 2 ? TINT[0] : "bg-white"}`}>
                {q.quote}
              </blockquote>
              <p className="mt-4 flex items-center gap-3 px-2 font-semibold text-ink">
                <span aria-hidden className={`grid size-10 shrink-0 place-items-center rounded-full border-2 border-ink font-display text-[0.9rem] ${TINT[(i + 1) % TINT.length]}`}>
                  {q.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                </span>
                <span>
                  {q.name}
                  {q.detail && <span className="font-normal text-ink-2">, {q.detail}</span>}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── Where we work ───────────── */

function OfficeCard({ t, className = "" }: { t: Tenant; className?: string }) {
  const o = t.where.office;
  if (!o) return null;
  return (
    <article className={`on-light rounded-[1.5rem] border-2 border-ink bg-accent p-6 text-on-accent shadow-[6px_6px_0_var(--t-ink)] sm:p-7 ${className}`}>
      <h3 className={`${h3} flex items-center gap-2.5 text-[1.4rem]`}>
        <MapPin aria-hidden className="size-5" />
        {o.label}
      </h3>
      <address className="mt-3 not-italic leading-relaxed">
        {o.lines.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </address>
      {t.contact.phone && (
        <a href={t.contact.phoneHref} className={`${btn("white")} mt-5 min-h-12 px-5 text-[1rem]`}>
          <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
        </a>
      )}
    </article>
  );
}

function Where({ t }: { t: Tenant }) {
  const w = t.where;
  return (
    <section id="where" className="border-t-2 border-ink bg-soft">
      <div className={`${wrap} grid items-center gap-16 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28`}>
        <div>
          <h2 className={`max-w-[16ch] ${h2}`}>{w.title}</h2>
          <p className="mt-6 max-w-[50ch] text-lg text-ink-2">{w.body}</p>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5">
            {t.settings.map((s) => (
              <li key={s.label} className="flex items-center gap-2 font-display text-[1.08rem] font-semibold text-ink">
                <Icon name={s.icon} className="size-[1.15rem] text-brand-deep" /> {s.label}
              </li>
            ))}
          </ul>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {t.areas.map((a) => (
              <li key={a.name} className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink bg-white px-4 font-display font-semibold text-ink shadow-[2px_2px_0_var(--t-ink)]">
                <MapPin aria-hidden className="size-4 text-brand-deep" />
                {a.name}
              </li>
            ))}
          </ul>
          {w.photo && w.extra && <p className="mt-8 max-w-[50ch] text-ink-2">{w.extra}</p>}
        </div>

        {w.photo ? (
          <div className="relative pb-24 sm:pb-16 lg:pb-20">
            <StickerPhoto src={w.photo.src} alt={w.photo.alt} ratio="aspect-[4/3]" className="ml-auto w-[94%] rotate-2" />
            <OfficeCard t={t} className="absolute -bottom-2 left-0 w-[min(20rem,86%)] -rotate-2" />
            <Sparkle className="absolute -top-5 right-6 size-10" />
          </div>
        ) : (
          <div className="relative grid gap-7 lg:pl-8">
            <OfficeCard t={t} className="-rotate-2" />
            {w.extra && (
              <p className="rotate-1 rounded-[1.5rem] border-2 border-ink bg-white p-6 text-[1.05rem] leading-relaxed text-ink shadow-[5px_5px_0_var(--t-ink)] sm:p-7">{w.extra}</p>
            )}
            <CurlyArrow className="absolute -left-16 -top-12 hidden w-32 rotate-[25deg] text-ink lg:block" />
            <Heart className="absolute -right-3 -top-5 size-11 rotate-12" />
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────────── FAQ: outlined accordion beside a sticky help card ───────────── */

function Faq({ t }: { t: Tenant }) {
  return (
    <section id="faq" className="border-t-2 border-ink">
      <div className={`${wrap} py-20 lg:py-28`}>
        <SectionHead title="Questions families ask" intro="Straight answers about getting started. If yours is not here, ask us." />
        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-12">
          <div className="grid content-start gap-4">
            {t.faqs.map((f) => (
              <details key={f.q} className="group rounded-[1.25rem] border-2 border-ink bg-white shadow-[4px_4px_0_var(--t-ink)]">
                <summary className="flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-5 px-6 py-4 font-display text-[1.2rem] font-semibold leading-snug tracking-[-0.01em] text-ink">
                  {f.q}
                  <span aria-hidden className="faq-icon grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink transition-colors group-hover:bg-accent">
                    <Plus className="size-4" strokeWidth={2.5} />
                  </span>
                </summary>
                <p className="max-w-[62ch] px-6 pb-6 text-[1.05rem] text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
          <aside className="on-light relative self-start rotate-[1.5deg] rounded-[1.6rem] border-2 border-ink bg-accent p-7 text-on-accent shadow-[6px_6px_0_var(--t-ink)] sm:p-8 lg:sticky lg:top-32">
            <Heart className="absolute -right-4 -top-5 size-11 rotate-12" />
            <p className={`${h3} text-[1.9rem]`}>Still have a question?</p>
            <p className="mt-3">Call or send a note and the {t.name} team will get back to you.</p>
            <div className="mt-6 grid gap-3">
              <a href="#start" className={btn("ink")}>
                {t.primaryAction}
                <ArrowRight aria-hidden className="size-4" />
              </a>
              {t.contact.phone && (
                <a href={t.contact.phoneHref} className={btn("white")}>
                  <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
                </a>
              )}
            </div>
            {t.contact.email && (
              <a href={`mailto:${t.contact.email}`} className={`mt-5 inline-flex items-center gap-2 ${wrapCls(t.slug)} text-[0.95rem] font-semibold underline decoration-2 underline-offset-4`}>
                <Mail aria-hidden className="size-4 shrink-0" /> <EmailText email={t.contact.email} slug={t.slug} />
              </a>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Contact: a big tilted card with the form ───────────── */

function Start({ t, sticker }: { t: Tenant; sticker?: Service }) {
  return (
    <section id="start" className="relative">
      <div className={`${wrap} py-20 lg:py-28`}>
        <div className="relative isolate">
          <div aria-hidden className="absolute inset-0 -z-10 -rotate-[0.6deg] rounded-[2.25rem] border-2 border-ink bg-[color-mix(in_oklab,var(--t-accent)_40%,white)] shadow-[8px_8px_0_var(--t-ink)] lg:-rotate-1" />
          <Sparkle className="absolute left-5 top-5 size-9 lg:left-8 lg:top-8 lg:size-11" />
          <Stamp text={t.primaryAction} id={`${t.slug}-stamp-start`} className="absolute -right-3 -top-10 hidden size-28 rotate-12 lg:block" />
          {sticker && (
            <StickerPhoto src={sticker.photo} alt={sticker.alt} ratio="aspect-square" className="absolute -bottom-10 left-[30%] hidden w-36 -rotate-6 xl:block" />
          )}
          <div className="grid items-center gap-10 px-5 pb-10 pt-16 sm:px-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14 lg:p-16">
            <div className="xl:pb-24">
              <h2 className={`max-w-[15ch] ${h2}`}>{t.start.title}</h2>
              <p className="mt-5 max-w-[44ch] text-lg text-ink">{t.start.body}</p>
              <ul className="mt-8 grid gap-3 text-[1.05rem]">
                {t.contact.phone && (
                  <li>
                    <a href={t.contact.phoneHref} className="inline-flex min-h-11 items-center gap-3 font-display font-semibold text-ink hover:underline">
                      <span className="grid size-11 place-items-center rounded-full border-2 border-ink bg-white"><Phone aria-hidden className="size-4" /></span>
                      <span className="tabular">{t.contact.phone}</span>
                    </a>
                  </li>
                )}
                {t.contact.email && (
                  <li>
                    <a href={`mailto:${t.contact.email}`} className={`inline-flex min-h-11 items-center gap-3 ${wrapCls(t.slug)} font-display text-[0.95rem] font-semibold text-ink hover:underline sm:text-[1.05rem]`}>
                      <span className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-ink bg-white"><Mail aria-hidden className="size-4" /></span>
                      <EmailText email={t.contact.email} slug={t.slug} />
                    </a>
                  </li>
                )}
              </ul>
            </div>
            <div className="overflow-hidden rounded-[1.75rem] border-2 border-ink shadow-[6px_6px_0_var(--t-ink)] [&>*]:shadow-none">
              <CallbackForm t={t} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Footer: a rounded dark slab with the name outlined across the bottom ───────────── */

function Footer({ t }: { t: Tenant }) {
  const c = t.contact;
  const fs = Math.min(230, Math.round(1150 / (t.name.length * 0.56)));
  return (
    <footer data-b5={b5Attr(t.slug)} className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="on-dark relative overflow-hidden rounded-[2rem] bg-deep text-white sm:rounded-[2.75rem]">
        <div className={`${wrap} pt-16 lg:pt-20`}>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <p className="max-w-[16ch] font-display text-[clamp(2.3rem,4.6vw,4rem)] font-bold leading-[1.02] tracking-[-0.04em]">
              {t.hero.lead} <span className="text-accent">{t.hero.highlight}</span>
              {t.hero.tail ? ` ${t.hero.tail}` : ""}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href="#start" className={btn("accent", true)}>
                {t.primaryAction}
                <ArrowRight aria-hidden className="size-4" />
              </a>
              {c.phone && (
                <a href={c.phoneHref} className={btn("white", true)}>
                  <Phone aria-hidden className="size-4" /> <span className="tabular">{c.phone}</span>
                </a>
              )}
            </div>
          </div>

          <div className="my-12 border-t-2 border-dashed border-white/20" />

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_repeat(3,minmax(0,0.85fr))_minmax(0,1.25fr)] lg:gap-8">
            <div>
              <Logo t={t} onDark />
              <Socials t={t} tone="dark" className="mt-6" />
              {t.settings.length > 0 && (
                <ul className="mt-6 grid gap-2 text-on-deep-muted">
                  {t.settings.map((s) => (
                    <li key={s.label} className="flex items-center gap-2.5">
                      <Icon name={s.icon} className="size-4 text-accent" /> {s.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {t.footer.map(([h, items]) => (
              <div key={h}>
                <h2 className="font-display text-[0.92rem] font-semibold uppercase tracking-[0.1em] text-accent">{h}</h2>
                <ul className="mt-4 grid gap-2.5 text-on-deep-muted">
                  {items.map((x) => (
                    <li key={x}>
                      <a href={anchorFor(t, x)} className="hover:text-white hover:underline">
                        {x}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="on-light self-start rotate-2 rounded-[1.4rem] border-2 border-ink bg-accent p-6 text-on-accent shadow-[6px_6px_0_var(--t-brand-deep)]">
              <ul className="grid gap-3 text-[0.98rem]">
                {c.address && (
                  <li className="flex gap-2.5">
                    <MapPin aria-hidden className="mt-1 size-4 shrink-0" />
                    {B5.has(t.slug) ? <span className="min-w-0"><SpaceBreaks text={c.address.join(", ")} /></span> : <span>{c.address.join(", ")}</span>}
                  </li>
                )}
                {c.phone && (
                  <li>
                    <a href={c.phoneHref} className="inline-flex items-center gap-2.5 font-semibold hover:underline">
                      <Phone aria-hidden className="size-4 shrink-0" /> <span className="tabular">{c.phone}</span>
                    </a>
                  </li>
                )}
                {c.fax && (
                  <li className="flex items-center gap-2.5">
                    <Printer aria-hidden className="size-4 shrink-0" /> Fax <span className="tabular">{c.fax}</span>
                  </li>
                )}
                {c.email && (
                  <li>
                    <a href={`mailto:${c.email}`} className={`inline-flex items-center gap-2.5 ${wrapCls(t.slug)} hover:underline`}>
                      <Mail aria-hidden className="size-4 shrink-0" /> <EmailText email={c.email} slug={t.slug} />
                    </a>
                  </li>
                )}
                {!c.phone && !c.email && (
                  <li>
                    <a href="#start" className="inline-flex items-center gap-2.5 font-semibold hover:underline">
                      <ArrowRight aria-hidden className="size-4" /> {t.primaryAction}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-3 text-[0.9rem] text-on-deep-muted sm:flex-row">
            <p>© 2026 {t.copyrightName}. All rights reserved.</p>
            <p className="sm:max-w-[60%] sm:text-right">
              Homepage design preview prepared by Growna for {t.name}.{t.previewNote ? ` ${t.previewNote}` : ""}
            </p>
          </div>
        </div>
        <svg viewBox={`0 0 1200 ${Math.round(fs * 0.78)}`} aria-hidden className="mt-8 block w-full">
          <text
            x="600"
            y={Math.round(fs * 0.9)}
            textAnchor="middle"
            textLength="1140"
            lengthAdjust="spacing"
            fontSize={fs}
            fontWeight="700"
            fill="rgba(255,255,255,0.07)"
            className="font-display"
          >
            {t.name}
          </text>
        </svg>
      </div>
    </footer>
  );
}

/* ───────────── Page ───────────── */

export function BloomtalkPageV2({ t }: { t: Tenant }) {
  // Optional sections follow the tenant's own list, and anything the nav points at is always drawn
  const has = (k: SectionKey) => !t.order || t.order.includes(k) || t.nav.some((n) => n.href === `#${k}`);
  // A photo appears once per page: service photos only fill in where they are not already shown
  const used = new Set<string>([t.hero.background.src, ...(t.hero.photos ?? []).slice(0, 2).map((p) => p.src)]);
  if (!t.hero.photos?.length) t.services.items.slice(1, 3).forEach((s) => used.add(s.photo));
  if (has("approach")) used.add(t.approach.photo.src);
  if (has("story") && t.story) used.add(t.story.photo.src);
  if (has("gallery") && t.gallery) t.gallery.items.forEach((p) => used.add(p.src));
  if (t.where.photo) used.add(t.where.photo.src);
  const first = t.services.items[0];
  const featurePhoto = !!first && !used.has(first.photo);
  if (featurePhoto) used.add(first.photo);
  const sticker = t.services.items.find((s) => !used.has(s.photo));
  return (
    <div
      className={`overflow-x-clip text-ink ${CREAM}`}
      style={{ ["--r-card" as string]: "1.75rem", ["--r-btn" as string]: "9999px", ["--r-chip" as string]: "9999px", ["--r-icon" as string]: "9999px", ["--r-field" as string]: "0.9rem" }}
    >
      <Header t={t} ticker={has("proofs") && t.proofs.length > 0} />
      <main id="main" data-b5={b5Attr(t.slug)}>
        <Hero t={t} />
        <ChipBand t={t} />
        <Services t={t} featurePhoto={featurePhoto} />
        {has("approach") && <Approach t={t} />}
        {has("gallery") && <Gallery t={t} />}
        <How t={t} />
        {has("story") && <Story t={t} />}
        {has("voice") && <Voice t={t} />}
        {has("team") && <Team t={t} />}
        {has("values") && <Values t={t} />}
        {has("reviews") && <Reviews t={t} />}
        <Where t={t} />
        <Faq t={t} />
        <Start t={t} sticker={sticker} />
      </main>
      <Footer t={t} />
    </div>
  );
}
