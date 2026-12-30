"use client";

import { Icon } from "@/components/icons";
import { ASK, GUESSES, REWARD } from "@/content/ask";
import type { Results as ResultsData } from "@/lib/ask";

const T = ASK.results;

/** The guess tab once Bill's answers are out: the visitor's score, the prize for the best, then the six answers. */
export function Results({ data }: { data: Extract<ResultsData, { open: false }> }) {
  const n = String(GUESSES.length);
  const label = (guess: (typeof GUESSES)[number], option?: string) => guess.options.find((o) => o.id === option)?.label ?? "";

  return (
    <section aria-labelledby="ask-results-heading">
      <h2 id="ask-results-heading" className="ask-heading">{T.title}</h2>
      <p className="text-[17px] font-extrabold">
        {data.score === null ? T.late : T.score.replace("{s}", String(data.score)).replace("{n}", n)}
      </p>
      {data.won && data.ticket && (
        <div className="mt-3 rounded-xl border border-amber/50 bg-sheet p-4">
          <p className="text-[15px] text-soft">{T.won.replace("{c}", data.coins.toLocaleString("vi-VN"))}</p>
          <p className="mt-1 text-[28px] font-black tracking-[0.08em] text-amber">{data.ticket}</p>
          {REWARD.live && (
            <a href={REWARD.url + data.ticket} target="_blank" rel="noopener" className="ask-primary mt-3 no-underline">
              {T.claim}
            </a>
          )}
        </div>
      )}
      <p className="mt-2 text-[14px] text-soft">
        {T.players.replace("{p}", String(data.players))}{" "}
        {data.best > 0 && T.best.replace("{b}", String(data.best)).replace("{n}", n).replace("{w}", String(data.winners))}
      </p>
      <ol className="mt-4 grid gap-3">
        {GUESSES.map((g) => {
          const answer = data.answers[g.id];
          const pick = data.picks[g.id];
          const stat = data.stats[g.id];
          const share = stat?.total ? Math.round(((stat.options[answer] ?? 0) / stat.total) * 100) : null;
          return (
            <li key={g.id} className="rounded-xl border border-line2 bg-sheet px-4 py-3">
              <p className="text-[14px] font-bold text-soft">{g.question}</p>
              <p className="mt-0.5 flex items-center gap-2 text-[19px] font-black text-amber">
                {label(g, answer)}
                {pick === answer && <Icon name="check" size={18} />}
              </p>
              <p className="text-[14px] text-soft">
                {[pick && (pick === answer ? T.right : T.yours.replace("{o}", label(g, pick))), share !== null && T.share.replace("{p}", String(share))]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
