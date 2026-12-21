/* Batch-5 previews only (Dec 16). Owners of earlier batches already have their links, so
   anything here is gated on these slugs and leaves the pages they were sent untouched. */
export const B5 = new Set([
  "steady-strides", "bright-futures-aba", "aba-advantage", "midwest-autism-aba", "valcor-aba",
  "shining-pathway-aba", "progress-aba", "aba-vibe", "ablekids-aba", "behavioral-dynamics-aba",
  "anchor-excelled", "westside-behavior", "tree-of-life-aba", "neurospace-aba",
  // batch 6 (Dec 20, not yet sent) gets the same gated fixes; no sent page is affected
  "tlc-georgia", "beachmont-bh", "sunflower-dc", "ace-therapies", "clarity-aba", "riley-aba", "beautiful-minds-aba", "improved-dynamics-aba", "precision-aba",
]);

/* Long emails and addresses: break at the @ or a word gap, mid-word only as a last resort */
export const wrapCls = (slug: string) => (B5.has(slug) ? "min-w-0 [overflow-wrap:anywhere]" : "break-all");

export function EmailText({ email, slug }: { email: string; slug: string }) {
  if (!B5.has(slug)) return <>{email}</>;
  const at = email.indexOf("@");
  return at < 0 ? <>{email}</> : <>{email.slice(0, at)}@<wbr />{email.slice(at + 1)}</>;
}

/* Address lines: a hyphenated unit like "STE-A120" stays whole, so the line breaks at spaces only */
export function SpaceBreaks({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\S*-\S*)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part))}
    </>
  );
}

/* Marks <main> and <footer> on batch-5 pages only (undefined renders no attribute), for the B5-only CSS in globals.css */
export const b5Attr = (slug: string) => (B5.has(slug) ? "" : undefined);
