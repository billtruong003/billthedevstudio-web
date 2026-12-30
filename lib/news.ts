import type { Locale } from "./site";
import fs from "node:fs";
import path from "node:path";

// News stories are markdown files in content/news. Between plain paragraphs and "## " headings, a story can drop in
// ready-made blocks with a fence:
//
//   :::name argument
//   lines of content
//   :::
//
// A story follows the shape studio newsrooms use (Supercell, Rovio, Riot): the news in the first paragraph,
// short paragraphs, one hero (front matter `hero`: an image, or "youtube:<id>"), at most a quote or two from a
// named person, and a small "at a glance" list when there are dates and platforms. The page adds the rest itself:
// the byline, the games named in `games:`, the "About Bill The Dev" paragraph, press contact and more news.
// Blocks for the body: person, facts, image, video, gallery, game. Examples render at /news/blocks/.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: string; arg: string; lines: string[] };

export type Post = {
  slug: string;
  title: string;
  dek: string;
  date: string;
  category: string;
  cover: string;
  tags: string[];
  games: string[];
  hero: string;
  draft: boolean;
  minutes: number;
  blocks: Block[];
};

const DIR = path.join(process.cwd(), "content", "news");

function frontmatter(src: string) {
  const m = src.replace(/\r/g, "").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error("news file without front matter");
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) meta[kv[1]] = kv[2].trim().replace(/^"(.*)"$/, "$1");
  }
  return { meta, body: m[2] };
}

const list = (v?: string) => (v || "").replace(/[\[\]"]/g, "").split(",").map((t) => t.trim()).filter(Boolean);

export function parseBlocks(body: string): Block[] {
  const blocks: Block[] = [];
  const lines = body.replace(/\r/g, "").split("\n");
  let para: string[] = [];
  const flush = () => { if (para.length) { blocks.push({ type: "p", text: para.join(" ") }); para = []; } };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fence = line.match(/^:::(\w+)\s*(.*)$/);
    if (fence) {
      flush();
      const inner: string[] = [];
      while (++i < lines.length && lines[i].trim() !== ":::") inner.push(lines[i]);
      blocks.push({ type: fence[1], arg: fence[2].trim(), lines: inner.filter((l) => l.trim()) });
    } else if (line.startsWith("## ")) {
      flush();
      blocks.push({ type: "h2", text: line.slice(3).trim() });
    } else if (!line.trim()) {
      flush();
    } else {
      para.push(line.trim());
    }
  }
  flush();
  return blocks;
}

/** Drafts show only in review builds (NEXT_PUBLIC_SHOW_DRAFTS=1, set by scripts/deploy-preview.sh). */
export function loadPosts({ locale = "en", drafts = process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1" }: { locale?: Locale; drafts?: boolean } = {}): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR).filter((f) => f.endsWith(".md")).map((f) => {
    const { meta, body: original } = frontmatter(fs.readFileSync(path.join(DIR, f), "utf8"));
    const [en, vi] = original.split("<!-- vi -->");
    const body = locale === "vi" ? vi ?? "" : en;
    return {
      slug: f.replace(/\.md$/, ""),
      title: locale === "vi" ? meta.titleVi : meta.title, dek: locale === "vi" ? meta.dekVi : meta.dek, date: meta.date, category: meta.category, cover: meta.cover,
      tags: list(meta.tags), games: list(meta.games), hero: meta.hero || meta.cover,
      draft: meta.draft === "true",
      minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
      blocks: parseBlocks(body),
    };
  }).filter((p) => p.title && (drafts || !p.draft)).sort((a, b) => dated(b).localeCompare(dated(a)));
}

/** Stories without a real date yet ("[DATE]") sort after the dated ones. */
const dated = (p: Post) => (/^\d{4}-\d{2}-\d{2}$/.test(p.date) ? p.date : "0000");

export const postBySlug = (slug: string, locale: Locale = "en") => loadPosts({ locale }).find((p) => p.slug === slug);

export const CATEGORIES = ["Announcements", "Games", "Partnerships", "Studio"];

export const blockGuide = (locale: Locale) => `## ${locale === "vi" ? "Đoạn văn và liên kết" : "Text and links"}
${locale === "vi" ? "Xem [tư liệu báo chí](/vi/press/) để tải **ảnh game**." : "Download **game art** from the [press kit](/press/)."}

:::facts
${locale === "vi" ? "Nền tảng: Trình duyệt" : "Platform: Browser"}
:::

:::image /img/games/hold-my-pho/feature.jpg
Hold My Pho
:::

:::video jDEvL7Kaw4o /img/games/hold-my-pho/jDEvL7Kaw4o.webp
Hold My Pho
:::

:::gallery
/img/games/hold-my-pho/play1.jpg
/img/games/hold-my-pho/play2.jpg
:::

:::game meh-merge
:::`;
