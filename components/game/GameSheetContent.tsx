"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { COPY } from "@/content/copy";
import { GAMES, gameName, platformName, type Game } from "@/content/games";
import { asset, href, SITE, webp, type Locale } from "@/lib/site";
import { STUDIO_YOUTUBE } from "@/content/studio";
import { Icon } from "../icons";
import { LiteYouTube } from "../news/LiteYouTube";
import { PlayButton, TextLink, YouTubeMark } from "../ui";
import { Lightbox } from "./Lightbox";

type Props = { game: Game; locale: Locale; mode: "modal" | "page"; onSelect?: (slug: string) => void; onClose?: () => void };

export function Shorts({ game, locale, highlights }: { game: Game; locale: Locale; highlights?: boolean }) {
  const shorts = highlights ? game.shorts?.filter((s) => s.featured) : game.shorts;
  return (
    <div className={`grid min-w-0 snap-x snap-mandatory auto-cols-[min(48vw,210px)] grid-flow-col items-start gap-4 overflow-x-auto pb-3 [&>figure]:snap-start ${highlights ? "sm:auto-cols-fr" : "md:auto-cols-fr"}`}>
      {shorts?.map(({ id, title, poster }) => (
        <LiteYouTube key={id} id={id} locale={locale} portrait poster={asset(poster)} caption={title[locale]} />
      ))}
    </div>
  );
}

export function GameVideo({ game, locale }: { game: Game; locale: Locale }) {
  const title = game.videoTitle?.[locale] ?? (locale === "vi" ? `Giới thiệu ${gameName(game, locale)}` : `${game.name} trailer`);
  const poster = asset(game.videoPoster ?? webp(game.keyArt));
  if (game.video) return <LiteYouTube locale={locale} id={game.video} poster={poster} label={title} caption={game.videoTitle?.[locale]} />;
  if (game.trailerFile) return <video className="aspect-video w-full rounded-2xl" controls playsInline preload="none" src={asset(game.trailerFile)} poster={poster} title={title} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={poster} alt={gameName(game, locale)} className="w-full rounded-2xl" />;
}

