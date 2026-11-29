/** kubectl-style age: 5d, 3w, 2mo, 1y. Computed at build time. */
export function getAge(date: Date, now: Date = new Date()): string {
  const days = Math.max(
    0,
    Math.floor((now.getTime() - date.getTime()) / 86_400_000)
  );
  if (days < 14) return `${days}d`;
  if (days < 63) return `${Math.floor(days / 7)}w`;
  if (days < 365) return `${Math.floor(days / 30)}mo`;
  return `${Math.floor(days / 365)}y`;
}

/** The last part of the post id, e.g. "jvm-memory-in-containers". */
export function getPostName(id: string): string {
  return id.split("/").pop() ?? id;
}
