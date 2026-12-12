/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, ReactNode } from "react";
import {
  ArrowRight,
  Blocks,
  Brain,
  Check,
  ClipboardList,
  Footprints,
  GraduationCap,
  Hand,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Palette,
  Phone,
  Plus,
  Printer,
  Puzzle,
  Quote,
  Sparkles,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import { asset } from "@/tenants";
import type { SectionKey, Service, Tenant } from "@/tenants/types";
import { AreaFinder, CallbackForm, MobileMenu } from "../client";
import { Logo, anchorFor, pos } from "../kit";

/*
 * Nestling: a warm cream page, a full photo hero in a rounded frame with a trust marquee along its
 * foot, centred two-tone headings under small uppercase eyebrows, soft rounded white cards with
 * tinted icon tiles, and split photo sections whose photos sit on a tilted coloured plate.
 * Every colour is derived from the tenant tokens below, so the same skin wears any brand.
 */

const vars = {
  // warm page ground and the deeper band, both tinted from the accent
  "--n-cream": "oklch(from var(--t-accent) 0.968 0.02 h)",
  "--n-sand": "oklch(from var(--t-accent) 0.93 0.034 h)",
  // headings and buttons: a deep shade of the brand; the second phrase: a lighter, livelier brand
  "--n-plum": "oklch(from var(--t-brand) 0.3 clamp(0.05, calc(c * 1.1), 0.13) h)",
  "--n-mauve": "oklch(from var(--t-brand) 0.54 clamp(0.09, calc(c * 1.35), 0.19) h)",
  // icon tiles and plates
  "--n-tint-1": "oklch(from var(--t-brand) 0.9 0.045 h)",
  "--n-tint-2": "oklch(from var(--t-accent) 0.9 0.07 h)",
  "--n-tint-3": "oklch(from var(--t-brand-deep) 0.91 0.045 h)",
  "--n-plate-1": "oklch(from var(--t-brand) 0.78 0.08 h)",
  "--n-plate-2": "oklch(from var(--t-accent) 0.78 0.12 h)",
} as CSSProperties;

const css = `
@keyframes n-marquee { to { transform: translateX(-50%); } }
.n-marquee { animation: n-marquee 46s linear infinite; }
.n-marquee:hover { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .n-marquee { animation: none; } }
[data-skin="nestling"] ::selection { background: var(--n-plum); color: #fff; }
`;

const TINTS = ["bg-[var(--n-tint-1)]", "bg-[var(--n-tint-2)]", "bg-[var(--n-tint-3)]"];
const wrap = "mx-auto w-full max-w-[72rem] px-5 sm:px-8";
const h2 = "font-display text-[clamp(2.1rem,4.1vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[var(--n-plum)]";
const btnLook =
  "min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--n-plum)] px-7 text-[0.84rem] font-bold uppercase tracking-[0.06em] text-white transition-[background-color,transform] duration-200 hover:bg-brand active:scale-[0.98]";
const btn = `inline-flex ${btnLook}`;
const card = "rounded-[1.5rem] bg-white shadow-[0_24px_48px_-36px_rgba(40,20,30,0.45)]";

/* ───────────── Small pieces ───────────── */

/** Split a title so its closing phrase carries the second tone, as the reference does */
function twoTone(title: string): [string, string] {
  const words = title.trim().split(/\s+/);
  if (words.length < 3) return [words.slice(0, -1).join(" "), words.slice(-1).join(" ")];
  let n = Math.max(1, Math.ceil(words.length / 3));
  if (words[words.length - n].length <= 3 && n < words.length - 1) n += 1;
  return [words.slice(0, -n).join(" "), words.slice(-n).join(" ")];
}

function Tone({ text }: { text: string }) {
  const [a, b] = twoTone(text);
  return (
    <>
      {a}{a ? " " : ""}<span className="text-[var(--n-mauve)]">{b}</span>
    </>
  );
}

function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[0.75rem] font-bold uppercase tracking-[0.2em] text-[var(--n-plum)] ${className}`}>{children}</p>;
}

function Head({ eyebrow, title, intro, className = "" }: { eyebrow: string; title: string; intro?: string; className?: string }) {
  return (
    <div className={`mx-auto max-w-[46rem] text-center ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className={`mt-4 ${h2}`}><Tone text={title} /></h2>
      {intro && <p className="mx-auto mt-5 max-w-[56ch] text-[1.1rem] leading-relaxed text-ink-2">{intro}</p>}
    </div>
  );
}

function CheckDot({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`grid size-6 shrink-0 place-items-center rounded-full bg-[var(--n-tint-3)] text-[var(--n-plum)] ${className}`}>
      <Check className="size-3.5" strokeWidth={3} />
    </span>
  );
}

