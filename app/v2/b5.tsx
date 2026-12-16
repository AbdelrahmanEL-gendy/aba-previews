/* Batch-5 previews only (Dec 16). Owners of earlier batches already have their links, so
   anything here is gated on these slugs and leaves the pages they were sent untouched. */
export const B5 = new Set([
  "steady-strides", "bright-futures-aba", "aba-advantage", "midwest-autism-aba", "valcor-aba",
  "shining-pathway-aba", "progress-aba", "aba-vibe", "ablekids-aba", "behavioral-dynamics-aba",
  "anchor-excelled", "westside-behavior", "tree-of-life-aba", "neurospace-aba",
]);

/* Long emails and addresses: break at the @ or a word gap, mid-word only as a last resort */
export const wrapCls = (slug: string) => (B5.has(slug) ? "min-w-0 [overflow-wrap:anywhere]" : "break-all");

export function EmailText({ email, slug }: { email: string; slug: string }) {
  if (!B5.has(slug)) return <>{email}</>;
  const at = email.indexOf("@");
  return at < 0 ? <>{email}</> : <>{email.slice(0, at)}@<wbr />{email.slice(at + 1)}</>;
}
