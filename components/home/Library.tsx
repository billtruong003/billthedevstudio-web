"use client";

import { useState } from "react";
import { COPY } from "@/content/copy";
import { GAMES, gameName, platformName, platforms, type Game } from "@/content/games";
import { asset, webp, type Locale } from "@/lib/site";
import { Container, PlayButton, T } from "../ui";
import { GameLink } from "./GameCard";

export function GameRow({ game, locale, large, compact }: { game: Game; locale: Locale; large?: boolean; compact?: boolean }) {
  const t = COPY[locale];
  const name = gameName(game, locale);
  if (compact) return (
    <article className="grid grid-cols-[52px_1fr] items-center gap-x-2 gap-y-1 border-t border-line py-3 sm:grid-cols-[64px_1fr_auto] sm:gap-x-4 sm:pr-28 lg:pr-0 lg:max-xl:pr-16">
      <GameLink slug={game.slug} locale={locale} className="col-span-2 grid grid-cols-subgrid items-center text-white no-underline hover:text-amber">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(webp(game.icon))} loading="lazy" alt="" className="aspect-square w-full rounded-xl" />
        <span><b className="block text-xl font-black">{name}</b><span className="text-[15px] text-soft">{game.genre[locale]}</span></span>
      </GameLink>
      <div className="col-start-2 sm:col-start-3"><PlayButton game={game} locale={locale} /></div>
    </article>
  );
  return (
    <article className={`grid items-center gap-x-5 gap-y-3 border-t border-line py-6 ${large ? "lg:grid-cols-[1fr_1.15fr] xl:grid-cols-[1fr_1fr] lg:gap-10 lg:py-9" : "grid-cols-[64px_1fr] sm:grid-cols-[88px_1fr] sm:content-start"}`}>
      <GameLink slug={game.slug} locale={locale} data-tilt className={`block overflow-hidden rounded-2xl ${large ? "" : "self-start sm:row-span-2"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(webp(large ? game.keyArt : game.icon))} loading="lazy" alt={name}
          className={`w-full object-cover ${large ? "aspect-[1024/500]" : "aspect-square"}`} />
      </GameLink>
      <div className={large ? "flex flex-col gap-3" : "contents"}>
        <div>
          <span className="text-[15px] font-bold" style={{ color: game.label }}>
            {platformName(game, locale)} · {game.genre[locale]}{game.status === "live" && (locale === "vi" ? " · Miễn phí" : " · Free")}{!name.includes(game.name) && ` · ${game.name}`}
          </span>
          <h3 className={`m-0 font-black leading-tight ${large ? "text-[clamp(30px,3vw,44px)]" : "text-[24px] sm:text-[29px]"}`}>
            <GameLink slug={game.slug} locale={locale} className="inline-flex min-h-11 items-center text-white no-underline hover:text-amber">{name}</GameLink>
          </h3>
        </div>
        <div className={`flex flex-col items-start gap-3 ${large ? "" : "col-span-full sm:col-start-2"}`}>
          <p className={`${T.body} max-w-[60ch]`}>{game.hook[locale]}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 max-sm:order-first">
            <PlayButton game={game} locale={locale} />
            <GameLink slug={game.slug} locale={locale} aria-label={`${t.games.details} · ${name}`} className="inline-flex min-h-11 items-center font-bold underline">{t.games.details}</GameLink>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Library({ locale }: { locale: Locale }) {
  const vi = locale === "vi";
  const [platform, setPlatform] = useState("");
  const [status, setStatus] = useState("");
  const games = GAMES.filter((g) => (!platform || g.platform === platform) && (!status || g.status === status));
  const select = "min-h-11 max-w-full rounded-xl border border-line3 bg-sheet px-3 font-bold";
  return (
    <Container className="pb-20 pt-6">
      <div className="mb-5 flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-1">{vi ? "Nền tảng" : "Platform"}
          <select className={select} value={platform} onChange={(e) => setPlatform(e.target.value)}>
            <option value="">{vi ? "Tất cả" : "All"}</option>
            {[...platforms(locale)].map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1">{vi ? "Trạng thái" : "Status"}
          <select className={select} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">{vi ? "Tất cả" : "All"}</option>
            {[...new Set(GAMES.map((g) => g.status))].map((key) => <option key={key} value={key}>{COPY[locale].games[key]}</option>)}
          </select>
        </label>
        {(platform || status) && <button className="min-h-11 px-2 font-bold underline" onClick={() => { setPlatform(""); setStatus(""); }}>{vi ? "Bỏ bộ lọc" : "Reset"}</button>}
      </div>
      <div role="status" className="mb-3 text-lg font-bold text-muted">
        {games.length ? `${games.length} ${vi || games.length === 1 ? "game" : "games"}` : vi ? "Chưa có game nào phù hợp. Bạn thử đổi bộ lọc nhé." : "No matches. Try another filter."}
      </div>
      {games.map((g) => <GameRow key={g.slug} game={g} locale={locale} />)}
    </Container>
  );
}
