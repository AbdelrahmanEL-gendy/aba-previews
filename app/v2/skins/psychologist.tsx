/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import { B5, wrapCls, EmailText, b5Attr } from "../b5";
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
import type { Person, Service, Tenant } from "@/tenants/types";
import { InsuranceStrip, Logo, Socials, anchorFor, pos } from "../kit";
import { AreaFinder, CallbackForm, MobileMenu } from "../client";
import { Icon } from "../icons";

/**
 * Psychologist skin: a calm clinic page. A large rounded brand card holds the hero copy and a
 * landscape photo collage; below it a quiet row of icon features, a photo and text split, the
 * founder's story beside her photo, a mission quote, services as ruled rows, an even team grid,
 * numbered steps, insurance, family quotes on a tinted band and a brand contact band that runs
 * straight into the footer.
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
  }).slice(0, 3);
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
    <div className={`settle relative overflow-hidden rounded-[0.75rem] bg-white/10 ${className}`} style={{ animationDelay: `${delay}s` }}>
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

/* The practice's photos are wide group shots, so every tile keeps a landscape frame close to the
   photo's own shape: the team photo across the top, the two others side by side beneath it */
function Collage({ t }: { t: Tenant }) {
  const [big, a, b] = heroPics(t);
  return (
    <div className="grid gap-3 lg:gap-4">
      <Tile p={big} delay={0} className="aspect-[2.1/1]" />
      {a && (
        <div className={`grid gap-3 lg:gap-4 ${b ? "grid-cols-2" : ""}`}>
          <Tile p={a} delay={0.14} className={b ? "aspect-[1.9/1]" : "aspect-[2.1/1]"} />
          {b && <Tile p={b} delay={0.26} className="aspect-[1.9/1]" />}
        </div>
      )}
    </div>
  );
}

