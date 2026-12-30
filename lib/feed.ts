import { loadPosts } from "@/lib/news";
import { COPY } from "@/content/copy";
import { SITE, href, type Locale } from "@/lib/site";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** RSS for the newsroom: published stories only. */
export function feed(locale: Locale) {
  const t = COPY[locale].news;
  const url = SITE.url + href(locale, "/news/");
  const items = loadPosts({ locale, drafts: false }).map((p) => `<item><title>${esc(p.title)}</title><link>${url}${p.slug}/</link><guid>${url}${p.slug}/</guid>` +
    `<pubDate>${new Date(p.date + "T00:00:00Z").toUTCString()}</pubDate><category>${esc(t.cats[p.category] ?? p.category)}</category><description>${esc(p.dek)}</description></item>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Bill The Dev · ${t.title}</title><link>${url}</link>` +
    `<description>${esc(t.meta)}</description><language>${locale}</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
