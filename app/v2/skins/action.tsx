/* eslint-disable @next/next/no-img-element */
import { B5, wrapCls, EmailText, b5Attr } from "../b5";
import {
  ArrowRight,
  Award,
  Bike,
  Blocks,
  Building2,
  CalendarCheck,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Hand,
  HeartHandshake,
  House,
  Mail,
  MapPin,
  MessageCircle,
  MessageCircleQuestion,
  MonitorSmartphone,
  Palette,
  Phone,
  Printer,
  Quote,
  School,
  ShieldCheck,
  Sparkles,
  Sprout,
  Trees,
  TrendingUp,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import { asset } from "@/tenants";
import type { Tenant } from "@/tenants/types";
import { AreaFinder, CallbackForm, MobileMenu } from "../client";
import { Icon } from "../icons";
import { InsuranceStrip, Logo, Socials, anchorFor, pos } from "../kit";

/*
 * Action skin: a big, friendly provider homepage. Heavy rounded headlines with the key words in a
 * second colour, an arch photo on soft shapes beside a white finder card, programme cards with
 * detail rows, and full-width brand bands with large soft arcs holding white panels.
 */

const wrap = "mx-auto w-full max-w-[84rem] px-5 sm:px-8";
const TINT = "bg-[color-mix(in_oklab,var(--t-soft)_50%,white)]";
const H2XL = "text-[clamp(2.3rem,4.6vw,4.25rem)] font-extrabold leading-[1.02]";
const H2 = "text-[clamp(2.05rem,3.5vw,3.25rem)] font-extrabold leading-[1.05]";
const BTN =
  "group min-h-12 items-center justify-center gap-2 rounded-full px-7 py-2.5 text-center font-display leading-tight text-[1.05rem] font-bold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98]";
const PRIMARY_BASE = `${BTN} bg-accent text-on-accent hover:bg-accent-hover`;
const PRIMARY = `inline-flex ${PRIMARY_BASE}`;
const SOFT = `inline-flex ${BTN} bg-[color-mix(in_oklab,var(--t-ink)_6%,white)] text-ink hover:bg-[color-mix(in_oklab,var(--t-ink)_11%,white)]`;
const GHOST = `inline-flex ${BTN} border-2 border-white/30 text-white hover:border-white`;
const CARD_SHADOW = "shadow-[0_24px_50px_-38px_rgba(12,28,48,0.45)]";

/* ───────── Helpers ───────── */

const STOP = new Set(["to", "at", "for", "of", "and", "the", "a", "an", "in", "with", "on", "by", "your", "our"]);

/** The reference colours the closing words of a heading; pick the last two (three after a small word) */
function splitTitle(title: string): [string, string] {
  const w = title.trim().split(/\s+/);
  if (w.length <= 3) return [w.slice(0, -1).join(" "), w[w.length - 1]];
  let k = STOP.has(w[w.length - 2].toLowerCase()) ? 3 : 2;
  if (k > w.length / 2) k = 1;
  return [w.slice(0, -k).join(" "), w.slice(-k).join(" ")];
}

function TwoTone({ text, dark = false, icon }: { text: string; dark?: boolean; icon?: React.ReactNode }) {
  const [a, b] = splitTitle(text);
  return (
    <>
      {a && `${a} `}
      {icon}
      <span className={dark ? "text-accent" : "text-brand-deep"}>{b}</span>
    </>
  );
}

/** First matching keyword wins; otherwise rotate through the fallbacks */
function pick(text: string, rules: [RegExp, LucideIcon][], i: number, fallback: LucideIcon[]): LucideIcon {
  const s = text.toLowerCase();
  for (const [re, I] of rules) if (re.test(s)) return I;
  return fallback[i % fallback.length];
}

const SERVICE_ICONS: [RegExp, LucideIcon][] = [
  [/assess|evaluat|goal/, ClipboardCheck],
  [/speech|talk|communicat/, MessageCircle],
  [/occupational|\bot\b|motor/, Hand],
  [/play/, Blocks],
  [/parent|family|coach/, Users],
  [/center|clinic/, Building2],
  [/school/, School],
  [/home/, House],
  [/life|skill|toilet|feeding/, Sparkles],
];
const POINT_ICONS: [RegExp, LucideIcon][] = [
  [/safe|secure/, ShieldCheck],
  [/connected|data|update/, MonitorSmartphone],
  [/space|art|craft/, Palette],
  [/move|gym|motor/, Bike],
  [/plan|treatment|assess/, ClipboardCheck],
  [/therapist|heart|care/, HeartHandshake],
  [/parent|partner|family/, Users],
  [/skill|life/, Sparkles],
];
const FAQ_ICONS: [RegExp, LucideIcon][] = [
  [/insurance|cost|pay|coverage/, ShieldCheck],
  [/progress/, Sprout],
  [/hour|waitlist|how long/, Clock],
  [/where|place/, MapPin],
  [/outside|community|outing/, Trees],
  [/watch|observe/, MonitorSmartphone],
  [/speech|occupational/, MessageCircle],
  [/parent|family/, Users],
  [/who |staff|bcba/, Award],
  [/young|age|start/, CalendarCheck],
];
const FALLBACK: LucideIcon[] = [HeartHandshake, Sparkles, Users, MessageCircleQuestion];

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

function CallButton({ t, tone }: { t: Tenant; tone: "light" | "dark" }) {
  if (!t.contact.phone) return null;
  return (
    <a href={t.contact.phoneHref} className={tone === "dark" ? GHOST : SOFT}>
      <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
    </a>
  );
}

function StartButton({ t, className = "" }: { t: Tenant; className?: string }) {
  return (
    <a href="#start" className={`${PRIMARY} ${className}`}>
      {t.primaryAction}
      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </a>
  );
}

/* ───────── Header ───────── */

function TopBar({ t }: { t: Tenant }) {
  return (
    <div className="on-dark bg-deep text-[0.95rem] text-white">
      <div className={`flex min-h-11 items-center justify-between gap-4 ${wrap}`}>
        <p className="hidden truncate text-on-deep-muted sm:block">
          {t.contact.email ? (
            <a href={`mailto:${t.contact.email}`} className="inline-flex items-center gap-2 hover:text-white hover:underline">
              <Mail aria-hidden className="size-4" /> {t.contact.email}
            </a>
          ) : (
            t.where.title
          )}
        </p>
        {t.contact.phone ? (
          <a href={t.contact.phoneHref} className="ml-auto inline-flex min-h-11 items-center gap-2 font-semibold hover:underline">
            <Phone aria-hidden className="size-4 text-accent" /> Call <span className="tabular">{t.contact.phone}</span>
          </a>
        ) : (
          <a href="#start" className="ml-auto inline-flex min-h-11 items-center gap-2 font-semibold hover:underline">
            {t.primaryAction} <ArrowRight aria-hidden className="size-4" />
          </a>
        )}
      </div>
    </div>
  );
}

function Header({ t }: { t: Tenant }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/95 text-ink backdrop-blur-sm">
      <div className={`relative flex h-20 items-center justify-between gap-6 ${wrap}`}>
        <div className="shrink-0">
          <Logo t={t} />
        </div>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {t.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="rounded-full px-4 py-2.5 font-display text-[1.05rem] font-bold text-ink transition-colors hover:bg-soft hover:text-brand-deep">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2.5">
          <a href="#start" className={`${PRIMARY_BASE} hidden whitespace-nowrap sm:inline-flex`}>
            {t.primaryAction}
          </a>
          <MobileMenu t={t} />
        </div>
      </div>
    </header>
  );
}

/* ───────── Hero: heavy headline, finder card, arch photo on soft shapes ───────── */

function Hero({ t }: { t: Tenant }) {
  const bg = t.hero.background;
  const [inA, inB] = t.hero.photos ?? [];
  return (
    <section id="top" className={`relative overflow-hidden border-b border-line/70 ${TINT}`}>
      <div className={`grid gap-y-10 pb-16 pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.74fr)] lg:gap-x-12 lg:gap-y-10 lg:pb-20 lg:pt-16 ${wrap}`}>
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <h1 className="max-w-[14ch] text-[clamp(2.75rem,5.7vw,5.2rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-brand">
            {t.hero.lead}{" "}
            <span className="relative inline-block whitespace-nowrap text-brand-deep">
              {t.hero.highlight}
              <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-[0.1em] left-0 h-[0.2em] w-full text-accent">
                <path d="M4 14 C 80 5, 170 3, 296 8" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </span>
            {t.hero.tail ? ` ${t.hero.tail}` : ""}
          </h1>
          <p className="mt-7 max-w-[46ch] text-[1.15rem] leading-relaxed text-ink-2 lg:text-[1.2rem]">{t.hero.sub}</p>
        </div>

        {/* The arch: a soft tinted arch behind, a brand shape low on the right, the photo standing in front */}
        <div className="relative mx-auto h-[26rem] w-full max-w-[22rem] sm:h-[34rem] sm:max-w-[28rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-full lg:min-h-[40rem] lg:max-w-[31rem]">
          <span aria-hidden className="absolute right-0 top-0 h-[86%] w-[80%] rounded-full bg-[color-mix(in_oklab,var(--t-brand-deep)_16%,white)]" />
          <span aria-hidden className="absolute bottom-[10%] right-[-3%] h-[44%] w-[52%] rounded-full bg-brand-deep" />
          <div data-hero-media className="absolute bottom-0 left-[2%] h-[90%] w-[80%] overflow-hidden rounded-full shadow-[0_40px_70px_-40px_rgba(12,28,48,0.55)]">
            <img
              src={asset(bg.src)}
              alt={bg.alt}
              className="hero-photo absolute inset-0 size-full object-cover"
              style={{ objectPosition: bg.position ?? "center" }}
              fetchPriority="high"
            />
          </div>
          {inA && (
            <div className="absolute left-[-6%] top-[14%] size-28 overflow-hidden rounded-full shadow-xl ring-[6px] ring-white sm:size-36 lg:left-[-9%] lg:size-40">
              <img src={asset(inA.src)} alt={inA.alt} className="hero-photo absolute inset-0 size-full object-cover" style={{ ...pos(inA), animationDelay: "0.15s" }} />
            </div>
          )}
          {inB && (
            <div className="absolute bottom-[3%] right-[2%] size-20 overflow-hidden rounded-full shadow-xl ring-[5px] ring-white sm:size-28">
              <img src={asset(inB.src)} alt={inB.alt} className="hero-photo absolute inset-0 size-full object-cover" style={{ ...pos(inB), animationDelay: "0.3s" }} />
            </div>
          )}
        </div>

        <div className="relative z-10 lg:col-start-1 lg:row-start-2">
          <div className="[--r-card:2rem] [&>div]:shadow-[0_30px_60px_-34px_rgba(12,28,48,0.4)] [&>div]:ring-1 [&>div]:ring-line/70 lg:mr-[-9rem] lg:[&>div]:px-9 lg:[&>div]:py-8">
            <AreaFinder t={t} />
          </div>
          {t.proofs.length > 0 && (
            <ul aria-label={`About ${t.name}`} className="mt-8 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {t.proofs.map((p) => (
                <li key={p.label} className="flex items-center gap-3 font-semibold leading-snug text-ink">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-brand-deep ring-1 ring-line">
                    <Icon name={p.icon} className="size-[1.05rem]" />
                  </span>
                  {p.label}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

/* ───────── Awards: a quiet row of recognitions straight after the hero ───────── */

const BADGE_ICONS: [RegExp, LucideIcon][] = [
  [/inc\.?\s*5000|fast|growing/i, TrendingUp],
  [/best of|favorite|choice/i, Trophy],
  [/accredit|bhcoe|casp|certif/i, ShieldCheck],
];

function Badges({ t }: { t: Tenant }) {
  const b = t.badges;
  if (!b?.length) return null;
  const cols = b.length >= 4 ? "lg:grid-cols-4" : b.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <section aria-labelledby="badges-h" className="bg-white">
      <div className={`pt-14 lg:pt-16 ${wrap}`}>
        <h2 id="badges-h" className="text-center font-display text-[0.95rem] font-extrabold uppercase tracking-[0.16em] text-ink-2">
          Awards and recognition
        </h2>
        <ul className={`mt-6 grid gap-3 sm:grid-cols-2 lg:gap-4 ${cols}`}>
          {b.map((x) => {
            const I = pick(x.name, BADGE_ICONS, 0, [Award]);
            return (
              <li key={x.name} className={`flex items-center gap-4 rounded-[1.5rem] border border-line p-4 lg:p-5 ${TINT}`}>
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-brand-deep ring-1 ring-line">
                  {x.logo ? (
                    <img src={asset(x.logo)} alt="" className="max-h-9 w-auto max-w-10 object-contain" loading="lazy" />
                  ) : (
                    <I aria-hidden className="size-6" strokeWidth={2.1} />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.15rem] font-extrabold leading-tight tracking-[-0.01em] text-brand">{x.name}</span>
                  {x.detail && <span className="mt-1 block text-[0.95rem] leading-snug text-ink-2">{x.detail}</span>}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ───────── Insurance: who they bill, as a logo strip near the contact flow ───────── */

function Insurance({ t }: { t: Tenant }) {
  const ins = t.insurance;
  if (!ins?.items.length) return null;
  return (
    <section id="insurance" aria-labelledby="ins-h" className="bg-white">
      <div className={`py-20 lg:py-24 ${wrap}`}>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
          <div>
            <h2 id="ins-h" className={`max-w-[20ch] ${H2} text-brand`}>
              <TwoTone text={ins.title} />
            </h2>
            {ins.intro && <p className="mt-5 max-w-[60ch] text-[1.15rem] leading-relaxed text-ink-2">{ins.intro}</p>}
          </div>
          <div data-reveal className="flex flex-col gap-3 sm:flex-row">
            <StartButton t={t} />
            <CallButton t={t} tone="light" />
          </div>
        </div>
        <div className={`mt-12 rounded-[2rem] border border-line bg-white py-5 lg:py-7 ${CARD_SHADOW}`}>
          <InsuranceStrip t={t} variant="marquee" />
        </div>
        {ins.note && (
          <p className="mt-6 flex max-w-[78ch] items-start gap-3 text-[1.02rem] leading-relaxed text-ink-2">
            <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-deep" />
            {ins.note}
          </p>
        )}
      </div>
    </section>
  );
}

/* ───────── Services: centred two-tone intro, then programme cards ───────── */

// Spans on a 6-column grid so every row is full: pairs (span 3) first, then threes (span 2)
function serviceSpan(i: number, n: number) {
  if (n === 1) return "lg:col-span-6";
  const pairs = n % 3 === 0 ? 0 : n % 3 === 1 ? 4 : 2;
  return i < Math.min(pairs, n) ? "lg:col-span-3" : "lg:col-span-2";
}

// Where and when are the same for every programme, so they are shown once in the band below
// instead of repeating on each card
function Services({ t }: { t: Tenant }) {
  const items = t.services.items;
  const n = items.length;
  return (
    <section id="services" className="relative z-10">
      {/* The brand band below starts behind the lower part of the cards */}
      <span aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-28 bg-brand lg:h-36" />
      <div className={`pt-20 lg:pt-28 ${wrap}`}>
        <div className="mx-auto max-w-[60rem] text-center">
          <h2 className={`${H2XL} text-brand`}>
            <TwoTone text={t.services.title} />
          </h2>
          <p className="mx-auto mt-6 max-w-[62ch] text-[1.15rem] leading-relaxed text-ink-2">{t.services.intro}</p>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {items.map((s, i) => {
            const I = pick(`${s.id} ${s.short}`, SERVICE_ICONS, i, FALLBACK);
            return (
              <li
                key={s.id}
                className={`flex flex-col rounded-[1.75rem] border border-line bg-white p-5 sm:p-6 ${CARD_SHADOW} ${serviceSpan(i, n)} ${n % 2 === 1 && i === n - 1 ? "sm:col-span-2 lg:col-span-2" : ""}`}
              >
                <figure className="relative aspect-[3/2] overflow-hidden rounded-[1.25rem] bg-soft">
                  <img src={asset(s.photo)} alt={s.alt} className="absolute inset-0 size-full object-cover" loading="lazy" />
                </figure>
                <span className="relative z-10 -mt-8 ml-4 grid size-14 place-items-center rounded-2xl bg-soft text-brand-deep ring-[5px] ring-white">
                  <I aria-hidden className="size-6" strokeWidth={2.2} />
                </span>
                <h3 className="mt-4 text-[1.5rem] font-extrabold leading-tight tracking-[-0.02em] text-brand">{s.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-2">{s.body}</p>
                {i === 0 ? (
                  <StartButton t={t} className="mt-6 w-full" />
                ) : (
                  <a href="#start" className={`${SOFT} mt-6 w-full`}>
                    Ask about {lowerFirst(s.short)}
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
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

/* ───────── The brand band: where we work, with a white panel (reviews or values) ───────── */

function ReviewsPanel({ t }: { t: Tenant }) {
  if (!t.reviews) return null;
  const r = t.reviews;
  const n = r.items.length;
  return (
    <div id="reviews" className="on-light relative isolate mt-16 overflow-hidden rounded-[2rem] bg-white px-5 py-12 text-ink sm:px-10 lg:mt-20 lg:px-16 lg:py-16">
      <span aria-hidden className="absolute -left-28 -top-32 -z-10 size-72 rounded-full bg-[color-mix(in_oklab,var(--t-accent)_70%,white)] lg:size-80" />
      <div className="mx-auto max-w-[44rem] text-center">
        <h2 className={`${H2} text-brand`}>
          <TwoTone text={r.title} />
        </h2>
        {r.intro && <p className="mt-4 text-[1.1rem] text-ink-2">{r.intro}</p>}
      </div>
      <ul className={`mx-auto mt-10 grid max-w-[66rem] gap-4 ${n === 3 ? "lg:grid-cols-2 lg:grid-rows-2" : n % 2 === 0 ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
        {r.items.map((q, i) => (
          <li key={q.name + q.quote.slice(0, 16)} className={`flex flex-col rounded-[1.25rem] border border-line bg-white p-6 lg:p-7 ${n === 3 && i === 0 ? "lg:row-span-2" : ""}`}>
            <Quote aria-hidden className="size-7 text-brand-deep" />
            <blockquote className={`mt-3 flex-1 leading-relaxed text-ink ${n === 3 && i === 0 ? "text-[1.08rem] lg:text-[1.25rem]" : "text-[1.05rem]"}`}>{q.quote}</blockquote>
            <p className="mt-5 flex items-center gap-3">
              <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-soft font-display text-lg font-extrabold text-brand-deep">
                {q.name.charAt(0)}
              </span>
              <span className="leading-tight">
                <span className="block font-bold">{q.name}</span>
                {q.detail && <span className="text-[0.95rem] text-ink-2">{q.detail}</span>}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ValuesPanel({ t, first }: { t: Tenant; first: boolean }) {
  if (!t.values) return null;
  const v = t.values;
  return (
    <div className={`on-light relative isolate overflow-hidden rounded-[2rem] bg-white px-5 py-12 text-ink sm:px-10 lg:px-16 lg:py-16 ${first ? "mt-16 lg:mt-20" : "mt-6"}`}>
      <span aria-hidden className="absolute -left-28 -top-32 -z-10 size-72 rounded-full bg-[color-mix(in_oklab,var(--t-accent)_70%,white)] lg:size-80" />
      <h2 className={`mx-auto max-w-[22ch] text-center ${H2} text-brand`}>
        <TwoTone text={v.title} />
      </h2>
      <ul className={`mt-10 grid gap-4 sm:grid-cols-2 ${v.items.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {v.items.map((x) => (
          <li key={x} className="flex flex-col gap-4 rounded-[1.25rem] border border-line p-6">
            <span className="grid size-11 place-items-center rounded-full bg-soft text-brand-deep">
              <Check aria-hidden className="size-5" strokeWidth={2.6} />
            </span>
            <span className="font-display text-[1.3rem] font-extrabold leading-tight tracking-[-0.015em] text-brand">{x}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function WhereBand({ t }: { t: Tenant }) {
  const w = t.where;
  return (
    <section id="where" className="on-dark relative isolate overflow-hidden bg-brand text-on-brand">
      {/* Large soft arcs rising behind the heading */}
      <span aria-hidden className="absolute left-1/2 top-10 -z-10 size-[110rem] -translate-x-1/2 rounded-full bg-white/[0.045]" />
      <span aria-hidden className="absolute left-1/2 top-40 -z-10 size-[72rem] -translate-x-1/2 rounded-full bg-white/[0.05]" />
      <div className={`pb-20 pt-20 lg:pb-28 lg:pt-28 ${wrap}`}>
        <div className="mx-auto max-w-[56rem] text-center">
          <h2 className={`mx-auto max-w-[20ch] ${H2} text-white`}>
            <TwoTone text={w.title} dark />
          </h2>
          <p className="mx-auto mt-6 max-w-[62ch] text-[1.15rem] leading-relaxed text-on-brand-muted">{w.body}</p>
          {t.settings.length > 0 && (
            <ul aria-label="Where therapy happens" className="mt-9 flex flex-wrap justify-center gap-3">
              {t.settings.map((s) => (
                <li key={s.label} className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-white/10 px-5 font-display font-bold text-white">
                  <Icon name={s.icon} className="size-[1.1rem] text-accent" />
                  {s.label}
                </li>
              ))}
            </ul>
          )}
          <div data-reveal className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <StartButton t={t} />
            <CallButton t={t} tone="dark" />
          </div>
        </div>
        <ReviewsPanel t={t} />
        <ValuesPanel t={t} first={!t.reviews} />
      </div>
    </section>
  );
}

/* ───────── Areas: the "near you" card, list on the left, the office or a photo on the right ───────── */

function Areas({ t }: { t: Tenant }) {
  const w = t.where;
  const many = t.areas.length > 4;
  return (
    <section aria-labelledby="areas-h" className="bg-white">
      <div className={`py-20 lg:py-24 ${wrap}`}>
        <div className={`relative isolate overflow-hidden rounded-[2rem] border border-line bg-white px-5 pb-24 pt-12 sm:px-10 lg:px-16 lg:pb-28 lg:pt-16 ${CARD_SHADOW}`}>
          <span aria-hidden className="absolute -bottom-20 -left-10 -z-10 h-40 w-60 rounded-t-full bg-[color-mix(in_oklab,var(--t-accent)_70%,white)] lg:h-44 lg:w-72" />
          <h2 id="areas-h" className={`mx-auto max-w-[22ch] text-center ${H2} text-brand`}>
            <TwoTone
              text={t.hero.finderTitle}
              icon={
                <span aria-hidden className="mx-1 inline-grid size-[0.95em] translate-y-[0.08em] place-items-center rounded-full bg-soft align-baseline text-brand-deep">
                  <MapPin className="size-[0.55em]" strokeWidth={2.6} />
                </span>
              }
            />
          </h2>
          <div className="mx-auto mt-12 grid max-w-[64rem] gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
            <ul className={`grid content-start gap-2.5 ${many ? "sm:grid-cols-2" : ""}`}>
              {t.areas.map((a) => (
                <li key={a.name}>
                  <a
                    href="#start"
                    className="group flex min-h-12 items-center justify-between gap-3 rounded-xl bg-[color-mix(in_oklab,var(--t-ink)_5%,white)] px-5 py-3 font-display text-[1.08rem] font-bold text-ink transition-colors hover:bg-brand hover:text-on-brand"
                  >
                    <span className="flex items-center gap-2.5">
                      <MapPin aria-hidden className="size-4 text-brand-deep transition-colors group-hover:text-on-brand" />
                      {a.name}
                    </span>
                    <ChevronRight aria-hidden className="size-4 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
            {!many && (
              <>
                {w.extra && <p className="mt-7 max-w-[46ch] text-[1.08rem] leading-relaxed text-ink-2">{w.extra}</p>}
                <div data-reveal className="mt-7">
                  <StartButton t={t} />
                </div>
              </>
            )}
            </div>
            {w.photo ? (
              <figure className="relative min-h-[18rem] overflow-hidden rounded-[1.5rem] bg-soft">
                <img src={asset(w.photo.src)} alt={w.photo.alt} className="absolute inset-0 size-full object-cover" loading="lazy" />
              </figure>
            ) : w.office ? (
              <article className="rounded-[1.5rem] bg-soft p-7 lg:p-8">
                <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand-deep">
                  <Building2 aria-hidden className="size-6" />
                </span>
                <h3 className="mt-5 text-[1.45rem] font-extrabold text-brand">{w.office.label}</h3>
                <address className="mt-2 text-[1.05rem] not-italic leading-relaxed text-ink-2">
                  {w.office.lines.map((l) => (
                    <span key={l} className="tabular block">{l}</span>
                  ))}
                </address>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {t.contact.phone && (
                    <a href={t.contact.phoneHref} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 font-display font-bold text-ink transition-colors hover:bg-brand hover:text-on-brand">
                      <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
                    </a>
                  )}
                  {t.contact.email && (
                    <a href={`mailto:${t.contact.email}`} className={`${t.slug === "westside-behavior" ? "hidden sm:inline-flex" : "inline-flex"} min-h-11 items-center gap-2 ${wrapCls(t.slug)} rounded-full bg-white px-5 font-display font-bold text-ink transition-colors hover:bg-brand hover:text-on-brand`}>
                      <Mail aria-hidden className="size-4 shrink-0" /> <EmailText email={t.contact.email} slug={t.slug} />
                    </a>
                  )}
                </div>
              </article>
            ) : null}
          </div>
          {many && (
            <>
              {w.extra && <p className="mx-auto mt-10 max-w-[60ch] text-center text-[1.08rem] leading-relaxed text-ink-2">{w.extra}</p>}
              <div data-reveal className="mt-8 flex justify-center">
                <StartButton t={t} />
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/* ───────── Approach: centred photo tile, heading, feature cards ───────── */

function Approach({ t }: { t: Tenant }) {
  const a = t.approach;
  const odd = a.points.length % 2 === 1;
  return (
    <section className={TINT}>
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="mx-auto max-w-[54rem] text-center">
          <div className="relative isolate mx-auto w-[16rem] sm:w-[19rem]">
            <span aria-hidden className="absolute -bottom-4 -right-4 -z-10 size-28 rounded-[1.5rem] bg-accent" />
            <div className="rounded-[2rem] bg-accent-soft p-3">
              <figure className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem] bg-soft">
                <img src={asset(a.photo.src)} alt={a.photo.alt} className="absolute inset-0 size-full object-cover" loading="lazy" />
              </figure>
            </div>
          </div>
          <h2 className={`mt-12 ${H2} text-brand`}>
            <TwoTone text={a.title} />
          </h2>
          <p className="mx-auto mt-5 max-w-[62ch] text-[1.15rem] leading-relaxed text-ink-2">{a.body}</p>
        </div>
        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:gap-5">
          {a.points.map(([title, d], i) => {
            const I = pick(title, POINT_ICONS, i, FALLBACK);
            return (
              <li key={title} className={`rounded-[1.5rem] border border-line bg-white p-6 lg:p-8 ${CARD_SHADOW} ${odd && i === a.points.length - 1 ? "md:col-span-2" : ""}`}>
                <span className="grid size-16 place-items-center rounded-2xl bg-soft text-brand-deep">
                  <I aria-hidden className="size-7" strokeWidth={2.1} />
                </span>
                <h3 className="mt-6 text-[1.45rem] font-extrabold tracking-[-0.02em] text-brand">{title}</h3>
                <p className="mt-2.5 max-w-[58ch] leading-relaxed text-ink-2">{d}</p>
              </li>
            );
          })}
        </ul>
        <div data-reveal className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <StartButton t={t} />
          <CallButton t={t} tone="light" />
        </div>
      </div>
    </section>
  );
}

/* ───────── Story: words on the left, the photo in a circle on soft shapes ───────── */

function Story({ t }: { t: Tenant }) {
  if (!t.story) return null;
  const st = t.story;
  return (
    <section id="story" className="bg-white">
      <div className={`grid items-center gap-14 py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20 lg:py-28 ${wrap}`}>
        <div className="order-2 lg:order-1">
          <h2 className={`max-w-[18ch] ${H2} text-brand`}>
            <TwoTone text={st.title} />
          </h2>
          <div className="mt-7 grid max-w-[60ch] gap-5 text-[1.1rem] leading-relaxed text-ink-2">
            {st.paragraphs.map((x) => (
              <p key={x.slice(0, 40)}>{x}</p>
            ))}
          </div>
          {st.signoff && (
            <p className="mt-8">
              <span className="block font-display text-[1.35rem] font-extrabold text-brand">{st.signoff.name}</span>
              <span className="text-ink-2">{st.signoff.role}</span>
            </p>
          )}
          <div data-reveal className="mt-9">
            <StartButton t={t} />
          </div>
        </div>
        <div className="relative order-1 mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[30rem] lg:order-2">
          <span aria-hidden className="absolute -right-[4%] -top-[4%] size-[72%] rounded-full bg-[color-mix(in_oklab,var(--t-brand-deep)_16%,white)]" />
          <span aria-hidden className="absolute bottom-[2%] left-[-2%] size-[30%] rounded-full bg-brand-deep" />
          <figure className="absolute inset-[7%] overflow-hidden rounded-full bg-soft shadow-[0_40px_70px_-40px_rgba(12,28,48,0.55)]">
            <img src={asset(st.photo.src)} alt={st.photo.alt} className="absolute inset-0 size-full object-cover" style={pos(st.photo)} loading="lazy" />
          </figure>
          {st.photo.caption && (
            // A span, not a p: the global p { text-wrap: pretty } would undo whitespace-nowrap
            <span className="absolute bottom-[3%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-2 font-display font-bold text-brand shadow-lg ring-1 ring-line">
              {st.photo.caption}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

/* ───────── Optional: voice and gallery ───────── */

// A contained brand card rather than a lone line on white: the quote tile, the words, a rule and the name
function Voice({ t }: { t: Tenant }) {
  if (!t.voice) return null;
  const v = t.voice;
  const short = v.quote.length < 60;
  return (
    <section className="bg-white">
      <div className={`pb-20 lg:pb-28 ${t.story ? "pt-0" : "pt-20 lg:pt-28"} ${wrap}`}>
        <figure className="on-dark relative isolate overflow-hidden rounded-[2rem] bg-brand px-6 py-12 text-on-brand sm:px-12 lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-14 lg:px-16 lg:py-16">
          <span aria-hidden className="absolute -right-24 -top-40 -z-10 size-[30rem] rounded-full bg-white/[0.05]" />
          <span aria-hidden className="absolute -bottom-48 right-[18%] -z-10 size-[22rem] rounded-full bg-white/[0.04]" />
          <span className="grid size-20 place-items-center rounded-[1.5rem] bg-accent text-on-accent lg:size-28 lg:rounded-[1.75rem]">
            <Quote aria-hidden className="size-9 lg:size-12" strokeWidth={2.2} />
          </span>
          <div className="mt-8 lg:mt-0">
            <blockquote
              className={`font-display font-extrabold tracking-[-0.02em] text-white ${short ? "text-[clamp(2.1rem,4.4vw,3.9rem)] leading-[1.04]" : "max-w-[30ch] text-[clamp(1.6rem,2.7vw,2.4rem)] leading-[1.18]"}`}
            >
              {v.quote}
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-4 text-[1.08rem]">
              <span aria-hidden className="h-1 w-10 shrink-0 rounded-full bg-accent" />
              <span>
                <span className="font-bold text-white">{v.name}</span>
                <span className="text-on-brand-muted">, {v.role}</span>
              </span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}

function Gallery({ t }: { t: Tenant }) {
  if (!t.gallery) return null;
  const g = t.gallery;
  return (
    <section id="gallery" className={TINT}>
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="mx-auto max-w-[52rem] text-center">
          <h2 className={`${H2} text-brand`}>
            <TwoTone text={g.title} />
          </h2>
          <p className="mx-auto mt-5 max-w-[60ch] text-[1.15rem] text-ink-2">{g.intro}</p>
        </div>
        <ul className="mt-12 grid auto-rows-[12rem] grid-cols-2 gap-3 [grid-auto-flow:dense] md:grid-cols-4 lg:auto-rows-[15rem] lg:gap-4">
          {g.items.map((p, i) => (
            <li key={p.src} className={["col-span-2 row-span-2", "", "", "", "", "md:col-span-2", "", ""][i % 8]}>
              <figure className="relative size-full overflow-hidden rounded-[1.5rem] bg-soft">
                <img src={asset(p.src)} alt={p.alt} className="absolute inset-0 size-full object-cover" style={pos(p)} loading="lazy" />
                {p.caption && <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3.5 py-1.5 text-[0.9rem] font-bold text-ink">{p.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── Team: arch-topped portraits; one or two people get wide cards ───────── */

function Team({ t }: { t: Tenant }) {
  if (!t.team) return null;
  const tm = t.team;
  const n = tm.people.length;
  const round = tm.style === "round";
  const wide = n <= 2;
  // batch 5: wide cards keep photo above text until lg; side by side at 768 they clipped name and bio
  const b5 = B5.has(t.slug);
  // Bios only when every person has one, held to the same height on desktop rows, so the cards stay even
  const bios = tm.people.every((p) => p.bio);
  // Columns that leave no ragged row; any short last row is centred by the flex wrap
  const cols = wide ? n : n <= 4 ? n : n === 5 ? 3 : n % 4 === 0 ? 4 : n % 3 === 0 ? 3 : 4;
  const basis = `calc((100% - ${cols - 1} * 1.5rem) / ${cols})`;
  const initials = (name: string) => name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <section id="team" className={t.story ? TINT : "bg-white"}>
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="mx-auto max-w-[52rem] text-center">
          <h2 className={`${H2} text-brand`}>
            <TwoTone text={tm.title} />
          </h2>
          <p className="mx-auto mt-5 max-w-[60ch] text-[1.15rem] leading-relaxed text-ink-2">{tm.intro}</p>
        </div>
        <ul className="mt-14 flex flex-wrap justify-center gap-6 [--b:100%] sm:[--b:calc((100%_-_1.5rem)/2)] lg:[--b:var(--lg-b)]" style={{ ["--lg-b" as string]: basis }}>
          {tm.people.map((p) => (
            <li key={p.name} className="w-full sm:w-[var(--b)]">
              <article className={`flex h-full flex-col rounded-[1.75rem] border border-line bg-white p-5 ${CARD_SHADOW} ${wide ? (b5 ? "lg:flex-row lg:gap-7" : "sm:flex-row sm:gap-7") : ""}`}>
                <figure className={`relative shrink-0 overflow-hidden bg-soft ${round ? "mx-auto aspect-square w-full max-w-[15rem] rounded-full" : "aspect-[4/5] rounded-b-[1.25rem] rounded-t-full"} ${wide ? (b5 ? "lg:w-[13rem]" : "sm:w-[13rem]") : "w-full"}`}>
                  {p.photo ? (
                    <img src={asset(p.photo)} alt={p.alt ?? p.name} className={`absolute inset-0 size-full ${round ? "object-contain" : "object-cover object-top"}`} loading="lazy" />
                  ) : (
                    <span aria-hidden className="absolute inset-0 grid place-items-center bg-brand font-display text-[2.6rem] font-extrabold text-on-brand">{initials(p.name)}</span>
                  )}
                </figure>
                <div className={`px-1 ${wide ? (b5 ? "pt-6 lg:self-center lg:pt-0" : "pt-6 sm:self-center sm:pt-0") : "pt-6"}`}>
                  <h3 className="text-[1.35rem] font-extrabold leading-tight tracking-[-0.015em] text-brand">{p.name}</h3>
                  <p className="mt-1.5 font-semibold text-brand-deep">{p.role}</p>
                  {bios && <p className="mt-3 leading-relaxed text-ink-2 lg:min-h-[6.5em]">{p.bio}</p>}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── How it works: second brand band, deep and white cards ───────── */

function How({ t }: { t: Tenant }) {
  const items = t.steps.items;
  const n = items.length;
  const two = n === 2 || n === 4;
  const dark = (i: number) => (two ? (Math.floor(i / 2) + (i % 2)) % 2 === 0 : i % 2 === 0);
  return (
    <section id="how" className="on-dark relative isolate overflow-hidden bg-brand text-on-brand">
      <span aria-hidden className="absolute -right-[22rem] -top-[14rem] -z-10 size-[62rem] rounded-full bg-white/[0.045]" />
      <span aria-hidden className="absolute -bottom-[30rem] -left-[20rem] -z-10 size-[50rem] rounded-full bg-white/[0.035]" />
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="mx-auto max-w-[52rem] text-center">
          <h2 className={`mx-auto max-w-[20ch] ${H2XL} text-white`}>
            <TwoTone text={t.steps.title} dark />
          </h2>
          <p className="mx-auto mt-6 max-w-[54ch] text-[1.15rem] leading-relaxed text-on-brand-muted">{t.steps.intro}</p>
        </div>
        <ol className={`mt-14 grid gap-5 ${two ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"}`}>
          {items.map((s, i) => {
            const d = dark(i);
            return (
              <li
                key={s.title}
                className={`rounded-[1.75rem] p-7 shadow-[0_30px_60px_-34px_rgba(0,0,0,0.5)] lg:p-9 ${d ? "bg-deep text-white" : "on-light bg-white text-ink"} ${!two && n % 2 === 1 && i === n - 1 ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                <div className={`flex items-center gap-4 border-b pb-6 ${d ? "border-white/12" : "border-line"}`}>
                  <span data-seq-num className={`tabular grid size-14 shrink-0 place-items-center rounded-2xl font-display text-[1.6rem] font-extrabold ${d ? "bg-white/10 text-accent" : "bg-soft text-brand-deep"}`}>
                    {i + 1}
                  </span>
                  <span className={`font-display text-[0.9rem] font-extrabold uppercase tracking-[0.14em] ${d ? "text-on-deep-muted" : "text-ink-2"}`}>
                    Step {i + 1} of {n}
                  </span>
                </div>
                <h3 className={`mt-6 text-[clamp(1.45rem,2.2vw,1.85rem)] font-extrabold tracking-[-0.02em] ${d ? "text-white" : "text-brand"}`}>{s.title}</h3>
                <p className={`mt-3 max-w-[48ch] text-[1.08rem] leading-relaxed ${d ? "text-on-deep-muted" : "text-ink-2"}`}>{s.body}</p>
              </li>
            );
          })}
        </ol>
        <div data-reveal className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <StartButton t={t} />
          <CallButton t={t} tone="dark" />
        </div>
      </div>
    </section>
  );
}

/* ───────── Contact: icon tile and heading on the left, the form card on the right ───────── */

function ContactRows({ t }: { t: Tenant }) {
  const rows: { icon: LucideIcon; label: React.ReactNode; href?: string }[] = [];
  if (t.contact.phone) rows.push({ icon: Phone, label: <span className="tabular">{t.contact.phone}</span>, href: t.contact.phoneHref });
  if (t.contact.email) rows.push({ icon: Mail, label: <EmailText email={t.contact.email} slug={t.slug} />, href: `mailto:${t.contact.email}` });
  if (t.contact.address?.length) rows.push({ icon: MapPin, label: <span className="tabular">{t.contact.address.join(", ")}</span> });
  if (!rows.length) return null;
  return (
    <ul className="mt-9 grid gap-3">
      {rows.map(({ icon: I, label, href }, i) => {
        const inner = (
          <>
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-brand-deep ring-1 ring-line">
              <I aria-hidden className="size-[1.1rem]" />
            </span>
            <span className={`${wrapCls(t.slug)}`}>{label}</span>
          </>
        );
        return (
          <li key={i}>
            {href ? (
              <a href={href} className={`inline-flex items-center gap-3.5 ${B5.has(t.slug) ? "text-[0.98rem] sm:text-[1.08rem]" : "text-[1.08rem]"} font-semibold text-ink hover:text-brand-deep hover:underline`}>{inner}</a>
            ) : (
              <span className="inline-flex items-center gap-3.5 text-[1.08rem] font-semibold text-ink">{inner}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Start({ t }: { t: Tenant }) {
  return (
    <section id="start" className={`border-y border-line/70 ${TINT}`}>
      <div className={`grid items-start gap-12 py-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20 lg:py-28 ${wrap}`}>
        <div className="lg:sticky lg:top-28">
          <div className="relative isolate inline-block">
            <span aria-hidden className="absolute -left-4 -top-4 -z-10 size-14 rounded-full bg-[color-mix(in_oklab,var(--t-accent)_75%,white)]" />
            <span className="grid size-20 place-items-center rounded-[1.25rem] bg-brand text-on-brand">
              <HeartHandshake aria-hidden className="size-9" />
            </span>
          </div>
          <h2 className={`mt-8 max-w-[16ch] ${H2} text-brand`}>
            <TwoTone text={t.start.title} />
          </h2>
          <p className="mt-5 max-w-[46ch] text-[1.15rem] leading-relaxed text-ink-2">{t.start.body}</p>
          <ContactRows t={t} />
        </div>
        <div className="[--r-card:1.75rem] [--r-field:0.875rem] [&>*]:shadow-[0_30px_60px_-40px_rgba(12,28,48,0.45)] [&>*]:ring-1 [&>*]:ring-line lg:[&>*]:p-10">
          <CallbackForm t={t} />
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ: heading on the left, question cards with icons on the right ───────── */

function Faq({ t }: { t: Tenant }) {
  return (
    <section id="faq" className="bg-white">
      <div className={`grid gap-12 py-20 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16 lg:py-28 ${wrap}`}>
        <div className="self-start lg:sticky lg:top-28">
          <h2 className={`max-w-[12ch] ${H2} text-brand`}>
            Questions <span className="text-brand-deep">families ask</span>
          </h2>
          <div className="mt-7 flex flex-wrap gap-3">
            {t.contact.phone ? <CallButton t={t} tone="light" /> : <a href="#start" className={SOFT}>{t.primaryAction}</a>}
          </div>
        </div>
        <div className="grid gap-3.5">
          {t.faqs.map((f, i) => {
            const I = pick(f.q, FAQ_ICONS, i, FALLBACK);
            return (
              <details key={f.q} className={`group rounded-[1.5rem] border border-line bg-white px-5 sm:px-7 ${CARD_SHADOW}`}>
                <summary className="flex min-h-[4.75rem] cursor-pointer list-none items-center gap-4 py-5">
                  <span className="hidden size-11 shrink-0 place-items-center rounded-xl bg-soft text-brand-deep sm:grid">
                    <I aria-hidden className="size-5" />
                  </span>
                  <span className="flex-1 font-display text-[1.2rem] font-extrabold leading-snug tracking-[-0.01em] text-brand transition-colors group-hover:text-brand-deep">{f.q}</span>
                  <span aria-hidden className="faq-icon grid size-9 shrink-0 place-items-center rounded-full bg-soft text-brand-deep">
                    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                      <path d="M8 3v10M3 8h10" />
                    </svg>
                  </span>
                </summary>
                <p className="max-w-[62ch] pb-6 text-[1.06rem] leading-relaxed text-ink-2 sm:pl-[3.75rem]">{f.a}</p>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────── Footer: a brand panel on the deep colour, then the columns ───────── */

const FOOT_COLS: Record<number, string> = { 1: "lg:grid-cols-2", 2: "lg:grid-cols-3", 3: "lg:grid-cols-4", 4: "lg:grid-cols-5" };

function Footer({ t }: { t: Tenant }) {
  return (
    <footer data-b5={b5Attr(t.slug)} className="on-dark bg-deep text-white">
      <div className={`pt-10 ${wrap}`}>
        <div className="relative isolate flex flex-col gap-6 overflow-hidden rounded-[2rem] bg-brand px-6 py-9 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14">
          <span aria-hidden className="absolute -right-16 -top-32 -z-10 size-80 rounded-full bg-white/[0.06]" />
          <p className="font-display text-[clamp(1.6rem,2.4vw,2.1rem)] font-extrabold leading-tight tracking-[-0.02em]">
            Talk to the <span className="text-accent">{t.name}</span> team
          </p>
          <div className={`flex flex-col gap-3 sm:flex-row${B5.has(t.slug) ? " lg:shrink-0 [&>a]:whitespace-nowrap" : ""}`}>
            <StartButton t={t} />
            <CallButton t={t} tone="dark" />
          </div>
        </div>
      </div>
      <div className={`py-16 ${wrap}`}>
        <div className={`grid gap-12 sm:grid-cols-2 ${FOOT_COLS[t.footer.length] ?? "lg:grid-cols-4"}`}>
          <div>
            <Logo t={t} onDark />
            <p className="mt-5 max-w-[30ch] text-on-deep-muted">{t.where.title}</p>
            <ul className="mt-5 grid gap-2.5 text-on-deep-muted">
              {t.contact.phone && (
                <li><a href={t.contact.phoneHref} className="inline-flex items-center gap-2.5 hover:text-white hover:underline"><Phone aria-hidden className="size-4 text-accent" /> <span className="tabular">{t.contact.phone}</span></a></li>
              )}
              {t.contact.fax && (
                <li className="inline-flex items-center gap-2.5"><Printer aria-hidden className="size-4 text-accent" /> Fax <span className="tabular">{t.contact.fax}</span></li>
              )}
              {t.contact.email && (
                <li><a href={`mailto:${t.contact.email}`} className={`inline-flex items-center gap-2.5 ${wrapCls(t.slug)} hover:text-white hover:underline`}><Mail aria-hidden className="size-4 shrink-0 text-accent" /> <EmailText email={t.contact.email} slug={t.slug} /></a></li>
              )}
              {t.contact.address?.length ? (
                <li className="inline-flex items-start gap-2.5"><MapPin aria-hidden className="mt-1 size-4 shrink-0 text-accent" /> <span className="tabular">{t.contact.address.join(", ")}</span></li>
              ) : null}
            </ul>
            <Socials t={t} tone="dark" className="mt-7" />
          </div>
          {t.footer.map(([h, items]) => (
            <div key={h}>
              <h2 className="font-display text-[0.88rem] font-extrabold uppercase tracking-[0.14em] text-on-deep-muted">{h}</h2>
              <ul className="mt-5 grid gap-2.5">
                {items.map((x) => (
                  <li key={x}>
                    <a href={anchorFor(t, x)} className="font-semibold text-white/90 hover:text-white hover:underline">{x}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/12 pt-7 text-[0.92rem] text-on-deep-muted sm:flex-row">
          <p>© 2026 {t.copyrightName}. All rights reserved.</p>
          <p className="sm:max-w-[60%] sm:text-right">
            Homepage design preview prepared by Growna for {t.name}.{t.previewNote ? " " + t.previewNote : ""}
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ───────── Page ───────── */

export function ActionPageV2({ t }: { t: Tenant }) {
  return (
    <div className="[--r-btn:9999px] [--r-chip:9999px] [--r-card:1.75rem] [--r-field:0.875rem] [--r-icon:9999px] [&_h1]:tracking-[-0.03em] [&_h2]:tracking-[-0.025em]">
      <TopBar t={t} />
      <Header t={t} />
      <main id="main" data-b5={b5Attr(t.slug)}>
        <Hero t={t} />
        <Badges t={t} />
        <Services t={t} />
        <WhereBand t={t} />
        <Areas t={t} />
        <Gallery t={t} />
        <Approach t={t} />
        <Story t={t} />
        <Voice t={t} />
        <Team t={t} />
        <How t={t} />
        <Insurance t={t} />
        <Start t={t} />
        <Faq t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