function Hero({ t }: { t: Tenant }) {
  return (
    <section id="top" className="px-3 pb-14 pt-2 sm:px-[1.875rem] sm:pt-4 lg:pb-32">
      {/* No overflow clip on the card: the area finder hangs over its bottom edge, under the copy */}
      <div className="on-dark relative isolate mx-auto max-w-[86.25rem] rounded-[1.75rem] bg-brand text-on-brand">
        <div className={`grid gap-y-10 pt-10 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-10 lg:gap-y-12 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:gap-x-14 lg:pt-14 ${wrap}`}>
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
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mb-14 lg:self-center">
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
      <ul className={`grid grid-cols-2 gap-x-5 gap-y-10 py-16 sm:gap-x-10 sm:gap-y-12 lg:py-24 ${cols} ${wrap}`}>
        {t.proofs.map((p) => (
          <li key={p.label} className="flex flex-col items-center text-center">
            <Icon name={p.icon} className="size-10 text-brand-deep" />
            <h3 className="mt-4 max-w-[17ch] font-display text-[1.1rem] font-medium leading-snug tracking-[-0.015em] text-brand-deep sm:mt-5 sm:text-[1.375rem]">{p.label}</h3>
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
            <li key={title} className={B5.has(t.slug) ? "grid content-start gap-2 border-t border-line py-8 lg:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] lg:gap-8" : "grid gap-2 border-t border-line py-8 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-8"}>
              <h3 className="font-display text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em] text-brand-deep">{title}</h3>
              <p className="text-ink-2">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Tinted band: the founder's photo beside her story, told in the practice's own words */
function Story({ t }: { t: Tenant }) {
  if (!t.story) return null;
  const st = t.story;
  const [first, ...rest] = st.paragraphs;
  return (
    <section id="story" className={tint}>
      <div className={`grid items-center gap-10 py-20 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:py-28 ${wrap}`}>
        <figure className="relative mx-auto w-full max-w-[26rem] overflow-hidden rounded-[0.875rem] bg-soft md:mx-0">
          <img src={asset(st.photo.src)} alt={st.photo.alt} className="aspect-[4/5] w-full object-cover" style={pos(st.photo)} loading="lazy" />
          {st.signoff && (
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3.5 py-1.5 text-[0.85rem] font-semibold text-ink">
              {st.signoff.name.split(",")[0]}, {st.signoff.role}
            </figcaption>
          )}
        </figure>
        <div>
          {st.eyebrow && <p className="font-semibold text-brand-deep">{st.eyebrow}</p>}
          <h2 className={`mt-3 max-w-[18ch] ${h2}`}>{st.title}</h2>
          <p className="mt-7 max-w-[54ch] font-display text-[clamp(1.2rem,1.6vw,1.4rem)] font-medium leading-[1.45] tracking-[-0.01em] text-ink">{first}</p>
          {rest.length > 0 && (
            <div className="mt-5 grid max-w-[60ch] gap-4 text-ink-2">
              {rest.map((x) => (
                <p key={x.slice(0, 40)}>{x}</p>
              ))}
            </div>
          )}
          {st.signoff && (
            <p className="mt-8 border-t border-brand/15 pt-6">
              <span className="block font-display text-[1.2rem] font-medium text-brand-deep">{st.signoff.name}</span>
              <span className="text-ink-2">{st.signoff.role}</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/* The practice's mission, set large and quiet on white */
function Voice({ t }: { t: Tenant }) {
  if (!t.voice) return null;
  const v = t.voice;
  return (
    <section aria-label={v.role} className="bg-white">
      <figure className={`pb-2 pt-20 text-center lg:pb-4 lg:pt-28 ${wrap}`}>
        <p className="font-semibold text-brand-deep">{v.role}</p>
        <blockquote className="mx-auto mt-5 max-w-[30ch] font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.2] tracking-[-0.025em] text-ink">
          {v.quote}
        </blockquote>
        <figcaption className="mt-6 text-ink-2">{v.name}</figcaption>
      </figure>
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

/* Role strings read "credentials · title"; the title leads on the card */
function splitRole(role: string) {
  const i = role.lastIndexOf(" · ");
  return i > 0 ? { creds: role.slice(0, i), title: role.slice(i + 3) } : { creds: "", title: role };
}

const TEAM_COLS: Record<number, string> = { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

/* One even card per person with a real headshot: a round photo at a modest size, name, title and
   credentials. Bios show only when every card has one, clamped to the same height. People without a
   photo are never given a placeholder face; they are listed by name in a panel under the grid. */
function Team({ t }: { t: Tenant }) {
  if (!t.team) return null;
  const tm = t.team;
  const pictured = tm.people.filter((p) => p.photo);
  const listed = tm.people.filter((p) => !p.photo);
  const bios = pictured.length > 0 && pictured.every((p) => p.bio);
  // With 3, 7, 11... cards the heading takes the first cell so every row of four is full
  const headInGrid = pictured.length >= 4 && pictured.length % 4 === 3;
  const cells = pictured.length + (headInGrid ? 1 : 0);
  const cols = cells % 4 === 0 ? 4 : cells % 3 === 0 ? 3 : Math.min(Math.max(cells, 1), 4);
  const sharedRole = listed.length > 0 && listed.every((p) => p.role === listed[0].role) ? listed[0].role : undefined;
  const action = t.story ? (
    <a href="#story" className={btnDark}>
      Our story
      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </a>
  ) : undefined;

  const card = (p: Person) => {
    const { creds, title } = splitRole(p.role);
    return (
      <li key={p.name} className="flex items-center gap-5 rounded-[0.875rem] border border-line bg-white p-4 sm:p-5 lg:flex-col lg:items-center lg:gap-0 lg:px-6 lg:pb-8 lg:pt-7 lg:text-center">
        <span className="block size-20 shrink-0 overflow-hidden rounded-full bg-soft ring-4 ring-[color-mix(in_oklab,var(--t-brand)_9%,white)] sm:size-24 lg:size-32">
          <img src={asset(p.photo!)} alt={p.alt ?? p.name} className="size-full object-cover" loading="lazy" />
        </span>
        <span className="block min-w-0 lg:mt-6">
          <h3 className="font-display text-[1.25rem] font-medium leading-tight tracking-[-0.015em] text-brand-deep">{p.name}</h3>
          <span className="mt-1.5 block font-semibold leading-snug text-ink">{title}</span>
          {creds && <span className="mt-1 block text-[0.9rem] tracking-[0.02em] text-ink-2">{creds}</span>}
          {bios && <span className="mt-3 line-clamp-4 block text-[0.95rem] leading-relaxed text-ink-2">{p.bio}</span>}
        </span>
      </li>
    );
  };

  return (
    <section id="team" className={tint}>
      <div className={`py-20 lg:py-28 ${wrap}`}>
        {!headInGrid && <SectionHead title={tm.title} intro={tm.intro} action={action} />}
        {pictured.length > 0 && (
          <ul className={`grid gap-3 sm:grid-cols-2 lg:gap-4 ${TEAM_COLS[cols]} ${headInGrid ? "" : "mt-12 lg:mt-14"}`}>
            {headInGrid && (
              <li className="flex flex-col justify-between gap-7 pb-4 sm:col-span-2 lg:col-span-1 lg:pb-0 lg:pr-4">
                <div>
                  <h2 className={`max-w-[12ch] ${h2}`}>{tm.title}</h2>
                  <p className="mt-5 max-w-[46ch] text-[1.05rem] leading-relaxed text-ink-2">{tm.intro}</p>
                </div>
                {action && <div>{action}</div>}
              </li>
            )}
            {pictured.map(card)}
          </ul>
        )}
        {listed.length > 0 && (
          <div className="mt-3 grid gap-6 rounded-[0.875rem] border border-line bg-white p-6 sm:p-8 lg:mt-4 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,2.25fr)] lg:gap-10 lg:p-10">
            <div>
              <h3 className="font-display text-[1.5rem] font-medium leading-tight tracking-[-0.02em] text-brand-deep">
                {sharedRole ? `Our ${sharedRole}s` : "Also on our team"}
              </h3>
              <p className="mt-2 text-ink-2">
                <span className="tabular font-semibold text-ink">{listed.length}</span> {listed.length === 1 ? "person" : "people"} working with children and families
              </p>
            </div>
            <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {listed.map((p) => (
                <li key={p.name} className="flex min-h-12 flex-col justify-center border-b border-line py-2.5">
                  <span className="font-medium text-ink">{p.name}</span>
                  {!sharedRole && <span className="text-[0.9rem] text-ink-2">{p.role}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/* Steps strung along a rule, each number sitting on the line */
function How({ t }: { t: Tenant }) {
  const n = t.steps.items.length;
  return (
    <section id="how" className="bg-white">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <SectionHead title={t.steps.title} intro={t.steps.intro} action={<PrimaryLink t={t} />} />
        <ol className={`relative mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 ${n === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          <span aria-hidden className="absolute inset-x-0 top-[1.375rem] hidden h-px bg-brand/20 lg:block" />
          {t.steps.items.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="tabular relative grid size-11 place-items-center rounded-full bg-brand font-display text-[1.05rem] font-medium text-on-brand ring-8 ring-white">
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

/* Insurers they name, beside how they handle the paperwork */
function Insurance({ t }: { t: Tenant }) {
  const ins = t.insurance;
  if (!ins?.items.length) return null;
  return (
    <section id="insurance" aria-labelledby="insurance-title" className="bg-white">
      <div className={`pb-20 lg:pb-28 ${wrap}`}>
        <div className={`grid gap-8 rounded-[0.875rem] p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 lg:p-14 ${tint}`}>
          <div>
            <h2 id="insurance-title" className={`max-w-[16ch] ${h2}`}>{ins.title}</h2>
            {ins.intro && <p className={`mt-5 max-w-[48ch] ${lead}`}>{ins.intro}</p>}
          </div>
          <div className="flex flex-col justify-center gap-6">
            <InsuranceStrip t={t} variant="grid" className="!grid-cols-1 sm:!grid-cols-2 [&_li]:h-auto [&_li]:min-h-20 [&_li]:bg-white [&_li]:py-4 [&_span]:whitespace-normal [&_span]:text-center [&_span]:text-brand-deep" />
            {ins.note && <p className="max-w-[60ch] text-ink-2">{ins.note}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Family and school quotes as even cards on a tinted band */
function Reviews({ t }: { t: Tenant }) {
  if (!t.reviews) return null;
  const r = t.reviews;
  const cols = r.items.length === 1 ? "" : r.items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <section id="reviews" className={tint}>
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <SectionHead title={r.title} intro={r.intro} />
        <ul className={`mt-12 grid gap-4 lg:mt-14 ${cols}`}>
          {r.items.map((q) => (
            <li key={q.name + q.quote.slice(0, 20)} className="flex flex-col rounded-[0.875rem] bg-white p-7 lg:p-9">
              <Quote aria-hidden className="size-7 fill-accent text-accent" strokeWidth={1} />
              <blockquote className="mt-5 flex-1 text-[1.1rem] leading-[1.6] text-ink">{q.quote}</blockquote>
              <p className="mt-7 border-t border-line pt-5">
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
      <div className={`grid gap-12 pb-12 pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20 lg:pb-16 lg:pt-28 ${wrap}`}>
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
          <ul className="grid grid-cols-2 gap-x-5 sm:gap-x-8">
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
    <footer data-b5={b5Attr(t.slug)} style={RADII} className="on-dark bg-brand text-on-brand">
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
                  <a href={`mailto:${t.contact.email}`} className={`inline-flex items-center gap-2.5 ${wrapCls(t.slug)} hover:text-white hover:underline`}>
                    <Mail aria-hidden className="size-4 shrink-0" /> <EmailText email={t.contact.email} slug={t.slug} />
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
            <Socials t={t} tone="dark" className="mt-7" />
            {t.badges && t.badges.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-3" aria-label="Awards and accreditations">
                {t.badges.map((b) => (
                  <li key={b.name} title={b.name}>
                    {b.logo ? (
                      <span className="block rounded-[0.75rem] bg-white p-2">
                        <img src={asset(b.logo)} alt={b.name} className="block h-20 w-auto object-contain" loading="lazy" />
                      </span>
                    ) : (
                      <span className="inline-flex min-h-11 items-center rounded-[0.5rem] border border-white/25 px-4 text-[0.9rem] font-semibold text-white">{b.detail ?? b.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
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

export function PsychologistPageV2({ t }: { t: Tenant }) {
  return (
    <>
      <Header t={t} />
      <main id="main" data-b5={b5Attr(t.slug)} style={RADII}>
        <Hero t={t} />
        <Features t={t} />
        <Approach t={t} />
        <Story t={t} />
        <Voice t={t} />
        <Services t={t} />
        <Team t={t} />
        <How t={t} />
        <Insurance t={t} />
        <Reviews t={t} />
        <Where t={t} />
        <Faq t={t} />
        <Start t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}

