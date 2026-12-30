"use client";

import { useEffect, useRef } from "react";
import { Reply } from "./Reply";
import clsx from "clsx";
import { ASK, GUESSES, type Guess } from "@/content/ask";
import { Icon } from "@/components/icons";
import { formatWhen } from "@/lib/ask";

export type GuessTurn = {
  optionId: string;
  waiting: boolean;
  share?: string;
};

export function GuessGame({
  index,
  turn,
  onPick,
  onNext,
  onSkipToChat,
  onReplay,
  ticket,
  publishAt,
}: {
  index: number;
  turn: GuessTurn | null;
  onPick: (guess: Guess, optionId: string) => void;
  onNext: () => void;
  onSkipToChat: () => void;
  onReplay: () => void;
  ticket: string | null;
  publishAt: string | null;
}) {
  const guess = GUESSES[index];
  const headingRef = useRef<HTMLHeadingElement>(null);
  const revealed = Boolean(turn && !turn.waiting);
  const waiting = Boolean(turn?.waiting);
  const isLast = index >= GUESSES.length - 1;
  const progress = ASK.guess.progress
    .replace("{i}", String(index + 1))
    .replace("{n}", String(GUESSES.length));

  const previousIndex = useRef(index);
  useEffect(() => {
    if (previousIndex.current === index) return;
    previousIndex.current = index;
    headingRef.current?.focus({ preventScroll: true });
  }, [index]);

  // the picked option becomes disabled, which would throw keyboard focus back to the top of the page
  const nextRef = useRef<HTMLButtonElement>(null);
  const before = useRef({ waiting, revealed });
  useEffect(() => {
    if (waiting && !before.current.waiting) headingRef.current?.focus({ preventScroll: true });
    if (revealed && !before.current.revealed) nextRef.current?.focus({ preventScroll: true });
    before.current = { waiting, revealed };
  }, [waiting, revealed]);

  return (
    <section aria-labelledby="ask-guess-heading">
      <p className="font-bold text-soft">{progress}</p>
      <div aria-hidden="true" className="mb-4 mt-2 flex gap-1.5 sm:mb-6 low:mb-2 short:mb-4">
        {GUESSES.map((item, i) => (
          <span key={item.id} className={clsx("h-[5px] flex-1 rounded-full", i <= index ? "bg-amber" : "bg-line2")} />
        ))}
      </div>
      <h2 id="ask-guess-heading" ref={headingRef} tabIndex={-1} className="ask-heading scroll-mt-32">
        {guess.question}
      </h2>
      <div role="group" aria-label={guess.question} className="grid gap-2.5">
        {guess.options.map((opt) => {
          const picked = turn?.optionId === opt.id;
          if (revealed && !picked) return null;
          return (
            <button
              key={opt.id}
              type="button"
              disabled={waiting || revealed}
              aria-pressed={picked}
              onClick={() => onPick(guess, opt.id)}
              className={clsx(
                "flex min-h-[52px] items-center justify-between gap-2 rounded-xl border bg-sheet px-3.5 py-2 text-left font-extrabold disabled:min-h-[44px]",
                picked ? "border-amber text-amber" : "border-line3 enabled:hover:border-amber disabled:text-soft",
              )}
            >
              {opt.label}
              {picked && <span className="shrink-0 text-[14px]">{ASK.guess.picked}</span>}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {waiting && <p className="mt-3">{ASK.chat.thinking}</p>}
        {revealed && turn && (
          <Reply>
            <div className="ask-reply">
              <b className="text-lav">{ASK.guess.kept}</b>
              <p className="my-1.5">{guess.reveal}</p>
              <p className="text-[14px] text-soft">{turn.share}</p>
              {isLast && ticket && (
                <>
                  <p className="mt-3 text-[26px] font-black tracking-[0.08em] text-amber">{ticket}</p>
                  <p className="mb-1 text-[14px] text-soft">
                    {ASK.guess.ticket} {publishAt && ASK.guess.when.replace("{t}", formatWhen(publishAt))}
                  </p>
                </>
              )}
              {isLast && (
                <a href="https://www.youtube.com/@billthedevgames" className="inline-flex min-h-[44px] items-center font-extrabold text-white underline decoration-amber/60 underline-offset-4">
                  {ASK.guess.channel}
                </a>
              )}
            </div>
            <button ref={nextRef} type="button" onClick={onNext} className="ask-primary">
              {isLast ? ASK.guess.done : ASK.guess.next}
              <Icon name="arrow" size={18} />
            </button>
          </Reply>
        )}
      </div>
      <button type="button" onClick={isLast && revealed ? onReplay : onSkipToChat} className="mt-3 min-h-[46px] font-extrabold hover:text-amber">
        {isLast && revealed ? ASK.guess.replay : ASK.guess.skip}
      </button>
    </section>
  );
}
