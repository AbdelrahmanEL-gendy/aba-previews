/* eslint-disable @next/next/no-img-element */
import { ArrowRight, Check, ChevronRight, Heart, Mail, MapPin, Phone, Printer, Quote } from "lucide-react";
import { asset } from "@/tenants";
import type { Photo, Tenant } from "@/tenants/types";
import { AreaFinder, CallbackForm, MobileMenu } from "../client";
import { Icon } from "../icons";
import { Logo, anchorFor, pos } from "../kit";

/**
 * Atlas skin: a bright, friendly clinic page. A centred headline over a row of floating photos
 * in circles and rounded squares mixed with flat shapes (star, blob, circle), a brand band
 * holding a big white card with a centred statement and tilted chips, alternating split
 * sections with checklists and paired buttons, and very round corners throughout.
 */

const wrap = "mx-auto w-full max-w-[84rem] px-5 sm:px-8";
const mist = "bg-[color-mix(in_oklab,var(--t-soft)_55%,white)]";
const brandTint = "text-[color-mix(in_oklab,var(--t-brand)_16%,white)]";
const accentTint = "text-[color-mix(in_oklab,var(--t-accent)_50%,white)]";
const h2 = "font-display text-[clamp(2.1rem,3.6vw,3.25rem)] font-semibold text-ink";
const lede = "text-[1.1rem] leading-relaxed text-ink-2";
const eyebrow = "font-sans text-[0.85rem] font-bold uppercase tracking-[0.16em] text-brand-deep";
const card = "rounded-[2rem] bg-white shadow-[0_24px_50px_-34px_color-mix(in_oklab,var(--t-ink)_45%,transparent)] ring-1 ring-line/70";

const join = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/* ───────── Flat shapes, drawn in theme colours through currentColor ───────── */

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-6 -6 112 112" aria-hidden className={className}>
      <polygon
        points="50,4 67,20.6 89.8,27 84,50 89.8,73 67,79.4 50,96 33,79.4 10.2,73 16,50 10.2,27 33,20.6"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Blob({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      <path
        d="M62 4 C79 1 87 8 90 24 L97 62 C100 80 91 90 74 92 L30 99 C12 101 2 90 3 72 C4 46 17 20 40 10 C48 6 55 5 62 4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Shield({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-8 -8 116 116" aria-hidden className={className}>
      <polygon points="4,4 96,4 96,66 50,96 4,66" fill="currentColor" stroke="currentColor" strokeWidth="16" strokeLinejoin="round" />
    </svg>
  );
}

function Dot({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`block aspect-square rounded-full bg-current ${className}`} />;
}

/* ───────── Buttons ───────── */

function PrimaryBtn({ t, label, href = "#start", className = "" }: { t: Tenant; label?: string; href?: string; className?: string }) {
  return (
    <a
      href={href}
      className={`group inline-flex min-h-14 items-center justify-between gap-4 rounded-full bg-accent py-2 pl-7 pr-2 font-semibold text-on-accent transition-colors duration-200 hover:bg-accent-hover ${className}`}
    >
      {label ?? t.primaryAction}
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-on-brand transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-110">
        <Heart aria-hidden className="size-4" fill="currentColor" />
      </span>
    </a>
  );
}