export function GameSheetContent({ game, locale, mode, onSelect, onClose }: Props) {
  const t = COPY[locale];
  const rail = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = tabs.current, on = box?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (box && on) box.scrollLeft = on.offsetLeft - (box.clientWidth - on.offsetWidth) / 2;
  }, [game.slug]);
  const [shot, setShot] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const vi = locale === "vi";
  const name = gameName(game, locale);
  const others = GAMES.filter((g) => g.slug !== game.slug && g.status !== "dropped");
  const price = game.playPackage ? t.sheet.priceAndroid : vi ? "Miễn phí" : "Free";
  const info = [
    [vi ? "Nền tảng" : "Platform", platformName(game, locale)],
    [vi ? "Trạng thái" : "Status", t.games[game.status]],
    ...(game.status === "live" ? [[vi ? "Giá" : "Price", price]] : []),
    ...(game.status === "live" ? [[vi ? "Ngôn ngữ" : "Languages", vi ? "Tiếng Việt và tiếng Anh" : "English and Vietnamese"]] : []),
    ...(game.info?.[locale] ?? []),
  ];
  const shotLabel = (i: number) => vi ? `Ảnh ${i + 1} trong số ${game.media.length} ảnh của ${name}` : `${name} screenshot ${i + 1} of ${game.media.length}`;

  const copy = async () => {
    try { await navigator.clipboard.writeText(`${SITE.url}${href(locale, `/games/${game.slug}/`)}`); } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  const scroll = (d: number) => rail.current?.scrollBy({ left: d * rail.current.clientWidth * 0.8, behavior: "smooth" });

  const tab = (g: Game) => {
    const on = g.slug === game.slug;
    const cls = clsx("inline-flex min-h-[44px] flex-none items-center gap-2 whitespace-nowrap rounded-[10px] border pl-[6px] pr-4 text-[15px] font-bold no-underline",
      on ? "border-white bg-white text-ink" : "border-line2 text-white hover:border-white/60");
    const inner = (<>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={asset(webp(g.icon))} alt="" className="h-[30px] w-[30px] rounded-[8px] object-cover" />{gameName(g, locale)}</>);
    return <button key={g.slug} type="button" aria-pressed={on} onClick={() => onSelect?.(g.slug)} className={cls}>{inner}</button>;
  };
  const copyBtn = (
    <button type="button" onClick={copy} aria-label={t.sheet.copy} className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-line3 px-3.5 text-[15px] font-bold text-white hover:border-amber">
      <Icon name="link" size={18} /><span className="hidden sm:inline">{copied ? t.sheet.copied : t.sheet.copy}</span>
    </button>
  );

  return (
    <div className="flex min-h-full flex-col">
      {mode === "modal" ? (
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-sheet px-3 py-2.5 sm:px-5">
          <div ref={tabs} role="group" aria-label={t.sheet.back} className="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto">{GAMES.filter((g) => g.status !== "dropped" || g === game).map(tab)}</div>
          <div className="flex flex-none items-center gap-2">
            {copyBtn}
            <button type="button" aria-label={t.sheet.close} onClick={onClose} className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border-[1.5px] border-line3 text-white hover:border-amber"><Icon name="close" /></button>
          </div>
        </div>
      ) : (
        <div className="mx-auto flex w-full max-w-site items-center justify-between gap-3 px-4 pt-5 sm:px-8 lg:px-10">
          <span className="text-[14px] font-bold text-faint"><Link href={href(locale, "/games/")} className="inline-flex min-h-11 items-center text-faint no-underline hover:text-white">{t.sheet.back}</Link> / {name}</span>
          {copyBtn}
        </div>
      )}

      <div className={clsx("flex flex-col gap-12 pb-10 pt-7", mode === "page" ? "mx-auto w-full max-w-site px-4 sm:px-8 lg:px-10" : "px-4 sm:px-8")}>
        <section className="flex flex-wrap items-center gap-x-14 gap-y-8">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col items-start gap-4">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(webp(game.icon))} alt="" className="h-16 w-16 rounded-[24%] object-cover" />
              <span className="text-[15px] font-bold" style={{ color: game.label }}>
                {!name.includes(game.name) && <span className="block">{game.name}</span>}
                {game.genre[locale]} · {platformName(game, locale)}
              </span>
            </div>
            {mode === "page"
              ? <h1 className="m-0 text-[clamp(36px,4.8vw,68px)] font-black leading-tight">{name}</h1>
              : <h2 className="m-0 text-[clamp(32px,4vw,54px)] font-black leading-tight">{name}</h2>}
            <PlayButton game={game} locale={locale} />
            {game.status === "live" && <span className="text-[15px] text-muted">{price}</span>}
            <p className="m-0 max-w-[48ch] text-[19px] font-bold leading-relaxed">{game.hook[locale]}</p>
            {game.about[locale].map((p) => <p key={p} className="m-0 max-w-[48ch] text-[17px] leading-relaxed text-soft">{p}</p>)}
          </div>
          <div className="min-w-0 flex-[1.2_1_440px]"><GameVideo game={game} locale={locale} /></div>
        </section>

        {game.shorts && (
          <section className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
              <h2 className="m-0 text-[26px] font-black">{vi ? "Mình làm game này thế nào?" : `Making ${name}`}</h2>
              <TextLink href={STUDIO_YOUTUBE} className="inline-flex min-h-11 items-center gap-2">
                <YouTubeMark width={24} />{vi ? "Xem thêm trên YouTube" : "More on YouTube"}
              </TextLink>
            </div>
            <Shorts game={game} locale={locale} />
          </section>
        )}

        <section aria-label={t.sheet.screenshots} className="flex flex-col gap-3.5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="m-0 text-[28px] font-black">{t.sheet.screenshots}</h2>
            <div className="hidden gap-2 sm:flex">
              <button type="button" aria-label={t.sheet.left} onClick={() => scroll(-1)} className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border-[1.5px] border-line3 text-white hover:border-amber"><Icon name="left" /></button>
              <button type="button" aria-label={t.sheet.right} onClick={() => scroll(1)} className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border-[1.5px] border-line3 text-white hover:border-amber"><Icon name="right" /></button>
            </div>
          </div>
          <div ref={rail} className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3.5 overflow-x-auto px-4 sm:-mx-8 sm:scroll-px-8 sm:px-8">
            {game.media.map((src, i) => (
              <button key={src} type="button" onClick={() => setShot(i)} aria-label={shotLabel(i)}
                className={clsx("h-[clamp(300px,34vw,420px)] flex-none snap-start overflow-hidden rounded-[14px] bg-card", game.wide ? "aspect-video !h-auto w-[min(82vw,600px)]" : "aspect-[9/16]")}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(webp(src))} alt="" loading="lazy" className="h-full w-full cursor-zoom-in object-cover transition-transform duration-300 hover:scale-[1.03]" />
              </button>
            ))}
          </div>
        </section>

        <section className="flex flex-wrap items-start gap-x-16 gap-y-8">
          <div className="flex min-w-0 flex-[1.6_1_460px] flex-col gap-3.5">
            <h2 className="m-0 text-[clamp(28px,3vw,40px)] font-black leading-none">{locale === "vi" ? "Cách chơi" : "How it plays"}</h2>
            <ul className="m-0 list-none border-b border-line p-0">
              {game.features[locale].map(([title, text]) => (
                <li key={title} className="flex flex-wrap gap-x-6 gap-y-1 border-t border-line py-[18px]">
                  <b className="flex-[0_0_200px] text-[22px] font-black leading-tight">{title}</b>
                  <span className="min-w-0 flex-[1_1_260px] text-[17px] leading-relaxed text-soft">{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside aria-label={t.sheet.info} className="flex min-w-0 flex-[1_1_300px] flex-col gap-2.5">
            <h2 className="m-0 text-[clamp(24px,2.4vw,30px)] font-black leading-none">{t.sheet.info}</h2>
            <dl className="m-0 border-b border-line">
              {info.map(([k, v]) => (
                <div key={k} className="flex gap-4 border-t border-line py-3"><dt className="flex-[0_0_110px] text-[15px] text-faint">{k}</dt><dd className="m-0 text-[15px] font-bold text-soft [overflow-wrap:anywhere]">{v}</dd></div>
              ))}
              {game.privacy && <div className="flex gap-4 border-t border-line py-3"><dt className="flex-[0_0_110px] text-[15px] text-faint">{t.sheet.privacy}</dt><dd className="m-0 text-[15px]"><TextLink className="inline-flex min-h-11 items-center" href={asset(game.privacy)}>{t.sheet.privacyLink}</TextLink></dd></div>}
            </dl>
            {game.status === "live" && <p className="m-0 text-[15px] text-muted">{t.sheet.help} <TextLink className="inline-flex min-h-11 items-center" href={`mailto:${SITE.email}?subject=${encodeURIComponent(game.name)}`}>{t.sheet.helpLink}</TextLink></p>}
          </aside>
        </section>

        <section aria-label={t.sheet.more} className="flex flex-col gap-2.5">
          <h2 className="m-0 text-[clamp(24px,2.4vw,30px)] font-black leading-none">{t.sheet.more}</h2>
          <div className="flex flex-wrap gap-x-10">
            {others.map((g) => {
              const inner = (<>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={asset(webp(g.icon))} alt="" className="h-14 w-14 flex-none rounded-[14px] object-cover" />
                <span className="flex min-w-0 flex-col text-left"><b className="text-[20px] font-black leading-tight group-hover:text-amber">{gameName(g, locale)}</b><span className="text-[14px] text-muted">{g.genre[locale]}</span></span></>);
              const cls = "group flex min-w-0 flex-[1_1_240px] items-center gap-3.5 border-t border-line py-3.5 text-white no-underline hover:text-white";
              return mode === "modal"
                ? <button key={g.slug} type="button" onClick={() => onSelect?.(g.slug)} className={cls}>{inner}</button>
                : <Link key={g.slug} href={href(locale, `/games/${g.slug}/`)} className={cls}>{inner}</Link>;
            })}
          </div>
        </section>
      </div>

      {shot !== null && (
        <Lightbox images={game.media} index={shot} wide={game.wide} label={shotLabel} onIndex={setShot} onClose={() => setShot(null)}
          labels={{ close: t.sheet.close, prev: t.sheet.prev, next: t.sheet.next }} />
      )}
    </div>
  );
}
