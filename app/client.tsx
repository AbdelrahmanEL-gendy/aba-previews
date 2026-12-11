"use client";

import { useId, useState } from "react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import type { Service, Tenant } from "@/tenants/types";
import { Icon } from "./icons";

const A = (p: string) => `${process.env.NEXT_PUBLIC_BASE || ""}${p}`;

export function MobileMenu({ t }: { t: Tenant }) {
  const [open, setOpen] = useState(false);
  const links = [...t.nav, { href: "#start", label: t.primaryAction }];
  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((v) => !v)}
        className="grid size-11 cursor-pointer place-items-center rounded-full border border-line text-ink transition-colors hover:bg-soft"
      >
        {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      {open && (
        <nav id="mobile-nav" className="on-light panel-in absolute inset-x-0 top-full border-b border-line bg-white text-ink px-5 pb-6 pt-2 shadow-[0_18px_30px_-18px_rgba(10,20,40,0.35)]">
          <ul className="divide-y divide-line">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-3.5 font-display text-lg font-semibold">
                  {l.label}
                  <ArrowRight aria-hidden className="size-4 text-brand-deep" />
                </a>
              </li>
            ))}
          </ul>
          {t.contact.phone && (
            <a href={t.contact.phoneHref} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-ink py-3.5 font-semibold text-white">
              <Phone aria-hidden className="size-4" /> Call <span className="tabular">{t.contact.phone}</span>
            </a>
          )}
        </nav>
      )}
    </div>
  );
}