const initials = (name: string) =>
  name.replace(/,.*$/, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

/** Each service gets a drawn icon picked from its own name */
function serviceIcon(s: Service): LucideIcon {
  const k = `${s.id} ${s.short}`.toLowerCase();
  if (/parent|family|caregiver/.test(k)) return HeartHandshake;
  if (/school|kinder|academ/.test(k)) return GraduationCap;
  if (/speech|language|communic/.test(k)) return MessageCircle;
  if (/occupational|\bot\b|motor|sensory/.test(k)) return Hand;
  if (/physical|\bpt\b|movement/.test(k)) return Footprints;
  if (/dbt|dialect|mental|emotion/.test(k)) return Brain;
  if (/art|music|psychosocial|creative/.test(k)) return Palette;
  if (/peer|play/.test(k)) return Blocks;
  if (/group|social/.test(k)) return Users;
  if (/individual|one-on-one|1:1/.test(k)) return User;
  if (/aba|behavior/.test(k)) return Puzzle;
  return Sparkles;
}

const STEP_ICONS: LucideIcon[] = [ClipboardList, MessagesSquare, HeartHandshake, GraduationCap, Sparkles];

/** A photo resting on a tilted colour plate, the reference's framing device */
function PlatedPhoto({ src, alt, position, tilt, plate, caption }: { src: string; alt: string; position?: string; tilt: "left" | "right"; plate: string; caption?: string }) {
  return (
    <div className="relative mx-2 sm:mx-4 lg:mx-0">
      <div aria-hidden className={`absolute inset-0 rounded-[2rem] ${plate} ${tilt === "left" ? "-rotate-[2.4deg]" : "rotate-[2.4deg]"}`} />
      <figure className="relative overflow-hidden rounded-[2rem] shadow-[0_40px_60px_-40px_rgba(40,20,30,0.55)]">
        <img src={asset(src)} alt={alt} loading="lazy" className="aspect-[19/20] w-full object-cover" style={{ objectPosition: position ?? "center" }} />
        {caption && (
          <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-[0.9rem] font-semibold text-ink">{caption}</figcaption>
        )}
      </figure>
    </div>
  );
}

/* ───────────── Header ───────────── */

function Header({ t }: { t: Tenant }) {
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4">
      <div className="relative mx-auto flex max-w-[76rem] items-center justify-between gap-4 rounded-full border border-white/80 bg-[color-mix(in_oklab,var(--n-cream)_88%,transparent)] py-1.5 pl-4 pr-2 shadow-[0_18px_40px_-28px_rgba(40,20,30,0.45)] backdrop-blur-md sm:pl-6">
        <div className="[&_img]:h-12 sm:[&_img]:h-14">
          <Logo t={t} />
        </div>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1 text-[0.98rem] font-semibold text-ink">
            {t.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="rounded-full px-4 py-2.5 transition-colors hover:bg-[var(--n-tint-1)] hover:text-[var(--n-plum)]">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          {t.contact.phone && (
            <a href={t.contact.phoneHref} className="hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-3 font-semibold text-[var(--n-plum)] transition-colors hover:bg-[var(--n-tint-1)] lg:inline-flex">
              <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
            </a>
          )}
          <a href="#start" className={`hidden items-center whitespace-nowrap sm:inline-flex ${btnLook} min-h-11 px-6 text-[0.8rem]`}>{t.primaryAction}</a>
          <MobileMenu t={t} />
        </div>
      </div>
    </header>
  );
}

/* ───────────── Hero ───────────── */

function Marquee({ t }: { t: Tenant }) {
  const items = [...t.proofs.map((p) => p.label), ...t.settings.map((s) => s.label)];
  const run = [...items, ...items];
  return (
    <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden bg-[var(--n-plum)] py-3.5 text-white">
      <div className="n-marquee flex w-max">
        {[0, 1].map((k) => (
          <ul key={k} aria-hidden={k === 1 ? true : undefined} className="flex shrink-0 items-center gap-12 pr-12">
            {run.map((label, i) => (
              <li key={`${label}-${i}`} aria-hidden={i >= items.length ? true : undefined} className="flex items-center gap-2.5 whitespace-nowrap text-[0.98rem] font-semibold">
                <Check aria-hidden className="size-4 text-accent" strokeWidth={2.5} />
                {label}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function Hero({ t }: { t: Tenant }) {
  const bg = t.hero.background;
  const insets = (t.hero.photos ?? []).slice(0, 2);
  return (
    <section id="top" className="px-3 pt-3 sm:px-4">
      <div className="relative isolate flex min-h-[44rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-deep lg:h-[min(50rem,calc(100svh-6.5rem))] lg:min-h-[42rem] lg:justify-center">
        <div data-hero-media className="absolute inset-x-0 -top-[6%] -z-10 h-[112%]">
          <img
            src={asset(bg.src)}
            alt={bg.alt}
            className="hero-photo size-full object-cover [object-position:var(--pos-m)] lg:[object-position:var(--pos-d)]"
            style={{ "--pos-m": bg.mobilePosition ?? bg.position ?? "center", "--pos-d": bg.position ?? "center" } as CSSProperties}
            fetchPriority="high"
          />
        </div>
        {/* phone: the copy sits low, so the shade climbs from the foot; desktop: it falls from the left */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--t-deep)_15%,transparent)_0%,color-mix(in_oklab,var(--t-deep)_62%,transparent)_30%,color-mix(in_oklab,var(--t-deep)_80%,transparent)_60%,color-mix(in_oklab,var(--t-deep)_94%,transparent)_100%)] lg:bg-[linear-gradient(90deg,color-mix(in_oklab,var(--t-deep)_84%,transparent)_0%,color-mix(in_oklab,var(--t-deep)_58%,transparent)_38%,color-mix(in_oklab,var(--t-deep)_8%,transparent)_70%,transparent_100%)]" />

        <div className={`${wrap} pb-28 pt-40 lg:pb-24 lg:pt-16`}>
          <div className="max-w-[40rem] text-white">
            <p className="text-[0.75rem] font-bold uppercase tracking-[0.2em] text-on-brand-muted">
              {t.areas.map((a) => a.name).join(" · ")}
            </p>
            <h1 className="mt-5 max-w-[14ch] font-display text-[clamp(2.75rem,5.6vw,5.1rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              {t.hero.lead} <span className="text-accent">{t.hero.highlight}</span>
              {t.hero.tail ? ` ${t.hero.tail}` : ""}
            </h1>
            <p className="mt-6 max-w-[48ch] text-[1.1rem] leading-relaxed text-white/90">{t.hero.sub}</p>

            {/* the reference's pill "input" with its button, here the phone line and the main action */}
            <div className="mt-9 flex max-w-full flex-wrap items-center gap-x-6 gap-y-3 rounded-[1.1rem] bg-white p-2 pl-5 text-ink shadow-[0_24px_50px_-28px_rgba(0,0,0,0.6)] sm:inline-flex sm:flex-nowrap">
              {t.contact.phone ? (
                <a href={t.contact.phoneHref} className="group py-1 leading-tight">
                  <span className="block text-[0.82rem] text-ink-2">Call us directly</span>
                  <span className="tabular flex items-center gap-1.5 font-display text-[1.08rem] font-semibold text-[var(--n-plum)] group-hover:underline">
                    <Phone aria-hidden className="size-3.5" /> {t.contact.phone}
                  </span>
                </a>
              ) : (
                <span className="py-1 leading-tight">
                  <span className="block font-display text-[1.05rem] font-semibold text-[var(--n-plum)]">{t.start.formTitle}</span>
                  <span className="block text-[0.82rem] text-ink-2">{t.areas[0].name}</span>
                </span>
              )}
              <a href="#start" className={`${btn} w-full rounded-[0.8rem] sm:w-auto`}>
                {t.primaryAction} <ArrowRight aria-hidden className="size-4" />
              </a>
            </div>
          </div>
        </div>

        {insets.length > 0 && (
          <div className="pointer-events-none absolute bottom-24 right-[5%] hidden items-end gap-4 xl:flex">
            {insets.map((p, i) => (
              <figure key={p.src} className={`overflow-hidden rounded-[1.4rem] border-[5px] border-white shadow-[0_30px_50px_-24px_rgba(0,0,0,0.6)] ${i === 0 ? "h-56 w-44 -rotate-[3deg]" : "mb-10 h-48 w-40 rotate-[3deg]"}`}>
                <img src={asset(p.src)} alt={p.alt} className="size-full object-cover" style={pos(p)} />
              </figure>
            ))}
          </div>
        )}

        <Marquee t={t} />
      </div>
    </section>
  );
}

/* ───────────── Where we work: the centred statement under the hero, with the area finder ───────────── */

function Where({ t }: { t: Tenant }) {
  const w = t.where;
  return (
    <section id="where" className="relative isolate overflow-hidden">
      {/* the reference's faint concentric rings behind the statement */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-14rem] -z-10 size-[52rem] -translate-x-1/2 rounded-full border border-[color-mix(in_oklab,var(--t-brand)_12%,transparent)]" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-6rem] -z-10 size-[38rem] -translate-x-1/2 rounded-full border border-[color-mix(in_oklab,var(--t-brand)_12%,transparent)]" />
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="mx-auto max-w-[50rem] text-center">
          <Eyebrow>Where we work</Eyebrow>
          <h2 className={`mt-4 ${h2}`}><Tone text={w.title} /></h2>
          <p className="mx-auto mt-6 max-w-[46ch] text-[clamp(1.15rem,1.7vw,1.4rem)] leading-[1.6] text-ink-2">{w.body}</p>
        </div>
        <div data-reveal className="mx-auto mt-12 max-w-[42rem] [&>div]:rounded-[1.5rem] [&>div]:shadow-[0_30px_60px_-40px_rgba(40,20,30,0.5)]">
          <AreaFinder t={t} />
        </div>
        {(w.office || w.extra) && (
          <div data-reveal className="mx-auto mt-8 flex max-w-[46rem] flex-col items-center gap-3 text-center">
            {w.office && (
              <p className="inline-flex flex-wrap items-center justify-center gap-x-2 rounded-full bg-white/70 px-5 py-2.5 text-[0.98rem] text-ink ring-1 ring-[color-mix(in_oklab,var(--t-brand)_14%,transparent)]">
                <MapPin aria-hidden className="size-4 text-[var(--n-plum)]" />
                <span className="font-semibold">{w.office.label}</span>
                <span className="text-ink-2">{w.office.lines.join(", ")}</span>
              </p>
            )}
            {w.extra && <p className="max-w-[60ch] text-[0.98rem] text-ink-2">{w.extra}</p>}
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────────── Services: white cards with a photo, a tag and a tinted icon tile ───────────── */

/** Spans on a 6-column grid so every row is full: threes, with pairs taking up the remainder */
function serviceSpans(n: number) {
  if (n === 1) return ["lg:col-span-6"];
  const wide = n % 3 === 1 ? 4 : n % 3 === 2 ? 2 : 0;
  return Array.from({ length: n }, (_, i) => (i < wide ? "lg:col-span-3" : "lg:col-span-2"));
}

function Services({ t }: { t: Tenant }) {
  const s = t.services;
  const spans = serviceSpans(s.items.length);
  return (
    <section id="services">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <Head eyebrow="Services" title={s.title} intro={s.intro} />
        <ul className={`mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6 ${s.items.length % 2 === 1 ? "sm:max-lg:[&>li:last-child]:col-span-2" : ""}`}>
          {s.items.map((it, i) => {
            const I = serviceIcon(it);
            return (
              <li key={it.id} className={`${spans[i]} flex flex-col ${card} p-3`}>
                <figure className="relative h-56 overflow-hidden rounded-[1.1rem] bg-line">
                  <img src={asset(it.photo)} alt={it.alt} loading="lazy" className="size-full object-cover" />
                  <figcaption className="absolute left-3 top-3 rounded-full bg-white/95 px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[var(--n-plum)]">
                    {it.short}
                  </figcaption>
                </figure>
                <div className="flex flex-1 flex-col px-4 pb-5 pt-6">
                  <span aria-hidden className={`grid size-12 place-items-center rounded-[0.9rem] ${TINTS[i % 3]} text-[var(--n-plum)]`}>
                    <I className="size-5" strokeWidth={1.9} />
                  </span>
                  <h3 className="mt-5 font-display text-[1.4rem] font-medium leading-tight tracking-[-0.02em] text-[var(--n-plum)]">{it.title}</h3>
                  <p className="mt-2.5 text-[0.98rem] leading-relaxed text-ink-2">{it.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
        {s.draft && <p className="mt-6 text-center text-[0.9rem] text-ink-2">Service descriptions drafted from your site for this preview.</p>}
      </div>
    </section>
  );
}

/* ───────────── Split sections: photo on a tilted plate beside a checklist ───────────── */

function Approach({ t }: { t: Tenant }) {
  const a = t.approach;
  return (
    <section id="approach">
      <div className={`grid items-center gap-14 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28 ${wrap}`}>
        <PlatedPhoto src={a.photo.src} alt={a.photo.alt} tilt="left" plate="bg-[var(--n-plate-1)]" />
        <div>
          <Eyebrow>Our approach</Eyebrow>
          <h2 className={`mt-4 max-w-[16ch] ${h2}`}><Tone text={a.title} /></h2>
          <p className="mt-6 max-w-[54ch] text-[1.08rem] leading-relaxed text-ink-2">{a.body}</p>
          <ul className="mt-8 grid gap-5">
            {a.points.map(([title, body]) => (
              <li key={title} className="flex gap-3.5">
                <CheckDot className="mt-0.5" />
                <div>
                  <p className="font-semibold text-ink">{title}</p>
                  <p className="mt-1 text-[0.96rem] leading-relaxed text-ink-2">{body}</p>
                </div>
              </li>
            ))}
          </ul>
          <a href="#start" className={`mt-9 ${btn}`}>{t.primaryAction}</a>
        </div>
      </div>
    </section>
  );
}

function Story({ t }: { t: Tenant }) {
  const s = t.story;
  if (!s) return null;
  return (
    <section id="story">
      <div className={`grid items-center gap-14 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28 ${wrap}`}>
        <div className="lg:order-2">
          <PlatedPhoto src={s.photo.src} alt={s.photo.alt} position={s.photo.position} caption={s.photo.caption} tilt="right" plate="bg-[var(--n-plate-2)]" />
        </div>
        <div className="lg:order-1">
          <Eyebrow>{s.eyebrow ?? "Our story"}</Eyebrow>
          <h2 className={`mt-4 max-w-[18ch] ${h2}`}><Tone text={s.title} /></h2>
          <div className="mt-6 grid max-w-[56ch] gap-4 text-[1.06rem] leading-relaxed text-ink-2">
            {s.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
          {s.signoff && (
            <p className="mt-7 text-ink"><span className="font-display text-[1.2rem] font-semibold text-[var(--n-plum)]">{s.signoff.name}</span><span className="text-ink-2">, {s.signoff.role}</span></p>
          )}
          {t.team && <a href="#team" className={`mt-9 ${btn}`}>Meet the team</a>}
        </div>
      </div>
    </section>
  );
}

/* ───────────── How it works: tinted circles with a number badge ───────────── */

const STEP_COLS: Record<number, string> = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4", 5: "sm:grid-cols-3 lg:grid-cols-5" };

function How({ t }: { t: Tenant }) {
  const st = t.steps;
  return (
    <section id="how">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <Head eyebrow="How it works" title={st.title} intro={st.intro} />
        <ol className={`relative mt-16 grid gap-x-8 gap-y-14 ${STEP_COLS[Math.min(st.items.length, 5)] ?? "sm:grid-cols-3"}`}>
          {st.items.map((s, i) => {
            const I = STEP_ICONS[i % STEP_ICONS.length];
            return (
              <li key={s.title} className="relative flex flex-col items-center text-center">
                {i < st.items.length - 1 && (
                  <span aria-hidden className="absolute left-[calc(50%+3.5rem)] right-[calc(-50%+3.5rem)] top-[2.6rem] hidden border-t-2 border-dashed border-[color-mix(in_oklab,var(--t-brand)_22%,transparent)] lg:block" />
                )}
                <span className={`relative grid size-[5.25rem] place-items-center rounded-full ${TINTS[i % 3]} text-[var(--n-plum)]`}>
                  <I aria-hidden className="size-7" strokeWidth={1.7} />
                  <span className="tabular absolute -right-1 -top-1 grid size-8 place-items-center rounded-full bg-[var(--n-plum)] text-[0.9rem] font-semibold text-white ring-4 ring-[var(--n-cream)]">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-6 font-display text-[1.35rem] font-medium tracking-[-0.02em] text-ink">{s.title}</h3>
                <p className="mt-2.5 max-w-[30ch] text-[0.98rem] leading-relaxed text-ink-2">{s.body}</p>
              </li>
            );
          })}
        </ol>
        <div className="mt-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#start" className={btn}>{t.primaryAction}</a>
          {t.contact.phone && (
            <a href={t.contact.phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-semibold text-[var(--n-plum)] ring-1 ring-[color-mix(in_oklab,var(--t-brand)_25%,transparent)] transition-colors hover:bg-white">
              <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Team: sand band of framed portrait cards ───────────── */

function teamCols(n: number) {
  if (n % 5 === 0 && n >= 5) return "sm:grid-cols-2 lg:grid-cols-5";
  if (n % 4 === 0) return "sm:grid-cols-2 lg:grid-cols-4";
  if (n % 3 === 0) return "sm:grid-cols-3";
  return "sm:grid-cols-2 lg:grid-cols-4";
}

function Team({ t }: { t: Tenant }) {
  const tm = t.team;
  if (!tm) return null;
  const few = tm.people.length <= 2;
  const round = tm.style === "round";
  return (
    <section id="team" className="bg-[var(--n-sand)]">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <Head eyebrow="Our team" title={tm.title} intro={tm.intro} />
        {few ? (
          <ul className={`mx-auto mt-14 grid gap-6 ${tm.people.length === 2 ? "lg:grid-cols-2" : "max-w-[52rem]"}`}>
            {tm.people.map((p) => (
              <li key={p.name} className={`grid gap-6 ${card} p-3 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]`}>
                <figure className="overflow-hidden rounded-[1.1rem] bg-line">
                  {p.photo ? (
                    <img src={asset(p.photo)} alt={p.alt ?? p.name} loading="lazy" className={`aspect-[4/5] size-full ${round ? "object-contain" : "object-cover object-top"}`} />
                  ) : (
                    <span aria-hidden className="grid aspect-[4/5] place-items-center bg-[var(--n-tint-1)] font-display text-[3rem] font-semibold text-[var(--n-plum)]">{initials(p.name)}</span>
                  )}
                </figure>
                <div className="flex flex-col justify-center px-3 pb-5 sm:px-2 sm:py-6 sm:pr-6">
                  <h3 className="font-display text-[1.6rem] font-medium tracking-[-0.02em] text-[var(--n-plum)]">{p.name}</h3>
                  <p className="mt-1 font-semibold text-ink-2">{p.role}</p>
                  {p.bio && <p className="mt-4 leading-relaxed text-ink-2">{p.bio}</p>}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <ul className={`mt-14 grid gap-5 ${teamCols(tm.people.length)}`}>
            {tm.people.map((p) => (
              <li key={p.name} className={`flex flex-col ${card} p-2.5`}>
                <figure className={`overflow-hidden rounded-[1.05rem] ${round ? "bg-white" : "bg-line"}`}>
                  {p.photo ? (
                    <img src={asset(p.photo)} alt={p.alt ?? p.name} loading="lazy" className={`aspect-[4/5] w-full ${round ? "object-contain p-3" : "object-cover object-top"}`} />
                  ) : (
                    <span aria-hidden className="grid aspect-[4/5] place-items-center bg-[var(--n-tint-1)] font-display text-[2.4rem] font-semibold text-[var(--n-plum)]">{initials(p.name)}</span>
                  )}
                </figure>
                <div className="px-2 pb-3 pt-4">
                  <h3 className="font-display text-[1.12rem] font-medium leading-snug tracking-[-0.015em] text-ink">{p.name}</h3>
                  <p className="mt-1 text-[0.88rem] font-semibold text-[var(--n-mauve)]">{p.role}</p>
                  {p.bio && <p className="mt-2.5 text-[0.88rem] leading-relaxed text-ink-2">{p.bio}</p>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/* ───────────── Reviews: tinted quote cards ───────────── */

const REVIEW_BG = ["bg-[var(--n-tint-1)]", "bg-white", "bg-[var(--n-tint-3)]"];

function Reviews({ t }: { t: Tenant }) {
  const r = t.reviews;
  if (!r) return null;
  const n = r.items.length;
  const cols = n % 3 === 0 ? "lg:grid-cols-3" : n === 1 ? "max-w-[44rem] mx-auto" : "md:grid-cols-2";
  return (
    <section id="reviews">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <Head eyebrow="From our families" title={r.title} intro={r.intro} />
        <ul className={`mt-14 grid gap-5 ${cols}`}>
          {r.items.map((q, i) => (
            <li key={q.name + q.quote.slice(0, 16)} className={`flex flex-col rounded-[1.5rem] p-8 shadow-[0_24px_48px_-36px_rgba(40,20,30,0.45)] ${REVIEW_BG[i % 3]}`}>
              <Quote aria-hidden className="size-7 text-[var(--n-plum)] opacity-80" strokeWidth={1.8} />
              <blockquote className="mt-5 flex-1 font-display text-[1.18rem] font-medium leading-[1.4] tracking-[-0.01em] text-ink">
                {q.quote}
              </blockquote>
              <div className="mt-8 flex items-center gap-3">
                <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--n-plum)] font-display text-[0.95rem] font-semibold text-white">{initials(q.name)}</span>
                <p className="leading-tight">
                  <span className="block font-semibold text-ink">{q.name}</span>
                  {q.detail && <span className="mt-1 block text-[0.88rem] text-ink-2">{q.detail}</span>}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── Optional extras, shown only when a practice has them ───────────── */

function Gallery({ t }: { t: Tenant }) {
  const g = t.gallery;
  if (!g) return null;
  return (
    <section id="gallery">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <Head eyebrow={g.eyebrow ?? "Inside our space"} title={g.title} intro={g.intro} />
        <ul className={`mt-14 grid grid-cols-2 gap-4 ${g.items.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {g.items.map((p, i) => (
            <li key={p.src} className={g.items.length === 5 && i === 0 ? "col-span-2 row-span-2" : ""}>
              <figure className="relative h-full overflow-hidden rounded-[1.4rem] bg-line">
                <img src={asset(p.src)} alt={p.alt} loading="lazy" className="aspect-[4/3] size-full object-cover" style={pos(p)} />
                {p.caption && <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3.5 py-1.5 text-[0.85rem] font-semibold text-ink">{p.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Voice({ t }: { t: Tenant }) {
  const v = t.voice;
  if (!v) return null;
  return (
    <section id="voice" className="px-3 sm:px-4">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[var(--n-plum)] px-6 py-20 text-center text-white sm:px-12 lg:py-28">
        <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 size-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
        <Quote aria-hidden className="mx-auto size-9 text-accent" />
        <blockquote className="mx-auto mt-6 max-w-[30ch] font-display text-[clamp(1.6rem,3vw,2.4rem)] font-medium leading-[1.25] tracking-[-0.02em]">{v.quote}</blockquote>
        <p className="mt-8 font-semibold">{v.name}<span className="font-normal text-on-brand-muted">, {v.role}</span></p>
      </div>
    </section>
  );
}

function Values({ t }: { t: Tenant }) {
  const v = t.values;
  if (!v) return null;
  return (
    <section id="values">
      <div className={`py-20 lg:py-24 ${wrap}`}>
        <Head eyebrow="What we value" title={v.title} />
        <ul className="mx-auto mt-10 flex max-w-[52rem] flex-wrap justify-center gap-3">
          {v.items.map((x, i) => (
            <li key={x} className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 font-semibold text-[var(--n-plum)] ${TINTS[i % 3]}`}>
              <Check aria-hidden className="size-4" strokeWidth={2.5} /> {x}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── FAQ: heading beside white answer cards ───────────── */

function Faq({ t }: { t: Tenant }) {
  return (
    <section id="faq">
      <div className={`grid gap-12 py-24 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:py-28 ${wrap}`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>Questions</Eyebrow>
          <h2 className={`mt-4 max-w-[13ch] ${h2}`}>Questions families <span className="text-[var(--n-mauve)]">ask us</span></h2>
          <p className="mt-5 max-w-[40ch] text-[1.08rem] leading-relaxed text-ink-2">
            The things parents most often want to know before they start. If yours is not here, we are happy to talk it through.
          </p>
          {t.contact.phone ? (
            <a href={t.contact.phoneHref} className={`mt-8 ${btn}`}><Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span></a>
          ) : (
            <a href="#start" className={`mt-8 ${btn}`}>{t.primaryAction}</a>
          )}
        </div>
        <div className="grid content-start gap-3">
          {t.faqs.map((f) => (
            <details key={f.q} className="group rounded-[1.25rem] bg-white shadow-[0_18px_40px_-34px_rgba(40,20,30,0.5)]">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 px-6 py-5 font-display text-[1.12rem] font-medium leading-snug tracking-[-0.01em] text-ink">
                {f.q}
                <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--n-tint-1)] text-[var(--n-plum)] transition-[background-color,color,transform] duration-300 group-open:rotate-45 group-open:bg-[var(--n-plum)] group-open:text-white">
                  <Plus className="size-4" strokeWidth={2.4} />
                </span>
              </summary>
              <p className="max-w-[62ch] px-6 pb-6 leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Contact: the closing rounded photo band, with the form ───────────── */

function ContactLines({ t }: { t: Tenant }) {
  const c = t.contact;
  const row = "flex gap-3";
  const ico = "mt-0.5 size-[1.1rem] shrink-0 text-accent";
  return (
    <ul className="grid gap-1.5 text-white/90">
      {c.phone && (
        <li><a href={c.phoneHref} className={`${row} min-h-11 items-center font-semibold hover:text-white hover:underline`}><Phone aria-hidden className={ico} /> <span className="tabular">{c.phone}</span></a></li>
      )}
      {c.email && (
        <li><a href={`mailto:${c.email}`} className={`${row} min-h-11 items-center break-all hover:text-white hover:underline`}><Mail aria-hidden className={ico} /> {c.email}</a></li>
      )}
      {c.address && (
        <li className={`${row} items-start py-2`}><MapPin aria-hidden className={ico} /> <span>{c.address.join(", ")}</span></li>
      )}
      {c.fax && (
        <li className={`${row} items-start py-2`}><Printer aria-hidden className={ico} /> <span>Fax <span className="tabular">{c.fax}</span></span></li>
      )}
    </ul>
  );
}

function Start({ t }: { t: Tenant }) {
  const photo = t.where.photo;
  const [a, b] = twoTone(t.start.title);
  return (
    <section id="start" className="px-5 pb-24 pt-8 sm:px-8 lg:pb-28">
      <div className="on-dark relative isolate mx-auto max-w-[68rem] overflow-hidden rounded-[2rem] bg-[var(--n-plum)] text-white">
        {photo ? (
          <>
            <figure aria-hidden className="absolute inset-0 -z-10">
              <img src={asset(photo.src)} alt="" loading="lazy" className="size-full object-cover" />
            </figure>
            <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--t-deep)_88%,transparent),color-mix(in_oklab,var(--t-deep)_80%,transparent))] lg:bg-[linear-gradient(90deg,color-mix(in_oklab,var(--t-deep)_94%,transparent)_0%,color-mix(in_oklab,var(--t-deep)_72%,transparent)_48%,color-mix(in_oklab,var(--t-deep)_40%,transparent)_100%)]" />
          </>
        ) : (
          <>
            <div aria-hidden className="absolute -left-40 -top-40 -z-10 size-[36rem] rounded-full border border-white/10" />
            <div aria-hidden className="absolute -bottom-56 right-[-10rem] -z-10 size-[44rem] rounded-full border border-white/10" />
          </>
        )}
        <div className="grid items-center gap-12 px-6 py-14 sm:px-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:px-16 lg:py-20">
          <div>
            <p className="text-[0.75rem] font-bold uppercase tracking-[0.2em] text-on-brand-muted">Contact</p>
            <h2 className="mt-4 max-w-[14ch] font-display text-[clamp(2.2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.035em] text-white">
              {a}{a ? " " : ""}<span className="text-accent">{b}</span>
            </h2>
            <p className="mt-5 max-w-[44ch] text-[1.08rem] leading-relaxed text-white/85">{t.start.body}</p>
            <div className="mt-8"><ContactLines t={t} /></div>
          </div>
          <div className="[&_form]:rounded-[1.5rem] [&>div]:rounded-[1.5rem]">
            <CallbackForm t={t} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Footer ───────────── */

function Footer({ t }: { t: Tenant }) {
  const c = t.contact;
  // global h2 rules (display face, tight tracking) sit outside the utility layer, so the label style is set inline
  const label: CSSProperties = { fontFamily: "var(--font-sans)", letterSpacing: "0.2em", lineHeight: 1.4 };
  return (
    <footer className="on-dark rounded-t-[2.5rem] bg-deep text-white">
      <div className={`pb-10 pt-16 lg:pt-20 ${wrap}`}>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(var(--n-cols),minmax(0,1fr))]" style={{ "--n-cols": t.footer.length } as CSSProperties}>
          <div>
            <Logo t={t} onDark />
            <ul className="mt-5 grid gap-1 text-on-deep-muted">
              {c.phone && <li><a href={c.phoneHref} className="inline-flex min-h-11 items-center gap-2.5 font-semibold text-white hover:underline"><Phone aria-hidden className="size-4 text-accent" /> <span className="tabular">{c.phone}</span></a></li>}
              {c.email && <li><a href={`mailto:${c.email}`} className="inline-flex min-h-11 items-center gap-2.5 break-all hover:text-white hover:underline"><Mail aria-hidden className="size-4 shrink-0 text-accent" /> {c.email}</a></li>}
              {c.fax && <li className="inline-flex items-center gap-2.5"><Printer aria-hidden className="size-4 text-accent" /> Fax <span className="tabular">{c.fax}</span></li>}
              {c.address && <li className="flex items-start gap-2.5"><MapPin aria-hidden className="mt-1 size-4 shrink-0 text-accent" /> <span>{c.address.join(", ")}</span></li>}
              {!c.phone && <li><a href="#start" className="inline-flex items-center gap-2.5 hover:text-white hover:underline"><ArrowRight aria-hidden className="size-4 text-accent" /> {t.primaryAction}</a></li>}
            </ul>
          </div>
          {t.footer.map(([h, items]) => (
            <div key={h}>
              <h2 style={label} className="text-[0.75rem] font-bold uppercase text-accent">{h}</h2>
              <ul className="mt-3 grid text-on-deep-muted">
                {items.map((x) => (
                  <li key={x}><a href={anchorFor(t, x)} className="inline-flex min-h-11 items-center transition-colors hover:text-white hover:underline">{x}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/15 pt-7 text-[0.9rem] text-on-deep-muted lg:flex-row">
          <p className="shrink-0">© 2026 {t.copyrightName}. All rights reserved.</p>
          <p className="lg:max-w-[62%] lg:text-right">
            Homepage design preview prepared by Growna for {t.name}.{t.previewNote ? " " + t.previewNote : ""}
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ───────────── Page ───────────── */

export function NestlingPage({ t }: { t: Tenant }) {
  const has = (k: SectionKey) => !t.order || t.order.includes(k);
  return (
    <div style={vars} className="bg-[var(--n-cream)] text-ink">
      <style>{css}</style>
      <Header t={t} />
      <main id="main">
        <Hero t={t} />
        <Where t={t} />
        {has("services") && <Services t={t} />}
        {has("approach") && <Approach t={t} />}
        {has("story") && <Story t={t} />}
        {has("values") && <Values t={t} />}
        {has("gallery") && <Gallery t={t} />}
        <How t={t} />
        {has("voice") && <Voice t={t} />}
        {has("team") && <Team t={t} />}
        {has("reviews") && <Reviews t={t} />}
        <Faq t={t} />
        <Start t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
