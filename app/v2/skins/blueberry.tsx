/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Award, Check, HeartHandshake, Mail, MapPin, MessagesSquare, Phone, Plus, Printer, Quote, ShieldCheck, Smile, Sparkles, Users, Utensils } from "lucide-react";
import { asset } from "@/tenants";
import type { Photo, SectionKey, Tenant } from "@/tenants/types";
import { AreaFinder, CallbackForm, MobileMenu } from "../client";
import { Icon } from "../icons";
import { InsuranceStrip, Logo, Socials, anchorFor, pos } from "../kit";
import { B5, wrapCls, EmailText, b5Attr } from "../b5";

/**
 * Blueberry skin: a crisp white consumer-health page. Deep navy type, solid navy rounded-rectangle
 * buttons, a hero photo inside an organic blob on a pale blob, centred section headlines, pastel
 * chips and cards, a pale band holding a white "how it works" card, and a navy band with soft blobs.
 */

const wrap = "mx-auto w-full max-w-[80rem] px-5 sm:px-8";
const h2 = "font-bold text-ink text-[clamp(2.1rem,3.6vw,3.25rem)] leading-[1.08]";
const sub = "text-[1.08rem] leading-relaxed text-ink-2";
const btn =
  "group inline-flex min-h-14 items-center justify-center gap-2 rounded-[var(--r-btn)] bg-brand px-8 font-display text-[1.08rem] font-semibold text-on-brand transition-[background-color,transform] duration-200 hover:bg-[color-mix(in_oklab,var(--t-brand)_82%,black)] active:scale-[0.98]";

// Pastel tints, all mixed from the tenant's own colours, cycled across chips and cards
const TINTS = [
  "bg-soft",
  "bg-accent-soft",
  "bg-[color-mix(in_oklab,var(--t-brand-deep)_11%,white)]",
  "bg-[color-mix(in_oklab,var(--t-accent)_26%,white)]",
];
const POINT_ICONS = [Sparkles, HeartHandshake, Users, Award, ShieldCheck, Smile];

// Organic outlines (0 to 100 box): the photo frame and the pale blob behind it
const PHOTO_BLOB =
  "M0.07,0.17 C0.2,0.09 0.52,0.03 0.8,0.02 C0.94,0.02 0.99,0.1 0.99,0.24 C0.99,0.37 0.94,0.45 0.96,0.58 C0.99,0.72 0.98,0.86 0.87,0.92 C0.71,0.99 0.4,0.99 0.17,0.97 C0.05,0.96 0.01,0.88 0.01,0.74 C0.01,0.6 0.06,0.52 0.03,0.4 C0.0,0.29 0.0,0.21 0.07,0.17 Z";
const BACK_BLOB =
  "M20,12 C36,5 62,1 80,2 C94,3 100,12 98,24 C96,33 90,37 93,46 C97,56 99,66 93,75 C86,84 70,88 52,92 C34,96 14,99 6,91 C-1,84 3,71 5,61 C7,51 1,44 2,34 C3,24 8,17 20,12 Z";
const CORNER_BLOB =
  "M30,4 C46,-2 60,8 70,4 C84,-1 99,10 97,28 C95,42 86,48 90,62 C94,78 84,96 64,97 C46,98 40,88 26,90 C10,92 -1,78 2,60 C4,48 12,44 9,32 C6,18 16,9 30,4 Z";

const tint = (pct: number, v = "--t-brand") => ({ fill: `color-mix(in oklab, var(${v}) ${pct}%, white)` });

/** The last word of a heading in the brighter brand blue, as the reference colours one word */
function LastWord({ text }: { text: string }) {
  const i = text.lastIndexOf(" ");
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)} <span className="text-brand-deep">{text.slice(i + 1)}</span>
    </>
  );
}

function Header({ t }: { t: Tenant }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/95 text-ink backdrop-blur-sm">
      <div className={`relative flex h-[5.25rem] items-center justify-between gap-6 ${wrap}`}>
        <Logo t={t} />
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {t.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="rounded-[var(--r-btn)] px-3.5 py-2.5 font-medium transition-colors hover:text-brand-deep">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2.5">
          {t.contact.phone && (
            <a
              href={t.contact.phoneHref}
              className="hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-[var(--r-btn)] border-[1.5px] border-brand-deep px-4 font-semibold text-brand-deep transition-colors hover:bg-soft md:inline-flex"
            >
              <Phone aria-hidden className="size-4" />
              <span className="tabular">{t.contact.phone}</span>
            </a>
          )}
          <a
            href="#start"
            className="hidden min-h-11 items-center whitespace-nowrap rounded-[var(--r-btn)] bg-brand px-5 font-semibold text-on-brand transition-colors hover:bg-[color-mix(in_oklab,var(--t-brand)_82%,black)] sm:inline-flex"
          >
            {t.primaryAction}
          </a>
          <MobileMenu t={t} />
        </div>
      </div>
    </header>
  );
}

