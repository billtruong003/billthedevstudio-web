import Link from "next/link";
import { COPY } from "@/content/copy";
import { playable, gameName } from "@/content/games";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Container, FoxMedallion } from "@/components/ui";
import { href, type Locale } from "@/lib/site";

export function Missing({ locale }: { locale: Locale }) {
  const t = COPY[locale].notFound;
  return (
    <>
      <Header locale={locale} />
      <main><Container className="flex flex-col items-center gap-6 py-24 text-center">
        <FoxMedallion label={locale === "vi" ? "Chú cáo đeo kính đen của Bill The Dev" : undefined} className="w-40" />
        <h1 className="m-0 text-[clamp(36px,5vw,56px)] font-black leading-tight">{t.title}</h1>
        <p className="m-0 text-[19px] text-soft">{t.body}</p>
        <div className="flex flex-wrap justify-center gap-3">{playable.map((g) => <Link key={g.slug} href={href(locale, `/games/${g.slug}/`)} className="inline-flex min-h-[48px] items-center rounded-full border border-line px-5 font-black text-white no-underline">{gameName(g, locale)}</Link>)}</div>
        <Link href={href(locale)} className="inline-flex min-h-11 items-center text-[18px] font-black">{t.home}</Link>
      </Container></main>
      <Footer locale={locale} />
    </>
  );
}
