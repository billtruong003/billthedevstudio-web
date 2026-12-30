import { ASK, FAQ, type Faq, type Tier } from "@/content/ask";
import { SITE } from "./site";

const SID_RE = /^[A-Za-z0-9_-]{8,64}$/;
let memorySid = "";

function makeSid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const chunk = () => Math.random().toString(36).slice(2);
  return `${chunk()}${chunk()}${Date.now().toString(36)}`.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 32).padEnd(16, "0");
}

/** Stable visitor id (8..64 chars of [A-Za-z0-9_-]), persisted when localStorage is available. */
export function askSid(): string {
  try {
    const saved = localStorage.getItem("ask-sid") || localStorage.getItem("lucy-sid");
    if (saved && SID_RE.test(saved)) {
      localStorage.setItem("ask-sid", saved);
      return saved;
    }
    const fresh = memorySid || makeSid();
    memorySid = fresh;
    localStorage.setItem("ask-sid", fresh);
    return fresh;
  } catch {
    if (!memorySid) memorySid = makeSid();
    return memorySid;
  }
}

/** Lower-case, strip Vietnamese accents, đ → d, collapse punctuation to single spaces. */
export function normalizeAsk(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const TIER_RANK: Record<Tier, number> = { private: 2, bill: 1, story: 0, public: 0 };

/** Whole-word FAQ match: private beats bill beats the rest; longest key wins within the same rank. */
export function matchFaq(text: string): Faq | null {
  const norm = normalizeAsk(text);
  if (!norm) return null;
  const padded = ` ${norm} `;
  let best: { faq: Faq; rank: number; len: number } | null = null;
  for (const faq of FAQ) {
    const rank = TIER_RANK[faq.tier];
    for (const raw of faq.q ? [faq.q, ...faq.keys] : faq.keys) {
      const key = normalizeAsk(raw);
      if (!key || !padded.includes(` ${key} `)) continue;
      if (!best || rank > best.rank || (rank === best.rank && key.length > best.len)) {
        best = { faq, rank, len: key.length };
      }
    }
  }
  return best ? best.faq : null;
}

const askUrl = (path: string) => `${SITE.askApi.replace(/\/+$/, "")}${path}`;

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

export type GuessReply = { ok: true; total: number; count: number; ticket?: string } | { ok: false; closed?: boolean };

export type Results =
  | { open: true; publishAt: string | null; ticket: string | null }
  | {
      open: false; answers: Record<string, string>; picks: Record<string, string>;
      stats: Record<string, { total: number; options: Record<string, number> }>;
      players: number; best: number; winners: number; ticket: string | null; score: number | null; won: boolean; coins: number;
    };

/** Whether the answers are out yet, and what this visitor holds. null: no answer from the server, the game goes on as usual. */
export async function fetchResults(): Promise<Results | null> {
  try {
    const r = await fetch(askUrl("/results"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sid: askSid() }),
      signal: AbortSignal.timeout(10_000),
    });
    const data: unknown = await r.json();
    return r.ok && isRecord(data) && typeof data.open === "boolean" ? (data as Results) : null;
  } catch {
    return null;
  }
}

export async function postGuess(guess: string, option: string): Promise<GuessReply> {
  try {
    const r = await fetch(askUrl("/guess"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sid: askSid(), guess, option }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) return { ok: false, closed: r.status === 409 };
    const data: unknown = await r.json();
    if (isRecord(data) && typeof data.total === "number" && typeof data.count === "number" && data.total >= 1 && data.count >= 0) {
      return { ok: true, total: data.total, count: data.count, ticket: typeof data.ticket === "string" ? data.ticket : undefined };
    }
    return { ok: false };
  } catch {
    return { ok: false };
  }
}

export function formatGuessShare(reply: GuessReply): string {
  if (!reply.ok) return ASK.guess.offline;
  if (reply.total < 5) return ASK.guess.first;
  const pct = Math.round((reply.count / reply.total) * 100);
  return ASK.guess.same.replace("{p}", String(pct)).replace("{n}", String(reply.total));
}

/** The shared Lucy speaks like a front desk ("em", "sếp Bill"); on this page she is a character who says "mình" and "anh Bill",
 *  and there is no lead form below her, only the button that passes the question on. */
