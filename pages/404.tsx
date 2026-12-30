import Head from "next/head";
import { useEffect, useState } from "react";
import { Nunito } from "next/font/google";
import { Missing } from "@/components/Missing";
import { COPY } from "@/content/copy";
import type { Locale } from "@/lib/site";

const nunito = Nunito({ subsets: ["latin", "vietnamese"], variable: "--font-nunito" });

export default function NotFound() {
  const [locale, setLocale] = useState<Locale>("vi");
  useEffect(() => {
    const lang = /\/vi(\/|$)/.test(location.pathname) ? "vi" : "en";
    document.documentElement.lang = lang;
    setLocale(lang);
  }, []);
  return (
    <div className={`${nunito.variable} font-sans`}>
      <Head><title>{`404 · ${COPY[locale].notFound.title} · Bill The Dev`}</title></Head>
      <Missing locale={locale} />
    </div>
  );
}
