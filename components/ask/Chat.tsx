"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ASK, FAQ, type Faq } from "@/content/ask";
import { Icon } from "@/components/icons";

const VISIBLE_FAQ = FAQ.filter((f) => f.q.length > 0);

export type ChatTurn = {
  question: string;
  answer: string;
  faqId?: string;
  canPass: boolean;
  suggest?: string;
  topic?: string;
};

export function Chat({
  busy,
  lastTurn,
  focusTrigger,
  onSelectFaq,
  onSubmitText,
  onPassToForm,
  onOpenForm,
  onStartGuess,
}: {
  busy: boolean;
  lastTurn: ChatTurn | null;
  focusTrigger: number;
  onSelectFaq: (faq: Faq) => void;
  onSubmitText: (text: string) => void;
  onPassToForm: (turn: ChatTurn) => void;
  onOpenForm: () => void;
  onStartGuess: () => void;
}) {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (focusTrigger === 0) return;
    inputRef.current?.focus({ preventScroll: true });
  }, [focusTrigger]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    setText("");
    onSubmitText(trimmed);
  };

  return (
    <section aria-labelledby="ask-chat-heading" className="flex flex-col gap-3.5 rounded-2xl border border-line bg-card p-4 sm:gap-4 sm:p-6">
      <div className="flex flex-col gap-1">
        <h2 id="ask-chat-heading" className="m-0 text-[18px] font-black leading-tight text-white sm:text-[22px]">
          {ASK.chat.title}
        </h2>
        <p className="m-0 text-[14px] leading-snug text-muted sm:text-[15px]">{ASK.chat.lead}</p>
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <label htmlFor="ask-chat-q" className="sr-only">
          {ASK.chat.placeholder}
        </label>
        <input
          id="ask-chat-q"
          ref={inputRef}
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={400}
          placeholder={ASK.chat.placeholder}
          autoComplete="off"
          className="min-h-[46px] min-w-0 flex-1 rounded-xl border border-line2 bg-sheet px-3.5 text-[16px] text-white placeholder:text-faint focus:border-lav focus:outline-none"
        />
        <button
          type="submit"
          disabled={busy || !text.trim()}
          className="inline-flex min-h-[46px] min-w-[68px] flex-none items-center justify-center rounded-xl bg-lav px-4 text-[16px] font-black text-[#1B1640] transition-transform active:scale-[0.97] disabled:opacity-55"
        >
          {ASK.chat.send}
        </button>
      </form>

      {!busy && lastTurn?.canPass && (
        <button
          type="button"
          onClick={() => onPassToForm(lastTurn)}
          className="on-amber inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 text-[16px] font-black transition-transform active:scale-[0.98]"
        >
          <span>{ASK.chat.pass}</span>
          <Icon name="arrow" size={18} />
        </button>
      )}

      <div className="flex flex-wrap gap-2">
        {VISIBLE_FAQ.map((faq) => {
          const active = lastTurn?.faqId === faq.id;
          return (
            <button
              key={faq.id}
              type="button"
              disabled={busy}
              onClick={() => onSelectFaq(faq)}
              className={clsx(
                "min-h-[44px] rounded-xl border px-3 py-2 text-left text-[14px] font-bold leading-snug transition-colors sm:text-[15px]",
                active
                  ? "border-lav bg-raise text-white"
                  : "border-line2 bg-sheet text-soft hover:border-lav hover:text-white",
                busy && "opacity-60",
              )}
            >
              {faq.q}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-2 border-t border-line pt-2.5">
        <p className="m-0 text-[13px] text-faint">{ASK.chat.ai}</p>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onStartGuess}
            className="inline-flex min-h-[44px] items-center text-[14px] font-bold text-muted underline decoration-line3 underline-offset-4 hover:text-white"
          >
            {ASK.start}
          </button>
          <button
            type="button"
            onClick={onOpenForm}
            className="inline-flex min-h-[44px] items-center text-[14px] font-bold text-white underline decoration-amber/60 underline-offset-4 hover:text-amber"
          >
            {ASK.skipToSend}
          </button>
        </div>
      </div>
    </section>
  );
}
