/* eslint-disable @next/next/no-img-element */
import {
  ArrowRight,
  Clock,
  HeartHandshake,
  Mail,
  MapPin,
  MessagesSquare,
  Phone,
  Printer,
  Sparkles,
  UserRoundCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { asset } from "@/tenants";
import type { Person, Photo, Tenant } from "@/tenants/types";
import { AreaFinder, CallbackForm, MobileMenu } from "../client";
import { Icon } from "../icons";
import { InsuranceStrip, Logo, Socials, anchorFor, pos } from "../kit";
import { B5, EmailText, b5Attr } from "../b5";

/*
 * Healyra skin: a calm clinic page. A floating pill navbar over a full-bleed rounded hero photo,
 * a thin asterisk over a large centred statement, soft white cards with tinted icon tiles,
 * a brand band of tall photo cards, lavender frames around photos and forms, and a giant
 * pale wordmark under the footer. Headings stay in the display face at weight 500.
 */

const wrap = "mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-[3.75rem]";
const h2 = "font-display text-[clamp(2.3rem,4.3vw,4rem)] font-normal";
const lead = "text-[1.08rem] leading-relaxed text-ink-2";
/* Lavender frame that holds photos, panels and the form, as the reference frames its cards */
const frame = "rounded-[2rem] bg-[color-mix(in_oklab,var(--t-accent)_13%,white)] p-2";
const card = "rounded-[1.5rem] border-[3px] border-[color-mix(in_oklab,var(--t-accent)_10%,white)] bg-white";
/* Tinted square tile for icons and step numbers; white sits on the deep brand end */
const tile =
  "grid shrink-0 place-items-center rounded-[1rem] bg-[linear-gradient(150deg,color-mix(in_oklab,var(--t-brand-deep)_80%,white),var(--t-brand-deep))] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_0_0_4px_color-mix(in_oklab,var(--t-accent)_14%,white)]";
const accentCard =
  "rounded-[1.75rem] bg-accent bg-[linear-gradient(140deg,color-mix(in_oklab,var(--t-accent)_52%,white),var(--t-accent)_80%)] text-on-accent shadow-[0_0_0_5px_color-mix(in_oklab,var(--t-accent)_22%,white)]";
const btnAccent =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-accent bg-[linear-gradient(135deg,color-mix(in_oklab,var(--t-accent)_58%,white),var(--t-accent)_75%)] px-6 font-semibold text-on-accent shadow-[inset_0_1px_0_rgb(255_255_255/0.45),0_12px_26px_-14px_var(--t-brand-deep)] transition-[transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.45),0_18px_30px_-14px_var(--t-brand-deep)] active:translate-y-0";
const btnWhite =
  "group inline-flex min-h-13 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-white px-6 font-semibold text-ink shadow-[0_12px_26px_-16px_rgb(0_0_0/0.5)] transition-[transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-0.5 hover:shadow-[0_18px_30px_-16px_rgb(0_0_0/0.55)] active:translate-y-0";

function Arrow({ className = "" }: { className?: string }) {
  return <ArrowRight aria-hidden className={`size-[1.05rem] transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 ${className}`} />;
}

/* The thin asterisk the reference sets above its statement */
function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round">
      {[0, 45, 90, 135].map((a) => (
        <line key={a} x1="32" y1="3" x2="32" y2="61" transform={`rotate(${a} 32 32)`} />
      ))}
    </svg>
  );
}

const initials = (name: string) =>
  name
    .split(",")[0]
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

/* A 2-col (sm) / 3-col (lg) grid whose short last row sits centred instead of ragged */
function centred(i: number, n: number) {
  const r = n % 3;
  let c = "lg:col-span-2";
  if (r === 1 && i === n - 1) c += " lg:col-start-3";
  if (r === 2 && i === n - 2) c += " lg:col-start-2";
  if (n % 2 === 1 && i === n - 1) c += " sm:col-span-2 sm:w-[calc(50%-0.75rem)] sm:justify-self-center lg:w-auto lg:justify-self-stretch";
  return c;
}

/* ───────────── Header ───────────── */

