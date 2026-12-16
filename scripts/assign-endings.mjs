// Picks a distinct ending (steps, FAQ, contact, footer designs) for every tenant, so no two previews
// finish the same way and no two neighbouring sections share a background. Writes ENDINGS into
// tenants/endings.ts. Run: node scripts/assign-endings.mjs
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const DEFAULT = ["proofs", "approach", "gallery", "values", "services", "how", "story", "voice", "where", "team", "reviews", "faq", "start"];
const FIXED_BG = { hero: "brand", proofs: "white", approach: "white", gallery: "white", values: "brand", services: "soft", story: "accent", voice: "accent", where: "white", team: "soft", reviews: "soft" };
const BG = {
  how: { stairs: "deep", timeline: "white", rail: "soft", ledger: "brand" },
  faq: { split: "white", cards: "soft", open: "accent", aside: "white" },
  start: { band: "brand", panel: "white", deep: "deep", center: "soft" },
  footer: { deep: "deep", light: "white", brand: "brand" },
};
// Previews already sent to their owners keep the original ending they saw. Only unsent previews vary.
const ORIGINAL = { how: "stairs", faq: "split", start: "band", footer: "deep", faqCopy: 0 };
const SENT = ["next-level-aba", "aba-therapy-partners", "beyond-aba", "epicenter-aba", "compass-aba", "brightside-aba"];
const KEEP = Object.fromEntries(SENT.map((s) => [s, ORIGINAL]));
// Batch 3, sent Dec 12 2026: each keeps the ending it already had when its owner got the link.
const SENT_B3 = ["evergreen-aba", "monark-aba", "arches-aba", "ahead-aba", "best-buds-aba", "amaze-aba", "magnet-aba", "avenues-aba", "sunshine-aba", "edenpath-aba", "aba-path", "admire-aba", "connect-aba"];
// Batch 4 (v2 skins), sent by InMail Dec 14 2026: pinned the same way.
SENT_B3.push("key-steps-aba", "prince-aba", "lama-therapy", "social-space-aba", "basics-aba", "aba-helps", "enc-aba", "seacoast-aba", "hummingbird-aba", "progressive-aba", "path-2-potential", "crown-aba", "brite-aba", "social-circle-aba", "steps-bh", "therapy-smarts", "belay-on-aba", "steinberg-aba", "breakthrough-aba");
{
  const cur = readFileSync("tenants/endings.ts", "utf8");
  for (const s of SENT_B3) {
    const m = cur.match(new RegExp(`"${s}": \\{how: "(\\w+)", faq: "(\\w+)", start: "(\\w+)", footer: "(\\w+)", faqCopy: (\\d+)\\}`));
    if (!m) throw new Error(`sent preview ${s} has no ending to pin`);
    KEEP[s] = { how: m[1], faq: m[2], start: m[3], footer: m[4], faqCopy: +m[5] };
  }
}

// Batch 5 (v2 skins, no ENDINGS entry), sent by InMail Dec 16 2026. Frozen: never change these previews.
// Not sent yet (profiles need an unlock): shining-pathway-aba, behavioral-dynamics-aba.
const SENT_B5 = ["steady-strides", "valcor-aba", "aba-advantage", "progress-aba", "anchor-excelled", "bright-futures-aba", "neurospace-aba", "tree-of-life-aba", "ablekids-aba", "midwest-autism-aba", "westside-behavior", "aba-vibe"];

const tenants = readdirSync("tenants").filter((f) => f.endsWith(".ts") && !["types.ts", "index.ts", "endings.ts", "skins.ts", "styles.ts", "v2.ts"].includes(f)).filter((f) => !SENT_B5.includes(f.replace(/\.ts$/, ""))).map((f) => {
  const src = readFileSync(`tenants/${f}`, "utf8");
  const m = src.match(/order: \[([^\]]*)\]/);
  const has = (k) => new RegExp(`^  ${k}:`, "m").test(src);
  const order = m ? [...m[1].matchAll(/"(\w+)"/g)].map((x) => x[1]) : DEFAULT.filter((k) => !["gallery", "values", "story", "voice", "team", "reviews"].includes(k) || has(k));
  return { slug: f.replace(/\.ts$/, ""), order };
});

const combos = [];
for (const how of Object.keys(BG.how)) for (const faq of Object.keys(BG.faq)) for (const start of Object.keys(BG.start)) for (const footer of Object.keys(BG.footer)) combos.push({ how, faq, start, footer });

const ok = (t, c) => {
  const seq = ["hero", ...t.order, "footer"].map((k) => (BG[k] ? BG[k][c[k]] : FIXED_BG[k]));
  for (let i = 1; i < seq.length; i++) {
    const pair = [t.order[i - 2], t.order[i - 1]];
    if (seq[i] === seq[i - 1] && seq[i] !== undefined) {
      // proofs carries a bottom border, so white after it is fine
      if ((i === 2 || pair[0] === "proofs") && seq[i] === "white") continue;
      const keys = ["hero", ...t.order, "footer"];
      if (["how", "faq", "start", "footer"].some((k) => k === keys[i] || k === keys[i - 1])) return false;
    }
  }
  return true;
};
const dist = (a, b) => ["how", "faq", "start", "footer"].filter((k) => a[k] !== b[k]).length;

const out = {};
const used = { how: {}, faq: {}, start: {}, footer: {} };
const bump = (c) => ["how", "faq", "start", "footer"].forEach((k) => (used[k][c[k]] = (used[k][c[k]] || 0) + 1));
for (const [s, c] of Object.entries(KEEP)) { out[s] = c; bump(c); }
let copy = 1;
for (const t of tenants.filter((t) => !KEEP[t.slug])) {
  let best = null, bestScore = -Infinity;
  for (const c of combos) {
    if (!ok(t, c)) continue;
    const others = Object.entries(out).filter(([k]) => !KEEP[k]).map(([, v]) => v).concat([ORIGINAL]);
    const minD = others.length ? Math.min(...others.map((o) => dist(o, c))) : 4;
    if (minD === 0) continue;
    const load = ["how", "faq", "start", "footer"].reduce((a, k) => a + (used[k][c[k]] || 0), 0);
    const score = minD * 6 - load;
    if (score > bestScore) { bestScore = score; best = c; }
  }
  if (!best) throw new Error(`no ending fits ${t.slug}`);
  out[t.slug] = { ...best, faqCopy: copy++ % 5 };
  bump(best);
}

const body = Object.entries(out).sort().map(([s, c]) => `  "${s}": ${JSON.stringify(c).replace(/"(\w+)":/g, "$1: ").replace(/,/g, ", ")},`).join("\n");
const p = "tenants/endings.ts";
writeFileSync(p, readFileSync(p, "utf8").replace(/export const ENDINGS: Record<string, Endings> = \{[\s\S]*?\n\};|export const ENDINGS: Record<string, Endings> = \{\};/, `export const ENDINGS: Record<string, Endings> = {\n${body}\n};`));
console.log(body);
console.log(used);
