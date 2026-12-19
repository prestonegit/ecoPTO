// Which News items a YEWsletter issue shows. One rule, shared by the send script, the
// composer preview and the public archive, like newsletter-events.js.
//
// News is a list of links to coverage elsewhere (Mercer Me and the like), entered in the
// site editor. The site has no News pages of its own, so each item links out to its article.

export const MAX_NEWS = 1; // the newest article only; raise to show a few

/**
 * @param items  entries with a `data` object (Astro collection entries or gray-matter output)
 * @param now    the issue's reference time: an item dated later isn't "out" yet
 */
export function selectNewsletterNews(items, now = Date.now()) {
  const t = (n) => new Date(n.data.pubDate).getTime();
  const end = new Date(now).getTime();
  return items
    .filter((n) => Number.isFinite(t(n)) && t(n) <= end)
    .sort((a, b) => t(b) - t(a))
    .slice(0, MAX_NEWS)
    .map((n) => ({
      slug: n.slug ?? n.id,
      title: n.data.title,
      url: n.data.url ?? null,
      source: n.data.source ?? n.data.author ?? '',
      pubDate: n.data.pubDate instanceof Date ? n.data.pubDate.toISOString() : n.data.pubDate,
      description: n.data.description ?? '',
    }));
}
