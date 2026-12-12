/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Mail, MapPin, Phone, Printer, Quote } from "lucide-react";
import { asset, getTenant, tenants } from "@/tenants";
import type { Photo, SectionKey, Tenant, Theme } from "@/tenants/types";
import { AreaFinder, CallbackForm, MobileMenu } from "../client";
import { ServiceStack } from "../stack";
import { Motion } from "../motion";
import { Track } from "../track";
import { body, display } from "../fonts";
import { Icon } from "../icons";
import { ChalkDefs, ChalkPlanet, ChalkStar, ChalkUnderline, PlainUnderline, STEP_COLORS, StepsBars, StepsUnderline } from "../motifs";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return tenants.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getTenant((await params).slug);
  if (!t) return {};
  return {
    title: `${t.name} | homepage design preview`,
    description: `A homepage design preview prepared for ${t.name}.`,
    robots: { index: false, follow: false },
    icons: { icon: asset(t.logo.src) },
  };
}

const kebab = (k: string) => k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
const themeCss = (th: Theme) => `:root{${Object.entries(th).map(([k, v]) => `--t-${kebab(k)}:${v}`).join(";")}}`;

// Footer labels jump to the matching section on this page when there is one
function anchorFor(t: Tenant, label: string) {
  const l = label.toLowerCase();
  if (t.areas.some((a) => a.name.toLowerCase() === l) || l.includes("area")) return "#where";
  if (t.services.items.some((s) => s.short.toLowerCase() === l) || l.includes("service")) return "#services";
  if (l.includes("faq")) return "#faq";
  if (l.includes("contact")) return "#start";
  if (l.includes("team") && t.team) return "#team";
  if (l.includes("aba therapy") || l.includes("approach") || l.includes("support")) return "#how";
  return "#top";
}

// The last place in the grid stretches over the empty columns, so the grid never shows a hole
const lastSpan = (n: number) =>
  [n % 2 === 1 ? "col-span-2" : "", ["sm:col-span-1", "sm:col-span-3", "sm:col-span-2"][n % 3]].join(" ");

const wrap = "mx-auto max-w-[84rem] px-5 sm:px-8";
const h2 = "text-[clamp(2.1rem,3.7vw,3.4rem)] font-bold";