function Hero({ t }: { t: Tenant }) {
  const bg = t.hero.background;
  const inset = t.hero.photos?.[0];
  return (
    <section id="top" className="relative overflow-hidden bg-white">
      <div className={`grid items-center gap-14 pb-12 pt-10 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] lg:gap-8 lg:pb-16 lg:pt-20 ${wrap}`}>
        <div>
          <h1 className="max-w-[44rem] text-[clamp(2.6rem,4.5vw,4.15rem)] font-bold leading-[1.04] text-ink">
            {t.hero.lead} <span className="whitespace-nowrap text-brand-deep">{t.hero.highlight}</span>
            {t.hero.tail ? ` ${t.hero.tail}` : ""}
          </h1>
          <p className="mt-6 max-w-[42ch] text-[1.2rem] leading-relaxed text-ink">{t.hero.sub}</p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
            <a href="#start" className={`${btn} sm:min-w-[19rem]`}>
              {t.primaryAction}
              <ArrowRight aria-hidden className="size-[1.1rem] transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            {t.contact.phone && (
              <a href={t.contact.phoneHref} className="inline-flex min-h-11 items-center justify-center gap-2 font-semibold text-brand-deep underline decoration-brand-deep/30 hover:decoration-brand-deep">
                <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
              </a>
            )}
          </div>
        </div>

        <div>
          <div className="relative mx-auto aspect-[1/0.9] w-full max-w-[36rem] lg:max-w-none">
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute -right-[3%] -top-[5%] h-[94%] w-[90%]">
              <path d={BACK_BLOB} style={tint(15, "--t-brand-deep")} />
            </svg>
            <figure data-hero-media className="absolute bottom-[3%] left-[2%] right-[7%] top-[9%]">
              <div className="absolute inset-0 overflow-hidden" style={{ clipPath: "url(#bb-photo)" }}>
                <img
                  src={asset(bg.src)}
                  alt={bg.alt}
                  className="hero-photo absolute inset-0 size-full object-cover"
                  style={{ objectPosition: bg.position ?? "center" }}
                  fetchPriority="high"
                />
              </div>
            </figure>
            {inset && (
              <div className="absolute -left-[2%] top-[1%] hidden aspect-square w-[27%] -rotate-[5deg] overflow-hidden rounded-[1.75rem] border-[5px] border-white shadow-[0_18px_40px_-18px_rgba(10,25,55,0.5)] sm:block">
                <img src={asset(inset.src)} alt={inset.alt} className="hero-photo absolute inset-0 size-full object-cover" style={pos(inset)} />
              </div>
            )}
            {t.settings.length > 0 && (
              <div className="absolute -bottom-[5%] right-0 hidden w-[min(17.5rem,60%)] sm:block rounded-[1.25rem] bg-white p-4 shadow-[0_24px_50px_-22px_rgba(10,25,55,0.45)] ring-1 ring-line/60 sm:p-5">
                <ul className="grid gap-2.5">
                  {t.settings.map((s, i) => (
                    <li key={s.label} className="flex items-center gap-3 font-display font-semibold leading-tight text-ink">
                      <span className={`grid size-9 shrink-0 place-items-center rounded-full ${TINTS[i % TINTS.length]}`}>
                        <Icon name={s.icon} className="size-[1.1rem] text-brand-deep" />
                      </span>
                      {s.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={`pb-6 ${wrap}`}>
        <div className="mx-auto max-w-[62rem]">
          <AreaFinder t={t} />
        </div>
      </div>

      {/* Organic outline for the hero photo, in the photo's own box */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <defs>
          <clipPath id="bb-photo" clipPathUnits="objectBoundingBox">
            <path d={PHOTO_BLOB} />
          </clipPath>
        </defs>
      </svg>
    </section>
  );
}

/* The reference's strip of pastel badge cards, filled with the practice's own facts */
function Proofs({ t }: { t: Tenant }) {
  if (!t.proofs.length) return null;
  const n = t.proofs.length;
  return (
    <section aria-label={`Why families choose ${t.name}`} className="bg-white">
      <ul data-whole className={`grid gap-4 pb-6 pt-10 sm:grid-cols-2 ${n === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"} ${wrap}`}>
        {t.proofs.map((p, i) => (
          <li key={p.label} className={`flex min-h-[5.5rem] items-center gap-4 rounded-[1.25rem] px-5 py-4 ${TINTS[i % TINTS.length]}`}>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white ring-2 ring-brand-deep/15">
              <Icon name={p.icon} className="size-5 text-brand-deep" />
            </span>
            <span className="font-display text-[1.02rem] font-medium leading-snug text-ink">{p.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* Centred headline, then a photo beside a list of icon, bold line and description */
function Approach({ t }: { t: Tenant }) {
  const a = t.approach;
  return (
    <section className="bg-white">
      <div className={`py-20 lg:py-24 ${wrap}`}>
        <div className="mx-auto max-w-[52rem] text-center">
          <h2 className={`mx-auto max-w-[22ch] ${h2}`}>{a.title}</h2>
          <p className={`mx-auto mt-5 max-w-[64ch] ${sub}`}>{a.body}</p>
        </div>
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <figure className="overflow-hidden rounded-[1.5rem]">
            <img src={asset(a.photo.src)} alt={a.photo.alt} className="aspect-[1.05/1] w-full object-cover" style={{ objectPosition: "45% center" }} loading="lazy" />
          </figure>
          <ul className="grid gap-8">
            {a.points.map(([title, d], i) => {
              const I = POINT_ICONS[i % POINT_ICONS.length];
              return (
                <li key={title}>
                  <h3 className="flex items-center gap-3 text-[clamp(1.3rem,1.9vw,1.6rem)] font-bold text-ink">
                    <span className={`grid h-8 w-11 shrink-0 place-items-center rounded-full ${TINTS[(i + 1) % TINTS.length]}`}>
                      <I aria-hidden className="size-[1.05rem] text-brand-deep" strokeWidth={2.2} />
                    </span>
                    {title}
                  </h3>
                  <p className="mt-2.5 max-w-[58ch] text-[1.05rem] leading-relaxed text-ink-2">{d}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* Pale rounded cards, each led by a tall photo inside the card's padding, as the reference's family cards */
function Services({ t }: { t: Tenant }) {
  const s = t.services;
  const n = s.items.length;
  return (
    <section id="services" className="bg-white">
      <div className={`py-20 lg:py-24 ${wrap}`}>
        <div className="mx-auto max-w-[52rem] text-center">
          <h2 className={`mx-auto max-w-[22ch] ${h2}`}>{s.title}</h2>
          <p className={`mx-auto mt-5 max-w-[62ch] ${sub}`}>{s.intro}</p>
        </div>
        <ul className={`mt-14 grid gap-5 sm:grid-cols-2 lg:gap-6 ${n % 3 === 0 || n > 4 ? "lg:grid-cols-3" : n === 4 ? "lg:grid-cols-4" : "lg:grid-cols-2"}${B5.has(t.slug) && n === 3 ? " md:grid-cols-3" : ""}`}>
          {s.items.map((x, i) => (
            <li key={x.id} className={`flex flex-col rounded-[2rem] p-3 pb-7 ${i % 2 ? "bg-[color-mix(in_oklab,var(--t-accent)_14%,white)]" : "bg-soft"}`}>
              <figure className="relative aspect-[4/4.6] overflow-hidden rounded-[1.5rem] bg-white">
                <img src={asset(x.photo)} alt={x.alt} className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]" loading="lazy" />
              </figure>
              <div className="px-3 pt-6 sm:px-4">
                <h3 className="text-[1.4rem] font-semibold leading-tight text-ink">{x.title}</h3>
                <p className="mt-3 text-[1.02rem] leading-relaxed text-ink-2">{x.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <div data-reveal className="mt-12 flex justify-center">
          <a href="#start" className={btn}>
            {t.primaryAction}
            <ArrowRight aria-hidden className="size-[1.1rem] transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* Family reviews, only when the practice publishes them */
function Reviews({ t }: { t: Tenant }) {
  if (!t.reviews?.items.length) return null;
  const r = t.reviews;
  const n = r.items.length;
  return (
    <section id="reviews" className="bg-white">
      <div className={`py-20 lg:py-24 ${wrap}`}>
        <div className="mx-auto max-w-[52rem] text-center">
          <h2 className={`mx-auto max-w-[22ch] ${h2}`}>{r.title}</h2>
          {r.intro && <p className={`mx-auto mt-5 max-w-[60ch] ${sub}`}>{r.intro}</p>}
        </div>
        <ul className={`mt-14 grid gap-6 ${n >= 3 ? "lg:grid-cols-3" : n === 2 ? "md:grid-cols-2" : "mx-auto max-w-[40rem]"}`}>
          {r.items.map((q) => (
            <li key={q.name + q.quote.slice(0, 16)} className="flex flex-col items-center rounded-[2.25rem] bg-soft px-8 pb-9 pt-8 text-center">
              <span aria-hidden className="grid size-20 place-items-center rounded-full bg-brand font-display text-[1.6rem] font-bold text-on-brand ring-[6px] ring-white">
                {q.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
              </span>
              <p className="mt-5 font-display text-[1.45rem] font-semibold text-ink">{q.name}</p>
              {q.detail && <p className="text-ink-2">{q.detail}</p>}
              <blockquote className="mt-4 text-[1.05rem] leading-relaxed text-ink">{q.quote}</blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* A pale band holding one white card: a short conversation on the left, the steps strung down a navy line on the right */
function How({ t }: { t: Tenant }) {
  const s = t.steps;
  return (
    <section id="how" className="bg-[color-mix(in_oklab,var(--t-brand-deep)_11%,white)]">
      <div className={`py-8 lg:py-10 ${wrap}`}>
        <div className="rounded-[2.5rem] bg-white px-5 py-14 sm:px-10 lg:px-16 lg:py-16">
          <h2 className={`text-center ${h2}`}>
            <LastWord text={s.title} />
          </h2>
          <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
            <div className="relative px-2 py-6 sm:px-6">
              <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
                <path d={BACK_BLOB} style={tint(100, "--t-soft")} />
              </svg>
              <div className="relative grid gap-4 py-4">
                <p className="max-w-[24rem] rounded-[1.25rem] rounded-tl-md bg-white p-5 text-[1.05rem] leading-relaxed text-ink shadow-[0_12px_30px_-18px_rgba(10,25,55,0.4)]">
                  {s.intro}
                </p>
                {t.settings.length > 0 && (
                  <ul className="on-dark ml-auto grid w-fit max-w-[20rem] gap-2.5 rounded-[1.25rem] rounded-br-md bg-brand p-5 text-on-brand shadow-[0_12px_30px_-18px_rgba(10,25,55,0.5)]">
                    {t.settings.map((x) => (
                      <li key={x.label} className="flex items-center gap-2.5 font-semibold">
                        <Icon name={x.icon} className="size-[1.1rem] text-accent" />
                        {x.label}
                      </li>
                    ))}
                  </ul>
                )}
                {t.contact.phone && (
                  <a
                    href={t.contact.phoneHref}
                    className="inline-flex min-h-12 w-fit items-center gap-2.5 rounded-[1.25rem] rounded-tl-md bg-white px-5 font-semibold text-brand-deep shadow-[0_12px_30px_-18px_rgba(10,25,55,0.4)] transition-colors hover:bg-soft"
                  >
                    <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
                  </a>
                )}
              </div>
            </div>

            <div>
              <ol>
                {s.items.map((x, i) => (
                  <li key={x.title} className="relative flex gap-5 pb-10 last:pb-0">
                    {i < s.items.length - 1 && <span aria-hidden data-seq-line="y" className="absolute bottom-0 left-6 top-12 w-[3px] -translate-x-1/2 bg-brand" />}
                    <span data-seq-num className="tabular grid size-12 shrink-0 place-items-center rounded-full bg-brand font-display text-[1.05rem] font-bold text-on-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="pt-1.5">
                      <h3 className="text-[1.2rem] font-bold leading-snug text-ink">{x.title}</h3>
                      <p className="mt-1.5 max-w-[52ch] text-[1.03rem] leading-relaxed text-ink-2">{x.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <a data-reveal href="#start" className={`${btn} mt-10 w-full`}>
                {t.primaryAction}
                <ArrowRight aria-hidden className="size-[1.1rem] transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Centred headline over columns of pastel chips, as the reference's "what we treat" */
function Where({ t }: { t: Tenant }) {
  const w = t.where;
  const chip = "inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-[0.98rem] text-ink";
  return (
    <section id="where" className="bg-white">
      <div className={`py-20 lg:py-24 ${wrap}`}>
        <div className="mx-auto max-w-[52rem] text-center">
          <h2 className={`mx-auto max-w-[22ch] ${h2}`}>
            <LastWord text={w.title} />
          </h2>
          <p className={`mx-auto mt-5 max-w-[62ch] ${sub}`}>{w.body}</p>
        </div>
        <div className="mt-14 grid gap-12 md:grid-cols-2 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="text-[1.3rem] font-bold text-ink">Areas we serve</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {t.areas.map((a, i) => (
                <li key={a.name} className={`${chip} ${TINTS[i % TINTS.length]}`}>
                  <MapPin aria-hidden className="size-3.5 text-brand-deep" />
                  {a.name}
                </li>
              ))}
            </ul>
          </div>
          {t.settings.length > 0 && (
            <div>
              <h3 className="text-[1.3rem] font-bold text-ink">Where therapy happens</h3>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {t.settings.map((s, i) => (
                  <li key={s.label} className={`${chip} ${TINTS[(i + 2) % TINTS.length]}`}>
                    <Icon name={s.icon} className="size-4 text-brand-deep" />
                    {s.label}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {w.office && (
            <div>
              <h3 className="text-[1.3rem] font-bold text-ink">{w.office.label}</h3>
              <address className="mt-4 not-italic leading-relaxed text-ink-2">
                {w.office.lines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
              {t.contact.phone && (
                <a href={t.contact.phoneHref} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-deep underline decoration-brand-deep/30 hover:decoration-brand-deep">
                  <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
                </a>
              )}
            </div>
          )}
        </div>
        {w.extra && <p className="mx-auto mt-14 max-w-[58ch] text-center font-display text-[1.2rem] font-medium leading-relaxed text-ink-2">{w.extra}</p>}
      </div>
    </section>
  );
}

/* Icon per value, matched on its words so "Communication" gets a speech icon and so on */
function valueIcon(label: string, i: number) {
  const l = label.toLowerCase();
  if (l.includes("communic")) return MessagesSquare;
  if (l.includes("social") || l.includes("friend")) return Users;
  if (l.includes("behavior")) return Smile;
  if (l.includes("functional") || l.includes("daily")) return Utensils;
  return POINT_ICONS[i % POINT_ICONS.length];
}
const VALUE_COLS: Record<number, string> = { 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5", 6: "lg:grid-cols-3" };

/*
 * The reference's navy band with soft blobs in two corners. Values written as "Label: detail; detail"
 * become white cards with their details listed; plain values become numbered typographic tiles.
 */
function Values({ t }: { t: Tenant }) {
  if (!t.values) return null;
  const items = t.values.items.map((v) => {
    const i = v.indexOf(":");
    return i < 0 ? { label: v, details: [] as string[] } : { label: v.slice(0, i).trim(), details: v.slice(i + 1).split(";").map((d) => d.trim()).filter(Boolean) };
  });
  const detailed = items.every((x) => x.details.length > 0);
  const n = items.length;
  return (
    <section id="values" className="bg-white">
      <div className={`py-8 lg:py-10 ${wrap}`}>
        <div className="on-dark relative isolate overflow-hidden rounded-[2.5rem] bg-brand px-5 py-16 text-on-brand sm:px-10 lg:rounded-[3.5rem] lg:px-14 lg:py-20">
          <svg aria-hidden viewBox="0 0 100 100" className="absolute -right-10 -top-14 -z-10 w-[clamp(9rem,20vw,16rem)]">
            <path d={CORNER_BLOB} style={tint(55, "--t-brand-deep")} opacity="0.4" />
          </svg>
          <svg aria-hidden viewBox="0 0 100 100" className="absolute -bottom-12 -left-10 -z-10 w-[clamp(8rem,15vw,12rem)] rotate-[30deg]">
            <path d={CORNER_BLOB} style={tint(55, "--t-brand-deep")} opacity="0.4" />
          </svg>
          <h2 className="mx-auto max-w-[22ch] text-center text-[clamp(2.1rem,4vw,3.5rem)] font-bold leading-[1.06] text-on-brand">{t.values.title}</h2>
          {detailed ? (
            <ul className={`mt-12 grid gap-4 sm:grid-cols-2 lg:gap-5 ${VALUE_COLS[n] ?? "lg:grid-cols-4"}`}>
              {items.map((v, i) => {
                const I = valueIcon(v.label, i);
                return (
                  <li key={v.label} className="rounded-[1.75rem] bg-white p-6 text-ink lg:p-7">
                    <span className={`grid size-12 place-items-center rounded-full ${TINTS[i % TINTS.length]}`}>
                      <I aria-hidden className="size-[1.3rem] text-brand-deep" strokeWidth={2} />
                    </span>
                    <h3 className="mt-5 text-[1.4rem] font-bold text-ink">{v.label}</h3>
                    <ul className="mt-3.5 grid gap-2.5">
                      {v.details.map((d) => (
                        <li key={d} className="flex gap-2.5 text-[1.02rem] leading-snug text-ink-2">
                          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-deep" strokeWidth={2.6} />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul className={`mx-auto mt-12 grid max-w-[68rem] grid-cols-2 gap-3 sm:gap-4 ${VALUE_COLS[n] ?? "lg:grid-cols-4"}`}>
              {items.map((v, i) => (
                <li
                  key={v.label}
                  className={`flex min-h-[9.5rem] flex-col justify-between gap-6 rounded-[1.5rem] bg-white/[0.08] p-5 ring-1 ring-white/20 sm:p-6 ${n % 2 && i === n - 1 ? "col-span-2 lg:col-span-1" : ""}`}
                >
                  <span className="tabular font-display text-[0.95rem] font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.15] text-on-brand">{v.label}</span>
                </li>
              ))}
            </ul>
          )}
          <div data-reveal className="mt-12 flex justify-center">
            <a
              href="#start"
              className="group inline-flex min-h-14 min-w-[16rem] items-center justify-center gap-2 rounded-[var(--r-btn)] bg-white px-8 font-display text-[1.08rem] font-semibold text-brand-deep transition-colors hover:bg-soft"
            >
              {t.primaryAction}
              <ArrowRight aria-hidden className="size-[1.1rem] transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Insurers the practice names on its own site, in a soft card with their note on other plans */
function Insurance({ t }: { t: Tenant }) {
  const ins = t.insurance;
  if (!ins?.items.length) return null;
  return (
    <section id="insurance" className="bg-white">
      <div className={`py-20 lg:py-24 ${wrap}`}>
        <div className="mx-auto max-w-[52rem] text-center">
          <h2 className={`mx-auto max-w-[24ch] ${h2}`}>
            <LastWord text={ins.title} />
          </h2>
          {ins.intro && <p className={`mx-auto mt-5 max-w-[62ch] ${sub}`}>{ins.intro}</p>}
        </div>
        <div className="mt-12 rounded-[2rem] border border-line bg-white py-6 shadow-[0_24px_50px_-34px_rgba(10,25,55,0.45)] lg:py-8">
          <InsuranceStrip t={t} />
        </div>
        {ins.note && (
          <p className="mx-auto mt-8 flex max-w-[60ch] items-start justify-center gap-3 text-center text-[1.05rem] leading-relaxed text-ink-2">
            <ShieldCheck aria-hidden className="mt-1 hidden size-5 shrink-0 text-brand-deep sm:block" />
            <span>{ins.note}</span>
          </p>
        )}
      </div>
    </section>
  );
}

function Voice({ t }: { t: Tenant }) {
  if (!t.voice) return null;
  return (
    <section className="bg-white">
      <figure className={`mx-auto max-w-[56rem] py-16 text-center lg:py-20 ${wrap}`}>
        <Quote aria-hidden className="mx-auto size-10 text-brand-deep" />
        <blockquote className="mt-5 font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-ink">{t.voice.quote}</blockquote>
        <figcaption className="mt-6 text-lg">
          <span className="font-semibold">{t.voice.name}</span>
          <span className="text-ink-2">, {t.voice.role}</span>
        </figcaption>
      </figure>
    </section>
  );
}

function Story({ t }: { t: Tenant }) {
  if (!t.story) return null;
  const st = t.story;
  return (
    <section id="story" className="bg-white">
      <div className={`grid items-center gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 lg:py-24 ${wrap}`}>
        <div>
          <h2 className={`max-w-[18ch] ${h2}`}>{st.title}</h2>
          <div className="mt-6 grid max-w-[58ch] gap-4 text-[1.08rem] leading-relaxed text-ink-2">
            {st.paragraphs.map((x) => (
              <p key={x.slice(0, 40)}>{x}</p>
            ))}
          </div>
          {st.signoff && (
            <p className="mt-7">
              <span className="font-display text-[1.3rem] font-semibold text-ink">{st.signoff.name}</span>
              <span className="block text-ink-2">{st.signoff.role}</span>
            </p>
          )}
        </div>
        <figure className="overflow-hidden rounded-[2rem]">
          <img src={asset(st.photo.src)} alt={st.photo.alt} className="aspect-[4/4.4] w-full object-cover" style={pos(st.photo)} loading="lazy" />
        </figure>
      </div>
    </section>
  );
}

const GALLERY_SPANS = ["col-span-2 row-span-2", "", "", "", "", "md:col-span-2", "", ""];
function Gallery({ t }: { t: Tenant }) {
  if (!t.gallery) return null;
  const g = t.gallery;
  const n = g.items.length;
  const few = n <= 4;
  return (
    <section id="gallery" className="bg-white">
      <div className={`py-20 lg:py-24 ${wrap}`}>
        <div className="mx-auto max-w-[52rem] text-center">
          <h2 className={`mx-auto max-w-[22ch] ${h2}`}>{g.title}</h2>
          <p className={`mx-auto mt-5 max-w-[60ch] ${sub}`}>{g.intro}</p>
        </div>
        {few ? (
          /* Three or four photos: even tall frames, the first one wide on phones */
          <ul className={`mt-14 grid grid-cols-2 gap-3 lg:gap-4 ${n === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
            {g.items.map((p: Photo, i) => (
              <li key={p.src} className={i === 0 && n === 3 ? "col-span-2 md:col-span-1" : ""}>
                <figure className={`relative overflow-hidden rounded-[1.5rem] bg-soft ${i === 0 && n === 3 ? "aspect-[4/3] md:aspect-[4/5]" : "aspect-[4/5]"}`}>
                  <img src={asset(p.src)} alt={p.alt} className="absolute inset-0 size-full object-cover" style={pos(p)} loading="lazy" />
                  {p.caption && <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-[0.85rem] font-semibold text-ink">{p.caption}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="mt-14 grid auto-rows-[11rem] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[13rem] md:grid-cols-4 lg:auto-rows-[15rem] lg:gap-4">
            {g.items.map((p: Photo, i) => (
              <li key={p.src} className={GALLERY_SPANS[i % 8]}>
                <figure className="relative size-full overflow-hidden rounded-[1.5rem] bg-soft">
                  <img src={asset(p.src)} alt={p.alt} className="absolute inset-0 size-full object-cover" style={pos(p)} loading="lazy" />
                  {p.caption && <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-[0.85rem] font-semibold text-ink">{p.caption}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

const initials = (name: string) => name.split(" ").map((w) => w[0]).slice(0, 2).join("");
function teamCols(n: number) {
  if (n % 4 === 0) return "lg:grid-cols-4";
  if (n % 3 === 0 || n === 5) return "lg:grid-cols-3";
  return n === 7 ? "lg:grid-cols-4" : "lg:grid-cols-3";
}

/* Round photos on soft cards, as the reference's team row. One or two people get a wide card each. */
function Team({ t }: { t: Tenant }) {
  if (!t.team?.people.length) return null;
  const tm = t.team;
  const small = tm.people.length <= 2;
  // Cards stay even: bios show only when every person has one
  const bios = tm.people.every((p) => p.bio);
  return (
    <section id="team" className="bg-[color-mix(in_oklab,var(--t-accent)_12%,white)]">
      <div className={`py-20 lg:py-24 ${wrap}`}>
        <div className="mx-auto max-w-[52rem] text-center">
          <h2 className={`mx-auto max-w-[22ch] ${h2}`}>{tm.title}</h2>
          <p className={`mx-auto mt-5 max-w-[60ch] ${sub}`}>{tm.intro}</p>
        </div>
        <ul className={`mt-14 grid gap-6 ${small ? (tm.people.length === 2 ? "lg:grid-cols-2" : "mx-auto max-w-[56rem]") : `sm:grid-cols-2 ${teamCols(tm.people.length)}`}`}>
          {tm.people.map((p) => (
            <li key={p.name} className={`rounded-[2.25rem] bg-white p-8 ${small ? "grid items-center gap-7 sm:grid-cols-[auto_minmax(0,1fr)]" : "text-center"}`}>
              <div className={`relative size-40 overflow-hidden rounded-full ring-[6px] ring-soft ${small ? "" : "mx-auto"}`}>
                {p.photo ? (
                  <img src={asset(p.photo)} alt={p.alt ?? p.name} className="absolute inset-0 size-full object-cover object-top" loading="lazy" />
                ) : (
                  <span aria-hidden className="absolute inset-0 grid place-items-center bg-brand font-display text-[2.4rem] font-bold text-on-brand">{initials(p.name)}</span>
                )}
              </div>
              <div>
                <h3 className={`text-[1.45rem] font-semibold text-ink ${small ? "" : "mt-5"}`}>{p.name}</h3>
                <p className="mt-2 inline-block rounded-full bg-soft px-3.5 py-1 text-[0.95rem] font-medium text-ink">{p.role}</p>
                {bios && p.bio && <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-2">{p.bio}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Grey-filled question boxes with a plus, centred under the headline */
function Faq({ t }: { t: Tenant }) {
  return (
    <section id="faq" className="bg-white">
      <div className={`py-20 lg:py-24 ${wrap}`}>
        <h2 className={`text-center ${h2}`}>
          Frequently asked <span className="text-brand-deep">questions</span>
        </h2>
        <div className="mx-auto mt-12 grid max-w-[50rem] gap-4">
          {t.faqs.map((f) => (
            <details key={f.q} className="group rounded-[0.75rem] border border-line bg-[color-mix(in_oklab,var(--t-soft)_55%,white)] transition-colors open:bg-white">
              <summary className="flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-6 px-6 py-4 font-display text-[1.08rem] font-semibold text-ink transition-colors hover:text-brand-deep">
                {f.q}
                <Plus aria-hidden className="faq-icon size-5 shrink-0 text-ink" strokeWidth={2} />
              </summary>
              <p className="max-w-[62ch] px-6 pb-6 text-[1.05rem] leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
        <div data-reveal className="mt-12 flex justify-center">
          {t.contact.phone ? (
            <a href={t.contact.phoneHref} className={btn}>
              <Phone aria-hidden className="size-[1.05rem]" /> Call <span className="tabular">{t.contact.phone}</span>
            </a>
          ) : (
            <a href="#start" className={btn}>
              {t.primaryAction} <ArrowRight aria-hidden className="size-[1.1rem]" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

function Start({ t }: { t: Tenant }) {
  const c = t.contact;
  const disc = "grid size-11 shrink-0 place-items-center rounded-full bg-white text-brand-deep";
  return (
    <section id="start" className="bg-white">
      <div className={`pb-20 pt-6 lg:pb-24 ${wrap}`}>
        <div className="relative isolate grid items-center gap-12 overflow-hidden rounded-[2.5rem] bg-soft px-5 py-14 sm:px-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 lg:rounded-[3.5rem] lg:px-16 lg:py-20">
          <svg aria-hidden viewBox="0 0 100 100" className="absolute -left-16 -top-16 -z-10 w-[clamp(10rem,22vw,18rem)]">
            <path d={CORNER_BLOB} style={tint(12, "--t-brand-deep")} />
          </svg>
          <div>
            <h2 className={`max-w-[16ch] ${h2}`}>{t.start.title}</h2>
            <p className={`mt-5 max-w-[46ch] ${sub}`}>{t.start.body}</p>
            <ul className="mt-8 grid gap-3.5 text-[1.05rem]">
              {c.phone && (
                <li>
                  <a href={c.phoneHref} className="inline-flex items-center gap-3 font-semibold text-ink hover:text-brand-deep">
                    <span className={disc}><Phone aria-hidden className="size-[1.1rem]" /></span>
                    <span className="tabular">{c.phone}</span>
                  </a>
                </li>
              )}
              {c.email && (
                <li>
                  <a href={`mailto:${c.email}`} className={`inline-flex items-center gap-3 ${wrapCls(t.slug)} font-semibold text-ink hover:text-brand-deep`}>
                    <span className={disc}><Mail aria-hidden className="size-[1.1rem]" /></span>
                    <EmailText email={c.email} slug={t.slug} />
                  </a>
                </li>
              )}
              {c.address && (
                <li className="flex items-center gap-3 text-ink-2">
                  <span className={disc}><MapPin aria-hidden className="size-[1.1rem]" /></span>
                  {c.address.join(", ")}
                </li>
              )}
            </ul>
          </div>
          <CallbackForm t={t} />
        </div>
      </div>
    </section>
  );
}

/* The shared anchor map, plus the sections only this skin has */
function footerHref(t: Tenant, label: string) {
  const l = label.toLowerCase();
  if (l.includes("insurance") && t.insurance) return "#insurance";
  if ((l.includes("our center") || l.includes("facility")) && t.gallery) return "#gallery";
  if (l.includes("process") || l.includes("getting started")) return "#how";
  if ((l === "about" || l.includes("about us") || l.includes("our story")) && t.story) return "#story";
  return anchorFor(t, label);
}

function Footer({ t }: { t: Tenant }) {
  const c = t.contact;
  return (
    <footer data-b5={b5Attr(t.slug)} className="border-t border-line bg-white text-ink">
      <div className={`py-16 ${wrap}`}>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <Logo t={t} />
            <ul className="mt-6 grid gap-2.5 text-ink-2">
              {c.phone && (
                <li>
                  <a href={c.phoneHref} className="inline-flex items-center gap-2.5 hover:text-brand-deep hover:underline">
                    <Phone aria-hidden className="size-4 text-brand-deep" /> <span className="tabular">{c.phone}</span>
                  </a>
                </li>
              )}
              {c.fax && (
                <li className="inline-flex items-center gap-2.5">
                  <Printer aria-hidden className="size-4 text-brand-deep" /> Fax <span className="tabular">{c.fax}</span>
                </li>
              )}
              {c.email && (
                <li>
                  <a href={`mailto:${c.email}`} className={`inline-flex items-center gap-2.5 ${wrapCls(t.slug)} hover:text-brand-deep hover:underline`}>
                    <Mail aria-hidden className="size-4 shrink-0 text-brand-deep" /> <EmailText email={c.email} slug={t.slug} />
                  </a>
                </li>
              )}
              {c.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-brand-deep" />
                  <span>{c.address.join(", ")}</span>
                </li>
              )}
            </ul>
            <Socials t={t} className="mt-6" />
          </div>
          {t.footer.map(([h, items]) => (
            <div key={h}>
              <h2 className="font-display text-[1.1rem] font-semibold text-ink">{h}</h2>
              <ul className="mt-4 grid gap-2.5 text-ink-2">
                {items.map((x) => (
                  <li key={x}>
                    <a href={footerHref(t, x)} className="hover:text-brand-deep hover:underline">{x}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-line pt-6 text-[0.9rem] text-ink-2 sm:flex-row">
          <p>© 2026 {t.copyrightName}. All rights reserved.</p>
          <p className="sm:max-w-[60%] sm:text-right">
            Homepage design preview prepared by Growna for {t.name}.{t.previewNote ? " " + t.previewNote : ""}
          </p>
        </div>
      </div>
    </footer>
  );
}

const DEFAULT_ORDER: SectionKey[] = ["proofs", "approach", "services", "reviews", "how", "gallery", "where", "story", "team", "voice", "values", "faq", "start"];
const SECTIONS: Record<SectionKey, (p: { t: Tenant }) => ReactNode> = {
  proofs: Proofs,
  approach: Approach,
  values: Values,
  services: Services,
  gallery: Gallery,
  story: Story,
  // Insurance sits right after the getting-started steps
  how: ({ t }) => (
    <>
      <How t={t} />
      <Insurance t={t} />
    </>
  ),
  voice: Voice,
  where: Where,
  team: Team,
  reviews: Reviews,
  faq: Faq,
  start: Start,
};

export function BlueberryPageV2({ t }: { t: Tenant }) {
  const vars = {
    "--r-btn": "0.75rem",
    "--r-chip": "9999px",
    "--r-card": "1.25rem",
    "--r-field": "0.625rem",
    "--r-icon": "0.75rem",
  } as CSSProperties;
  const order = t.order ?? DEFAULT_ORDER;
  return (
    <div style={vars} className="bg-white text-ink">
      <Header t={t} />
      <main id="main" data-b5={b5Attr(t.slug)}>
        <Hero t={t} />
        {order.map((k) => {
          const S = SECTIONS[k];
          return <S key={k} t={t} />;
        })}
        {!order.includes("how") && <Insurance t={t} />}
      </main>
      <Footer t={t} />
    </div>
  );
}
