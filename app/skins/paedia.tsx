/* eslint-disable @next/next/no-img-element */
import { ArrowRight, Mail, MapPin, Phone, Plus, Printer } from "lucide-react";
import { asset } from "@/tenants";
import type { Photo, Service, Tenant } from "@/tenants/types";
import { AreaFinder, CallbackForm, MobileMenu } from "../client";
import { Icon } from "../icons";
import { Logo, anchorFor, pos } from "../kit";

/*
 * Paedia skin: a tidy, friendly clinic page. White canvas, a compact nav with a dark pill,
 * one big rounded photo card for the hero with a scalloped bottom edge, light tinted cards
 * with small pill tags, a dark band for the team and a scalloped dark footer.
 */

const wrap = "mx-auto w-full max-w-[77rem] px-5 sm:px-8";
const h2 = "font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold tracking-[-0.035em] leading-[1.08]";
const h3 = "font-display text-[1.35rem] font-semibold tracking-[-0.02em] leading-tight";
const sec = "py-20 lg:py-28";
const pillDark =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 font-display font-medium text-white transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98]";
const pillAccent =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 font-display font-medium text-on-accent transition-[background-color,transform] duration-200 hover:bg-accent-hover active:scale-[0.98]";
const tag = "inline-flex min-h-8 items-center gap-1.5 rounded-full bg-white px-3 text-[0.88rem] text-ink";
const dotted = "border-dotted border-ink/25";

/* The template's signature edge: a row of small half-circles biting into a surface */
function Scallop({ edge, color = "white", className = "" }: { edge: "top" | "bottom"; color?: string; className?: string }) {
  const at = edge === "bottom" ? "50% 100%" : "50% 0";
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 h-[10px] ${className || (edge === "bottom" ? "bottom-0" : "top-0")}`}
      style={{ background: `radial-gradient(circle at ${at}, ${color} 8.5px, transparent 9px) 0 ${edge === "bottom" ? "100%" : "0"} / 22px 10px repeat-x` }}
    />
  );
}

/* Six-column grid, three per row on desktop and two on tablet; leftover cards widen so no row has a hole */
function span6(n: number, i: number) {
  let lg = "lg:col-span-2";
  if (n === 1) lg = "lg:col-span-6";
  else if (n === 2 || n === 4) lg = "lg:col-span-3";
  else if (n % 3 === 2 && i < 2) lg = "lg:col-span-3";
  else if (n % 3 === 1 && i < 4) lg = "lg:col-span-3";
  const sm = n % 2 === 1 && i === n - 1 ? "sm:col-span-6" : "sm:col-span-3";
  return `col-span-6 ${sm} ${lg}`;
}

const sentenceList = (xs: string[]) => {
  const l = xs.map((x, i) => (i === 0 ? x : x.charAt(0).toLowerCase() + x.slice(1)));
  return l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} and ${l[l.length - 1]}`;
};

/* A service's tags: the settings its own title names (home, school, community); otherwise its short name */
function tagsFor(t: Tenant, s: Service) {
  const title = s.title.toLowerCase();
  const hit = t.settings.filter((st) => {
    const key = st.label.toLowerCase().split(" ").pop() ?? "";
    return key.length > 3 && title.includes(key.replace(/s$/, ""));
  });
  return hit.length ? hit.map((h) => ({ icon: h.icon, label: h.label })) : [{ icon: undefined, label: s.short }];
}

/* Cities per area when `where.extra` is written as "Area: town, town. Area: town." */
function citiesFor(t: Tenant, area: string) {
  const extra = t.where.extra;
  if (!extra) return undefined;
  const hit = extra.split(/\.\s+|\.$/).find((p) => p.trim().toLowerCase().startsWith(`${area.toLowerCase()}:`));
  return hit ? hit.slice(hit.indexOf(":") + 1).trim().replace(/\.$/, "") : undefined;
}

function PhoneBadge() {
  return (
    <span aria-hidden className="grid size-8 place-items-center rounded-full bg-accent text-on-accent">
      <Phone className="size-3.5" strokeWidth={2.4} />
    </span>
  );
}