function Header({ t }: { t: Tenant }) {
  return (
    <header className="pointer-events-none sticky top-0 z-40 h-0">
      <div className={`${wrap} pt-3 sm:pt-5`}>
        <div className="pointer-events-auto rounded-full bg-white/40 p-1.5 shadow-[0_18px_40px_-26px_rgb(0_0_0/0.5)] ring-1 ring-white/60 backdrop-blur-md">
          <div className="relative flex h-16 items-center justify-between gap-4 rounded-full bg-white pl-4 pr-2 sm:pl-5 [&_#mobile-nav]:mt-3 [&_#mobile-nav]:rounded-[1.75rem] [&_#mobile-nav]:border [&_#mobile-nav]:border-line">
            <div className="shrink-0 [&_img]:h-9 sm:[&_img]:h-10">
              <Logo t={t} />
            </div>
            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-0.5">
                {t.nav.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="whitespace-nowrap rounded-full px-3.5 py-2.5 text-[0.98rem] text-ink transition-colors duration-200 hover:bg-soft hover:text-brand-deep 2xl:px-4">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-2">
              {t.contact.phone && (
                <>
                  <a href={t.contact.phoneHref} className="hidden min-h-11 items-center gap-2 whitespace-nowrap px-3 font-semibold text-ink transition-colors hover:text-brand-deep lg:inline-flex xl:hidden 2xl:inline-flex">
                    <Phone aria-hidden className="size-4 text-brand-deep" />
                    <span className="tabular">{t.contact.phone}</span>
                  </a>
                  {/* Between xl and 2xl the full nav needs the room, so the number folds into an icon button */}
                  <a href={t.contact.phoneHref} aria-label={`Call ${t.contact.phone}`} className="hidden size-11 place-items-center rounded-full bg-soft text-brand-deep xl:grid 2xl:hidden">
                    <Phone aria-hidden className="size-[1.1rem]" />
                  </a>
                </>
              )}
              <a href="#start" className={`${btnAccent} max-sm:hidden`}>
                {t.primaryAction}
                <Arrow />
              </a>
              <MobileMenu t={t} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ───────────── Hero ───────────── */

function HeroTitle({ t, className = "" }: { t: Tenant; className?: string }) {
  return (
    <h1 className={`font-display font-normal leading-[0.98]! tracking-[-0.04em]! ${className}`}>
      {t.hero.lead}{" "}
      <span className="whitespace-nowrap text-[color-mix(in_oklab,var(--t-accent)_42%,white)]">
        {t.hero.highlight}
        <Sparkle className="ml-[0.18em] inline-block size-[0.46em] align-[0.42em] text-[color-mix(in_oklab,var(--t-accent)_60%,white)]" />
      </span>
      {t.hero.tail ? ` ${t.hero.tail}` : ""}
    </h1>
  );
}

function HeroActions({ t }: { t: Tenant }) {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
      <a href="#start" className={btnWhite}>
        <Arrow className="text-brand-deep" />
        {t.primaryAction}
      </a>
      {t.contact.phone && (
        <a href={t.contact.phoneHref} className="inline-flex min-h-11 items-center gap-2 font-semibold text-white underline decoration-white/40 hover:decoration-white">
          <Phone aria-hidden className="size-4" />
          <span className="tabular">{t.contact.phone}</span>
        </a>
      )}
    </div>
  );
}

function HeroFinder({ t }: { t: Tenant }) {
  return (
    <div className="relative z-10 mx-auto -mt-14 w-full max-w-[47rem] px-4 sm:-mt-16 sm:px-8">
      <div className={`${frame} [--r-card:1.6rem]`}>
        <AreaFinder t={t} />
      </div>
    </div>
  );
}

/* Split hero, for a portrait family photo that a full-bleed landscape crop would blow up:
   copy on the deep brand field, the photo whole in a lavender frame beside it */
function HeroSplit({ t }: { t: Tenant }) {
  const bg = t.hero.background;
  const wide = Boolean(bg.aspect);
  return (
    <section id="top" className="relative">
      <div className="relative isolate overflow-hidden rounded-b-[2rem] bg-brand text-on-brand sm:rounded-b-[2.75rem]">
        <div aria-hidden className="absolute -right-40 -top-40 -z-10 size-[36rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--t-accent)_26%,transparent),transparent)]" />
        <div className={`${wrap} grid items-center gap-12 pb-28 pt-32 sm:pb-32 ${wide ? "lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]" : "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"} lg:gap-16 lg:pb-36 lg:pt-40`}>
          <div>
            <HeroTitle t={t} className="max-w-[12ch] text-[clamp(3rem,6.2vw,5.6rem)]" />
            <p className="mt-8 max-w-[34rem] text-[1.1rem] leading-relaxed text-on-brand-muted">{t.hero.sub}</p>
            <HeroActions t={t} />
          </div>
          <div data-hero-media className="rounded-[2rem] bg-white/12 p-2 ring-1 ring-white/15 lg:justify-self-end">
            <figure className="overflow-hidden rounded-[1.6rem] bg-deep">
              <img
                src={asset(bg.src)}
                alt={bg.alt}
                className={`hero-photo w-full object-cover ${wide ? "lg:w-[min(42rem,46vw)]" : "aspect-[10/11] lg:w-[min(36rem,40vw)]"}`}
                style={{ objectPosition: bg.position ?? "center", aspectRatio: bg.aspect }}
                fetchPriority="high"
              />
            </figure>
          </div>
        </div>
      </div>
      <HeroFinder t={t} />
    </section>
  );
}

function Hero({ t }: { t: Tenant }) {
  if (t.hero.layout === "split") return <HeroSplit t={t} />;
  const bg = t.hero.background;
  return (
    <section id="top" className="relative">
      <div className="relative isolate flex min-h-[max(42rem,100svh)] flex-col justify-end overflow-hidden rounded-b-[2rem] bg-deep text-white sm:rounded-b-[2.75rem] lg:min-h-[min(58rem,100svh)]">
        <div data-hero-media className="absolute inset-0 -z-20">
          <img
            src={asset(bg.src)}
            alt={bg.alt}
            className="hero-photo size-full object-cover"
            style={{ objectPosition: bg.position ?? "center" }}
            fetchPriority="high"
          />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,color-mix(in_oklab,var(--t-deep)_92%,transparent)_0%,color-mix(in_oklab,var(--t-deep)_72%,transparent)_42%,color-mix(in_oklab,var(--t-deep)_12%,transparent)_80%,color-mix(in_oklab,var(--t-deep)_30%,transparent)_100%)] lg:bg-[linear-gradient(0deg,color-mix(in_oklab,var(--t-deep)_88%,transparent)_0%,color-mix(in_oklab,var(--t-deep)_50%,transparent)_34%,transparent_66%,color-mix(in_oklab,var(--t-deep)_22%,transparent)_100%)]"
        />
        <div className={`${wrap} grid gap-8 pb-24 pt-36 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-end lg:gap-16 lg:pb-36`}>
          <HeroTitle t={t} className="max-w-[13ch] text-[clamp(3rem,6.7vw,6rem)]" />
          <div className="max-w-[31rem] lg:justify-self-end lg:pb-2">
            <p className="text-[1.08rem] leading-relaxed text-white/90">{t.hero.sub}</p>
            <HeroActions t={t} />
          </div>
        </div>
      </div>
      <HeroFinder t={t} />
    </section>
  );
}