function Logo({ t, onDark = false }: { t: Tenant; onDark?: boolean }) {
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

function Header({ t }: { t: Tenant }) {
  const dark = t.motif === "chalk";
  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur-sm ${dark ? "on-dark border-white/10 bg-brand/95 text-on-brand" : "border-line/70 bg-white/95 text-ink"}`}>
      <div className={`relative flex h-20 items-center justify-between gap-6 ${wrap}`}>
        <Logo t={t} onDark={dark} />
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {t.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={`rounded-full px-4 py-2.5 font-semibold transition-colors ${dark ? "hover:bg-white/10" : "hover:bg-soft hover:text-brand-deep"}`}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2.5">
          {t.contact.phone && (
            <a href={t.contact.phoneHref} className="hidden items-center gap-2 whitespace-nowrap rounded-full px-3 py-2.5 font-semibold sm:flex">
              <Phone aria-hidden className={`size-4 ${dark ? "text-accent" : "text-brand-deep"}`} />
              <span className="tabular">{t.contact.phone}</span>
            </a>
          )}
          <a
            href="#start"
            className="hidden min-h-11 items-center whitespace-nowrap rounded-full bg-accent px-5 font-semibold text-on-accent transition-colors hover:bg-accent-hover sm:inline-flex"
          >
            {t.primaryAction}
          </a>
          <div className={dark ? "[&_button]:border-white/25 [&_button]:text-white [&_button:hover]:bg-white/10" : ""}>
            <MobileMenu t={t} />
          </div>
        </div>
      </div>
    </header>
  );
}

function HeroCopy({ t, size = "lg" }: { t: Tenant; size?: "lg" | "md" }) {
  const chalk = t.motif === "chalk";
  return (
    <>
      <h1 className={`font-bold ${size === "md" ? "max-w-[15ch] text-[clamp(2.5rem,4.4vw,4.3rem)]" : chalk ? "max-w-[20ch] text-[clamp(2.4rem,4.3vw,4.1rem)]" : "max-w-[19ch] text-[clamp(2.6rem,5vw,4.7rem)]"}`}>
        {t.hero.lead}{" "}
        <span className="relative inline-block whitespace-nowrap">
          {t.hero.highlight}
          {chalk ? <ChalkUnderline color={t.theme.accent} /> : t.motif === "plain" ? <PlainUnderline color={t.theme.accent} /> : <StepsUnderline />}
        </span>
        {t.hero.tail ? ` ${t.hero.tail}` : ""}
      </h1>
      <p className="mt-6 max-w-[44ch] text-[1.2rem] leading-relaxed text-on-brand-muted">{t.hero.sub}</p>
      <div className="mt-8 max-w-[38rem]">
        <AreaFinder t={t} />
      </div>
    </>
  );
}

const pos = (p?: Photo) => ({ objectPosition: p?.position ?? "center" });

/* Copy on the brand colour, one large framed photo beside it */
function HeroSplit({ t }: { t: Tenant }) {
  const bg = t.hero.background;
  return (
    <section id="top" className="on-dark relative isolate overflow-hidden bg-brand text-on-brand">
      <div className={`grid items-center gap-10 pb-14 pt-8 lg:min-h-[min(54rem,calc(100svh-5rem))] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 lg:py-14 ${wrap}`}>
        <div className="order-2 lg:order-1">
          <HeroCopy t={t} size="md" />
        </div>
        <div className="relative order-1 lg:order-2 lg:self-stretch">
          <div className="relative h-[46svh] overflow-hidden rounded-[2rem] lg:h-full lg:min-h-[36rem]">
            <img src={asset(bg.src)} alt={bg.alt} className="hero-photo absolute inset-0 size-full object-cover" style={{ objectPosition: bg.position ?? "center" }} fetchPriority="high" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Copy beside a collage of three of the practice's own photos */
function HeroMosaic({ t }: { t: Tenant }) {
  const ph = t.hero.photos ?? [];
  const [a, b, c] = [ph[0] ?? t.hero.background, ph[1], ph[2]];
  const tile = "relative overflow-hidden rounded-[1.5rem]";
  return (
    <section id="top" className="on-dark relative isolate overflow-hidden bg-brand text-on-brand">
      <div className={`grid items-center gap-10 pb-14 pt-6 lg:min-h-[min(54rem,calc(100svh-5rem))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14 lg:py-14 ${wrap}`}>
        <div className="order-2 lg:order-1">
          <HeroCopy t={t} size="md" />
        </div>
        <div className="order-1 grid h-[44svh] grid-cols-[1.15fr_1fr] grid-rows-2 gap-3 lg:order-2 lg:h-[min(44rem,78svh)] lg:gap-4">
          <figure className={`${tile} row-span-2`}>
            <img src={asset(a.src)} alt={a.alt} className="hero-photo absolute inset-0 size-full object-cover" style={pos(a as Photo)} fetchPriority="high" />
            {"caption" in a && a.caption && <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/92 px-3 py-1.5 text-[0.85rem] font-semibold text-ink">{a.caption}</figcaption>}
          </figure>
          {[b, c].map((p, i) =>
            p ? (
              <figure key={p.src} className={tile}>
                <img src={asset(p.src)} alt={p.alt} className="hero-photo absolute inset-0 size-full object-cover" style={{ ...pos(p), animationDelay: `${0.15 * (i + 1)}s` }} />
                {p.caption && <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/92 px-3 py-1.5 text-[0.85rem] font-semibold text-ink">{p.caption}</figcaption>}
              </figure>
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}

/* Headline and finder across the top, a wide panoramic photo underneath, with small inset photos riding on it */
function HeroStage({ t }: { t: Tenant }) {
  const bg = t.hero.background;
  const insets = (t.hero.photos ?? []).slice(0, 2);
  return (
    <section id="top" className="on-dark relative isolate overflow-hidden bg-brand text-on-brand">
      <div className={`pb-12 pt-10 lg:pb-16 lg:pt-16 ${wrap}`}>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <h1 className="max-w-[17ch] text-[clamp(2.6rem,5.2vw,5rem)] font-bold leading-[1.02]">
              {t.hero.lead}{" "}
              <span className="relative inline-block whitespace-nowrap">
                {t.hero.highlight}
                {t.motif === "chalk" ? <ChalkUnderline color={t.theme.accent} /> : t.motif === "plain" ? <PlainUnderline color={t.theme.accent} /> : <StepsUnderline />}
              </span>
              {t.hero.tail ? ` ${t.hero.tail}` : ""}
            </h1>
            <p className="mt-6 max-w-[44ch] text-[1.15rem] leading-relaxed text-on-brand-muted">{t.hero.sub}</p>
          </div>
          <div>
            <AreaFinder t={t} />
          </div>
        </div>
        <div className="relative mt-10 lg:mt-14">
          <div className="relative h-[38svh] overflow-hidden rounded-[2rem] lg:h-[min(30rem,52svh)]">
            <img src={asset(bg.src)} alt={bg.alt} className="hero-photo absolute inset-0 size-full object-cover" style={{ objectPosition: bg.position ?? "center" }} fetchPriority="high" />
          </div>
          {insets.length > 0 && (
            <div className="absolute -bottom-6 right-4 hidden gap-4 lg:right-8 lg:flex">
              {insets.map((p, i) => (
                <figure key={p.src} className="relative h-44 w-40 overflow-hidden rounded-[1.25rem] border-4 border-brand shadow-xl xl:h-52 xl:w-48">
                  <img src={asset(p.src)} alt={p.alt} className="hero-photo absolute inset-0 size-full object-cover" style={{ ...pos(p), animationDelay: `${0.15 * (i + 1)}s` }} />
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Hero({ t }: { t: Tenant }) {
  if (t.hero.layout === "stage") return <HeroStage t={t} />;
  if (t.hero.layout === "split") return <HeroSplit t={t} />;
  if (t.hero.layout === "mosaic") return <HeroMosaic t={t} />;
  const chalk = t.motif === "chalk";
  const bg = t.hero.background;
  return (
    <section id="top" className="on-dark relative isolate overflow-hidden bg-brand text-on-brand">
      {/* Phone: the photo fills the top of the screen. Desktop: it fills the whole hero behind the copy. */}
      <div data-hero-media className="absolute inset-x-0 top-0 -z-10 h-[50svh] lg:inset-0 lg:h-auto">
        <img
          src={asset(bg.src)}
          alt={bg.alt}
          className="hero-photo absolute inset-0 size-full object-cover object-[var(--pos-m)] lg:object-[var(--pos)]"
          style={{ ["--pos" as string]: bg.position ?? "center", ["--pos-m" as string]: bg.mobilePosition ?? bg.position ?? "center" }}
          fetchPriority="high"
        />
        {t.hero.video && (
          <video
            className="absolute inset-0 size-full object-cover object-[var(--pos-m)] motion-reduce:hidden lg:object-[var(--pos)]"
            style={{ ["--pos" as string]: bg.position ?? "center", ["--pos-m" as string]: bg.mobilePosition ?? bg.position ?? "center" }}
            src={asset(t.hero.video)}
            poster={asset(bg.src)}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden
          />
        )}
        <div aria-hidden className="hero-scrim absolute inset-0" />
      </div>

      {chalk && (
        <>
          <ChalkStar className="absolute left-[40%] top-10 hidden size-10 text-white/70 lg:block" />
          <ChalkStar className="absolute bottom-16 left-[3%] hidden size-8 text-white/50 lg:block" delay={0.7} />
        </>
      )}

      <div className={`relative flex min-h-[min(56rem,calc(100svh-5rem))] flex-col justify-center pb-14 pt-[38svh] lg:pb-20 lg:pt-16 ${wrap}`}>
        <HeroCopy t={t} />
      </div>
    </section>
  );
}

function Proofs({ t }: { t: Tenant }) {
  return (
    <section aria-label={`Why families choose ${t.name}`} className="border-b border-line bg-white">
      <ul className={`grid grid-cols-1 gap-x-10 gap-y-5 py-9 sm:grid-cols-2 ${t.proofs.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} ${wrap}`}>
                {t.proofs.map((p) => (
          <li key={p.label} className="flex items-center gap-3.5">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-soft">
              <Icon name={p.icon} className="size-5 text-brand-deep" />
            </span>
            <span className="font-semibold leading-snug">{p.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Approach({ t }: { t: Tenant }) {
  const a = t.approach;
  return (
    <section className="bg-white">
      <div className={`grid gap-14 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 lg:py-28 ${wrap}`}>
        <div>
          <h2 className={`max-w-[17ch] ${h2}`}>{a.title}</h2>
          <p className="mt-6 max-w-[54ch] text-lg text-ink-2">{a.body}</p>
          <figure className="mt-10 overflow-hidden rounded-[var(--radius-card)]">
            <img src={asset(a.photo.src)} alt={a.photo.alt} className="aspect-[16/8] w-full object-cover" loading="lazy" />
          </figure>
        </div>
        <ul className="divide-y divide-line self-center border-y border-line">
          {a.points.map(([title, d]) => (
            <li key={title} className="grid gap-2 py-7 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:gap-8">
              <h3 className="text-[1.3rem] font-semibold">{title}</h3>
              <p className="text-ink-2">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Services({ t }: { t: Tenant }) {
  return (
    <section id="services" className="bg-soft">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h2 className={`max-w-[18ch] ${h2}`}>{t.services.title}</h2>
          <p className="max-w-[44ch] text-lg text-ink-2">{t.services.intro}</p>
        </div>
        {t.services.layout === "grid" ? <ServiceGrid t={t} /> : <ServiceStack items={t.services.items} />}
      </div>
    </section>
  );
}

function ServiceGrid({ t }: { t: Tenant }) {
  const n = t.services.items.length;
  return (
    <ul className={`grid gap-6 sm:grid-cols-2 ${n % 3 === 0 ? "lg:grid-cols-3" : n === 4 ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
      {t.services.items.map((s) => (
        <li key={s.id} className="flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[0_1px_0_var(--t-line)]">
          <figure className="relative overflow-hidden">
            <img src={asset(s.photo)} alt={s.alt} className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </figure>
          <div className="flex flex-1 flex-col p-7">
            <h3 className="text-[1.45rem] font-semibold leading-tight">{s.title}</h3>
            <p className="mt-3 flex-1 text-ink-2">{s.body}</p>
            <a href="#start" className="group mt-6 inline-flex items-center gap-2 font-semibold text-brand-deep">
              Ask about {s.short.replace(/^([A-Z])(?![A-Z])/, (c) => c.toLowerCase())}
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* A tour of the practice's own space: one large photo, the rest in a tight grid, each with a short caption */
// 8 tiles fill three full rows on desktop: a 2x2 lead photo, four singles, then a wide one and two singles
const GALLERY_SPANS = ["col-span-2 row-span-2", "", "", "", "", "md:col-span-2", "", ""];
function Gallery({ t }: { t: Tenant }) {
  if (!t.gallery) return null;
  const g = t.gallery;
  return (
    <section id="gallery" className="bg-white">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            {g.eyebrow && <p className="mb-3 font-semibold uppercase tracking-[0.12em] text-brand-deep">{g.eyebrow}</p>}
            <h2 className={`max-w-[18ch] ${h2}`}>{g.title}</h2>
          </div>
          <p className="max-w-[44ch] text-lg text-ink-2">{g.intro}</p>
        </div>
        <ul className="grid auto-rows-[11rem] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[13rem] md:grid-cols-4 lg:auto-rows-[15rem] lg:gap-4">
          {g.items.map((p, i) => (
            <li key={p.src} className={GALLERY_SPANS[i % 8]}>
              <figure className="relative size-full overflow-hidden rounded-[var(--radius-card)] bg-soft">
                <img src={asset(p.src)} alt={p.alt} className="absolute inset-0 size-full object-cover" style={pos(p)} loading="lazy" />
                {p.caption && (
                  <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/92 px-3 py-1.5 text-[0.85rem] font-semibold text-ink shadow-sm">{p.caption}</figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* The founders' own story, in their words */
function Story({ t }: { t: Tenant }) {
  if (!t.story) return null;
  const st = t.story;
  return (
    <section id="story" className="bg-accent-soft">
      <div className={`grid items-center gap-12 py-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20 lg:py-28 ${wrap}`}>
        <figure className="relative overflow-hidden rounded-[2rem]">
          <img src={asset(st.photo.src)} alt={st.photo.alt} className="aspect-[4/5] w-full object-cover" style={pos(st.photo)} loading="lazy" />
          {st.photo.caption && <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/92 px-3.5 py-1.5 text-[0.9rem] font-semibold text-ink">{st.photo.caption}</figcaption>}
        </figure>
        <div>
          {st.eyebrow && <p className="mb-3 font-semibold uppercase tracking-[0.12em] text-brand-deep">{st.eyebrow}</p>}
          <h2 className={`max-w-[17ch] ${h2}`}>{st.title}</h2>
          <div className="mt-7 grid max-w-[58ch] gap-5 text-lg text-ink-2">
            {st.paragraphs.map((x) => (
              <p key={x.slice(0, 40)}>{x}</p>
            ))}
          </div>
          {st.signoff && (
            <p className="mt-8 text-lg">
              <span className="font-display text-[1.35rem] font-semibold">{st.signoff.name}</span>
              <span className="block text-ink-2">{st.signoff.role}</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function Reviews({ t }: { t: Tenant }) {
  if (!t.reviews) return null;
  const r = t.reviews;
  return (
    <section id="reviews" className="bg-soft">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h2 className={`max-w-[16ch] ${h2}`}>{r.title}</h2>
          {r.intro && <p className="max-w-[44ch] text-lg text-ink-2">{r.intro}</p>}
        </div>
        <ul className={`mt-12 grid gap-6 ${r.items.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
          {r.items.map((q) => (
            <li key={q.name + q.quote.slice(0, 20)} className="flex flex-col rounded-[var(--radius-card)] bg-white p-8">
              <Quote aria-hidden className="size-8 text-brand-deep" />
              <blockquote className="mt-4 flex-1 text-[1.1rem] leading-relaxed">{q.quote}</blockquote>
              <p className="mt-6 font-semibold">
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

function How({ t }: { t: Tenant }) {
  // "plain" practices get the same staircase, capped in their own accent colour
  const steps = t.motif !== "chalk";
  const n = t.steps.items.length;
  return (
    <section id="how" className="on-dark bg-deep text-white">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className={`max-w-[16ch] ${h2}`}>{t.steps.title}</h2>
          <p className="max-w-[46ch] text-lg text-on-deep-muted">{t.steps.intro}</p>
        </div>

        {steps ? (
          // A staircase: each step sits higher than the last, capped with a bar from the logo
          <ol className={`mt-14 grid gap-6 sm:grid-cols-2 sm:items-end ${n === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {t.steps.items.map((s, i) => (
              <li
                key={s.title}
                className="relative overflow-hidden rounded-[var(--radius-card)] bg-white/[0.06] p-6 pt-8 lg:min-h-[var(--stair)] lg:pb-8"
                style={{ ["--stair" as string]: `${14 + i * 3.25}rem` }}
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-2" style={{ background: t.motif === "plain" ? t.theme.accent : STEP_COLORS[(i * 2 + 1) % STEP_COLORS.length] }} />
                <span className="tabular font-display text-[2.4rem] font-bold leading-none text-white/90">{i + 1}</span>
                <h3 className="mt-5 text-[1.45rem] font-semibold">{s.title}</h3>
                <p className="mt-2.5 text-on-deep-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        ) : (
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {t.steps.items.map((s, i) => (
              <li key={s.title} className="relative">
                <div className="flex items-center gap-4">
                  <span className="relative grid size-14 shrink-0 place-items-center font-display text-xl font-bold tabular">
                    <svg viewBox="0 0 56 56" className="absolute inset-0 size-full text-white/80" aria-hidden>
                      <circle cx="28" cy="28" r="24" fill="none" stroke="currentColor" strokeWidth="2.4" filter="url(#chalk)" />
                    </svg>
                    {i + 1}
                  </span>
                  {i < n - 1 && (
                    <svg aria-hidden className="hidden h-3 flex-1 md:block" preserveAspectRatio="none" viewBox="0 0 100 6">
                      <path d="M0 3 Q 25 0, 50 3 T 100 3" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 6" filter="url(#chalk)" />
                    </svg>
                  )}
                </div>
                <h3 className="mt-6 text-2xl font-semibold">{s.title}</h3>
                <p className="mt-3 max-w-[38ch] text-on-deep-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        )}

        <div data-reveal className="mt-14 flex flex-col gap-3 sm:flex-row">
          <a href="#start" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 font-semibold text-on-accent transition-colors hover:bg-accent-hover">
            {t.primaryAction}
            <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
          {t.contact.phone && (
            <a href={t.contact.phoneHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 font-semibold transition-colors hover:border-white">
              <Phone aria-hidden className="size-4" /> Call <span className="tabular">{t.contact.phone}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

function Voice({ t }: { t: Tenant }) {
  if (!t.voice) return null;
  return (
    <section className="bg-accent-soft">
      <div className={`grid items-center gap-10 py-20 lg:grid-cols-[minmax(0,1fr)_16rem] lg:py-24 ${wrap}`}>
        <figure>
          <Quote aria-hidden className="size-10 text-brand-deep" />
          <blockquote className="mt-5">
            <p className="max-w-[30ch] font-display text-[clamp(1.8rem,3.2vw,2.9rem)] font-semibold leading-[1.14] tracking-[-0.02em]">
              {t.voice.quote}
            </p>
          </blockquote>
          <figcaption className="mt-6 text-lg">
            <span className="font-semibold">{t.voice.name}</span>
            <span className="text-ink-2">, {t.voice.role}</span>
          </figcaption>
        </figure>
        {t.motif === "steps" && <StepsBars className="hidden w-full lg:block" />}
      </div>
    </section>
  );
}

function Values({ t }: { t: Tenant }) {
  if (!t.values) return null;
  return (
    <section className="on-dark relative overflow-hidden bg-brand text-on-brand">
      {t.motif === "chalk" && <ChalkStar className="absolute right-[8%] top-12 size-9 text-accent" />}
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <h2 className={h2}>{t.values.title}</h2>
        <ul className="mt-10 flex flex-wrap gap-x-3 gap-y-4">
          {t.values.items.map((v, i) => (
            <li key={v} className="flex items-center gap-3 font-display text-[clamp(1.35rem,2.2vw,2rem)] font-semibold tracking-tight">
              {v}
              {i < t.values!.items.length - 1 &&
                (t.motif === "chalk" ? <ChalkStar className="size-5 text-white/45" /> : <span aria-hidden className="size-2 rounded-full bg-accent" />)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Where({ t }: { t: Tenant }) {
  const w = t.where;
  const towns = (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-3">
      {t.areas.map((a, i) => (
        <li key={a.name} className={`flex min-h-[4.25rem] items-center gap-2.5 bg-white px-5 py-4 font-display text-[1.05rem] font-semibold tracking-tight ${i === t.areas.length - 1 ? lastSpan(t.areas.length) : ""}`}>
          <MapPin aria-hidden className="size-4 shrink-0 text-brand-deep" />
          {a.name}
        </li>
      ))}
    </ul>
  );
  const office = w.office && (
    <article className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] bg-soft p-7 sm:flex-row sm:items-center">
      <div>
        <h3 className="text-[1.4rem] font-semibold">{w.office.label}</h3>
        <address className="mt-2 not-italic text-ink-2">{w.office.lines.join(", ")}</address>
      </div>
      {t.contact.phone && (
        <a href={t.contact.phoneHref} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-white px-5 font-semibold transition-colors hover:bg-ink hover:text-white">
          <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
        </a>
      )}
    </article>
  );
  const intro = (
    <>
      <h2 className={`max-w-[15ch] ${h2}`}>{w.title}</h2>
      <p className="mt-6 max-w-[46ch] text-lg text-ink-2">{w.body}</p>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5">
        {t.settings.map((s) => (
          <li key={s.label} className="flex items-center gap-2 font-semibold">
            <Icon name={s.icon} className="size-[1.15rem] text-brand-deep" /> {s.label}
          </li>
        ))}
      </ul>
    </>
  );

  /* With a photo: copy and towns on the left, the photo fills the full height on the right. */
  if (w.photo) {
    return (
      <section id="where" className="bg-white">
        <div className={`grid gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28 ${wrap}`}>
          <div className="flex flex-col">
            {intro}
            <div className="mt-10">{towns}</div>
            {office && <div className="mt-6">{office}</div>}
            {w.extra && <p className="mt-6 max-w-[44ch] text-ink-2">{w.extra}</p>}
          </div>
          <figure className="relative min-h-[22rem] overflow-hidden rounded-[1.75rem] lg:min-h-0">
            <img src={asset(w.photo.src)} alt={w.photo.alt} className="absolute inset-0 size-full object-cover" loading="lazy" />
          </figure>
        </div>
      </section>
    );
  }

  return (
    <section id="where" className="bg-white">
      <div className={`grid gap-12 py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:py-28 ${wrap}`}>
        <div>
          {intro}
          {w.extra && <p className="mt-8 max-w-[44ch] text-ink-2">{w.extra}</p>}
        </div>
        <div className="grid content-start gap-6">
          {towns}
          {office}
        </div>
      </div>
    </section>
  );
}

function Team({ t }: { t: Tenant }) {
  if (!t.team) return null;
  return (
    <section id="team" className="bg-soft">
      <div className={`py-20 lg:py-28 ${wrap}`}>
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h2 className={`max-w-[16ch] ${h2}`}>{t.team.title}</h2>
          <p className="max-w-[44ch] text-lg text-ink-2">{t.team.intro}</p>
        </div>
        <ul className={`mt-12 grid grid-cols-2 gap-5 lg:gap-6 ${t.team.people.length % 3 === 0 || t.team.people.length === 5 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
          {t.team.people.map((p) => (
            <li key={p.name}>
              <figure>
                {t.team!.style === "round" ? (
                  <div className="overflow-hidden rounded-[var(--radius-card)] bg-white p-5 sm:p-8">
                    {p.photo ? (
                      <img src={asset(p.photo)} alt={p.alt ?? p.name} className="mx-auto aspect-square w-full max-w-[15rem] object-contain" loading="lazy" />
                    ) : (
                      <span aria-hidden className="mx-auto grid aspect-square w-full max-w-[15rem] place-items-center rounded-full bg-brand font-display text-[2.6rem] font-bold text-on-brand">
                        {p.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-[var(--radius-card)] bg-line">
                    {p.photo && <img src={asset(p.photo)} alt={p.alt ?? p.name} className="aspect-[4/5] w-full object-cover" loading="lazy" />}
                  </div>
                )}
                <figcaption className="mt-4">
                  <p className="font-display text-[1.2rem] font-semibold leading-tight tracking-tight">{p.name}</p>
                  <p className="mt-1 text-ink-2">{p.role}</p>
                  {p.bio && <p className="mt-2.5 text-[0.98rem] leading-relaxed text-ink-2">{p.bio}</p>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faq({ t }: { t: Tenant }) {
  return (
    <section id="faq" className="bg-white">
      <div className={`grid gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:py-28 ${wrap}`}>
        <div>
          <h2 className={`max-w-[14ch] ${h2}`}>Questions families ask us</h2>
          <p className="mt-5 max-w-[40ch] text-lg text-ink-2">
            Starting therapy comes with a lot of questions. If yours isn&apos;t here, we&apos;re always happy to talk.
          </p>
          {t.contact.phone ? (
            <a href={t.contact.phoneHref} className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-deep underline decoration-brand-deep/30 hover:decoration-brand-deep">
              <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
            </a>
          ) : (
            <a href="#start" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-deep underline decoration-brand-deep/30 hover:decoration-brand-deep">
              {t.primaryAction} <ArrowRight aria-hidden className="size-4" />
            </a>
          )}
        </div>
        <div className="divide-y divide-line border-y border-line">
          {t.faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[1.25rem] font-semibold tracking-tight transition-colors hover:text-brand-deep">
                {f.q}
                <span className="faq-icon grid size-9 shrink-0 place-items-center rounded-full bg-soft text-brand-deep" aria-hidden>
                  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M8 3v10M3 8h10" />
                  </svg>
                </span>
              </summary>
              <p className="max-w-[62ch] pb-6 text-lg text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Start({ t }: { t: Tenant }) {
  const chalk = t.motif === "chalk";
  return (
    <section id="start" className="on-dark relative overflow-hidden bg-brand text-on-brand">
      {chalk ? (
        <ChalkPlanet className="absolute left-[38%] top-12 hidden w-32 text-white/55 lg:block" />
      ) : (
        <div aria-hidden className="pointer-events-none absolute -left-28 -top-8 hidden w-[26rem] -scale-x-100 opacity-[0.14] lg:block">
          <StepsBars animate={false} />
        </div>
      )}
      <div className={`relative grid items-center gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:py-28 ${wrap}`}>
        <div>
          <h2 className="max-w-[15ch] text-[clamp(2.3rem,4.2vw,3.9rem)] font-bold">{t.start.title}</h2>
          <p className="mt-5 max-w-[44ch] text-[1.15rem] text-on-brand-muted">{t.start.body}</p>
          {(t.contact.phone || t.contact.email) && (
            <ul className="mt-8 grid gap-3 text-[1.05rem]">
              {t.contact.phone && (
                <li>
                  <a href={t.contact.phoneHref} className="inline-flex items-center gap-3 font-semibold hover:underline">
                    <span className="grid size-10 place-items-center rounded-full bg-white/12"><Phone aria-hidden className="size-4" /></span>
                    <span className="tabular">{t.contact.phone}</span>
                  </a>
                </li>
              )}
              {t.contact.email && (
                <li>
                  <a href={`mailto:${t.contact.email}`} className="inline-flex items-center gap-3 font-semibold hover:underline">
                    <span className="grid size-10 place-items-center rounded-full bg-white/12"><Mail aria-hidden className="size-4" /></span>
                    {t.contact.email}
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
        <CallbackForm t={t} />
      </div>
    </section>
  );
}

function Footer({ t }: { t: Tenant }) {
  return (
    <footer className="on-dark bg-deep text-white">
      <div className={`py-16 ${wrap}`}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <Logo t={t} onDark />
            <ul className="mt-6 grid gap-2.5 text-on-deep-muted">
              {t.contact.phone && (
                <li><a href={t.contact.phoneHref} className="inline-flex items-center gap-2.5 hover:text-white hover:underline"><Phone aria-hidden className="size-4 text-accent" /> <span className="tabular">{t.contact.phone}</span></a></li>
              )}
              {t.contact.fax && (
                <li className="inline-flex items-center gap-2.5"><Printer aria-hidden className="size-4 text-accent" /> Fax <span className="tabular">{t.contact.fax}</span></li>
              )}
              {t.contact.email && (
                <li><a href={`mailto:${t.contact.email}`} className="inline-flex items-center gap-2.5 hover:text-white hover:underline"><Mail aria-hidden className="size-4 text-accent" /> {t.contact.email}</a></li>
              )}
              {!t.contact.phone && (
                <li><a href="#start" className="inline-flex items-center gap-2.5 hover:text-white hover:underline"><ArrowRight aria-hidden className="size-4 text-accent" /> {t.primaryAction}</a></li>
              )}
            </ul>
          </div>
          {t.footer.map(([h, items]) => (
            <div key={h}>
              <h2 className="font-display text-lg font-semibold">{h}</h2>
              <ul className="mt-4 grid gap-2 text-on-deep-muted">
                {items.map((x) => (
                  <li key={x}><a href={anchorFor(t, x)} className="hover:text-white hover:underline">{x}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-[0.9rem] text-on-deep-muted sm:flex-row">
          <p>© 2026 {t.copyrightName}. All rights reserved.</p>
          <p className="sm:max-w-[60%] sm:text-right">
            Homepage design preview prepared by Growna for {t.name}.{t.previewNote ? ` ${t.previewNote}` : ""}
          </p>
        </div>
      </div>
    </footer>
  );
}

const SECTIONS: Record<SectionKey, (p: { t: Tenant }) => React.ReactNode> = {
  proofs: Proofs,
  approach: Approach,
  values: Values,
  services: Services,
  gallery: Gallery,
  story: Story,
  how: How,
  voice: Voice,
  where: Where,
  team: Team,
  reviews: Reviews,
  faq: Faq,
  start: Start,
};
const DEFAULT_ORDER: SectionKey[] = ["proofs", "approach", "gallery", "values", "services", "how", "story", "voice", "where", "team", "reviews", "faq", "start"];

export default async function TenantPage({ params }: Props) {
  const t = getTenant((await params).slug);
  if (!t) notFound();
  const font = display[t.font];
  return (
    <div className={`${body.variable} ${font.variable} font-sans`}>
      <style>{themeCss(t.theme)}</style>
      <ChalkDefs />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Header t={t} />
      <main id="main">
        <Hero t={t} />
        {(t.order ?? DEFAULT_ORDER).map((k) => {
          const S = SECTIONS[k];
          return <S key={k} t={t} />;
        })}
      </main>
      <Footer t={t} />
      <Motion />
      <Track site={t.slug} />
    </div>
  );
}
