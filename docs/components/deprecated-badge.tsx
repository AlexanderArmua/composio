/**
 * "Deprecated" badge rendered at the top of a docs page (under the title) when
 * the page frontmatter sets `deprecated: true`. Signals that the page's API is
 * deprecated and may be removed in a future release, so individual pages don't
 * need an inline callout saying the same thing.
 *
 * Mirrors {@link ./experimental-badge.tsx ExperimentalBadge} (the amber
 * "Experimental" tag); a distinct rose tone marks the stronger "will be
 * removed" signal.
 */
export function DeprecatedBadge() {
  return (
    <span
      title="Deprecated: this API may be removed in a future release"
      className="not-prose mb-3 inline-flex w-fit items-center gap-1.5 rounded-md border border-rose-600/20 bg-rose-100 px-2 py-0.5 text-xs font-medium uppercase tracking-wide text-rose-700 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-400"
    >
      Deprecated
    </span>
  );
}
