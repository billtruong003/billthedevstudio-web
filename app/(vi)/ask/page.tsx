import type { Metadata } from "next";
import { ASK } from "@/content/ask";
import { SITE } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AskPage } from "@/components/ask/AskPage";

const title = `${ASK.metaTitle} · ${SITE.name}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description: ASK.metaDescription,
  alternates: { canonical: "/ask/" },
  openGraph: {
    title,
    description: ASK.metaDescription,
    url: "/ask/",
    siteName: SITE.name,
    type: "website",
    images: ["/img/brand/og.png"],
  },
  icons: { icon: "/favicon.svg" },
};

export default function Page() {
  return (
    <>
      <Header locale="vi" />
      <main>
        <AskPage />
      </main>
      <Footer locale="vi" />
    </>
  );
}