export function AreaFinder({ t }: { t: Tenant }) {
  const [area, setArea] = useState(t.areas[0].name);
  const groupId = useId();
  return (
    <div className="on-light rounded-[var(--radius-card)] bg-white p-5 text-ink shadow-[0_28px_60px_-30px_rgba(0,0,0,0.55)] sm:p-6">
      <p id={groupId} className="font-display text-xl font-semibold tracking-tight">
        {t.hero.finderTitle}
      </p>
      <div role="radiogroup" aria-labelledby={groupId} className="mt-3 flex flex-wrap gap-2">
        {t.areas.map((a) => {
          const on = a.name === area;
          return (
            <button
              key={a.name}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setArea(a.name)}
              className={`min-h-10 cursor-pointer rounded-full border px-3.5 text-[0.93rem] font-semibold transition-[background-color,border-color,color] duration-200 ${
                on ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-brand-deep hover:bg-soft"
              }`}
            >
              {a.name}
            </button>
          );
        })}
      </div>
      <div key={area} className="panel-in mt-5 border-t border-line pt-5" aria-live="polite">
        <p className="text-[0.95rem] text-ink-2">In {area}, therapy is available:</p>
        <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2">
          {t.settings.map((s) => (
            <li key={s.label} className="flex items-center gap-2 font-semibold">
              <Icon name={s.icon} className="size-[1.15rem] text-brand-deep" />
              {s.label}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <a
            href="#start"
            className="group inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-5 font-semibold text-on-accent transition-[background-color,transform] duration-200 hover:bg-accent-hover active:scale-[0.98]"
          >
            {t.primaryAction}
            <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
          {t.contact.phone && (
            <a href={t.contact.phoneHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line px-5 font-semibold transition-colors hover:border-ink">
              <Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function ServiceTabs({ items }: { items: Service[] }) {
  const [active, setActive] = useState(items[0].id);
  const s = items.find((x) => x.id === active)!;
  const move = (d: number) => {
    const i = items.findIndex((y) => y.id === active);
    const n = items[(i + d + items.length) % items.length].id;
    setActive(n);
    document.getElementById(`tab-${n}`)?.focus();
  };
  return (
    <div data-reveal className="grid gap-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-14">
      <div role="tablist" aria-label="Our services" aria-orientation="vertical" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 lg:flex-col lg:overflow-visible lg:pb-0">
        {items.map((x) => {
          const on = x.id === active;
          return (
            <button
              key={x.id}
              type="button"
              role="tab"
              id={`tab-${x.id}`}
              aria-selected={on}
              aria-controls={`panel-${x.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(x.id)}
              onKeyDown={(e) => {
                if (["ArrowDown", "ArrowRight"].includes(e.key)) { e.preventDefault(); move(1); }
                if (["ArrowUp", "ArrowLeft"].includes(e.key)) { e.preventDefault(); move(-1); }
              }}
              className={`group flex min-h-12 shrink-0 cursor-pointer items-center justify-between gap-4 rounded-full px-5 text-left font-display text-[1.02rem] font-semibold tracking-tight transition-[background-color,color] duration-200 lg:rounded-2xl lg:py-3.5 lg:text-[1.2rem] ${
                on ? "bg-ink text-white" : "text-ink hover:bg-white"
              }`}
            >
              {x.short}
              <ArrowRight
                aria-hidden
                className={`hidden size-5 transition-[transform,opacity] duration-300 lg:block ${on ? "translate-x-0 text-accent opacity-100" : "-translate-x-2 opacity-0 group-hover:opacity-40"}`}
              />
            </button>
          );
        })}
      </div>
      <div
        key={s.id}
        role="tabpanel"
        id={`panel-${s.id}`}
        aria-labelledby={`tab-${s.id}`}
        className="panel-in grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:gap-10"
      >
        <div>
          <h3 className="text-[clamp(1.7rem,2.5vw,2.3rem)] font-semibold">{s.title}</h3>
          <p className="mt-4 max-w-[60ch] text-lg text-ink-2">{s.body}</p>
          <a href="#start" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-deep underline decoration-brand-deep/30 hover:decoration-brand-deep">
            Ask about {s.short.replace(/^([A-Z])(?![A-Z])/, (c) => c.toLowerCase())}
            <ArrowRight aria-hidden className="size-4" />
          </a>
        </div>
        <div className="relative order-first aspect-[5/4] overflow-hidden rounded-[var(--radius-card)] md:order-none md:aspect-[4/5]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={A(s.photo)} alt={s.alt} className="absolute inset-0 size-full object-cover" />
        </div>
      </div>
    </div>
  );
}

export function CallbackForm({ t }: { t: Tenant }) {
  const [sent, setSent] = useState(false);
  const field =
    "mt-1.5 block w-full min-h-12 rounded-xl border border-line bg-white px-4 text-ink placeholder:text-ink-2/70 transition-[border-color,box-shadow] duration-200 hover:border-ink-2/50 focus:border-brand-deep focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--t-brand-deep)_18%,transparent)] focus:outline-none";
  if (sent) {
    return (
      <div className="on-light panel-in rounded-[var(--radius-card)] bg-white p-8 text-ink" role="status">
        <p className="font-display text-2xl font-semibold">This is a design preview</p>
        <p className="mt-2 text-ink-2">
          On the live site this form would send your details straight to the {t.name} team. Nothing was sent from this preview.
        </p>
      </div>
    );
  }
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSent(true); }}
      className="on-light rounded-[var(--radius-card)] bg-white p-6 text-ink shadow-[0_28px_60px_-30px_rgba(0,0,0,0.5)] sm:p-8"
    >
      <p className="font-display text-2xl font-semibold tracking-tight">{t.start.formTitle}</p>
      <p className="mt-1 text-ink-2">{t.start.formIntro}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-[0.95rem] font-semibold">
          Your full name
          <input required name="name" autoComplete="name" className={field} />
        </label>
        <label className="text-[0.95rem] font-semibold">
          Phone number
          <input required name="phone" type="tel" autoComplete="tel" className={field} />
        </label>
        <label className="text-[0.95rem] font-semibold sm:col-span-2">
          Email
          <input name="email" type="email" autoComplete="email" className={field} />
        </label>
        <label className="text-[0.95rem] font-semibold">
          Town or city
          <input name="town" autoComplete="address-level2" className={field} />
        </label>
        {t.start.bestTime ? (
          <label className="text-[0.95rem] font-semibold">
            Best time to reach you
            <select name="time" className={`${field} cursor-pointer`} defaultValue="">
              <option value="" disabled>Choose a time</option>
              {t.start.bestTime.map((x) => <option key={x}>{x}</option>)}
            </select>
          </label>
        ) : (
          <label className="text-[0.95rem] font-semibold">
            Insurance provider
            <input name="insurance" className={field} />
          </label>
        )}
      </div>
      <button
        type="submit"
        className="group mt-6 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-6 font-semibold text-white transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98]"
      >
        Send my request
        <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}
