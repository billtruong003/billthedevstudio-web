"use client";

import { useEffect, useRef, useState } from "react";
import { ASK, QUESTION_TOPICS, REWARD } from "@/content/ask";
import { fetchSimilarCount, postQuestion } from "@/lib/ask";
import { Icon } from "@/components/icons";
import { Reply } from "./Reply";
import { Donate } from "./Donate";

export type FormDraft = {
  id: number;
  question: string;
  suggest?: string;
  topic?: string;
};

export type FormStatus = "idle" | "sending" | "sent" | "short" | "limited" | "failed";

const OTHER_TOPIC = QUESTION_TOPICS[QUESTION_TOPICS.length - 1];

function validTopic(topic?: string): string {
  if (!topic) return QUESTION_TOPICS[0];
  return QUESTION_TOPICS.includes(topic) ? topic : OTHER_TOPIC;
}

export function QuestionForm({
  draft,
  focusTrigger,
  onSuggestionChange,
  onStatusChange,
}: {
  draft: FormDraft | null;
  focusTrigger: number;
  onSuggestionChange: (visible: boolean) => void;
  onStatusChange: (status: FormStatus, code?: string) => void;
}) {
  const [question, setQuestion] = useState(draft?.question ?? "");
  const [suggest, setSuggest] = useState<string | undefined>(draft?.suggest);
  const [topic, setTopic] = useState<string>(() => validTopic(draft?.topic));
  const [name, setName] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [onVideo, setOnVideo] = useState(false);
  const [website, setWebsite] = useState("");
  const [similar, setSimilar] = useState(0);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [sentCode, setSentCode] = useState("");

  const appliedDraftId = useRef<number>(draft?.id ?? 0);
  const sendingRef = useRef(false);
  const similarSeq = useRef(0);
  const submitSeq = useRef(0);
  const submitRef = useRef<HTMLButtonElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const sentHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!draft || draft.id === appliedDraftId.current) return;
    appliedDraftId.current = draft.id;
    setQuestion(draft.question);
    setOnVideo(false);
    setSuggest(draft.suggest);
    setTopic(validTopic(draft.topic));
    setSimilar(0);
    // an answer still on its way for the previous question must not touch this one
    submitSeq.current++;
    sendingRef.current = false;
    setSentCode("");
    setStatus("idle");
    onStatusChange("idle");
  }, [draft, onStatusChange]);

  useEffect(() => {
    if (focusTrigger === 0) return;
    if (status === "sent") {
      sentHeadingRef.current?.focus({ preventScroll: true });
    } else {
      textareaRef.current?.focus({ preventScroll: true });
    }
  }, [focusTrigger]); // eslint-disable-line react-hooks/exhaustive-deps

  // leaving the receipt brings the text box back into the page, so focus can only move there afterwards
  const wasSent = useRef(false);
  useEffect(() => {
    if (wasSent.current && status === "idle") textareaRef.current?.focus({ preventScroll: true });
    wasSent.current = status === "sent";
  }, [status]);

  const trimmed = question.trim();

  useEffect(() => {
    const seq = ++similarSeq.current;
    setSimilar(0);
    if (trimmed.length < 8 || status === "sent") {
      return;
    }
    const ctrl = new AbortController();
    const timer = window.setTimeout(async () => {
      const n = await fetchSimilarCount(trimmed, ctrl.signal);
      if (seq === similarSeq.current) setSimilar(n);
    }, 600);
    return () => {
      window.clearTimeout(timer);
      ctrl.abort();
    };
  }, [trimmed, status]);

  const updateStatus = (next: FormStatus, code?: string) => {
    setStatus(next);
    onStatusChange(next, code);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sendingRef.current) return;
    if (trimmed.length < 8) {
      updateStatus("short");
      textareaRef.current?.focus({ preventScroll: true });
      return;
    }
    sendingRef.current = true;
    updateStatus("sending");
    const seq = ++submitSeq.current;
    const res = await postQuestion({
      question,
      topic,
      name,
      anonymous,
      onVideo,
      website,
    });
    if (seq !== submitSeq.current) return;
    sendingRef.current = false;
    if (res.status === "sent") {
      setSentCode(res.code);
      updateStatus("sent", res.code);
      requestAnimationFrame(() => sentHeadingRef.current?.focus({ preventScroll: true }));
    } else {
      updateStatus(res.status);
      requestAnimationFrame(() => (res.status === "short" ? textareaRef : submitRef).current?.focus({ preventScroll: true }));
    }
  };

  const resetForAnother = () => {
    setQuestion("");
    setOnVideo(false);
    setSuggest(undefined);
    setSimilar(0);
    setSentCode("");
    updateStatus("idle");
  };

  const showSuggest = Boolean(suggest && suggest.trim() && suggest.trim() !== trimmed);

  useEffect(() => {
    onSuggestionChange(showSuggest);
  }, [showSuggest, onSuggestionChange]);

  if (status === "sent" && sentCode) {
    return (
      <section aria-labelledby="ask-sent-heading" className="flex flex-col gap-4">
        <Reply>
          <div className="flex flex-col gap-1.5 rounded-xl border border-amber/50 bg-sheet p-4">
            <h2
              id="ask-sent-heading"
              ref={sentHeadingRef}
              tabIndex={-1}
              className="m-0 text-[20px] font-black text-white !outline-none sm:text-[24px]"
            >
              {ASK.form.sentTitle}
            </h2>
            <p className="m-0 text-[15px] text-soft">{ASK.form.sent}</p>
            <p className="m-0 mt-1 text-[28px] font-black tracking-[0.08em] text-amber sm:text-[32px]">
              {sentCode}
            </p>
            {REWARD.live && <p className="m-0 text-[15px] text-soft">{ASK.form.reward.replace("{n}", String(REWARD.coins))}</p>}
          </div>
          {REWARD.live && (
            <a href={REWARD.url + sentCode} target="_blank" rel="noopener" className="ask-primary mt-3 no-underline">
              {ASK.form.claim}
            </a>
          )}
        </Reply>
        <Donate code={sentCode} />

        <button type="button" onClick={resetForAnother} className={REWARD.live ? "min-h-[46px] font-extrabold hover:text-amber" : "ask-primary"}>
          {ASK.form.another}
        </button>
      </section>
    );
  }

  const alertMessage =
    status === "short"
      ? ASK.form.short
      : status === "limited"
        ? ASK.form.limited
        : status === "failed"
          ? ASK.form.failed
          : null;

  return (
    <section aria-labelledby="ask-form-heading">
      <h2 id="ask-form-heading" className="ask-heading">{ASK.form.title}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <fieldset disabled={status === "sending"} className="flex min-w-0 flex-col gap-1.5 sm:gap-3.5 low:gap-1.5 short:gap-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="ask-question" className="text-[14px] font-extrabold sm:text-[15px]">
              {ASK.form.question}
            </label>
            <textarea
              id="ask-question"
              ref={textareaRef}
              value={question}
              onChange={(e) => {
                setQuestion(e.target.value);
                setSuggest(undefined);
                if (status !== "idle") updateStatus("idle");
              }}
              rows={3}
              placeholder={ASK.form.placeholder}
              aria-describedby="ask-note"
              maxLength={500}
              required
              className="h-[82px] w-full resize-y sm:h-[123px] low:h-[72px] short:h-[88px] rounded-xl border border-line3 bg-sheet px-3.5 py-2.5 text-[16px] leading-relaxed text-white placeholder:text-faint focus:border-amber focus:outline-none"
            />
            {similar >= 1 && (
              <p aria-live="polite" className="m-0 text-[14px] font-bold leading-snug text-label">
                {ASK.form.similar.replace("{n}", String(similar))}
              </p>
            )}
          </div>

          {showSuggest && suggest && (
            <div className="flex flex-col gap-2.5 rounded-lg border-l-4 border-lav/60 bg-sheet p-3">
              <p className="m-0 text-[13px] font-black text-lav">{ASK.form.suggest}</p>
              <p className="m-0 text-[14px] leading-snug text-soft">{suggest}</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setQuestion(suggest);
                    setSuggest(undefined);
                    if (status !== "idle") updateStatus("idle");
                    textareaRef.current?.focus();
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-xl px-2 text-[14px] font-bold text-lav hover:bg-raise"
                >
                  {ASK.form.use}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSuggest(undefined);
                    textareaRef.current?.focus();
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-xl px-2 text-[14px] font-extrabold sm:text-[15px] hover:border-white hover:text-white"
                >
                  {ASK.form.keep}
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="ask-topic" className="text-[14px] font-extrabold sm:text-[15px]">
                {ASK.form.topic}
              </label>
              <span className="relative flex">
                <select
                  id="ask-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="min-h-[46px] w-full min-w-0 appearance-none rounded-xl border border-line3 bg-sheet pl-3 pr-9 text-[16px] font-bold text-white focus:border-amber focus:outline-none"
                >
                  {QUESTION_TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <Icon name="down" size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="ask-name" className="text-[14px] font-extrabold sm:text-[15px]">
                {ASK.form.name}
              </label>
              <input
                id="ask-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={ASK.form.nickname}
                maxLength={40}
                disabled={anonymous}
                autoComplete="nickname"
                className="min-h-[46px] min-w-0 rounded-xl border border-line3 bg-sheet px-3.5 text-[16px] text-white placeholder:text-faint focus:border-amber focus:outline-none disabled:cursor-not-allowed disabled:opacity-45"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <label htmlFor="ask-anon" className="flex min-h-[44px] cursor-pointer select-none items-center gap-2.5 text-[14px] font-bold sm:text-[15px]">
              <input
                id="ask-anon"
                type="checkbox"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
                className="h-5 w-5 flex-none rounded accent-[#FFB84D]"
              />
              <span>{ASK.form.anonymous}</span>
            </label>

            <label htmlFor="ask-video" className="flex min-h-[44px] cursor-pointer select-none items-center gap-2.5 text-[14px] font-bold sm:text-[15px]">
              <input
                id="ask-video"
                type="checkbox"
                checked={onVideo}
                onChange={(e) => setOnVideo(e.target.checked)}
                className="h-5 w-5 flex-none rounded accent-[#FFB84D]"
              />
              <span>{ASK.form.onVideo}</span>
            </label>
          </div>

          {/* Off-screen honeypot: bots fill it, keyboard & screen-reader users never touch it */}
          <div aria-hidden="true" className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0">
            <input
              name="website"
              type="text"
              aria-label="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {alertMessage && (
            <Reply trigger={status}>
              <p role="alert" className="m-0 rounded-xl border border-[#FFB4A8]/40 bg-[#FFB4A8]/10 px-3.5 py-2.5 text-[15px] font-bold text-[#FFB4A8]">
                {alertMessage}
              </p>
            </Reply>
          )}

          <button ref={submitRef} type="submit" disabled={status === "sending"} className="ask-primary">
            {status === "sending" ? ASK.form.sending : ASK.form.send}
            <Icon name="send" size={20} />
          </button>
          <p id="ask-note" className="mt-1 text-[13px] text-soft sm:text-[14px]">{ASK.form.note}</p>
        </fieldset>
      </form>
    </section>
  );
}
