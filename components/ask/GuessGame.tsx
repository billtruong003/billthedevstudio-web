"use client";

import { useEffect, useRef } from "react";
import clsx from "clsx";
import { ASK, GUESSES, type Guess } from "@/content/ask";
import { Icon } from "@/components/icons";

export type GuessTurn = {
  optionId: string;
  waiting: boolean;
  share?: string;
};

export function GuessGame({
  index,
  turn,
  focusTrigger,
  onPick,
  onNext,
  onSkipToChat,
  onOpenForm,
}: {
  index: number;
  turn: GuessTurn | null;
  focusTrigger: number;
  onPick: (guess: Guess, optionId: string) => void;
  onNext: () => void;
  onSkipToChat: () => void;
  onOpenForm: () => void;
}) {
  const guess = GUESSES[index];
  const headingRef = useRef<HTMLHeadingElement>(null);
  const revealed = Boolean(turn && !turn.waiting);
  const waiting = Boolean(turn?.waiting);
  const isLast = index >= GUESSES.length - 1;
  const progress = ASK.guess.progress
    .replace("{i}", String(index + 1))
    .replace("{n}", String(GUESSES.length));

  useEffect(() => {
    if (focusTrigger === 0) return;
    headingRef.current?.focus({ preventScroll: true });
  }, [focusTrigger, index]);

  // the picked option becomes disabled, which would throw keyboard focus back to the top of the page
  const nextRef = useRef<HTMLButtonElement>(null);
  const before = useRef({ waiting, revealed });
  useEffect(() => {
    if (waiting && !before.current.waiting) headingRef.current?.focus({ preventScroll: true });
    if (revealed && !before.current.revealed) nextRef.current?.focus({ preventScroll: true });
    before.current = { waiting, revealed };
  }, [waiting, revealed]);

  return (
    <section aria-labelledby="ask-guess-heading" className="flex flex-col gap-2.5 rounded-2xl border border-line bg-card p-3.5 sm:gap-4 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="ask-guess-heading"
          ref={headingRef}
          tabIndex={-1}
          className="m-0 text-[17px] font-black leading-tight text-white !outline-none sm:text-[22px]"
        >
          {ASK.guess.title}
        </h2>
        <span className="text-[13px] font-bold text-label sm:text-[14px]">{progress}</span>
      </div>

      {/* Lucy asks the question on the stage; here it only names the group of answers */}
      <div role="group" aria-label={guess.question} className={clsx("grid gap-2", guess.options.length === 4 ? "grid-cols-2" : "grid-cols-1")}>
        {guess.options.map((opt) => {
          const picked = turn?.optionId === opt.id;
          const isAnswer = revealed && guess.answer === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              disabled={waiting || revealed}
              aria-pressed={picked}
              onClick={() => onPick(guess, opt.id)}
              className={clsx(
                "flex min-h-[46px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-[15px] font-bold leading-snug transition-colors sm:px-4 sm:text-[16px]",
                picked
                  ? "border-amber bg-raise text-white"
                  : isAnswer
                    ? "border-amber/70 bg-sheet text-white"
                    : "border-line2 bg-sheet text-soft hover:border-amber hover:text-white",
                (waiting || revealed) && !picked && !isAnswer && "opacity-65",
              )}
            >
              <span>{opt.label}</span>
              {(picked || isAnswer) && (
                <Icon
                  name={isAnswer || (picked && guess.answer === null) ? "check" : "right"}
                  size={16}
                  className={picked ? "flex-none text-amber" : "flex-none text-muted"}
                />
              )}
            </button>
          );
        })}
      </div>

      {revealed && (
        <button
          ref={nextRef}
          type="button"
          onClick={onNext}
          className="on-amber mt-0.5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 text-[17px] font-black transition-transform active:scale-[0.98]"
        >
          <span>{isLast ? ASK.guess.done : ASK.guess.next}</span>
          <Icon name="arrow" size={18} />
        </button>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2">
        <button
          type="button"
          onClick={onSkipToChat}
          className="inline-flex min-h-[44px] items-center text-[14px] font-bold text-muted underline decoration-line3 underline-offset-4 hover:text-white"
        >
          {ASK.guess.skip}
        </button>
        <button
          type="button"
          onClick={onOpenForm}
          className="inline-flex min-h-[44px] items-center text-[14px] font-bold text-white underline decoration-amber/60 underline-offset-4 hover:text-amber"
        >
          {ASK.skipToSend}
        </button>
      </div>
    </section>
  );
}
