/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  ClipboardList,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Puzzle,
  Quote,
  School,
  Users,
  UsersRound,
  Video,
  type LucideIcon,
} from "lucide-react";
import { asset } from "@/tenants";
import type { Service, Tenant } from "@/tenants/types";
import { Logo, anchorFor, pos } from "../kit";
import { AreaFinder, CallbackForm, MobileMenu } from "../client";
import { Icon } from "../icons";

/**
 * Psychologist skin: a calm clinic page. A large rounded brand card holds the hero copy and a
 * four-photo collage; below it a quiet row of icon features, a photo and text split, services as
 * horizontal rows with the first one tinted, a team strip with no gaps, a tinted story band and a
 * brand contact band that runs straight into the footer.
 */

// One radius per role, shared with the client components through their CSS variables
const RADII = {
  "--r-card": "0.875rem",
  "--r-media": "0.75rem",
  "--r-btn": "0.5rem",
  "--r-chip": "0.5rem",
  "--r-field": "0.5rem",
  "--r-icon": "0.5rem",
} as CSSProperties;

const wrap = "mx-auto w-full max-w-[77rem] px-5 sm:px-8";
const tint = "bg-[color-mix(in_oklab,var(--t-brand)_9%,white)]";
const h2 = "font-display text-[clamp(2.1rem,3.4vw,3rem)] font-medium text-brand-deep";
const lead = "text-[1.125rem] leading-relaxed text-ink-2";
const btnDark =
  "group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[0.5rem] bg-brand px-6 font-semibold text-on-brand transition-[background-color,transform] duration-200 hover:bg-deep active:scale-[0.98]";

type Pic = { src: string; alt: string; position?: string };

/* Services carry no icon of their own, so one is picked from the words in the service */
function serviceIcon(s: Service): LucideIcon {
  const k = `${s.id} ${s.title}`.toLowerCase();
  if (/home/.test(k)) return Home;
  if (/assess|plan|evaluat|diagnos/.test(k)) return ClipboardList;
  if (/parent|caregiver|family/.test(k)) return Users;
  if (/supervis|bcba|oversight/.test(k)) return BadgeCheck;
  if (/school|classroom/.test(k)) return School;
  if (/tele|virtual|online/.test(k)) return Video;
  if (/social|group|peer/.test(k)) return UsersRound;
  if (/speech|communicat|language/.test(k)) return MessageCircle;
  if (/clinic|center|centre/.test(k)) return Building2;
  return Puzzle;
}

/* Hero collage: the hero photo first, then the practice's other photos that no later section shows */
function heroPics(t: Tenant): Pic[] {
  const shownElsewhere = new Set([t.approach.photo.src, t.where.photo?.src].filter(Boolean));
  const pool: Pic[] = [
    t.hero.background,
    ...(t.hero.photos ?? []),
    ...t.services.items.map((s) => ({ src: s.photo, alt: s.alt })),
  ];
  const seen = new Set<string>();
  return pool.filter((p) => {
    if (seen.has(p.src) || shownElsewhere.has(p.src)) return false;
    seen.add(p.src);
    return true;
  }).slice(0, 4);
}

function SectionHead({ title, intro, action }: { title: string; intro?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <h2 className={`max-w-[22ch] ${h2}`}>{title}</h2>
        {intro && <p className={`mt-4 max-w-[56ch] ${lead}`}>{intro}</p>}
      </div>
      {action}
    </div>
  );
}

function PrimaryLink({ t }: { t: Tenant }) {
  return (
    <a href="#start" className={btnDark}>
      {t.primaryAction}
      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </a>
  );
}

/* ───────────── Header ───────────── */

