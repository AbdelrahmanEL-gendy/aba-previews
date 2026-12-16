/* eslint-disable @next/next/no-img-element */
import { ArrowRight, Check, ChevronRight, ClipboardList, Clock, Heart, Mail, MapPin, Phone, Printer, Quote, Sprout, type LucideIcon } from "lucide-react";
import { asset } from "@/tenants";
import type { IconName, Photo, Tenant } from "@/tenants/types";
import { AreaFinder, CallbackForm, MobileMenu } from "../client";
import { Icon } from "../icons";
import { InsuranceStrip, Logo, Socials, anchorFor, pos } from "../kit";
import { B5, wrapCls, EmailText, b5Attr } from "../b5";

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
/** "Name: line" strings in the tenant split into a name and its line */
const pair = (x: string): [string, string] => {
  const i = x.indexOf(": ");
  return i > 0 ? [x.slice(0, i), x.slice(i + 2)] : [x, ""];
};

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
  ].filter((p) => p.src && p.src !== bg.src);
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

      <Star className="w-[14vw] max-w-[10rem] self-start text-accent lg:mt-2" />

      {/* tilted rounded square: the main hero photo */}
      <div className="settle relative w-[22vw] max-w-[14.5rem]" style={{ animationDelay: "0.12s" }}>
        <span aria-hidden className={`absolute inset-0 rotate-[11deg] rounded-[28%] bg-current ${brandTint}`} />
        <div className="relative aspect-square -rotate-[5deg] overflow-hidden rounded-[26%] shadow-[0_22px_40px_-26px_color-mix(in_oklab,var(--t-ink)_60%,transparent)]">
          <img src={asset(centre.src)} alt={centre.alt} className={img} style={pos(centre as Photo)} fetchPriority="high" />
        </div>
      </div>

      <Blob className="w-[14vw] max-w-[10rem] self-start text-brand lg:mt-3" />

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
        {t.areas.length > 1 ? (
          <div className="mx-auto mt-16 max-w-[46rem] border-t border-line pt-10">
            <AreaFinder t={t} />
          </div>
        ) : (
          <div className="mx-auto mt-16 max-w-[60rem] border-t border-line pt-9 text-center">
            <p className="font-semibold text-ink-2">Therapy in {t.areas[0].name}</p>
            <ul className="mt-5 flex flex-wrap justify-center gap-2.5">
              {t.settings.map((s) => (
                <li key={s.label} className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-soft px-5 font-semibold text-ink">
                  <Icon name={s.icon} className="size-[1.1rem] text-brand-deep" />
                  {s.label}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────── Brand band: one white card, a centred statement, tilted chips, then the proofs ───────── */

// Small flat marks that lead each value card, cycling through the hero's shapes
function Mark({ i }: { i: number }) {
  const k = i % 3;
  if (k === 0) return <Star className="size-8 text-accent" />;
  if (k === 1) return <Blob className="size-8 text-brand" />;
  return <Dot className={`size-7 ${accentTint}`} />;
}

function Values({ t }: { t: Tenant }) {
  if (!t.values) return null;
  const items = t.values.items.map(pair);
  const described = items.every(([, d]) => d);
  const n = items.length;
  const cols = described ? (n === 5 ? "lg:grid-cols-5" : n % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4") : n % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  // batch 5: three values sit as one row of three from md, not two plus one
  const three = B5.has(t.slug) && n === 3;
  return (
    <div className="mt-14 lg:mt-20">
      <h3 className="text-center font-display text-[clamp(1.45rem,2vw,1.8rem)] font-semibold text-ink">{t.values.title}</h3>
      <ul className={`mt-8 grid gap-3.5 sm:grid-cols-2 ${cols}${three ? " md:grid-cols-3" : ""}`}>
        {items.map(([name, line], i) => (
          <li key={name} className={`flex rounded-[1.5rem] bg-soft p-6 ${described ? "flex-col gap-4" : "items-center gap-4"} ${n % 2 === 1 && i === n - 1 ? `sm:col-span-2 lg:col-span-1${three ? " md:col-span-1" : ""}` : ""}`}>
            <span aria-hidden className="grid size-9 shrink-0 place-items-center">
              <Mark i={i} />
            </span>
            {described ? (
              <span>
                <span className="block font-display text-[1.3rem] font-semibold text-ink">{name}</span>
                <span className="mt-1.5 block text-[0.98rem] leading-relaxed text-ink-2">{line}</span>
              </span>
            ) : (
              <span className="font-display text-[1.15rem] font-semibold leading-snug text-ink">{name}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Badges({ t, className = "" }: { t: Tenant; className?: string }) {
  if (!t.badges?.length) return null;
  return (
    <ul className={`flex flex-wrap justify-center gap-4 ${className}`}>
      {t.badges.map((b) => (
        <li key={b.name} className="inline-flex items-center gap-4 rounded-full bg-soft py-2.5 pl-2.5 pr-7">
          {b.logo && <img src={asset(b.logo)} alt="" className="size-16 rounded-full bg-white object-contain p-1.5" loading="lazy" />}
          <span className="text-left">
            <span className="block font-semibold leading-snug text-ink">{b.name}</span>
            {b.detail && <span className="block text-[0.95rem] text-ink-2">{b.detail}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Statement({ t }: { t: Tenant }) {
  const body = t.approach.body;
  const cut = body.indexOf(". ");
  const [first, rest] = cut > 0 ? [body.slice(0, cut + 1), body.slice(cut + 2)] : [body, ""];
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

          <Values t={t} />

          {t.proofs.length > 0 && (
            <ul className={`mt-12 grid gap-x-8 gap-y-6 border-t border-line pt-10 sm:grid-cols-2 ${t.proofs.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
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
          <Badges t={t} className="mt-10" />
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

const placeIcon = (place: string): IconName => (/tele/i.test(place) ? "video" : /school|daycare/i.test(place) ? "school" : "pin");

// The practice's places as a card: one row per "Place: detail" line, then the hours
function PlacesCard({ t }: { t: Tenant }) {
  const w = t.where;
  const rows = w.office ? w.office.lines.map(pair) : t.areas.map((a) => [a.name, ""] as [string, string]);
  return (
    <div className="relative mx-auto w-full max-w-[34rem] pl-6 pt-6 lg:pl-10 lg:pt-10">
      <Star className="absolute left-0 top-0 w-24 text-accent lg:w-28" />
      <Dot className="absolute -bottom-5 right-6 w-16 text-brand" />
      <div className={`${card} relative p-6 sm:p-9`}>
        {w.office && <p className={eyebrow}>{w.office.label}</p>}
        <ul className={`${w.office ? "mt-6" : ""} grid gap-3`}>
          {rows.map(([place, detail]) => (
            <li key={place} className="flex items-start gap-4 rounded-[1.25rem] bg-soft p-4 sm:p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white">
                <Icon name={placeIcon(place)} className="size-[1.1rem] text-brand-deep" />
              </span>
              <span className="pt-0.5">
                <span className="block font-display text-[1.2rem] font-semibold leading-snug text-ink">{place}</span>
                {detail && <span className="mt-0.5 block text-ink-2">{detail}</span>}
              </span>
            </li>
          ))}
        </ul>
        {w.extra && (
          <p className="mt-6 flex items-start gap-3 border-t border-line pt-6 text-ink">
            <Clock aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-deep" />
            <span>{w.extra}</span>
          </p>
        )}
      </div>
    </div>
  );
}

function Where({ t }: { t: Tenant }) {
  const w = t.where;
  return (
    <section id="where" className={mist}>
      <div className={wrap}>
        <div className="grid items-center gap-14 border-t border-line py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-24 lg:py-28">
          {w.photo ? (
            <div className="relative mx-auto w-full max-w-[34rem] pl-8 pt-8 lg:pl-12 lg:pt-12">
              <Star className="absolute left-0 top-0 w-[34%] text-accent" />
              <figure className="relative aspect-[4/5] overflow-hidden rounded-[3rem] lg:rounded-[3.5rem]">
                <img src={asset(w.photo.src)} alt={w.photo.alt} className="absolute inset-0 size-full object-cover" loading="lazy" />
              </figure>
            </div>
          ) : (
            <PlacesCard t={t} />
          )}
          <div>
            <p className={eyebrow}>Where we work</p>
            <h2 className={`mt-4 max-w-[17ch] ${h2}`}>{w.title}</h2>
            <p className={`mt-6 max-w-[56ch] ${lede}`}>{w.body}</p>
            {/* batch 5: the places card beside this already lists the settings, so the chips would repeat it */}
            {!(B5.has(t.slug) && !w.photo && w.office) && (
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {t.settings.map((s) => (
                <li key={s.label} className="flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5 font-semibold text-ink ring-1 ring-line">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-soft">
                    <Icon name={s.icon} className="size-4 text-brand-deep" />
                  </span>
                  {s.label}
                </li>
              ))}
            </ul>
            )}
            {w.photo && w.extra && <p className="mt-6 max-w-[56ch] text-ink-2">{w.extra}</p>}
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

// Icons for service cards that have no photo of their own
const SERVICE_ICON: Record<string, IconName> = { aba: "heart", school: "school", schools: "school", readiness: "school", social: "users", parents: "users", telehealth: "video" };
// batch 5: services the shared icon set has no fitting name for, drawn straight from lucide
const B5_SERVICE_ICON: Record<string, LucideIcon> = { early: Sprout, plans: ClipboardList };

function Services({ t }: { t: Tenant }) {
  const items = t.services.items;
  const n = items.length;
  const photos = items.every((s) => s.photo);
  // equal-width cards, three to a row; a short last row sits centred
  const w = n % 3 === 0 || n > 4 ? "lg:w-[calc((100%-3rem)/3)]" : "lg:w-[calc((100%-1.5rem)/2)]";
  const b5 = B5.has(t.slug);
  // batch 5: three cards sit as one row from md, not two plus one
  const md3 = b5 && n === 3 && !photos ? " md:w-[calc((100%-3rem)/3)]" : "";
  // batch 5: three photo cards were too narrow for three columns at 768, so below lg each one is a row, photo beside text
  const rows = b5 && n === 3 && photos;
  return (
    <section id="services" className="bg-white">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="mx-auto max-w-[48rem] text-center">
          <h2 className={`mx-auto max-w-[20ch] ${h2}`}>{t.services.title}</h2>
          <p className={`mx-auto mt-5 max-w-[56ch] ${lede}`}>{t.services.intro}</p>
        </div>
        <ul className="mt-14 flex flex-wrap justify-center gap-6">
          {items.map((s, i) => (
            <li key={s.id} className={rows ? `${card} flex w-full flex-col p-3 pb-8 sm:max-lg:flex-row sm:max-lg:items-center sm:max-lg:pb-3 ${w}` : `${card} flex w-full flex-col sm:w-[calc((100%-1.5rem)/2)] ${w}${md3} ${photos ? "p-3 pb-8" : "px-8 pb-9 pt-9"}`}>
              {photos ? (
                <figure className={`relative aspect-square overflow-hidden rounded-[1.6rem]${rows ? " sm:max-lg:w-[40%] sm:max-lg:shrink-0" : ""}`}>
                  <img src={asset(s.photo)} alt={s.alt} className="absolute inset-0 size-full object-cover" loading="lazy" />
                </figure>
              ) : (
                <span aria-hidden className="relative grid size-20 place-items-center">
                  {i % 3 === 0 ? <Star className="absolute inset-0 text-accent" /> : i % 3 === 1 ? <Blob className={`absolute inset-0 ${brandTint}`} /> : <Dot className={`absolute inset-0 ${accentTint}`} />}
                  {(() => {
                    const B = b5 ? B5_SERVICE_ICON[s.id] : undefined;
                    return B ? <B aria-hidden className="relative size-7 text-ink" strokeWidth={2} /> : <Icon name={SERVICE_ICON[s.id] ?? "sparkles"} className="relative size-7 text-ink" />;
                  })()}
                </span>
              )}
              <div className={`flex flex-1 flex-col ${photos ? "px-5 pt-7" : "pt-7"}${rows ? " sm:max-lg:py-4 sm:max-lg:pl-8 sm:max-lg:pr-5" : ""}`}>
                <h3 className="max-w-[24ch] text-[1.4rem] font-semibold leading-tight text-ink">{s.title}</h3>
                <p className="mt-3 flex-1 text-ink-2">{s.body}</p>
                <a href="#start" className="group mt-6 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-brand-deep">
                  Ask about {s.short.replace(/^([A-Z])(?![A-Z])/, (c) => c.toLowerCase())}
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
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
      <span data-seq-num className="relative grid size-16 place-items-center text-on-accent">
        <Dot className="absolute inset-0 text-accent" />
        {n}
      </span>
    );
  if (k === 1)
    return (
      <span data-seq-num className="relative grid size-16 place-items-center text-on-brand">
        <Star className="absolute inset-0 text-brand" />
        {n}
      </span>
    );
  if (k === 2)
    return (
      <span data-seq-num className="relative grid size-16 place-items-center text-ink">
        <span aria-hidden className={`absolute inset-1 rotate-[10deg] rounded-[30%] bg-current ${accentTint}`} />
        {n}
      </span>
    );
  return (
    <span data-seq-num className="relative grid size-16 place-items-center text-ink">
      <Blob className={`absolute inset-0 ${brandTint}`} />
      {n}
    </span>
  );
}

function Insurance({ t }: { t: Tenant }) {
  const ins = t.insurance;
  if (!ins?.items.length) return null;
  return (
    <div className={`${card} mt-14 px-6 py-10 text-center sm:px-10 lg:px-14 lg:py-12`}>
      <h3 className="font-display text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold text-ink">{ins.title}</h3>
      {ins.intro && <p className={`mx-auto mt-3 max-w-[58ch] ${lede}`}>{ins.intro}</p>}
      <InsuranceStrip t={t} className="mt-8 [&_img]:max-w-full [&_li]:px-3 sm:[&_li]:px-7" />
      {ins.note && <p className="mx-auto mt-7 max-w-[60ch] text-ink-2">{ins.note}</p>}
    </div>
  );
}

function How({ t }: { t: Tenant }) {
  const n = t.steps.items.length;
  const cols = n === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <section id="how" className={mist}>
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="mx-auto max-w-[48rem] text-center">
          <h2 className={`mx-auto max-w-[20ch] ${h2}`}>{t.steps.title}</h2>
          <p className={`mx-auto mt-5 max-w-[54ch] ${lede}`}>{t.steps.intro}</p>
        </div>
        <ol data-seq className={`mt-14 grid gap-x-6 gap-y-8 sm:grid-cols-2 ${cols}`}>
          {t.steps.items.map((s, i) => (
            <li key={s.title} data-seq-item className={`flex flex-col ${n % 2 === 1 && i === n - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              {/* the number sits above its card; on desktop a line runs on to the next number */}
              <div className="relative flex justify-center pb-5">
                {i < n - 1 && (
                  <span
                    aria-hidden
                    data-seq-line="x"
                    className="absolute left-1/2 top-8 hidden h-0.5 w-[calc(100%+1.5rem)] rounded-full bg-[color-mix(in_oklab,var(--t-brand)_30%,transparent)] lg:block"
                  />
                )}
                <StepBadge i={i} />
              </div>
              <div className={`${card} flex flex-1 flex-col items-center px-7 pb-9 pt-8 text-center`}>
                <h3 className="text-[1.3rem] font-semibold leading-tight text-ink">{s.title}</h3>
                <p className="mt-3 max-w-[36ch] text-ink-2">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <Insurance t={t} />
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
  // batch 5: below md the grid has two columns; when the photos leave an odd cell, the last one spans the row
  const lone = B5.has(t.slug) && g.items.reduce((c, _, i) => c + (i % 8 === 0 ? 4 : 1), 0) % 2 === 1;
  return (
    <section id="gallery" className={mist}>
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="mx-auto max-w-[48rem] text-center">
          <h2 className={`mx-auto max-w-[20ch] ${h2}`}>{g.title}</h2>
          <p className={`mx-auto mt-5 max-w-[54ch] ${lede}`}>{g.intro}</p>
        </div>
        <ul className="mt-14 grid auto-rows-[11rem] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[13rem] md:grid-cols-4 lg:auto-rows-[15rem] lg:gap-4">
          {g.items.map((p, i) => (
            <li key={p.src} className={lone && i === g.items.length - 1 ? `${GALLERY_SPANS[i % 8]} max-md:col-span-2`.trim() : GALLERY_SPANS[i % 8]}>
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
/**
 * People with headshots get a photo each; anyone without one joins a names-and-roles list below,
 * so the grid never fills with initials. Bios show only when every pictured person has one, at a
 * clamped height, so the cards stay even.
 */
function Team({ t }: { t: Tenant }) {
  if (!t.team) return null;
  const tm = t.team;
  const round = tm.style === "round";
  const pictured = tm.people.filter((p) => p.photo);
  const listed = tm.people.filter((p) => !p.photo);
  const bios = pictured.length > 0 && pictured.every((p) => p.bio);
  const n = pictured.length;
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
        <img src={asset(p.photo!)} alt={p.alt ?? p.name} className={`absolute inset-0 size-full ${round ? "object-contain" : "object-cover object-top"}`} loading="lazy" />
      </figure>
    </div>
  );
  const per = n % 4 === 0 ? 4 : n % 3 === 0 ? 3 : n % 5 === 0 ? 5 : 4;
  return (
    <section id="team" className="bg-white">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        {head}
        {n > 0 && (
          <ul className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-12">
            {pictured.map((p, i) => (
              <li key={p.name} className={`flex w-[calc((100%-2rem)/2)] flex-col items-center text-center sm:w-[calc((100%-4rem)/3)] ${TEAM_W[per]}`}>
                {photo(p, i, "size-32 sm:size-40")}
                <h3 className="mt-5 text-[1.2rem] font-semibold leading-tight text-ink">{p.name}</h3>
                <p className="mt-1.5 max-w-[26ch] text-[0.98rem] leading-snug text-ink-2">{p.role}</p>
                {bios && <p className="mt-3 line-clamp-4 text-[0.98rem] text-ink-2">{p.bio}</p>}
              </li>
            ))}
          </ul>
        )}
        {listed.length > 0 && (
          <div className="mx-auto mt-16 max-w-[60rem] rounded-[2rem] bg-soft px-6 py-8 sm:px-10">
            <h3 className="text-center font-display text-[1.2rem] font-semibold text-ink">{n > 0 ? "Also on the team" : "Our team"}</h3>
            <ul className={`mt-6 grid gap-3 sm:grid-cols-2 ${listed.length % 3 === 0 ? "lg:grid-cols-3" : ""}`}>
              {listed.map((p) => (
                <li key={p.name} className="rounded-[1.25rem] bg-white px-5 py-4 text-center">
                  <span className="block font-semibold text-ink">{p.name}</span>
                  <span className="block text-[0.95rem] text-ink-2">{p.role}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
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
    <section id="faq" className="bg-white">
      <div className={`py-20 lg:py-28 ${wrap}`}>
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
                <a href={`mailto:${t.contact.email}`} className={`inline-flex items-center gap-3 ${wrapCls(t.slug)} font-semibold hover:underline`}>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/12"><Mail aria-hidden className="size-4" /></span>
                  <EmailText email={t.contact.email} slug={t.slug} />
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
    <footer data-b5={b5Attr(t.slug)} className="on-dark bg-deep text-white">
      <div className={`py-16 lg:py-20 ${wrap}`}>
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-12 lg:flex-row lg:items-end">
          <div>
            <Logo t={t} onDark />
            <p className="mt-6 max-w-[62ch] text-[0.98rem] leading-relaxed text-on-deep-muted">{t.hero.sub}</p>
            <Socials t={t} tone="dark" className="mt-6" />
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
                <li><a href={`mailto:${t.contact.email}`} className={`inline-flex items-center gap-2.5 ${wrapCls(t.slug)} hover:underline`}><Mail aria-hidden className="size-4 shrink-0 text-accent" /> <EmailText email={t.contact.email} slug={t.slug} /></a></li>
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

export function AtlasPageV2({ t }: { t: Tenant }) {
  return (
    <>
      <Header t={t} />
      <main id="main" data-b5={b5Attr(t.slug)}>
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