/* ───────── Header ───────── */

function Header({ t }: { t: Tenant }) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 text-ink backdrop-blur-sm">
      <div className={`flex min-h-[4.75rem] items-center justify-between gap-6 ${wrap} [&_img]:h-11 sm:[&_img]:h-12`}>
        <div className="flex items-center gap-10">
          <Logo t={t} />
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {t.nav.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="rounded-full px-3.5 py-2.5 text-[0.98rem] text-ink decoration-ink/40 underline-offset-[0.35em] transition-colors hover:underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex items-center gap-3 sm:gap-5">
          {t.contact.phone && (
            <a href={t.contact.phoneHref} className="hidden items-center gap-2.5 whitespace-nowrap text-ink hover:underline sm:inline-flex">
              <PhoneBadge />
              <span className="tabular">{t.contact.phone}</span>
            </a>
          )}
          <a href="#start" className="hidden min-h-11 items-center whitespace-nowrap rounded-full bg-ink px-5 font-display font-medium text-white transition-opacity duration-200 hover:opacity-90 min-[400px]:inline-flex sm:min-h-12 sm:px-6">
            {t.primaryAction}
          </a>
          <MobileMenu t={t} />
        </div>
      </div>
    </header>
  );
}

/* ───────── Hero: one big rounded photo card, copy and pill at the bottom left ───────── */

function Hero({ t }: { t: Tenant }) {
  const bg = t.hero.background;
  const vars = { ["--pos" as string]: bg.position ?? "center", ["--mpos" as string]: bg.mobilePosition ?? bg.position ?? "center" };
  const insets = (t.hero.photos ?? []).slice(0, 2);
  return (
    <section id="top" className="px-3 pt-1 sm:px-5 lg:px-[2.4%]">
      <div className="on-dark relative isolate overflow-hidden rounded-[1.5rem] bg-deep text-white [clip-path:inset(0_round_1.5rem)]">
        <div data-hero-media className="absolute inset-x-0 -top-[16%] -z-10 h-[116%]">
          <img
            src={asset(bg.src)}
            alt={bg.alt}
            fetchPriority="high"
            className="size-full object-cover object-[var(--mpos)] sm:object-[var(--pos)]"
            style={vars}
          />
          {t.hero.video && (
            <video
              className="absolute inset-0 size-full object-cover object-[var(--mpos)] motion-reduce:hidden sm:object-[var(--pos)]"
              style={vars}
              src={asset(t.hero.video)}
              poster={asset(bg.src)}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden
            />
          )}
        </div>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.62)_50%,rgba(0,0,0,0.3)_78%,rgba(0,0,0,0.12)_100%)] lg:bg-[linear-gradient(0deg,rgba(0,0,0,0.6)_0%,rgba(0,0,0,0.12)_55%,transparent_75%),linear-gradient(90deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.18)_48%,transparent_68%)]"
        />

        {insets.length > 0 && (
          <div className="absolute right-[4%] top-8 hidden gap-3 lg:flex">
            {insets.map((p) => (
              <div key={p.src} className="h-32 w-28 overflow-hidden rounded-[1rem] ring-4 ring-white/90">
                <img src={asset(p.src)} alt={p.alt} className="size-full object-cover" style={pos(p)} />
              </div>
            ))}
          </div>
        )}

        <div className="flex min-h-[max(36rem,min(80svh,44rem))] flex-col justify-end gap-10 px-6 pb-14 pt-40 sm:px-10 lg:min-h-[max(40rem,min(calc(100svh-6.5rem),46rem))] lg:flex-row lg:items-end lg:justify-between lg:px-[6%] lg:pb-20">
          <div className="max-w-[44rem]">
            <h1 className="font-display text-[clamp(2.4rem,4.3vw,3.9rem)] font-semibold leading-[1.04] tracking-[-0.038em]">
              {t.hero.lead} <span className="text-accent">{t.hero.highlight}</span>
              {t.hero.tail ? ` ${t.hero.tail}` : ""}
            </h1>
            <p className="mt-5 max-w-[40rem] text-[1.08rem] leading-relaxed text-white/90 sm:text-[1.15rem]">{t.hero.sub}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#start" className={`${pillAccent} min-h-14 px-7 text-[1.05rem]`}>
                {t.primaryAction}
                <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              {t.contact.phone && (
                <a
                  href={t.contact.phoneHref}
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/35 px-6 font-display font-medium transition-colors hover:border-white hover:bg-white/10"
                >
                  <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
                </a>
              )}
            </div>
            {t.settings.length > 0 && (
              <div className="mt-9 flex items-center gap-4">
                <ul className="flex -space-x-2.5" aria-hidden>
                  {t.settings.map((s) => (
                    <li key={s.label} className="grid size-11 place-items-center rounded-full bg-white text-brand-deep ring-2 ring-black/20">
                      <Icon name={s.icon} className="size-5" />
                    </li>
                  ))}
                </ul>
                <p className="max-w-[16rem] text-[0.98rem] font-semibold leading-snug">{sentenceList(t.settings.map((s) => s.label))}</p>
              </div>
            )}
          </div>
          <div className="hidden w-[24rem] shrink-0 lg:block xl:w-[25.5rem]">
            <AreaFinder t={t} />
          </div>
        </div>
        <Scallop edge="bottom" />
      </div>
      <div className="mx-auto mt-6 max-w-[40rem] px-2 lg:hidden">
        <AreaFinder t={t} />
      </div>
    </section>
  );
}

