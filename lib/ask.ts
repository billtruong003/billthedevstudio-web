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

const askUrl = (path: string) => `${SITE.askApi.replace(/\/+$/, "")}${path}`;

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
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
