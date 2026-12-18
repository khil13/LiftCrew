/** Splits a comma/semicolon/space separated list of emails; falls back to the business inbox. */
export function parseEmailList(raw: string | null | undefined, fallback = "liftcrewnj@gmail.com"): string[] {
  const list = (raw ?? "")
    .split(/[,;\s]+/)
    .map((e) => e.trim())
    .filter((e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e));
  return list.length ? [...new Set(list)] : [fallback];
}
