/** Words per minute for the reading time. */
const WORDS_PER_MINUTE = 200;

/**
 * Reading time of a post in minutes, from the raw Markdown body.
 * HTML comments do not count. Code blocks count as words.
 * The minimum is 1 minute.
 */
export function getReadingTime(body: string | undefined): number {
  const text = (body ?? "").replace(/<!--[\s\S]*?-->/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
