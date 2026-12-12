import { ArrowRight, Phone } from "lucide-react";
import { asset } from "@/tenants";
import type { Photo, Tenant } from "@/tenants/types";

/** Pieces shared by the default template and the per-brand skins in app/skins */

// Footer labels jump to the matching section on this page when there is one
export function anchorFor(t: Tenant, label: string) {
  const l = label.toLowerCase();
  if (t.areas.some((a) => a.name.toLowerCase() === l) || l.includes("area")) return "#where";
  if (t.services.items.some((s) => s.short.toLowerCase() === l) || l.includes("service")) return "#services";
  if (l.includes("faq")) return "#faq";
  if (l.includes("contact")) return "#start";
  if (l.includes("team") && t.team) return "#team";
  if (l.includes("aba therapy") || l.includes("approach") || l.includes("support")) return "#how";
  return "#top";
}

export function Logo({ t, onDark = false }: { t: Tenant; onDark?: boolean }) {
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

export const pos = (p?: Photo) => ({ objectPosition: p?.position ?? "center" });


export function PhoneLink({ t, className = "" }: { t: Tenant; className?: string }) {
  const cls = `inline-flex items-center gap-2 font-semibold text-brand-deep underline decoration-brand-deep/30 hover:decoration-brand-deep ${className}`;
  return t.contact.phone ? (
    <a href={t.contact.phoneHref} className={cls}><Phone aria-hidden className="size-4" /> <span className="tabular">{t.contact.phone}</span></a>
  ) : (
    <a href="#start" className={cls}>{t.primaryAction} <ArrowRight aria-hidden className="size-4" /></a>
  );
}