function SecondaryBtn({ href, children, dark = false }: { href: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 font-semibold transition-[box-shadow,background-color] duration-200 ${
        dark ? "text-on-brand ring-1 ring-white/40 hover:bg-white/10 hover:ring-white" : "bg-white text-ink ring-1 ring-line hover:ring-ink-2/60"
      }`}
    >
      {children}
    </a>
  );
}

function CallBtn({ t, dark = false }: { t: Tenant; dark?: boolean }) {
  if (!t.contact.phone) return <SecondaryBtn href="#services" dark={dark}>Our services</SecondaryBtn>;
  return (
    <SecondaryBtn href={t.contact.phoneHref!} dark={dark}>
      <Phone aria-hidden className="size-4" /> Call <span className="tabular">{t.contact.phone}</span>
    </SecondaryBtn>
  );
}

function Checklist({ items, cols = false }: { items: React.ReactNode[]; cols?: boolean }) {
  return (
    <ul className={`grid gap-x-8 gap-y-3.5 ${cols ? "sm:grid-cols-2" : ""}`}>
      {items.map((x, i) => (
        <li key={i} className="flex gap-3 text-[1.05rem] text-ink">
          <Check aria-hidden strokeWidth={2.6} className="mt-1 size-[1.1rem] shrink-0 text-brand-deep" />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

/* ───────── Header ───────── */

function Header({ t }: { t: Tenant }) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 text-ink backdrop-blur-sm">
      <div className="hidden border-b border-line bg-soft md:block">
        <div className={`flex h-10 items-center justify-between gap-6 text-[0.92rem] ${wrap}`}>
          <p className="truncate text-ink-2">Serving {join(t.areas.map((a) => a.name))}</p>
          {t.contact.phone && (
            <a href={t.contact.phoneHref} className="inline-flex shrink-0 items-center gap-2 font-semibold hover:text-brand-deep">
              <Phone aria-hidden className="size-3.5 text-brand-deep" />
              <span className="tabular">{t.contact.phone}</span>
            </a>
          )}
        </div>
      </div>
      <div className="border-b border-line">
        <div className={`relative flex h-20 items-center justify-between gap-6 xl:grid xl:grid-cols-[1fr_auto_1fr] ${wrap}`}>
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="-ml-3 flex items-center gap-1">
              {t.nav.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="rounded-full px-3 py-2.5 font-semibold transition-colors hover:bg-soft hover:text-brand-deep">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <Logo t={t} />
          <div className="flex items-center justify-end gap-2.5">
            {t.contact.phone && (
              <a
                href={t.contact.phoneHref}
                aria-label={`Call ${t.contact.phone}`}
                className="grid size-11 place-items-center rounded-full border border-line text-brand-deep transition-colors hover:bg-soft md:hidden"
              >
                <Phone aria-hidden className="size-4" />
              </a>
            )}
            <a
              href="#start"
              className="hidden min-h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-accent px-6 font-semibold text-on-accent transition-colors hover:bg-accent-hover sm:inline-flex"
            >
              {t.primaryAction}
              <Heart aria-hidden className="size-4" fill="currentColor" />
            </a>
            <MobileMenu t={t} />
          </div>
        </div>
      </div>
    </header>
  );
}

/* ───────── Hero: floating photos and shapes over a centred headline ───────── */

type Src = { src: string; alt: string; position?: string };

function heroPhotos(t: Tenant): Src[] {
  const bg = t.hero.background;
  const pool: Src[] = [
    ...(t.hero.photos ?? []),
    ...t.services.items.map((s) => ({ src: s.photo, alt: s.alt })),
    t.approach.photo,
  ].filter((p) => p.src !== bg.src);
  const seen = new Set<string>();
  const unique = pool.filter((p) => (seen.has(p.src) ? false : (seen.add(p.src), true)));
  return [unique[0] ?? bg, bg, unique[1] ?? bg];
}

function HeroRow({ t }: { t: Tenant }) {
  const [left, centre, right] = heroPhotos(t);
  const img = "absolute inset-0 size-full object-cover";
  return (
    <div className="flex items-center justify-between">
      {/* circle photo on a coloured disc */}
      <div className="settle relative w-[17vw] max-w-[11.75rem] self-end lg:mb-6" style={{ animationDelay: "0s" }}>
        <Dot className={`absolute inset-0 translate-x-[9%] translate-y-[-6%] ${accentTint}`} />
        <div className="relative aspect-square overflow-hidden rounded-full">
          <img src={asset(left.src)} alt={left.alt} className={img} style={pos(left as Photo)} fetchPriority="high" />
        </div>
      </div>

      <Star className="settle w-[14vw] max-w-[10rem] self-start text-accent lg:mt-2" />

      {/* tilted rounded square: the main hero photo */}
      <div className="settle relative w-[22vw] max-w-[14.5rem]" style={{ animationDelay: "0.12s" }}>
        <span aria-hidden className={`absolute inset-0 rotate-[11deg] rounded-[28%] bg-current ${brandTint}`} />
        <div className="relative aspect-square -rotate-[5deg] overflow-hidden rounded-[26%] shadow-[0_22px_40px_-26px_color-mix(in_oklab,var(--t-ink)_60%,transparent)]">
          <img src={asset(centre.src)} alt={centre.alt} className={img} style={pos(centre as Photo)} fetchPriority="high" />
        </div>
      </div>

      <Blob className="settle w-[14vw] max-w-[10rem] self-start text-brand lg:mt-3" />

      <div className="settle relative w-[17vw] max-w-[11.75rem] self-end lg:mb-2" style={{ animationDelay: "0.24s" }}>
        <Dot className={`absolute inset-0 -translate-x-[8%] translate-y-[7%] ${brandTint}`} />
        <div className="relative aspect-square overflow-hidden rounded-full">
          <img src={asset(right.src)} alt={right.alt} className={img} style={pos(right as Photo)} />
        </div>
      </div>
    </div>
  );
}

function Hero({ t }: { t: Tenant }) {
  return (
    <section id="top" className="relative overflow-hidden bg-white">
      <div className={`pb-20 pt-8 lg:pb-24 lg:pt-10 ${wrap}`}>
        <HeroRow t={t} />
        <div className="mx-auto mt-10 max-w-[64rem] text-center lg:mt-12">
          <h1 className="mx-auto max-w-[15ch] text-[clamp(2.6rem,6vw,5.25rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink">
            {t.hero.lead}{" "}
            <em className="whitespace-nowrap pr-[0.06em] italic text-brand-deep">{t.hero.highlight}</em>
            {t.hero.tail ? ` ${t.hero.tail}` : ""}
          </h1>
          <p className={`mx-auto mt-6 max-w-[54ch] ${lede}`}>{t.hero.sub}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <PrimaryBtn t={t} />
            <CallBtn t={t} />
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-[46rem] border-t border-line pt-10">
          <AreaFinder t={t} />
        </div>
      </div>
    </section>
  );
}

/* ───────── Brand band: one white card, a centred statement, tilted chips, then the proofs ───────── */

const CHIP_TONES = [
  "bg-accent text-on-accent",
  "bg-[color-mix(in_oklab,var(--t-brand)_14%,white)] text-ink",
  "bg-brand text-on-brand",
  "bg-accent-soft text-ink",
  "bg-[color-mix(in_oklab,var(--t-accent)_45%,white)] text-ink",
  "bg-soft text-ink ring-1 ring-line",
];
const CHIP_TILT = ["-rotate-[9deg]", "rotate-[2deg]", "-rotate-[3deg]", "rotate-[8deg]", "rotate-[-5deg]", "rotate-[4deg]", "rotate-[10deg]", "-rotate-[2deg]"];

function Statement({ t }: { t: Tenant }) {
  const body = t.approach.body;
  const cut = body.indexOf(". ");
  const [first, rest] = cut > 0 ? [body.slice(0, cut + 1), body.slice(cut + 2)] : [body, ""];
  const chips = t.values?.items ?? t.settings.map((s) => s.label);
  const long = body.length > 260;
  return (
    <section aria-label={`About ${t.name}`} className="bg-brand py-14 sm:py-16 lg:py-20">
      <div className={wrap}>
        <div className="relative overflow-hidden rounded-[2.25rem] bg-white px-6 pb-12 pt-14 sm:px-12 lg:rounded-[3rem] lg:px-20 lg:pb-16 lg:pt-20">
          {/* a little cluster of shapes in place of an illustration */}
          <div aria-hidden className="relative mx-auto h-24 w-28">
            <Blob className={`absolute left-0 top-3 w-16 ${brandTint}`} />
            <Star className="absolute right-0 top-0 w-14 text-accent" />
            <Dot className="absolute bottom-0 left-9 w-9 text-brand" />
          </div>
          <p
            className={`mx-auto mt-8 max-w-[38ch] text-center font-display font-medium leading-[1.32] tracking-[-0.02em] text-brand-deep ${
              long ? "text-[clamp(1.35rem,2.1vw,1.95rem)]" : "text-[clamp(1.45rem,2.4vw,2.2rem)]"
            }`}
          >
            <em className="italic">{first}</em>
            {rest ? ` ${rest}` : ""}
          </p>

          <div className="mt-14 lg:mt-20">
            {t.values && <p className="text-center text-[0.95rem] font-semibold text-ink-2">{t.values.title}</p>}
            <ul className="mx-auto mt-5 flex max-w-[60rem] flex-wrap items-end justify-center gap-x-1 gap-y-3 border-b border-line pb-3">
              {chips.map((c, i) => (
                <li
                  key={c}
                  className={`-mx-0.5 rounded-full px-5 py-2 font-display text-[clamp(1rem,1.6vw,1.45rem)] font-semibold tracking-[-0.01em] shadow-[0_6px_14px_-10px_color-mix(in_oklab,var(--t-ink)_55%,transparent)] sm:px-6 ${CHIP_TONES[i % CHIP_TONES.length]} ${CHIP_TILT[i % CHIP_TILT.length]}`}
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {t.proofs.length > 0 && (
            <ul className={`mt-12 grid gap-x-8 gap-y-6 sm:grid-cols-2 ${t.proofs.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {t.proofs.map((p) => (
                <li key={p.label} className="flex items-start gap-3.5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-soft">
                    <Icon name={p.icon} className="size-5 text-brand-deep" />
                  </span>
                  <span className="pt-1 font-semibold leading-snug text-ink">{p.label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

/* ───────── Alternating split sections ───────── */

function Approach({ t }: { t: Tenant }) {
  const a = t.approach;
  return (
    <section className={mist}>
      <div className={`grid items-center gap-14 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-24 lg:py-28 ${wrap}`}>
        <div>
          <p className={eyebrow}>Our approach</p>
          <h2 className={`mt-4 max-w-[16ch] ${h2}`}>{a.title}</h2>
          <div className="mt-8">
            <Checklist
              items={a.points.map(([title, d]) => (
                <>
                  <span className="block font-semibold">{title}</span>
                  <span className="mt-0.5 block text-ink-2">{d}</span>
                </>
              ))}
            />
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <PrimaryBtn t={t} />
            <SecondaryBtn href="#how">How to get started</SecondaryBtn>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[34rem] pb-10 pr-8 lg:pb-14 lg:pr-12">
          <Shield className={`absolute bottom-0 right-0 w-[55%] ${brandTint}`} />
          <figure className="relative aspect-square overflow-hidden rounded-[3rem] lg:rounded-[3.5rem]">
            <img src={asset(a.photo.src)} alt={a.photo.alt} className="absolute inset-0 size-full object-cover" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}

function AreaArt({ t }: { t: Tenant }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[32rem]">
      <Blob className={`absolute inset-[4%] ${brandTint}`} />
      <Star className="absolute left-[6%] top-[2%] w-[26%] text-accent" />
      <Dot className="absolute bottom-[8%] right-[10%] w-[13%] text-brand" />
      <ul className="absolute inset-[16%] flex flex-wrap content-center items-center justify-center gap-2.5">
        {t.areas.map((a, i) => (
          <li
            key={a.name}
            className={`flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-display text-[clamp(0.95rem,1.4vw,1.15rem)] font-semibold text-ink shadow-[0_10px_20px_-14px_color-mix(in_oklab,var(--t-ink)_60%,transparent)] ${CHIP_TILT[(i + 3) % CHIP_TILT.length]}`}
          >
            <MapPin aria-hidden className="size-4 text-brand-deep" />
            {a.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Where({ t }: { t: Tenant }) {
  const w = t.where;
  return (
    <section id="where" className={mist}>
      <div className={wrap}>
        <div className="grid items-center gap-14 border-t border-line py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-24 lg:py-28">
          {w.photo ? (
            <div className="relative mx-auto w-full max-w-[34rem] pl-8 pt-8 lg:pl-12 lg:pt-12">
              <Star className="absolute left-0 top-0 w-[34%] text-accent" />
              <figure className="relative aspect-[4/5] overflow-hidden rounded-[3rem] lg:rounded-[3.5rem]">
                <img src={asset(w.photo.src)} alt={w.photo.alt} className="absolute inset-0 size-full object-cover" loading="lazy" />
              </figure>
            </div>
          ) : (
            <AreaArt t={t} />
          )}
          <div>
            <p className={eyebrow}>Where we work</p>
            <h2 className={`mt-4 max-w-[17ch] ${h2}`}>{w.title}</h2>
            <p className={`mt-6 max-w-[56ch] ${lede}`}>{w.body}</p>
            <div className="mt-8">
              <Checklist cols items={t.settings.map((s) => s.label)} />
            </div>
            {w.photo && (
              <ul className="mt-8 flex flex-wrap gap-2">
                {t.areas.map((a) => (
                  <li key={a.name} className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-semibold text-ink ring-1 ring-line">
                    <MapPin aria-hidden className="size-4 text-brand-deep" />
                    {a.name}
                  </li>
                ))}
              </ul>
            )}
            {w.office && (
              <p className="mt-8 flex items-start gap-3 text-ink">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white ring-1 ring-line">
                  <MapPin aria-hidden className="size-4 text-brand-deep" />
                </span>
                <span>
                  <span className="block font-semibold">{w.office.label}</span>
                  <span className="block text-ink-2">{w.office.lines.join(", ")}</span>
                </span>
              </p>
            )}
            {w.extra && <p className="mt-6 max-w-[56ch] text-ink-2">{w.extra}</p>}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <PrimaryBtn t={t} />
              <CallBtn t={t} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Services: centred heading, white cards each led by a round photo ───────── */

// Spans on a 6-column grid so the last row is always full
function spans(n: number, i: number) {
  if (n === 4) return "lg:col-span-3";
  const r = n % 3;
  const tail = r === 2 ? 2 : r === 1 && n >= 4 ? 4 : 0;
  return i >= n - tail ? "lg:col-span-3" : "lg:col-span-2";
}

function Services({ t }: { t: Tenant }) {
  const items = t.services.items;
  const n = items.length;
  return (
    <section id="services" className="bg-white">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="mx-auto max-w-[48rem] text-center">
          <h2 className={`mx-auto max-w-[20ch] ${h2}`}>{t.services.title}</h2>
          <p className={`mx-auto mt-5 max-w-[56ch] ${lede}`}>{t.services.intro}</p>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {items.map((s, i) => (
            <li key={s.id} className={`${card} flex flex-col items-center px-7 pb-8 pt-9 text-center ${spans(n, i)} ${n % 2 === 1 && i === n - 1 ? "sm:col-span-2" : ""}`}>
              <div className="relative size-32">
                <Dot className={`absolute inset-0 translate-x-[10%] translate-y-[-5%] ${i % 2 ? brandTint : accentTint}`} />
                <figure className="relative size-full overflow-hidden rounded-full">
                  <img src={asset(s.photo)} alt={s.alt} className="absolute inset-0 size-full object-cover" loading="lazy" />
                </figure>
              </div>
              <h3 className="mt-7 max-w-[22ch] text-[1.4rem] font-semibold leading-tight text-ink">{s.title}</h3>
              <p className="mt-3 max-w-[44ch] flex-1 text-ink-2">{s.body}</p>
              <a href="#start" className="group mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-deep">
                Ask about {s.short.replace(/^([A-Z])(?![A-Z])/, (c) => c.toLowerCase())}
                <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── How it works: each step number sits in one of the hero's shapes ───────── */

function StepBadge({ i }: { i: number }) {
  const n = <span className="tabular relative font-display text-[1.35rem] font-bold">{i + 1}</span>;
  const k = i % 4;
  if (k === 0)
    return (
      <span className="relative grid size-16 place-items-center text-on-accent">
        <Dot className="absolute inset-0 text-accent" />
        {n}
      </span>
    );
  if (k === 1)
    return (
      <span className="relative grid size-16 place-items-center text-on-brand">
        <Star className="absolute inset-0 text-brand" />
        {n}
      </span>
    );
  if (k === 2)
    return (
      <span className="relative grid size-16 place-items-center text-ink">
        <span aria-hidden className={`absolute inset-1 rotate-[10deg] rounded-[30%] bg-current ${accentTint}`} />
        {n}
      </span>
    );
  return (
    <span className="relative grid size-16 place-items-center text-ink">
      <Blob className={`absolute inset-0 ${brandTint}`} />
      {n}
    </span>
  );
}

function How({ t }: { t: Tenant }) {
  const n = t.steps.items.length;
  return (
    <section id="how" className={mist}>
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="mx-auto max-w-[48rem] text-center">
          <h2 className={`mx-auto max-w-[20ch] ${h2}`}>{t.steps.title}</h2>
          <p className={`mx-auto mt-5 max-w-[54ch] ${lede}`}>{t.steps.intro}</p>
        </div>
        <ol className={`mt-14 grid gap-5 sm:grid-cols-2 lg:gap-6 ${n === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {t.steps.items.map((s, i) => (
            <li key={s.title} className={`${card} flex flex-col items-center px-7 pb-9 pt-9 text-center ${n % 2 === 1 && i === n - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              <StepBadge i={i} />
              <h3 className="mt-6 text-[1.3rem] font-semibold leading-tight text-ink">{s.title}</h3>
              <p className="mt-3 max-w-[36ch] text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>
        <div data-reveal className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <PrimaryBtn t={t} />
          <CallBtn t={t} />
        </div>
      </div>
    </section>
  );
}

/* ───────── Optional sections, shown when the practice has them ───────── */

function Story({ t }: { t: Tenant }) {
  if (!t.story) return null;
  const st = t.story;
  return (
    <section id="story" className="bg-white">
      <div className={`grid items-center gap-14 py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-24 lg:py-28 ${wrap}`}>
        <div className="relative mx-auto w-full max-w-[34rem] pb-10 pl-10">
          <Blob className={`absolute bottom-0 left-0 w-[50%] ${accentTint}`} />
          <figure className="relative aspect-[4/5] overflow-hidden rounded-[3rem]">
            <img src={asset(st.photo.src)} alt={st.photo.alt} className="absolute inset-0 size-full object-cover" style={pos(st.photo)} loading="lazy" />
          </figure>
        </div>
        <div>
          <p className={eyebrow}>{st.eyebrow ?? "Our story"}</p>
          <h2 className={`mt-4 max-w-[18ch] ${h2}`}>{st.title}</h2>
          <div className={`mt-6 grid max-w-[60ch] gap-4 ${lede}`}>
            {st.paragraphs.map((x) => (
              <p key={x.slice(0, 40)}>{x}</p>
            ))}
          </div>
          {st.signoff && (
            <p className="mt-8">
              <span className="block font-display text-[1.3rem] font-semibold text-ink">{st.signoff.name}</span>
              <span className="text-ink-2">{st.signoff.role}</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

const GALLERY_SPANS = ["col-span-2 row-span-2", "", "", "", "", "md:col-span-2", "", ""];
function Gallery({ t }: { t: Tenant }) {
  if (!t.gallery) return null;
  const g = t.gallery;
  return (
    <section id="gallery" className={mist}>
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="mx-auto max-w-[48rem] text-center">
          <h2 className={`mx-auto max-w-[20ch] ${h2}`}>{g.title}</h2>
          <p className={`mx-auto mt-5 max-w-[54ch] ${lede}`}>{g.intro}</p>
        </div>
        <ul className="mt-14 grid auto-rows-[11rem] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[13rem] md:grid-cols-4 lg:auto-rows-[15rem] lg:gap-4">
          {g.items.map((p, i) => (
            <li key={p.src} className={GALLERY_SPANS[i % 8]}>
              <figure className="relative size-full overflow-hidden rounded-[2rem]">
                <img src={asset(p.src)} alt={p.alt} className="absolute inset-0 size-full object-cover" style={pos(p)} loading="lazy" />
                {p.caption && (
                  <figcaption className="absolute bottom-3 left-3 -rotate-2 rounded-full bg-white px-3.5 py-1.5 text-[0.9rem] font-semibold text-ink shadow-sm">{p.caption}</figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Voice({ t }: { t: Tenant }) {
  if (!t.voice) return null;
  return (
    <section className="bg-white">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <figure className="mx-auto max-w-[52rem] text-center">
          <Quote aria-hidden className="mx-auto size-10 text-brand-deep" />
          <blockquote className="mt-6 font-display text-[clamp(1.6rem,2.8vw,2.5rem)] font-medium leading-[1.25] tracking-[-0.02em] text-brand-deep">{t.voice.quote}</blockquote>
          <figcaption className="mt-7">
            <span className="font-semibold text-ink">{t.voice.name}</span>
            <span className="text-ink-2">, {t.voice.role}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const TEAM_W: Record<number, string> = {
  3: "lg:w-[calc((100%-4rem)/3)]",
  4: "lg:w-[calc((100%-6rem)/4)]",
  5: "lg:w-[calc((100%-8rem)/5)]",
};
function Team({ t }: { t: Tenant }) {
  if (!t.team) return null;
  const tm = t.team;
  const n = tm.people.length;
  const round = tm.style === "round";
  const initials = (name: string) => name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  const head = (
    <div className="mx-auto max-w-[48rem] text-center">
      <h2 className={`mx-auto max-w-[20ch] ${h2}`}>{tm.title}</h2>
      <p className={`mx-auto mt-5 max-w-[54ch] ${lede}`}>{tm.intro}</p>
    </div>
  );
  const photo = (p: (typeof tm.people)[number], i: number, size: string) => (
    <div className={`relative shrink-0 ${size}`}>
      <Dot className={`absolute inset-0 translate-x-[8%] translate-y-[-5%] ${i % 2 ? brandTint : accentTint}`} />
      <figure className="relative size-full overflow-hidden rounded-full bg-white">
        {p.photo ? (
          <img src={asset(p.photo)} alt={p.alt ?? p.name} className={`absolute inset-0 size-full ${round ? "object-contain" : "object-cover object-top"}`} loading="lazy" />
        ) : (
          <span aria-hidden className="absolute inset-0 grid place-items-center bg-brand font-display text-[2.4rem] font-bold text-on-brand">{initials(p.name)}</span>
        )}
      </figure>
    </div>
  );
  if (n <= 2) {
    return (
      <section id="team" className="bg-white">
        <div className={`py-20 lg:py-28 ${wrap}`}>
          {head}
          <ul className={`mx-auto mt-14 grid gap-6 ${n === 1 ? "max-w-[52rem]" : "lg:grid-cols-2"}`}>
            {tm.people.map((p, i) => (
              <li key={p.name} className={`${card} flex flex-col items-center gap-7 p-8 text-center sm:flex-row sm:items-start sm:text-left lg:p-10`}>
                {photo(p, i, "size-40")}
                <div>
                  <h3 className="text-[1.45rem] font-semibold text-ink">{p.name}</h3>
                  <p className="mt-1 font-semibold text-brand-deep">{p.role}</p>
                  {p.bio && <p className="mt-4 text-ink-2">{p.bio}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }
  const per = n % 4 === 0 ? 4 : n % 3 === 0 ? 3 : n % 5 === 0 ? 5 : 4;
  return (
    <section id="team" className="bg-white">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        {head}
        <ul className="mt-14 flex flex-wrap justify-center gap-8">
          {tm.people.map((p, i) => (
            <li key={p.name} className={`flex w-[calc((100%-2rem)/2)] flex-col items-center text-center sm:w-[calc((100%-4rem)/3)] ${TEAM_W[per]}`}>
              {photo(p, i, "size-36 sm:size-44")}
              <h3 className="mt-5 text-[1.2rem] font-semibold leading-tight text-ink">{p.name}</h3>
              <p className="mt-1 text-ink-2">{p.role}</p>
              {p.bio && <p className="mt-2.5 text-[0.98rem] text-ink-2">{p.bio}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Reviews({ t }: { t: Tenant }) {
  if (!t.reviews) return null;
  const r = t.reviews;
  return (
    <section id="reviews" className={mist}>
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="mx-auto max-w-[48rem] text-center">
          <h2 className={`mx-auto max-w-[20ch] ${h2}`}>{r.title}</h2>
          {r.intro && <p className={`mx-auto mt-5 max-w-[54ch] ${lede}`}>{r.intro}</p>}
        </div>
        <ul className={`mt-14 grid gap-6 ${r.items.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
          {r.items.map((q) => (
            <li key={q.name + q.quote.slice(0, 20)} className={`${card} flex flex-col p-8`}>
              <Quote aria-hidden className="size-8 text-brand-deep" />
              <blockquote className="mt-4 flex-1 text-[1.08rem] leading-relaxed text-ink">{q.quote}</blockquote>
              <p className="mt-6 font-semibold text-ink">
                {q.name}
                {q.detail && <span className="font-normal text-ink-2">, {q.detail}</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── FAQ: rounded question cards, a blob peeking over the heading ───────── */

function Faq({ t }: { t: Tenant }) {
  return (
    <section id="faq" className="relative overflow-hidden bg-white">
      <Blob className="absolute left-1/2 top-0 w-28 -translate-x-1/2 -translate-y-[45%] text-accent lg:w-32" />
      <div className={`pb-20 pt-24 lg:pb-28 lg:pt-32 ${wrap}`}>
        <h2 className={`mx-auto max-w-[22ch] text-center ${h2}`}>Questions families ask us</h2>
        <div className="mx-auto mt-12 grid max-w-[52rem] gap-3.5">
          {t.faqs.map((f) => (
            <details key={f.q} className="group rounded-[1.75rem] bg-white px-6 ring-1 ring-line transition-shadow duration-200 open:ring-brand-deep/40 hover:ring-brand-deep/40 sm:px-8">
              <summary className="flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-6 py-4 text-[1.08rem] font-semibold text-ink">
                {f.q}
                <ChevronRight aria-hidden className="size-5 shrink-0 text-ink-2 transition-transform duration-300 ease-[var(--ease-out-expo)] group-open:rotate-90" />
              </summary>
              <p className="max-w-[62ch] pb-6 text-[1.05rem] leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
          <a
            href={t.contact.phone ? t.contact.phoneHref : "#start"}
            className="mt-3 flex min-h-14 items-center justify-center gap-2 rounded-full bg-soft px-6 text-center font-semibold text-ink transition-colors hover:bg-accent-soft"
          >
            {t.contact.phone ? (
              <span>
                Still have a question? Call <span className="tabular whitespace-nowrap">{t.contact.phone}</span>
              </span>
            ) : (
              <>
                <span>Still have a question? {t.primaryAction}</span> <ArrowRight aria-hidden className="size-4 shrink-0" />
              </>
            )}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────── Contact: the brand band again, words beside the form ───────── */

function Start({ t }: { t: Tenant }) {
  return (
    <section id="start" className="on-dark relative isolate overflow-hidden bg-brand text-on-brand">
      <Star className="absolute -left-10 top-16 -z-10 hidden w-40 text-accent opacity-90 lg:block" />
      <Blob className="absolute -bottom-16 right-[38%] -z-10 hidden w-56 text-white/[0.07] lg:block" />
      <div className={`grid items-center gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20 lg:py-28 ${wrap}`}>
        <div className="lg:pl-16">
          <h2 className="max-w-[15ch] font-display text-[clamp(2.2rem,4vw,3.6rem)] font-semibold">{t.start.title}</h2>
          <p className="mt-5 max-w-[44ch] text-[1.15rem] leading-relaxed text-on-brand-muted">{t.start.body}</p>
          <ul className="mt-9 grid gap-3.5 text-[1.05rem]">
            {t.contact.phone && (
              <li>
                <a href={t.contact.phoneHref} className="inline-flex items-center gap-3 font-semibold hover:underline">
                  <span className="grid size-11 place-items-center rounded-full bg-white/12"><Phone aria-hidden className="size-4" /></span>
                  <span className="tabular">{t.contact.phone}</span>
                </a>
              </li>
            )}
            {t.contact.email && (
              <li>
                <a href={`mailto:${t.contact.email}`} className="inline-flex items-center gap-3 break-all font-semibold hover:underline">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/12"><Mail aria-hidden className="size-4" /></span>
                  {t.contact.email}
                </a>
              </li>
            )}
            {t.contact.address && (
              <li className="inline-flex items-center gap-3 text-on-brand-muted">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/12 text-on-brand"><MapPin aria-hidden className="size-4" /></span>
                {t.contact.address.join(", ")}
              </li>
            )}
          </ul>
        </div>
        <CallbackForm t={t} />
      </div>
    </section>
  );
}

/* ───────── Footer ───────── */

function Footer({ t }: { t: Tenant }) {
  // h2 letter-spacing and face come from an unlayered global rule, so the label restates them inline
  const label = "text-[0.8rem] font-bold uppercase text-on-deep-muted";
  const labelStyle = { letterSpacing: "0.16em", fontFamily: "var(--font-sans)" };
  return (
    <footer className="on-dark bg-deep text-white">
      <div className={`py-16 lg:py-20 ${wrap}`}>
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-12 lg:flex-row lg:items-end">
          <div>
            <Logo t={t} onDark />
            <p className="mt-6 max-w-[62ch] text-[0.98rem] leading-relaxed text-on-deep-muted">{t.hero.sub}</p>
          </div>
          <a
            href="#start"
            className="inline-flex min-h-12 shrink-0 items-center gap-2.5 self-start rounded-full bg-accent px-6 font-semibold text-on-accent transition-colors hover:bg-accent-hover lg:self-auto"
          >
            {t.primaryAction}
            <Heart aria-hidden className="size-4" fill="currentColor" />
          </a>
        </div>
        <div className="grid gap-10 pt-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <h2 className={label} style={labelStyle}>Contact</h2>
            <ul className="mt-5 grid gap-3 font-semibold">
              {t.contact.phone && (
                <li><a href={t.contact.phoneHref} className="inline-flex items-center gap-2.5 hover:underline"><Phone aria-hidden className="size-4 text-accent" /> <span className="tabular">{t.contact.phone}</span></a></li>
              )}
              {t.contact.fax && (
                <li className="inline-flex items-center gap-2.5"><Printer aria-hidden className="size-4 text-accent" /> Fax <span className="tabular">{t.contact.fax}</span></li>
              )}
              {t.contact.email && (
                <li><a href={`mailto:${t.contact.email}`} className="inline-flex items-center gap-2.5 break-all hover:underline"><Mail aria-hidden className="size-4 shrink-0 text-accent" /> {t.contact.email}</a></li>
              )}
              {t.contact.address && (
                <li className="flex items-start gap-2.5 font-normal text-on-deep-muted"><MapPin aria-hidden className="mt-1 size-4 shrink-0 text-accent" /> {t.contact.address.join(", ")}</li>
              )}
            </ul>
          </div>
          {t.footer.map(([h, items]) => (
            <div key={h}>
              <h2 className={label} style={labelStyle}>{h}</h2>
              <ul className="mt-5 grid gap-3 font-semibold">
                {items.map((x) => (
                  <li key={x}><a href={anchorFor(t, x)} className="hover:underline">{x}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-[0.9rem] text-on-deep-muted sm:flex-row">
          <p>© 2026 {t.copyrightName}. All rights reserved.</p>
          <p className="sm:max-w-[60%] sm:text-right">
            Homepage design preview prepared by Growna for {t.name}.{t.previewNote ? " " + t.previewNote : ""}
          </p>
        </div>
      </div>
    </footer>
  );
}

export function AtlasPage({ t }: { t: Tenant }) {
  return (
    <>
      <Header t={t} />
      <main id="main">
        <Hero t={t} />
        <Statement t={t} />
        <Approach t={t} />
        <Where t={t} />
        <Story t={t} />
        <Services t={t} />
        <Gallery t={t} />
        <How t={t} />
        <Team t={t} />
        <Reviews t={t} />
        <Voice t={t} />
        <Faq t={t} />
        <Start t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