/* ───────────── Statement + proofs (the reference's asterisk, big centred paragraph and logo strip) ───────────── */

function Statement({ t }: { t: Tenant }) {
  const a = t.approach;
  return (
    <section className="pb-24 pt-20 lg:pb-32 lg:pt-28">
      <div className={`${wrap} text-center`}>
        <Sparkle className="mx-auto size-14 text-accent sm:size-[4.5rem]" />
        <h2 className="mx-auto mt-7 max-w-[24ch] font-display text-[clamp(1.4rem,2.1vw,1.85rem)] font-medium leading-[1.2]! tracking-[-0.02em]! text-brand-deep">
          {a.title}
        </h2>
        <p
          data-reveal
          className="mx-auto mt-7 max-w-[64rem] font-display text-[clamp(1.75rem,3.5vw,3.3rem)] font-medium leading-[1.13] tracking-[-0.032em] text-ink [text-wrap:balance]"
        >
          {a.body}
        </p>
        {t.proofs.length > 0 && (
          <ul className="mx-auto mt-16 grid max-w-[72rem] gap-x-8 gap-y-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {t.proofs.map((p) => (
              <li key={p.label} className="flex flex-col items-center gap-3 text-[0.98rem] leading-snug text-ink-2">
                <span className="grid size-11 place-items-center rounded-full bg-soft text-brand-deep">
                  <Icon name={p.icon} className="size-5" />
                </span>
                <span className="max-w-[24ch] font-semibold text-ink">{p.label}</span>
              </li>
            ))}
          </ul>
        )}
        {t.badges && t.badges.length > 0 && (
          <div className="mx-auto mt-16 max-w-[60rem] border-t border-line pt-10 lg:mt-20">
            <p className="text-[0.95rem] font-semibold text-ink-2">Accreditations and memberships</p>
            <ul className="mt-6 flex flex-wrap items-start justify-center gap-x-10 gap-y-6">
              {t.badges.map((b) => (
                <li key={b.name} className="flex w-[11rem] flex-col items-center gap-3 text-center">
                  {b.logo && (
                    <span className="grid h-20 place-items-center">
                      <img src={asset(b.logo)} alt="" loading="lazy" className="max-h-20 w-auto max-w-[10rem] object-contain" />
                    </span>
                  )}
                  <span className="text-[0.9rem] font-semibold leading-snug text-ink">{b.name}</span>
                  {b.detail && <span className="-mt-2 text-[0.85rem] leading-snug text-ink-2">{b.detail}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────────── Feature cards with tinted icon tiles, plus one rounded image card ───────────── */

const POINT_ICONS: LucideIcon[] = [MessagesSquare, Users, UserRoundCheck, Clock, HeartHandshake, Sparkles];

function Features({ t }: { t: Tenant }) {
  const a = t.approach;
  const total = a.points.length + 1;
  const photoLg = ["", "lg:col-span-3", "lg:col-span-2"][total % 3];
  const photoSm = total % 2 === 1 ? "sm:col-span-2" : "";
  return (
    <section className="pb-24 lg:pb-28">
      <div className={wrap}>
        <h2 className={`mx-auto max-w-[20ch] text-center ${h2}`}>What to expect from {t.name}</h2>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {a.points.map(([title, body], i) => {
            const I = POINT_ICONS[i % POINT_ICONS.length];
            return (
              <li key={title} className={`${card} flex flex-col p-6 lg:p-7`}>
                <span className={`${tile} size-14`}>
                  <I aria-hidden className="size-6" strokeWidth={1.9} />
                </span>
                <h3 className="mt-12 font-display text-[clamp(1.45rem,1.9vw,1.75rem)] font-medium leading-[1.12]! tracking-[-0.025em]! text-ink lg:mt-16">{title}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-2">{body}</p>
              </li>
            );
          })}
          {a.photo.src ? (
            <li className={`relative min-h-[18rem] ${photoSm} ${photoLg}`}>
              <figure className="absolute inset-0 overflow-hidden rounded-[1.5rem] bg-soft">
                <img src={asset(a.photo.src)} alt={a.photo.alt} loading="lazy" className="size-full object-cover" style={pos(a.photo as Photo)} />
              </figure>
            </li>
          ) : (
            /* No photo left that is not already on the page: the cell becomes a calm call to action */
            <li className={`${accentCard} flex min-h-[18rem] flex-col justify-between gap-10 p-7 sm:p-8 ${photoSm} ${photoLg}`}>
              <div>
                <Sparkle className="size-9" />
                <p className="mt-6 max-w-[16ch] font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.03em] [text-wrap:balance]">{t.start.title}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <a href="#start" className={btnWhite}>
                  {t.primaryAction}
                  <Arrow />
                </a>
                {t.contact.phone && (
                  <a href={t.contact.phoneHref} className="inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-current/35 hover:decoration-current">
                    <Phone aria-hidden className="size-4" />
                    <span className="tabular">{t.contact.phone}</span>
                  </a>
                )}
              </div>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── Services: the brand band of tall photo cards ───────────── */

function Services({ t }: { t: Tenant }) {
  const s = t.services;
  return (
    <section id="services" className="on-dark bg-brand py-24 text-on-brand lg:py-32">
      <div className={wrap}>
        <div className="mx-auto max-w-[52rem] text-center">
          <h2 className={h2}>{s.title}</h2>
          <p className="mx-auto mt-6 max-w-[54ch] text-[1.08rem] leading-relaxed text-on-brand-muted">{s.intro}</p>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-6">
          {s.items.map((it, i) => (
            <li key={it.id} className={centred(i, s.items.length)}>
              <figure className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-deep shadow-[0_0_0_3px_rgb(255_255_255/0.14)]">
                <img src={asset(it.photo)} alt={it.alt} loading="lazy" className="absolute inset-0 size-full object-cover" style={{ objectPosition: (it as { position?: string }).position ?? "center" }} />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,rgb(0_0_0/0.9)_0%,rgb(0_0_0/0.66)_36%,transparent_70%)]" />
                <figcaption className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
                  <h3 className="font-display text-[clamp(1.4rem,1.8vw,1.65rem)] font-medium leading-[1.1]! tracking-[-0.025em]! text-white">{it.title}</h3>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-white/85">{it.body}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="mt-14 flex justify-center">
          <a href="#start" className={btnAccent}>
            {t.primaryAction}
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Where we work: framed photo card with an info panel, area list beside it ───────────── */

function ContactLines({ t }: { t: Tenant }) {
  const c = t.contact;
  const label = "text-[0.95rem] font-semibold text-ink";
  const val = "mt-1.5 inline-flex items-center gap-2 text-ink-2 transition-colors hover:text-brand-deep";
  return (
    <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      {c.phone && (
        <div>
          <dt className={label}>Phone</dt>
          <dd><a href={c.phoneHref} className={val}><Phone aria-hidden className="size-4 text-brand-deep" /><span className="tabular">{c.phone}</span></a></dd>
        </div>
      )}
      {c.email && (
        <div>
          <dt className={label}>Email</dt>
          <dd><a href={`mailto:${c.email}`} className={`${val} [overflow-wrap:anywhere]`}><Mail aria-hidden className="size-4 shrink-0 text-brand-deep" /><EmailText email={c.email} slug={t.slug} /></a></dd>
        </div>
      )}
      {c.fax && (
        <div>
          <dt className={label}>Fax</dt>
          <dd className="mt-1.5 inline-flex items-center gap-2 text-ink-2"><Printer aria-hidden className="size-4 text-brand-deep" /><span className="tabular">{c.fax}</span></dd>
        </div>
      )}
      {c.address && (
        <div className="sm:col-span-2">
          <dt className={label}>Address</dt>
          <dd className="mt-1.5 text-ink-2">{c.address.map((l) => <span key={l} className="block">{l}</span>)}</dd>
        </div>
      )}
    </dl>
  );
}

function Where({ t }: { t: Tenant }) {
  const w = t.where;
  const ph = w.photo ?? t.hero.photos?.[0];
  if (!ph) {
    /* No clinic photo (home and community practices): one centred column, the regions as a card grid */
    return (
      <section id="where" className="py-24 lg:py-28">
        <div className={wrap}>
          <div className="mx-auto max-w-[54rem] text-center">
            <h2 className={h2}>{w.title}</h2>
            <p className={`mx-auto mt-6 max-w-[60ch] ${lead}`}>{w.body}</p>
          </div>
          {t.settings.length > 0 && (
            <ul className="mt-9 flex flex-wrap justify-center gap-2">
              {t.settings.map((s) => (
                <li key={s.label} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-soft px-4 text-[0.95rem] font-semibold text-brand-deep">
                  <Icon name={s.icon} className="size-4" />
                  {s.label}
                </li>
              ))}
            </ul>
          )}
          <div className={`${frame} mx-auto mt-12 max-w-[64rem]`}>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {t.areas.map((a) => (
                <li key={a.name} className="flex min-h-[4.5rem] items-center gap-4 rounded-[1.25rem] bg-white px-5 py-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-[0.8rem] bg-[color-mix(in_oklab,var(--t-accent)_14%,white)] text-brand-deep">
                    <MapPin aria-hidden className="size-[1.1rem]" />
                  </span>
                  <span className="font-display text-[1.25rem] font-medium leading-tight tracking-[-0.02em] text-ink">{a.name}</span>
                </li>
              ))}
            </ul>
          </div>
          {w.extra && <p className="mx-auto mt-8 max-w-[56ch] text-center text-[1rem] text-ink-2">{w.extra}</p>}
        </div>
      </section>
    );
  }
  return (
    <section id="where" className="py-24 lg:py-28">
      <div className={`${wrap} grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-20`}>
        <div className={`${frame} order-2 lg:order-1`}>
          {ph && (
            <figure className="aspect-[5/4] overflow-hidden rounded-[1.5rem] bg-soft">
              <img src={asset(ph.src)} alt={ph.alt} loading="lazy" className="size-full object-cover" style={pos(ph as Photo)} />
            </figure>
          )}
          <div className={`rounded-[1.5rem] bg-white p-6 sm:p-8 ${ph ? "mt-2" : ""}`}>
            {w.office && (
              <div className="mb-7">
                <h3 className="font-display text-[clamp(1.5rem,2.2vw,2rem)] font-medium leading-[1.12]! text-ink">{w.office.label}</h3>
                {w.office.lines.map((l) => <p key={l} className="mt-2 text-ink-2">{l}</p>)}
              </div>
            )}
            <ContactLines t={t} />
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <h2 className={`max-w-[18ch] ${h2}`}>{w.title}</h2>
          <p className={`mt-6 max-w-[52ch] ${lead}`}>{w.body}</p>
          {t.settings.length > 0 && (
            <ul className="mt-7 flex flex-wrap gap-2">
              {t.settings.map((s) => (
                <li key={s.label} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-soft px-4 text-[0.95rem] font-semibold text-brand-deep">
                  <Icon name={s.icon} className="size-4" />
                  {s.label}
                </li>
              ))}
            </ul>
          )}
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {t.areas.map((a) => (
              <li key={a.name} className="flex min-h-16 items-center gap-4 py-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-[0.8rem] bg-[color-mix(in_oklab,var(--t-accent)_14%,white)] text-brand-deep">
                  <MapPin aria-hidden className="size-[1.1rem]" />
                </span>
                <span className="font-display text-[1.35rem] font-medium tracking-[-0.02em] text-ink">{a.name}</span>
              </li>
            ))}
          </ul>
          {w.extra && <p className="mt-6 max-w-[52ch] text-[0.98rem] text-ink-2">{w.extra}</p>}
        </div>
      </div>
    </section>
  );
}

/* ───────────── How it works: heading and CTA card left, numbered step cards right ───────────── */

function How({ t }: { t: Tenant }) {
  const s = t.steps;
  return (
    <section id="how" className="py-24 lg:py-28">
      <div className={`${wrap} grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-20`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className={`max-w-[17ch] ${h2}`}>{s.title}</h2>
          <p className={`mt-6 max-w-[48ch] ${lead}`}>{s.intro}</p>
          <div data-reveal className={`${accentCard} mt-10 max-w-[29rem] p-7 sm:p-8`}>
            <h3 className="max-w-[16ch] font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-medium leading-[1.08]! tracking-[-0.03em]!">{t.start.formTitle}</h3>
            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href="#start" className={btnWhite}>
                {t.primaryAction}
                <Arrow />
              </a>
              {t.contact.phone && (
                <a href={t.contact.phoneHref} className="inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-current/35 hover:decoration-current">
                  <Phone aria-hidden className="size-4" />
                  <span className="tabular">{t.contact.phone}</span>
                </a>
              )}
            </div>
          </div>
        </div>
        <ol className="grid gap-5">
          {s.items.map((st, i) => (
            <li key={st.title} className={`${card} p-6 sm:p-8`}>
              <span data-seq-num className={`${tile} size-14 font-display text-[1.45rem] font-medium tracking-[-0.02em]`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-10 font-display text-[clamp(1.55rem,2.2vw,2rem)] font-medium leading-[1.1]! tracking-[-0.028em]! text-ink">{st.title}</h3>
              <p className="mt-3 max-w-[56ch] text-[1rem] leading-relaxed text-ink-2">{st.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────── Insurance: the white card in a lavender frame, logos or quiet wordmarks ───────────── */

function Insurance({ t }: { t: Tenant }) {
  const ins = t.insurance;
  if (!ins?.items.length) return null;
  /* Long wordmarks would not fit six to a row, so those lists run as a marquee */
  const long = ins.items.some((i) => !i.logo && i.name.length > 18);
  return (
    <section id="insurance" className="pb-24 lg:pb-28">
      <div className={wrap}>
        <div className={frame}>
          <div className="rounded-[1.5rem] bg-white px-5 py-12 text-center sm:px-12 lg:py-14">
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium">{ins.title}</h2>
            {ins.intro && <p className={`mx-auto mt-5 max-w-[56ch] ${lead}`}>{ins.intro}</p>}
            <InsuranceStrip t={t} variant={long ? "marquee" : "grid"} className="mx-auto mt-10 max-w-[64rem]" />
            {ins.note && <p className="mx-auto mt-8 max-w-[60ch] text-[0.96rem] text-ink-2">{ins.note}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Team: framed cards; one or two people get wide cards, larger teams fill whole rows ───────────── */

function teamRows(n: number): number[] {
  if (n <= 4) return [n];
  if (n === 5) return [2, 3];
  if (n === 7) return [3, 4];
  if (n === 10) return [2, 4, 4];
  if (n % 3 === 0) return Array(n / 3).fill(3);
  if (n % 4 === 0) return Array(n / 4).fill(4);
  return [n % 3, ...Array(Math.floor(n / 3)).fill(3)];
}
const LG_SPAN: Record<number, string> = { 1: "lg:col-span-12", 2: "lg:col-span-6", 3: "lg:col-span-4", 4: "lg:col-span-3" };

function PersonCard({ p, wide, cls }: { p: Person; wide: boolean; cls: string }) {
  return (
    <li className={`${frame} flex flex-col ${wide ? "lg:flex-row" : ""} ${cls}`}>
      <figure className={`aspect-square overflow-hidden rounded-[1.5rem] bg-soft ${wide ? "lg:aspect-[4/5] lg:w-[44%] lg:shrink-0" : ""}`}>
        {p.photo ? (
          <img src={asset(p.photo)} alt={p.alt ?? p.name} loading="lazy" className="size-full object-cover" style={{ objectPosition: "50% 22%" }} />
        ) : (
          <span aria-hidden className="grid size-full place-items-center font-display text-[4rem] font-medium text-brand-deep">{initials(p.name)}</span>
        )}
      </figure>
      <div className={`mt-2 flex-1 rounded-[1.5rem] bg-white p-5 sm:p-6 ${wide ? "lg:ml-2 lg:mt-0 lg:flex lg:flex-col lg:justify-center lg:p-8" : ""}`}>
        <h3 className={`font-display font-medium leading-[1.15]! tracking-[-0.02em]! text-ink ${wide ? "text-[clamp(1.35rem,1.9vw,1.75rem)]" : "text-[1.3rem]"}`}>{p.name}</h3>
        <p className="mt-3 inline-flex rounded-full bg-soft px-3 py-1 text-[0.88rem] font-semibold text-brand-deep">{p.role}</p>
        {p.bio && <p className="mt-4 text-[0.96rem] leading-relaxed text-ink-2">{p.bio}</p>}
      </div>
    </li>
  );
}

function Team({ t }: { t: Tenant }) {
  if (!t.team || t.team.people.length === 0) return null;
  const people = t.team.people;
  const n = people.length;
  const lens = teamRows(n).flatMap((len) => Array(len).fill(len) as number[]);
  return (
    <section id="team" className="py-24 lg:py-28">
      <div className={wrap}>
        <div className="mx-auto max-w-[52rem] text-center">
          <h2 className={h2}>{t.team.title}</h2>
          <p className={`mx-auto mt-6 max-w-[56ch] ${lead}`}>{t.team.intro}</p>
        </div>
        <ul className={`mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-6 ${n === 1 ? "mx-auto max-w-[48rem] sm:grid-cols-1" : ""}`}>
          {people.map((p, i) => {
            const len = lens[i];
            const oddLast = n % 2 === 1 && i === n - 1 && n > 1;
            const cls = `${LG_SPAN[len]} ${oddLast ? "sm:col-span-2 sm:w-[calc(50%-0.625rem)] sm:justify-self-center lg:w-auto lg:justify-self-stretch" : ""}`;
            return <PersonCard key={p.name} p={p} wide={len <= 2} cls={cls} />;
          })}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── Story: rounded photo beside the founders' words, as the reference's testimonial block ───────────── */

function Story({ t }: { t: Tenant }) {
  const s = t.story;
  if (!s) return null;
  return (
    <section id="story" className="py-24 lg:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <figure className={`relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-soft${B5.has(t.slug) ? " mx-auto md:max-w-[28rem] lg:max-w-none" : ""}`}>
            <img src={asset(s.photo.src)} alt={s.photo.alt} loading="lazy" className="size-full object-cover" style={pos(s.photo)} />
            {s.photo.caption && (
              <figcaption className="absolute bottom-4 left-4 right-4 w-fit rounded-full bg-white/92 px-4 py-2 text-[0.9rem] font-semibold text-ink backdrop-blur-sm">
                {s.photo.caption}
              </figcaption>
            )}
          </figure>
        </div>
        <div className="lg:pt-6">
          <Sparkle className="size-11 text-accent" />
          <h2 className="mt-7 max-w-[22ch] font-display text-[clamp(2.1rem,3.6vw,3.4rem)] font-medium leading-[1.08]! text-ink">{s.title}</h2>
          <div className="mt-8 max-w-[60ch] space-y-5 text-[1.1rem] leading-relaxed text-ink-2">
            {s.paragraphs.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
          </div>
          {s.signoff && (
            <div className="mt-10 flex items-center gap-4 border-t border-line pt-8">
              <span className={`${tile} size-12 text-[1rem] font-semibold`} aria-hidden>
                <HeartHandshake className="size-5" strokeWidth={1.9} />
              </span>
              <div>
                <p className="font-semibold text-ink">{s.signoff.name}</p>
                <p className="text-[0.95rem] text-ink-2">{s.signoff.role}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Optional blocks ───────────── */

function Voice({ t }: { t: Tenant }) {
  const v = t.voice;
  if (!v) return null;
  return (
    <section className="pb-24 lg:pb-28">
      <figure className={`${wrap} text-center`}>
        <Sparkle className="mx-auto size-12 text-accent" />
        <blockquote data-reveal className="mx-auto mt-7 max-w-[58rem] font-display text-[clamp(1.6rem,3vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.03em] text-ink [text-wrap:balance]">
          “{v.quote}”
        </blockquote>
        <figcaption className="mt-8">
          <span className="block font-semibold text-ink">{v.name}</span>
          <span className="text-ink-2">{v.role}</span>
        </figcaption>
      </figure>
    </section>
  );
}

function Gallery({ t }: { t: Tenant }) {
  const g = t.gallery;
  if (!g || g.items.length === 0) return null;
  return (
    <section id="gallery" className="pb-24 lg:pb-28">
      <div className={wrap}>
        <div className="mx-auto max-w-[52rem] text-center">
          <h2 className={h2}>{g.title}</h2>
          <p className={`mx-auto mt-6 max-w-[56ch] ${lead}`}>{g.intro}</p>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {g.items.map((p, i) => (
            <li key={p.src} className={centred(i, g.items.length)}>
              <figure className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-soft">
                <img src={asset(p.src)} alt={p.alt} loading="lazy" className="absolute inset-0 size-full object-cover" style={pos(p)} />
                {p.caption && (
                  <>
                    <div aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,rgb(0_0_0/0.78)_0%,transparent_55%)]" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-5 font-semibold text-white">{p.caption}</figcaption>
                  </>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Values({ t }: { t: Tenant }) {
  const v = t.values;
  if (!v || v.items.length === 0) return null;
  return (
    <section className="pb-24 lg:pb-28">
      <div className={wrap}>
        <div className={`${frame}`}>
          <div className="rounded-[1.5rem] bg-white px-6 py-12 text-center sm:px-12 lg:py-16">
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium">{v.title}</h2>
            <ul className="mx-auto mt-9 flex max-w-[60rem] flex-wrap justify-center gap-2.5">
              {v.items.map((x) => (
                <li key={x} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-soft px-5 font-semibold text-brand-deep">
                  <Sparkle className="size-3.5 text-brand-deep" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Reviews: the bright accent band of white cards ───────────── */

function Reviews({ t }: { t: Tenant }) {
  const r = t.reviews;
  if (!r || r.items.length === 0) return null;
  return (
    <section id="reviews" className="bg-accent py-24 text-on-accent lg:py-32">
      <div className={wrap}>
        <div className="mx-auto max-w-[52rem] text-center">
          <h2 className={h2}>{r.title}</h2>
          {r.intro && <p className="mx-auto mt-6 max-w-[54ch] text-[1.08rem] leading-relaxed">{r.intro}</p>}
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-6">
          {r.items.map((it, i) => (
            <li key={it.name} className={`flex flex-col rounded-[1.5rem] bg-white p-6 text-ink shadow-[0_0_0_4px_rgb(255_255_255/0.35)] sm:p-7 ${centred(i, r.items.length)}`}>
              <div className="flex items-center gap-3.5">
                <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-[0.9rem] bg-soft font-display text-[1.05rem] font-semibold text-brand-deep">
                  {initials(it.name)}
                </span>
                <div>
                  <p className="font-semibold leading-tight text-ink">{it.name}</p>
                  {it.detail && <p className="mt-0.5 text-[0.92rem] text-ink-2">{it.detail}</p>}
                </div>
              </div>
              <blockquote className="mt-6 text-[1.05rem] leading-relaxed text-ink">“{it.quote}”</blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── FAQ: white rounded rows on the soft band, each with a tinted caret tile ───────────── */

function Faq({ t }: { t: Tenant }) {
  return (
    <section id="faq" className="bg-soft py-24 lg:py-32">
      <div className={wrap}>
        <h2 className={`mx-auto max-w-[26ch] text-center ${h2}`}>Common questions from families</h2>
        <div className="mx-auto mt-14 grid max-w-[48rem] gap-2.5 lg:mt-16">
          {t.faqs.map((f) => (
            <details key={f.q} className="group rounded-[1.25rem] bg-white px-5 shadow-[0_1px_2px_rgb(0_0_0/0.04)] sm:px-6">
              <summary className="flex min-h-[4.5rem] cursor-pointer list-none items-center justify-between gap-5 py-4 text-[1.07rem] font-semibold text-ink transition-colors hover:text-brand-deep">
                {f.q}
                <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-[0.65rem] bg-soft text-brand-deep transition-transform duration-300 ease-out-expo group-open:rotate-180">
                  <svg viewBox="0 0 12 12" className="size-3" fill="currentColor">
                    <path d="M1.5 3.5h9L6 9z" />
                  </svg>
                </span>
              </summary>
              <p className="max-w-[62ch] pb-6 pr-2 leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Contact ───────────── */

function Start({ t }: { t: Tenant }) {
  return (
    <section id="start" className="py-24 lg:py-28">
      <div className={`${wrap} grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20`}>
        <div className="lg:pt-4">
          <h2 className={`max-w-[15ch] ${h2}`}>{t.start.title}</h2>
          <p className={`mt-6 max-w-[48ch] ${lead}`}>{t.start.body}</p>
          <div className={`${frame} mt-10 max-w-[38rem]`}>
            <div className="rounded-[1.5rem] bg-white p-6 sm:p-8">
              <ContactLines t={t} />
            </div>
          </div>
        </div>
        <div className={`${frame} self-start [--r-card:1.5rem] [--r-field:9999px] [&_form]:shadow-none`}>
          <CallbackForm t={t} />
        </div>
      </div>
    </section>
  );
}

/* ───────────── Footer: accent CTA card, white link panel, giant pale wordmark ───────────── */

function Footer({ t }: { t: Tenant }) {
  return (
    <footer data-b5={b5Attr(t.slug)} className="relative overflow-hidden bg-[linear-gradient(180deg,white_0%,color-mix(in_oklab,var(--t-accent)_22%,white)_100%)] text-ink">
      <div className={`${wrap} relative z-10 pt-6`}>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,2fr)] lg:gap-6">
          <div className={`${accentCard} flex flex-col justify-between gap-10 p-7 sm:p-8`}>
            <p className="max-w-[14ch] font-display text-[clamp(1.85rem,2.8vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.03em]">Still have questions?</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href="#start" className={btnWhite}>
                {t.primaryAction}
                <Arrow />
              </a>
              {t.contact.phone && (
                <a href={t.contact.phoneHref} className="inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-current/35 hover:decoration-current">
                  <Phone aria-hidden className="size-4" />
                  <span className="tabular">{t.contact.phone}</span>
                </a>
              )}
            </div>
          </div>
          <div className="grid gap-10 rounded-[1.75rem] bg-white p-7 shadow-[0_24px_50px_-36px_color-mix(in_oklab,var(--t-brand-deep)_60%,transparent)] grid-cols-2 gap-x-6 sm:p-9 lg:grid-cols-[minmax(0,1.35fr)_repeat(3,minmax(0,1fr))]">
            <div className="col-span-2 lg:col-span-1">
              <div className="[&_img]:h-11">
                <Logo t={t} />
              </div>
              <ul className="mt-6 grid gap-2.5 text-[0.96rem] text-ink-2">
                {t.contact.phone && (
                  <li><a href={t.contact.phoneHref} className="inline-flex items-center gap-2 hover:text-brand-deep"><Phone aria-hidden className="size-4 text-brand-deep" /><span className="tabular">{t.contact.phone}</span></a></li>
                )}
                {t.contact.email && (
                  <li><a href={`mailto:${t.contact.email}`} className="inline-flex items-center gap-2 [overflow-wrap:anywhere] hover:text-brand-deep"><Mail aria-hidden className="size-4 shrink-0 text-brand-deep" /><EmailText email={t.contact.email} slug={t.slug} /></a></li>
                )}
                {t.contact.fax && (
                  <li className="inline-flex items-center gap-2"><Printer aria-hidden className="size-4 text-brand-deep" />Fax <span className="tabular">{t.contact.fax}</span></li>
                )}
                {t.contact.address?.map((l) => <li key={l}>{l}</li>)}
              </ul>
              <Socials t={t} className="mt-6" />
            </div>
            {t.footer.map(([h, items]) => (
              <div key={h}>
                <h2 className="text-[0.95rem] font-semibold tracking-normal! text-ink-2">{h}</h2>
                <ul className="mt-4 grid gap-1">
                  {items.map((x) => (
                    <li key={x}>
                      <a href={anchorFor(t, x)} className="inline-flex min-h-9 items-center text-ink transition-colors hover:text-brand-deep hover:underline">{x}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-3 text-[0.9rem] text-ink-2 sm:flex-row">
          <p>© 2026 {t.copyrightName}. All rights reserved.</p>
          <p className="sm:max-w-[62%] sm:text-right">
            Homepage design preview prepared by Growna for {t.name}.{t.previewNote ? " " + t.previewNote : ""}
          </p>
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none relative -mb-[0.24em] mt-4 select-none whitespace-nowrap text-center font-display font-medium leading-[1] tracking-[-0.05em] text-white/75"
        style={{ fontSize: `clamp(2.5rem, ${Math.min(15.5, 165 / Math.max(t.name.length, 1)).toFixed(2)}vw, 15rem)` }}
      >
        {t.name}
      </div>
    </footer>
  );
}

export function HealyraPageV2({ t }: { t: Tenant }) {
  return (
    <div className="contents [--r-btn:9999px] [--r-chip:9999px] [--r-icon:9999px]">
      <Header t={t} />
      <main id="main" data-b5={b5Attr(t.slug)}>
        <Hero t={t} />
        <Statement t={t} />
        <Features t={t} />
        <Services t={t} />
        <Where t={t} />
        <How t={t} />
        <Insurance t={t} />
        <Team t={t} />
        <Story t={t} />
        <Voice t={t} />
        <Gallery t={t} />
        <Values t={t} />
        <Reviews t={t} />
        <Faq t={t} />
        <Start t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
