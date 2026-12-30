"use client";

import { useRef, useState } from "react";
import { Reply } from "./Reply";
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
  active,
  onSelectFaq,
  onSubmitText,
  onPassToForm,
}: {
  busy: boolean;
  lastTurn: ChatTurn | null;
  active: boolean;
  onSelectFaq: (faq: Faq) => void;
  onSubmitText: (text: string) => void;
  onPassToForm: (turn: ChatTurn) => void;
}) {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const [expanded, setExpanded] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    setText("");
    setExpanded(false);
    onSubmitText(trimmed);
    inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <section aria-labelledby="ask-chat-heading">
      <h2 id="ask-chat-heading" className="ask-heading">{ASK.chat.title}</h2>
      <div aria-live="polite" aria-atomic="true">
        {active && lastTurn && (
          <Reply trigger={lastTurn}>
            <div className="ask-reply">
              <strong>{lastTurn.question}</strong>
              <p className="mt-1.5"><b className="text-lav">{ASK.lucy}</b> {busy ? ASK.chat.thinking : lastTurn.answer}</p>
            </div>
            {!busy && lastTurn.canPass && (
              <button type="button" onClick={() => onPassToForm(lastTurn)} className="ask-primary mb-4">
                {ASK.chat.pass}
                <Icon name="arrow" size={18} />
              </button>
            )}
          </Reply>
        )}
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

      <p className="mt-3 text-[14px] text-soft">{ASK.chat.ai}</p>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="ask-list"
        onClick={() => setExpanded(!expanded)}
        className="mt-3 flex min-h-[46px] w-full items-center justify-between font-extrabold"
      >
        {ASK.chat.list.replace("{n}", String(VISIBLE_FAQ.length))}
        <Icon name="down" size={18} className={expanded ? "rotate-180" : ""} />
      </button>
      <div id="ask-list" hidden={!expanded} className="thin-scrollbar max-h-[275px] overflow-auto">
        {VISIBLE_FAQ.map((faq) => (
          <button
            key={faq.id}
            type="button"
            disabled={busy}
            onClick={() => {
              setExpanded(false);
              onSelectFaq(faq);
              inputRef.current?.focus({ preventScroll: true });
            }}
            className={clsx(
              "flex min-h-[48px] w-full items-center justify-between gap-2 border-b border-line2 px-1 py-2 text-left font-bold hover:bg-raise focus-visible:-outline-offset-4 disabled:opacity-60",
              lastTurn?.faqId === faq.id ? "text-lav" : "text-white",
            )}
          >
            {faq.q}
            <Icon name="right" size={18} className="flex-none text-lav" />
          </button>
        ))}
      </div>
    </section>
  );
}