function Header({ t }: { t: Tenant }) {
  return (
    <header style={RADII} className="sticky top-0 z-40 bg-white/95 text-ink backdrop-blur-sm">
      <div className="relative mx-auto flex h-20 max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-[1.875rem]">
        <div className="[&_img]:h-12">
          <Logo t={t} />
        </div>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {t.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-11 items-center rounded-[0.5rem] px-4 font-medium text-ink transition-colors hover:text-brand-deep hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          {t.contact.phone && (
            <a href={t.contact.phoneHref} className="hidden items-center gap-2.5 whitespace-nowrap px-2 py-2.5 font-medium text-ink transition-colors hover:text-brand-deep sm:flex">
              <Phone aria-hidden className="size-4 text-brand-deep" />
              <span className="tabular">{t.contact.phone}</span>
            </a>
          )}
          <a
            href="#start"
            className="hidden min-h-12 items-center whitespace-nowrap rounded-[0.5rem] border border-brand-deep px-5 font-semibold text-brand-deep transition-colors hover:bg-brand-deep hover:text-white sm:inline-flex"
          >
            {t.primaryAction}
          </a>
          <MobileMenu t={t} />
        </div>
      </div>
    </header>
  );
}

/* ───────────── Hero ───────────── */

function Tile({ p, delay, className = "" }: { p: Pic; delay: number; className?: string }) {
  return (
    <div className={`settle relative min-h-0 overflow-hidden rounded-[0.75rem] bg-white/10 ${className}`} style={{ animationDelay: `${delay}s` }}>
      <img
        src={asset(p.src)}
        alt={p.alt}
        className="absolute inset-0 size-full object-cover"
        style={{ objectPosition: p.position ?? "center" }}
        fetchPriority={delay === 0 ? "high" : undefined}
      />
    </div>
  );
}

function Collage({ t }: { t: Tenant }) {
  const ph = heroPics(t);
  const [big, a, b, c] = ph;
  const gap = "gap-3 lg:gap-4";
  if (ph.length >= 4) {
    // Two columns, offset like a contact sheet: the hero photo stands tall on the left
    return (
      <div className={`grid h-[24rem] grid-cols-2 sm:h-[30rem] lg:h-[35rem] ${gap}`}>
        <div className={`grid grid-rows-[0.62fr_1fr] ${gap}`}>
          <Tile p={a} delay={0.12} />
          <Tile p={big} delay={0} />
        </div>
        <div className={`grid grid-rows-[1fr_0.6fr] py-6 lg:py-8 ${gap}`}>
          <Tile p={b} delay={0.22} />
          <Tile p={c} delay={0.32} />
        </div>
      </div>
    );
  }
  if (ph.length === 3) {
    return (
      <div className={`grid h-[24rem] grid-cols-2 sm:h-[30rem] lg:h-[35rem] ${gap}`}>
        <Tile p={big} delay={0} />
        <div className={`grid grid-rows-2 py-6 lg:py-8 ${gap}`}>
          <Tile p={a} delay={0.14} />
          <Tile p={b} delay={0.26} />
        </div>
      </div>
    );
  }
  if (ph.length === 2) {
    return (
      <div className={`grid h-[24rem] grid-cols-2 sm:h-[30rem] lg:h-[35rem] ${gap}`}>
        <Tile p={big} delay={0} />
        <div className="py-6 lg:py-8">
          <Tile p={a} delay={0.14} className="h-full" />
        </div>
      </div>
    );
  }
  return <Tile p={big} delay={0} className="h-[24rem] sm:h-[30rem] lg:h-[35rem]" />;
}

function Hero({ t }: { t: Tenant }) {
  return (
    <section id="top" className="px-3 pb-14 pt-2 sm:px-[1.875rem] sm:pt-4 lg:pb-32">
      {/* No overflow clip on the card: the area finder hangs over its bottom edge, under the copy */}
      <div className="on-dark relative isolate mx-auto max-w-[86.25rem] rounded-[1.75rem] bg-brand text-on-brand">
        <div className={`grid gap-y-10 pt-10 sm:pt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-x-10 lg:gap-y-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] xl:gap-x-16 lg:pt-14 ${wrap}`}>
          <div className="lg:col-start-1 lg:row-start-1 lg:pt-10">
            <h1 className="max-w-[13ch] font-display text-[clamp(2.6rem,4.6vw,4.4rem)] font-medium leading-[1.04] tracking-[-0.035em]">
              {t.hero.lead}{" "}
              <span className="relative inline-block whitespace-nowrap">
                {t.hero.highlight}
                <svg aria-hidden viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-[0.14em] left-0 h-[0.2em] w-full">
                  <path d="M3 10 C 48 3, 128 2, 197 8" fill="none" stroke="var(--t-accent)" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </span>
              {t.hero.tail ? ` ${t.hero.tail}` : ""}
            </h1>
            <p className="mt-7 max-w-[40ch] text-[1.15rem] leading-relaxed text-on-brand-muted">{t.hero.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#start"
                className="group inline-flex min-h-12 items-center gap-2 rounded-[0.5rem] bg-white px-6 font-semibold text-brand-deep transition-[background-color,transform] duration-200 hover:bg-[color-mix(in_oklab,var(--t-brand)_8%,white)] active:scale-[0.98]"
              >
                {t.primaryAction}
                <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              {t.contact.phone ? (
                <a href={t.contact.phoneHref} className="inline-flex min-h-11 items-center gap-2.5 font-semibold text-on-brand underline decoration-white/30 underline-offset-[0.3em] transition-colors hover:decoration-white">
                  <Phone aria-hidden className="size-4" />
                  <span className="tabular">{t.contact.phone}</span>
                </a>
              ) : (
                t.story && (
                  <a href="#story" className="inline-flex min-h-11 items-center gap-2 font-semibold text-on-brand hover:underline">
                    Our story <ArrowRight aria-hidden className="size-4" />
                  </a>
                )
              )}
            </div>
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mb-14">
            <Collage t={t} />
          </div>
          <div className="relative z-10 -mb-14 sm:px-4 lg:col-start-1 lg:row-start-2 lg:-mb-32 lg:max-w-[37rem] lg:self-end lg:px-0">
            <AreaFinder t={t} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Sections ───────────── */

function Features({ t }: { t: Tenant }) {
  const n = t.proofs.length;
  const cols = n === 4 ? "lg:grid-cols-4" : n === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3";
  return (
    <section aria-label={`Why families choose ${t.name}`} className="bg-white">
      <ul className={`grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:py-24 ${cols} ${wrap}`}>
        {t.proofs.map((p) => (
          <li key={p.label} className="flex flex-col items-center text-center">
            <Icon name={p.icon} className="size-10 text-brand-deep" />
            <h3 className="mt-5 max-w-[17ch] font-display text-[1.375rem] font-medium leading-snug tracking-[-0.015em] text-brand-deep">{p.label}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* Photo beside the copy; the points run below as two columns of ruled rows */
function Approach({ t }: { t: Tenant }) {
  const a = t.approach;
  return (
    <section className="bg-white">
      <div className={`pb-16 pt-4 lg:pb-24 lg:pt-6 ${wrap}`}>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <figure className="overflow-hidden rounded-[0.75rem] bg-soft">
            <img src={asset(a.photo.src)} alt={a.photo.alt} className="aspect-[3/2] w-full object-cover" loading="lazy" />
          </figure>
          <div>
            <h2 className={`max-w-[16ch] ${h2}`}>{a.title}</h2>
            <p className={`mt-6 max-w-[48ch] ${lead}`}>{a.body}</p>
          </div>
        </div>
        <ul className="mt-14 grid gap-x-16 md:grid-cols-2 lg:mt-20">
          {a.points.map(([title, d]) => (
            <li key={title} className="grid gap-2 border-t border-line py-8 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-8">
              <h3 className="font-display text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em] text-brand-deep">{title}</h3>
              <p className="text-ink-2">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Tinted band: title, the founder's photo, then the story in their words */
function Story({ t }: { t: Tenant }) {
  if (!t.story) return null;
  const st = t.story;
  const [first, ...rest] = st.paragraphs;
  return (
    <section id="story" className={tint}>
      <div className={`grid gap-10 py-20 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,0.8fr)_minmax(0,1.45fr)] lg:gap-14 lg:py-28 ${wrap}`}>
        <h2 className={`max-w-[13ch] md:col-span-2 lg:col-span-1 ${h2}`}>{st.title}</h2>
        <figure className="overflow-hidden rounded-[0.75rem] bg-soft lg:self-start">
          <img src={asset(st.photo.src)} alt={st.photo.alt} className="aspect-[4/5] w-full object-cover" style={pos(st.photo)} loading="lazy" />
        </figure>
        <div className="flex flex-col">
          <p className="font-display text-[clamp(1.3rem,1.8vw,1.6rem)] font-medium leading-[1.35] tracking-[-0.015em] text-brand-deep">{first}</p>
          {rest.length > 0 && (
            <div className="mt-6 grid gap-4 text-ink-2">
              {rest.map((x) => (
                <p key={x.slice(0, 40)}>{x}</p>
              ))}
            </div>
          )}
          {st.signoff && (
            <p className="mt-8 border-t border-brand/15 pt-6">
              <span className="block font-display text-[1.25rem] font-medium text-brand-deep">{st.signoff.name}</span>
              <span className="text-ink-2">{st.signoff.role}</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function Services({ t }: { t: Tenant }) {
  return (
    <section id="services" className="bg-white">
      <div className={`pb-12 pt-20 lg:pb-16 lg:pt-24 ${wrap}`}>
        <SectionHead title={t.services.title} intro={t.services.intro} action={<PrimaryLink t={t} />} />
        <ul className="mt-12 lg:mt-14">
          {t.services.items.map((s, i) => {
            const I = serviceIcon(s);
            return (
              <li
                key={s.id}
                className={`grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-5 gap-y-3 px-5 py-8 sm:px-8 lg:grid-cols-[4.5rem_minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-6 lg:py-10 ${
                  i === 0 ? `rounded-[0.75rem] ${tint}` : "border-b border-line"
                }`}
              >
                <I aria-hidden strokeWidth={1.6} className="size-9 text-brand-deep lg:size-10" />
                <h3 className="font-display text-[clamp(1.4rem,2vw,1.85rem)] font-medium leading-tight tracking-[-0.02em] text-brand-deep">{s.title}</h3>
                <p className="col-start-2 max-w-[54ch] text-[1rem] text-ink-2 lg:col-start-3">{s.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* Team strip: cells sit edge to edge. One or two people get a photo cell and a words cell each */
function Team({ t }: { t: Tenant }) {
  if (!t.team) return null;
  const tm = t.team;
  const n = tm.people.length;
  const initials = (name: string) => name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  const action = t.story ? (
    <a href="#story" className={btnDark}>
      Our story
      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </a>
  ) : undefined;

  if (n <= 2) {
    return (
      <section id="team" className="bg-white">
        <div className={`py-12 lg:pb-24 lg:pt-16 ${wrap}`}>
          <SectionHead title={tm.title} intro={tm.intro} action={action} />
          <ul className={`mt-12 grid overflow-hidden rounded-[0.75rem] lg:mt-14 ${n === 2 ? "lg:grid-cols-2" : ""}`}>
            {tm.people.map((p) => (
              <li key={p.name} className="grid sm:grid-cols-2">
                <div className="relative aspect-[4/5] bg-soft">
                  {p.photo ? (
                    <img src={asset(p.photo)} alt={p.alt ?? p.name} className="absolute inset-0 size-full object-cover object-top" loading="lazy" />
                  ) : (
                    <span aria-hidden className="absolute inset-0 grid place-items-center bg-brand font-display text-[3rem] font-medium text-on-brand">{initials(p.name)}</span>
                  )}
                </div>
                <div className={`flex flex-col justify-end p-7 lg:p-8 ${tint}`}>
                  <h3 className="font-display text-[1.5rem] font-medium leading-tight tracking-[-0.02em] text-brand-deep">{p.name}</h3>
                  <p className="mt-1 font-semibold text-ink">{p.role}</p>
                  {p.bio && <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-2">{p.bio}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  // Larger teams: a gapless photo strip, column count chosen so the last row is full
  const cols = n % 4 === 0 ? "lg:grid-cols-4" : n % 3 === 0 ? "lg:grid-cols-3" : n % 5 === 0 ? "lg:grid-cols-5" : "lg:grid-cols-4";
  return (
    <section id="team" className="bg-white">
      <div className={`py-12 lg:pb-24 lg:pt-16 ${wrap}`}>
        <SectionHead title={tm.title} intro={tm.intro} action={action} />
        <ul className={`mt-12 grid grid-cols-2 gap-x-0 gap-y-8 lg:mt-14 ${cols}`}>
          {tm.people.map((p, i) => (
            <li key={p.name} className={n === 7 && i === 0 ? "lg:col-span-2" : n % 2 === 1 && i === n - 1 ? "col-span-2 sm:col-span-1" : ""}>
              <div className="relative aspect-[4/5] bg-soft">
                {p.photo ? (
                  <img src={asset(p.photo)} alt={p.alt ?? p.name} className="absolute inset-0 size-full object-cover object-top" loading="lazy" />
                ) : (
                  <span aria-hidden className="absolute inset-0 grid place-items-center bg-brand font-display text-[2.6rem] font-medium text-on-brand">{initials(p.name)}</span>
                )}
              </div>
              <div className="pr-4 pt-4">
                <h3 className="font-display text-[1.2rem] font-medium leading-tight text-brand-deep">{p.name}</h3>
                <p className="mt-1 text-[0.95rem] text-ink-2">{p.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Steps strung along a rule, each number sitting on the line */
function How({ t }: { t: Tenant }) {
  const n = t.steps.items.length;
  return (
    <section id="how" className={tint}>
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <SectionHead title={t.steps.title} intro={t.steps.intro} action={<PrimaryLink t={t} />} />
        <ol className={`relative mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 ${n === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          <span aria-hidden className="absolute inset-x-0 top-[1.375rem] hidden h-px bg-brand/20 lg:block" />
          {t.steps.items.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="tabular relative grid size-11 place-items-center rounded-full bg-brand font-display text-[1.05rem] font-medium text-on-brand ring-8 ring-[color-mix(in_oklab,var(--t-brand)_9%,white)]">
                {i + 1}
              </span>
              <h3 className="mt-6 font-display text-[1.4rem] font-medium leading-tight tracking-[-0.02em] text-brand-deep">{s.title}</h3>
              <p className="mt-3 max-w-[36ch] text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Reviews({ t }: { t: Tenant }) {
  if (!t.reviews) return null;
  const r = t.reviews;
  const cols = r.items.length === 1 ? "" : r.items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3";
  return (
    <section id="reviews" className="bg-white">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <SectionHead title={r.title} intro={r.intro} />
        <ul className={`mt-12 grid gap-x-10 gap-y-12 lg:mt-14 ${cols}`}>
          {r.items.map((q) => (
            <li key={q.name + q.quote.slice(0, 20)} className="flex flex-col border-t border-line pt-8">
              <Quote aria-hidden className="size-7 fill-brand-deep text-brand-deep" strokeWidth={1} />
              <blockquote className="mt-5 flex-1 font-display text-[1.3rem] font-medium leading-[1.4] tracking-[-0.012em] text-ink">{q.quote}</blockquote>
              <p className="mt-7">
                <span className="block font-display text-[1.1rem] font-medium text-brand-deep">{q.name}</span>
                {q.detail && <span className="text-[0.95rem] text-ink-2">{q.detail}</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Where({ t }: { t: Tenant }) {
  const w = t.where;
  return (
    <section id="where" className="bg-white">
      <div className={`grid gap-12 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20 lg:pb-16 ${wrap}`}>
        <div>
          {w.photo && (
            <figure className="mb-10 overflow-hidden rounded-[0.75rem] bg-soft">
              <img src={asset(w.photo.src)} alt={w.photo.alt} className="aspect-[3/2] w-full object-cover" loading="lazy" />
            </figure>
          )}
          <h2 className={`max-w-[15ch] ${h2}`}>{w.title}</h2>
          <p className={`mt-6 max-w-[48ch] ${lead}`}>{w.body}</p>
          <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-3">
            {t.settings.map((s) => (
              <li key={s.label} className="flex items-center gap-2.5 font-semibold text-ink">
                <Icon name={s.icon} className="size-[1.15rem] text-brand-deep" /> {s.label}
              </li>
            ))}
          </ul>
          {w.extra && <p className="mt-7 max-w-[48ch] text-ink-2">{w.extra}</p>}
        </div>
        <div className={`self-start rounded-[0.875rem] p-6 sm:p-9 ${tint}`}>
          <ul className="grid sm:grid-cols-2 sm:gap-x-8">
            {t.areas.map((a) => (
              <li key={a.name} className="flex min-h-14 items-center gap-3 border-b border-brand/15 font-display text-[1.1rem] font-medium text-brand-deep">
                <MapPin aria-hidden className="size-[1.1rem] shrink-0" strokeWidth={1.8} />
                {a.name}
              </li>
            ))}
          </ul>
          {w.office && (
            <div className="mt-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-display text-[1.25rem] font-medium text-brand-deep">{w.office.label}</h3>
                <address className="mt-1.5 not-italic text-ink-2">
                  {w.office.lines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </address>
              </div>
              {t.contact.phone && (
                <a href={t.contact.phoneHref} className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-[0.5rem] bg-white px-5 font-semibold text-brand-deep transition-colors hover:bg-brand hover:text-on-brand">
                  <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Faq({ t }: { t: Tenant }) {
  return (
    <section id="faq" className="bg-white">
      <div className={`grid gap-12 py-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.3fr)] lg:gap-20 lg:pb-28 lg:pt-16 ${wrap}`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className={`max-w-[12ch] ${h2}`}>Common questions</h2>
          <p className={`mt-5 max-w-[36ch] ${lead}`}>Answers to what families ask us most. If yours is not here, get in touch.</p>
          {t.contact.phone ? (
            <a href={t.contact.phoneHref} className="mt-7 inline-flex min-h-11 items-center gap-2.5 font-semibold text-brand-deep underline decoration-brand-deep/30 underline-offset-[0.3em] hover:decoration-brand-deep">
              <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
            </a>
          ) : (
            <a href="#start" className="mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-deep underline decoration-brand-deep/30 underline-offset-[0.3em] hover:decoration-brand-deep">
              {t.primaryAction} <ArrowRight aria-hidden className="size-4" />
            </a>
          )}
        </div>
        <div className="border-t border-line">
          {t.faqs.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[1.2rem] font-medium tracking-[-0.012em] text-ink transition-colors hover:text-brand-deep">
                {f.q}
                <span className={`faq-icon grid size-9 shrink-0 place-items-center rounded-full text-brand-deep ${tint}`} aria-hidden>
                  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="M8 3v10M3 8h10" />
                  </svg>
                </span>
              </summary>
              <p className="max-w-[62ch] pb-6 pr-12 text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Brand band: centred invitation over the form; the footer continues on the same colour */
function Start({ t }: { t: Tenant }) {
  return (
    <section id="start" className="on-dark bg-brand text-on-brand">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="mx-auto max-w-[46rem] text-center">
          <h2 className="mx-auto max-w-[20ch] font-display text-[clamp(2.2rem,3.8vw,3.4rem)] font-medium">{t.start.title}</h2>
          <p className="mx-auto mt-5 max-w-[48ch] text-[1.125rem] leading-relaxed text-on-brand-muted">{t.start.body}</p>
          {(t.contact.phone || t.contact.email) && (
            <ul className="mt-7 flex flex-wrap justify-center gap-x-8 gap-y-2">
              {t.contact.phone && (
                <li>
                  <a href={t.contact.phoneHref} className="inline-flex min-h-11 items-center gap-2.5 font-semibold hover:underline">
                    <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
                  </a>
                </li>
              )}
              {t.contact.email && (
                <li>
                  <a href={`mailto:${t.contact.email}`} className="inline-flex min-h-11 items-center gap-2.5 font-semibold hover:underline">
                    <Mail aria-hidden className="size-4" /> {t.contact.email}
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
        <div className="mx-auto mt-12 max-w-[46rem]">
          <CallbackForm t={t} />
        </div>
      </div>
    </section>
  );
}

function Footer({ t }: { t: Tenant }) {
  return (
    <footer style={RADII} className="on-dark bg-brand text-on-brand">
      <div className={wrap}>
        <div className="grid gap-12 border-t border-white/15 py-16 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <Logo t={t} onDark />
            <ul className="mt-7 grid gap-2.5 text-on-brand-muted">
              {t.contact.phone && (
                <li>
                  <a href={t.contact.phoneHref} className="inline-flex items-center gap-2.5 hover:text-white hover:underline">
                    <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
                  </a>
                </li>
              )}
              {t.contact.fax && (
                <li className="inline-flex items-center gap-2.5">
                  <Printer aria-hidden className="size-4" /> Fax <span className="tabular">{t.contact.fax}</span>
                </li>
              )}
              {t.contact.email && (
                <li>
                  <a href={`mailto:${t.contact.email}`} className="inline-flex items-center gap-2.5 break-all hover:text-white hover:underline">
                    <Mail aria-hidden className="size-4 shrink-0" /> {t.contact.email}
                  </a>
                </li>
              )}
              {t.contact.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin aria-hidden className="mt-1 size-4 shrink-0" />
                  <span>{t.contact.address.join(", ")}</span>
                </li>
              )}
              {!t.contact.phone && (
                <li>
                  <a href="#start" className="inline-flex items-center gap-2.5 hover:text-white hover:underline">
                    <ArrowRight aria-hidden className="size-4" /> {t.primaryAction}
                  </a>
                </li>
              )}
            </ul>
          </div>
          {t.footer.map(([h, items]) => (
            <div key={h}>
              <h2 className="font-display text-[1.05rem] font-medium tracking-normal text-white">{h}</h2>
              <ul className="mt-4 grid gap-2 text-on-brand-muted">
                {items.map((x) => (
                  <li key={x}>
                    <a href={anchorFor(t, x)} className="hover:text-white hover:underline">{x}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-between gap-3 border-t border-white/15 py-7 text-[0.9rem] text-on-brand-muted sm:flex-row">
          <p>© 2026 {t.copyrightName}. All rights reserved.</p>
          <p className="sm:max-w-[60%] sm:text-right">
            Homepage design preview prepared by Growna for {t.name}.{t.previewNote ? " " + t.previewNote : ""}
          </p>
        </div>
      </div>
    </footer>
  );
}

export function PsychologistPage({ t }: { t: Tenant }) {
  return (
    <>
      <Header t={t} />
      <main id="main" style={RADII}>
        <Hero t={t} />
        <Features t={t} />
        <Approach t={t} />
        <Story t={t} />
        <Services t={t} />
        <Team t={t} />
        <How t={t} />
        <Reviews t={t} />
        <Where t={t} />
        <Faq t={t} />
        <Start t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}