export function askVoice(text: string): string {
  const parts = text.split(/(?<=[.!?…])\s+|\n+/);
  const kept = parts.filter((x) => !/form\b.*(bên dưới|dưới đây)|khung\s.*gửi cho sếp/i.test(x));
  if (kept.length < parts.length) kept.push("Bạn bấm “Gửi câu này cho Bill” để hỏi thẳng anh ấy nhé.");
  const word = (w: string) => new RegExp(`(?<!\\p{L})${w}(?!\\p{L})`, "gu");
  return kept
    .join(" ")
    .replace(word("sếp Bill"), "anh Bill").replace(word("Sếp Bill"), "Anh Bill")
    .replace(word("sếp"), "anh ấy").replace(word("Sếp"), "Anh ấy")
    .replace(word("anh/chị"), "bạn").replace(word("Anh/chị"), "Bạn")
    .replace(/(?<!\p{L})(?<!(?:trẻ|anh|chị|đàn|các) )em(?!\p{L})/gu, "mình").replace(word("Em"), "Mình")
    .replace(/\s+ạ(?=[.,!?…]|$)/gu, "")
    .trim();
}

/** The studio's own Lucy tells clients about Bill's career; here the same facts are the answers of the guessing game. */
const SPOILER = /FPT|akaVerse|Gameloft|Golden Sea|CurlyBlue|\bGEM\b|Kỹ thuật phần mềm|Software Engineer|học bổng|scholarship|studio (chỉ )?(có )?một người|một mình (anh |sếp )?Bill|one-man|one-person/i;

export async function askLucyApi(q: string): Promise<{ ok: boolean; text: string }> {
  try {
    const r = await fetch(SITE.lucyApi, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q, sid: askSid(), lang: "vi" }),
      signal: AbortSignal.timeout(30_000),
    });
    if (r.status === 429) return { ok: false, text: ASK.chat.busy };
    if (!r.ok) return { ok: false, text: ASK.chat.error };
    const data: unknown = await r.json();
    if (isRecord(data) && typeof data.answer === "string" && data.answer.trim()) {
      return { ok: true, text: SPOILER.test(data.answer) ? ASK.chat.secret : askVoice(data.answer.trim()) };
    }
    return { ok: false, text: ASK.chat.error };
  } catch {
    return { ok: false, text: ASK.chat.error };
  }
}

export async function fetchSimilarCount(q: string, signal?: AbortSignal): Promise<number> {
  try {
    const r = await fetch(askUrl("/similar"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q }),
      signal,
    });
    if (!r.ok) return 0;
    const data: unknown = await r.json();
    if (isRecord(data) && typeof data.n === "number" && Number.isFinite(data.n) && data.n > 0) {
      return Math.floor(data.n);
    }
    return 0;
  } catch {
    return 0;
  }
}

export type QuestionPayload = {
  question: string;
  topic: string;
  name: string;
  anonymous: boolean;
  onVideo: boolean;
  website: string;
};

export type QuestionResult =
  | { status: "sent"; code: string }
  | { status: "short" | "limited" | "failed" };

export async function postQuestion(payload: QuestionPayload): Promise<QuestionResult> {
  try {
    const r = await fetch(askUrl("/question"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sid: askSid(),
        question: payload.question.trim(),
        topic: payload.topic,
        name: payload.anonymous ? "" : payload.name.trim().slice(0, 40),
        anonymous: payload.anonymous,
        onVideo: payload.onVideo,
        website: payload.website,
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (r.status === 429) return { status: "limited" };
    const data: unknown = await r.json().catch(() => null);
    if (r.ok && isRecord(data) && typeof data.code === "string" && data.code.trim()) {
      return { status: "sent", code: data.code.trim() };
    }
    if (r.status === 400 && isRecord(data) && data.error === "short") {
      return { status: "short" };
    }
    return { status: "failed" };
  } catch {
    return { status: "failed" };
  }
}

export type BankConfig = { bankId: string; account: string; accountName: string };

export function parseAskBank(): BankConfig | null {
  const raw = process.env.NEXT_PUBLIC_ASK_BANK || "";
  if (!raw) return null;
  const parts = raw.split("|").map((s) => s.trim());
  if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) return null;
  return { bankId: parts[0], account: parts[1], accountName: parts[2] };
}

export function buildVietQrUrl(bank: BankConfig, code: string, amount: number | null): string {
  const query = [
    ...(amount !== null && amount > 0 ? [`amount=${encodeURIComponent(String(amount))}`] : []),
    `addInfo=${encodeURIComponent(code)}`,
    `accountName=${encodeURIComponent(bank.accountName)}`,
  ].join("&");
  return `https://img.vietqr.io/image/${encodeURIComponent(bank.bankId)}-${encodeURIComponent(bank.account)}-qr_only.png?${query}`;
}

/** "20:00 ngày 5/1", in the visitor's own time. */
export function formatWhen(iso: string): string {
  const d = new Date(iso);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} ngày ${d.getDate()}/${d.getMonth() + 1}`;
}