/* ───────── Intro: photo, heading and body, then a row of small icon features ───────── */

function Intro({ t }: { t: Tenant }) {
  const a = t.approach;
  return (
    <section id="approach" className={sec}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)] lg:gap-14`}>
        <figure className="aspect-[4/5] overflow-hidden rounded-[1rem] bg-soft max-lg:max-h-[26rem] max-lg:aspect-[4/3]">
          <img src={asset(a.photo.src)} alt={a.photo.alt} loading="lazy" className="size-full object-cover" />
        </figure>
        <div className="flex flex-col">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
            <div className="max-w-[40rem]">
              <h2 className={h2}>{a.title.split(" ").map((w, i) => (<span key={i} className={w.includes("-") ? "whitespace-nowrap" : undefined}>{i ? " " : ""}{w}</span>))}</h2>
              <p className="mt-5 text-[1.06rem] leading-relaxed text-ink-2">{a.body}</p>
            </div>
            <a href="#how" className={`${pillDark} shrink-0 self-start lg:mt-14`}>
              Our process
            </a>
          </div>
          {t.proofs.length > 0 && (
            <ul className="mt-auto grid grid-cols-2 gap-x-6 gap-y-9 pt-12 sm:gap-x-8 lg:pt-14 xl:grid-cols-4">
              {t.proofs.map((p) => (
                <li key={p.label} className="flex flex-col gap-4">
                  <span className="relative grid size-14 place-items-center">
                    <span aria-hidden className="absolute bottom-0 right-0 size-7 rounded-full bg-accent-soft" />
                    <Icon name={p.icon} className="relative size-11 text-brand-deep [stroke-width:1.5]" />
                  </span>
                  <p className="max-w-[16rem] text-[1.04rem] leading-snug text-ink">{p.label}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

function Values({ t }: { t: Tenant }) {
  if (!t.values) return null;
  return (
    <section aria-labelledby="values-h" className="pb-20 lg:pb-28">
      <div className={`${wrap} rounded-[1.25rem] bg-soft p-8 sm:p-12`}>
        <h2 id="values-h" className={h2}>{t.values.title}</h2>
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {t.values.items.map((v) => (
            <li key={v} className={`${tag} min-h-11 px-4 text-[1rem]`}>{v}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── Services: tinted cards, photo on top with a scalloped edge, small pill tags ───────── */

function Services({ t }: { t: Tenant }) {
  const items = t.services.items;
  return (
    <section id="services" className={`${sec} pt-0 lg:pt-4`}>
      <div className={wrap}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h2 className={`${h2} max-w-[36rem]`}>{t.services.title}</h2>
          <p className="max-w-[31rem] text-[1.04rem] leading-relaxed text-ink-2">{t.services.intro}</p>
        </div>
        <ul className="mt-12 grid grid-cols-6 gap-6 lg:mt-14 lg:gap-8">
          {items.map((s, i) => (
            <li key={s.id} className={`${span6(items.length, i)} flex flex-col overflow-hidden rounded-[1.25rem] bg-soft`}>
              <figure className="relative h-60 overflow-hidden lg:h-72">
                <img src={asset(s.photo)} alt={s.alt} loading="lazy" className="size-full object-cover" />
                <Scallop edge="top" />
              </figure>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className={`${h3} [text-wrap:pretty]`}>{s.title}</h3>
                <p className="mt-3 text-[1rem] leading-relaxed text-ink-2">{s.body}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {tagsFor(t, s).map((g) => (
                    <span key={g.label} className={tag}>
                      {g.icon && <Icon name={g.icon} className="size-3.5 text-brand-deep" />}
                      {g.label}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── Team: the dark band ───────── */

function teamCols(n: number) {
  if (n <= 4) return n;
  if (n % 4 === 0) return 4;
  if (n % 3 === 0) return 3;
  if (n % 5 === 0) return 5;
  return 4;
}

function Team({ t }: { t: Tenant }) {
  const team = t.team;
  if (!team) return null;
  const people = team.people;
  const round = team.style === "round";
  const small = people.length <= 2;
  const cols = teamCols(people.length);
  const basis = { 3: "lg:basis-[calc((100%-4rem)/3)]", 4: "lg:basis-[calc((100%-6rem)/4)]", 5: "lg:basis-[calc((100%-8rem)/5)]" }[cols] ?? "";
  return (
    <section id="team" className="on-dark bg-deep py-20 text-white lg:py-28">
      <div className={wrap}>
        <div className="mx-auto max-w-[46rem] text-center">
          <h2 className={h2}>{team.title}</h2>
          <p className="mt-5 text-[1.06rem] leading-relaxed text-on-deep-muted">{team.intro}</p>
        </div>

        {small ? (
          <ul className={`mx-auto mt-14 grid gap-6 ${people.length === 2 ? "lg:grid-cols-2" : "max-w-[52rem]"}`}>
            {people.map((p) => (
              <li key={p.name} className="grid overflow-hidden rounded-[1.25rem] bg-white/[0.06] sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
                <figure className="aspect-[4/5] overflow-hidden bg-white/5 sm:aspect-auto sm:min-h-[22rem]">
                  {p.photo && <img src={asset(p.photo)} alt={p.alt ?? p.name} loading="lazy" className={`size-full ${round ? "object-contain p-8" : "object-cover"}`} />}
                </figure>
                <div className="flex flex-col justify-end p-7 sm:p-8">
                  <h3 className={h3}>{p.name}</h3>
                  <p className="mt-1.5 font-medium text-accent">{p.role}</p>
                  {p.bio && <p className="mt-4 leading-relaxed text-on-deep-muted">{p.bio}</p>}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-12">
            {people.map((p) => (
              <li key={p.name} className={`basis-full sm:basis-[calc((100%-2rem)/2)] ${basis}`}>
                <figure className="aspect-[9/10] overflow-hidden rounded-[1.25rem] bg-white/[0.06]">
                  {p.photo && <img src={asset(p.photo)} alt={p.alt ?? p.name} loading="lazy" className={`size-full ${round ? "object-contain p-6" : "object-cover"}`} />}
                </figure>
                <h3 className="mt-5 font-display text-[1.2rem] font-semibold tracking-[-0.02em]">{p.name}</h3>
                <p className="mt-1 text-[0.98rem] font-medium text-accent">{p.role}</p>
                {p.bio && <p className="mt-3 text-[0.96rem] leading-relaxed text-on-deep-muted">{p.bio}</p>}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#start" className={`${pillAccent} min-h-14 px-7`}>
            {t.primaryAction}
            <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────── How it works: heading and pill on the left, the steps in one tinted panel ───────── */

function How({ t }: { t: Tenant }) {
  const s = t.steps;
  return (
    <section id="how" className={sec}>
      <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20`}>
        <div className="flex flex-col lg:sticky lg:top-28 lg:self-start">
          <h2 className={h2}>{s.title}</h2>
          <p className="mt-5 max-w-[34rem] text-[1.06rem] leading-relaxed text-ink-2">{s.intro}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#start" className={pillDark}>
              {t.primaryAction}
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            {t.contact.phone && (
              <a href={t.contact.phoneHref} className="inline-flex min-h-12 items-center justify-center gap-2.5 px-2 text-ink hover:underline">
                <PhoneBadge /> <span className="tabular">{t.contact.phone}</span>
              </a>
            )}
          </div>
        </div>
        <ol className="rounded-[1.25rem] bg-soft px-6 py-2 sm:px-9">
          {s.items.map((st, i) => (
            <li key={st.title} className={`flex gap-5 py-7 sm:gap-6 ${i > 0 ? `border-t ${dotted}` : ""}`}>
              <span className="tabular grid size-12 shrink-0 place-items-center rounded-full bg-accent text-[1.1rem] font-semibold text-on-accent">{i + 1}</span>
              <div className="pt-1">
                <h3 className={h3}>{st.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{st.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── The approach points, laid out like the template's figures row with dotted rules ───────── */

function Points({ t }: { t: Tenant }) {
  const pts = t.approach.points;
  if (!pts.length) return null;
  const c = pts.length % 4 === 0 ? 4 : pts.length % 3 === 0 ? 3 : 2;
  const cols = { 4: "lg:grid-cols-4", 3: "lg:grid-cols-3", 2: "lg:grid-cols-2" }[c];
  return (
    <section aria-label="How we work with families" className="pb-6 lg:pb-8">
      <ul className={`${wrap} grid gap-y-10 sm:grid-cols-2 ${cols}`}>
        {pts.map(([title, body], i) => (
          <li key={title} className={`flex flex-col gap-3 sm:pr-8 ${dotted} ${i % 2 === 1 ? "sm:border-l sm:pl-8" : "sm:border-l-0 sm:pl-0"} ${i % c !== 0 ? "lg:border-l lg:pl-8" : "lg:border-l-0 lg:pl-0"}`}>
            <h3 className="font-display text-[clamp(1.4rem,1.9vw,1.75rem)] font-semibold tracking-[-0.03em] text-brand-deep">{title}</h3>
            <p className="text-[1rem] leading-relaxed text-ink-2">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── Optional sections ───────── */

function Gallery({ t }: { t: Tenant }) {
  const g = t.gallery;
  if (!g) return null;
  return (
    <section id="gallery" className={sec}>
      <div className={wrap}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h2 className={`${h2} max-w-[36rem]`}>{g.title}</h2>
          <p className="max-w-[31rem] text-[1.04rem] leading-relaxed text-ink-2">{g.intro}</p>
        </div>
        <ul className="mt-12 grid grid-cols-6 gap-6 lg:gap-8">
          {g.items.map((p, i) => (
            <li key={p.src} className={span6(g.items.length, i)}>
              <figure className="relative h-64 overflow-hidden rounded-[1.25rem] bg-soft lg:h-80">
                <img src={asset(p.src)} alt={p.alt} loading="lazy" className="size-full object-cover" style={pos(p)} />
                {p.caption && <figcaption className={`${tag} absolute bottom-4 left-4 shadow-sm`}>{p.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Story({ t }: { t: Tenant }) {
  const s = t.story;
  if (!s) return null;
  return (
    <section id="story" className={sec}>
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
        <figure className="aspect-[5/4] overflow-hidden rounded-[1.25rem] bg-soft">
          <img src={asset(s.photo.src)} alt={s.photo.alt} loading="lazy" className="size-full object-cover" style={pos(s.photo as Photo)} />
        </figure>
        <div>
          <h2 className={h2}>{s.title}</h2>
          <div className="mt-6 grid gap-4 text-[1.04rem] leading-relaxed text-ink-2">
            {s.paragraphs.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
          </div>
          {s.signoff && (
            <p className="mt-7">
              <span className="block font-display text-[1.1rem] font-semibold text-ink">{s.signoff.name}</span>
              <span className="text-ink-2">{s.signoff.role}</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function Voice({ t }: { t: Tenant }) {
  const v = t.voice;
  if (!v) return null;
  return (
    <section aria-label="In our words" className="pb-20 lg:pb-28">
      <figure className={`${wrap}`}>
        <div className="rounded-[1.25rem] bg-soft px-7 py-12 sm:px-14 sm:py-16">
          <blockquote className="max-w-[52rem] font-display text-[clamp(1.4rem,2.3vw,2rem)] font-medium leading-snug tracking-[-0.02em] text-ink">
            {v.quote}
          </blockquote>
          <figcaption className="mt-7">
            <span className="block font-semibold text-ink">{v.name}</span>
            <span className="text-ink-2">{v.role}</span>
          </figcaption>
        </div>
      </figure>
    </section>
  );
}

function Reviews({ t }: { t: Tenant }) {
  const r = t.reviews;
  if (!r) return null;
  return (
    <section id="reviews" className={sec}>
      <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className={h2}>{r.title}</h2>
          {r.intro && <p className="mt-5 max-w-[30rem] text-[1.06rem] leading-relaxed text-ink-2">{r.intro}</p>}
          <a href="#start" className={`${pillDark} mt-9`}>{t.primaryAction}</a>
        </div>
        <ul className="grid gap-6">
          {r.items.map((q) => (
            <li key={q.name + q.quote.slice(0, 20)} className={`border-b pb-8 ${dotted}`}>
              <blockquote className="text-[1.12rem] leading-relaxed text-ink">{q.quote}</blockquote>
              <p className="mt-5 flex items-center gap-3">
                <span aria-hidden className="grid size-11 place-items-center rounded-full bg-accent font-display font-semibold text-on-accent">{q.name.charAt(0)}</span>
                <span>
                  <span className="block font-semibold text-ink">{q.name}</span>
                  {q.detail && <span className="text-[0.95rem] text-ink-2">{q.detail}</span>}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── Where we work: one tinted card per area ───────── */

function Where({ t }: { t: Tenant }) {
  const w = t.where;
  const parsed = t.areas.map((a) => ({ name: a.name, cities: citiesFor(t, a.name) }));
  const allParsed = parsed.every((p) => p.cities);
  const n = parsed.length;
  const cols = n % 4 === 0 ? "lg:grid-cols-4" : n % 3 === 0 ? "lg:grid-cols-3" : n === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3";
  return (
    <section id="where" className={sec}>
      <div className={wrap}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-[44rem]">
            <h2 className={h2}>{w.title}</h2>
            <p className="mt-5 text-[1.06rem] leading-relaxed text-ink-2">{w.body}</p>
          </div>
          {t.settings.length > 0 && (
            <ul className="flex shrink-0 flex-wrap gap-2 lg:justify-end" aria-label="Where therapy happens">
              {t.settings.map((s) => (
                <li key={s.label} className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-soft px-4 text-[0.92rem] text-ink">
                  <Icon name={s.icon} className="size-4 text-brand-deep" /> {s.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        <ul className={`mt-12 grid gap-6 sm:grid-cols-2 ${cols}`}>
          {parsed.map((a, i) => (
            <li
              key={a.name}
              className={`flex flex-col rounded-[1.25rem] bg-soft p-7 ${n % 2 === 1 && i === n - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              <span className="grid size-11 place-items-center rounded-full bg-white text-brand-deep">
                <MapPin aria-hidden className="size-5" />
              </span>
              <h3 className={`${h3} mt-6`}>{a.name}</h3>
              {a.cities && <p className={`mt-3 border-t pt-3 text-[0.98rem] leading-relaxed text-ink-2 ${dotted}`}>{a.cities}</p>}
            </li>
          ))}
        </ul>

        {w.extra && !allParsed && <p className="mt-8 max-w-[62rem] leading-relaxed text-ink-2">{w.extra}</p>}

        {(w.office || w.photo) && (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {w.office && (
              <div className="flex flex-col justify-between gap-6 rounded-[1.25rem] bg-soft p-7 sm:flex-row sm:items-center">
                <div>
                  <h3 className={h3}>{w.office.label}</h3>
                  <p className="mt-2 text-ink-2">{w.office.lines.join(", ")}</p>
                </div>
              </div>
            )}
            {w.photo && (
              <figure className="h-64 overflow-hidden rounded-[1.25rem] bg-soft">
                <img src={asset(w.photo.src)} alt={w.photo.alt} loading="lazy" className="size-full object-cover" />
              </figure>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */

function Faq({ t }: { t: Tenant }) {
  return (
    <section id="faq" className={`${sec} pt-0 lg:pt-0`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className={h2}>Common questions</h2>
          {t.contact.phone ? (
            <p className="mt-5 max-w-[26rem] text-[1.06rem] leading-relaxed text-ink-2">
              Something else on your mind? Call us at{" "}
              <a href={t.contact.phoneHref} className="tabular whitespace-nowrap font-semibold text-brand-deep underline decoration-brand-deep/30 hover:decoration-brand-deep">
                {t.contact.phone}
              </a>
              .
            </p>
          ) : (
            <p className="mt-5 max-w-[26rem] text-[1.06rem] leading-relaxed text-ink-2">Something else on your mind? Send us a note below.</p>
          )}
        </div>
        <div className={`border-t ${dotted}`}>
          {t.faqs.map((f) => (
            <details key={f.q} className={`group border-b ${dotted}`}>
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-[1.14rem] font-medium tracking-[-0.01em] text-ink transition-colors hover:text-brand-deep">
                {f.q}
                <span aria-hidden className="faq-icon grid size-9 shrink-0 place-items-center rounded-full bg-soft text-brand-deep group-open:bg-accent group-open:text-on-accent">
                  <Plus className="size-4" strokeWidth={2.4} />
                </span>
              </summary>
              <p className="max-w-[44rem] pb-7 pr-12 leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Contact: the template's tinted schedule panel, with the form in it ───────── */

function Start({ t }: { t: Tenant }) {
  return (
    <section id="start" className="pb-24 lg:pb-32">
      <div className={wrap}>
        <div className="grid gap-10 rounded-[1.5rem] bg-soft p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:p-14">
          <div className="flex flex-col">
            <h2 className={h2}>{t.start.title}</h2>
            <p className="mt-5 max-w-[32rem] text-[1.06rem] leading-relaxed text-ink-2">{t.start.body}</p>
            <ul className="mt-9 grid gap-4">
              {t.contact.phone && (
                <li>
                  <a href={t.contact.phoneHref} className="inline-flex min-h-11 items-center gap-3 font-display text-[1.15rem] font-medium text-ink hover:underline">
                    <span className="grid size-11 place-items-center rounded-full bg-accent text-on-accent"><Phone aria-hidden className="size-4" /></span>
                    <span className="tabular">{t.contact.phone}</span>
                  </a>
                </li>
              )}
              {t.contact.email && (
                <li>
                  <a href={`mailto:${t.contact.email}`} className="inline-flex min-h-11 items-center gap-3 font-display text-[1.15rem] font-medium text-ink hover:underline">
                    <span className="grid size-11 place-items-center rounded-full bg-white text-brand-deep"><Mail aria-hidden className="size-4" /></span>
                    {t.contact.email}
                  </a>
                </li>
              )}
            </ul>
            {t.proofs.length > 0 && (
              <ul className="mt-auto flex flex-wrap gap-2 pt-10">
                {t.proofs.slice(0, 2).map((p) => (
                  <li key={p.label} className={tag}>
                    <Icon name={p.icon} className="size-3.5 text-brand-deep" /> {p.label}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <CallbackForm t={t} />
        </div>
      </div>
    </section>
  );
}

/* ───────── Footer: dark band with the scalloped top ───────── */

function Footer({ t }: { t: Tenant }) {
  const n = t.footer.length;
  const grid = n >= 3 ? "lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))]" : "lg:grid-cols-[minmax(0,1.3fr)_repeat(2,minmax(0,1fr))]";
  return (
    <footer className="on-dark relative mt-[10px] bg-deep text-white">
      <Scallop edge="bottom" color="var(--t-deep)" className="-top-[10px]" />
      <div className={`${wrap} pb-12 pt-20`}>
        <div className={`grid gap-12 sm:grid-cols-2 ${grid}`}>
          <div>
            <Logo t={t} onDark />
            <ul className="mt-8 grid gap-3 text-on-deep-muted">
              {t.contact.phone && (
                <li>
                  <a href={t.contact.phoneHref} className="inline-flex min-h-8 items-center gap-2.5 hover:text-white hover:underline">
                    <Phone aria-hidden className="size-4 text-accent" /> <span className="tabular">{t.contact.phone}</span>
                  </a>
                </li>
              )}
              {t.contact.email && (
                <li>
                  <a href={`mailto:${t.contact.email}`} className="inline-flex min-h-8 items-center gap-2.5 hover:text-white hover:underline">
                    <Mail aria-hidden className="size-4 text-accent" /> {t.contact.email}
                  </a>
                </li>
              )}
              {t.contact.fax && (
                <li className="inline-flex items-center gap-2.5">
                  <Printer aria-hidden className="size-4 text-accent" /> Fax <span className="tabular">{t.contact.fax}</span>
                </li>
              )}
              {t.contact.address && (
                <li className="inline-flex items-start gap-2.5">
                  <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-accent" /> <span>{t.contact.address.join(", ")}</span>
                </li>
              )}
              {!t.contact.phone && (
                <li>
                  <a href="#start" className="inline-flex items-center gap-2.5 hover:text-white hover:underline">
                    <ArrowRight aria-hidden className="size-4 text-accent" /> {t.primaryAction}
                  </a>
                </li>
              )}
            </ul>
          </div>
          {t.footer.slice(0, 3).map(([h, items]) => (
            <div key={h}>
              <h2 className="font-display text-[1.15rem] font-semibold tracking-[-0.02em]">{h}</h2>
              <ul className="mt-5 grid gap-1.5 text-on-deep-muted">
                {items.map((x) => (
                  <li key={x}>
                    <a href={anchorFor(t, x)} className="inline-flex min-h-8 items-center transition-colors hover:text-white hover:underline">
                      {x}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={`mt-16 flex flex-col justify-between gap-3 border-t border-dotted border-white/30 pt-7 text-[0.9rem] text-on-deep-muted sm:flex-row`}>
          <p className="shrink-0">© 2026 {t.copyrightName}. All rights reserved.</p>
          <p className="sm:max-w-[62%] sm:text-right">
            Homepage design preview prepared by Growna for {t.name}.{t.previewNote ? " " + t.previewNote : ""}
          </p>
        </div>
      </div>
    </footer>
  );
}

export function PaediaPage({ t }: { t: Tenant }) {
  return (
    <>
      <Header t={t} />
      <main id="main">
        <Hero t={t} />
        <Intro t={t} />
        <Values t={t} />
        <Services t={t} />
        <Team t={t} />
        <How t={t} />
        <Points t={t} />
        <Gallery t={t} />
        <Story t={t} />
        <Voice t={t} />
        <Reviews t={t} />
        <Where t={t} />
        <Faq t={t} />
        <Start t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
