"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useLite } from "@/components/motion";
import { ASK, type FoxPose, type Pose } from "@/content/ask";
import { asset } from "@/lib/site";

const LUCY: Pose[] = ["wave", "explain", "present", "think", "neutral"];
const BILL: FoxPose[] = ["glance", "smug", "shrug", "shock", "think", "cheer", "point"];

export type Scene = { line: string; lucy: Pose; fox: FoxPose };

export function Stage({ line, lucy, fox, hopSeq, compact }: Scene & { hopSeq: number; compact: boolean }) {
  const lite = useLite();
  const [intro, ending] = ASK.title.split("Bill");

  // the other poses arrive after the page, so nobody vanishes for a moment when a pose changes
  useEffect(() => {
    const timer = window.setTimeout(() => {
      for (const src of [...LUCY.map((p) => `/img/lucy/lucy-${p}.webp`), ...BILL.map((p) => `/img/ask/bill-${p}.webp`)]) new Image().src = asset(src);
    }, 600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    // Beside the panel the scene stays in sight while a long panel scrolls; what shows below it is the front of the desk.
    <div className="bg-[#5a2b10]">
      <div className="relative isolate flex flex-col overflow-hidden bg-[#031943] side:sticky side:top-[73px] side:h-[min(100%,calc(100svh-89px))] lg:min-h-[min(53vw,665px)] low:min-h-[240px] short:min-h-[470px]">
        {/* Room, characters and desk are one box standing on the bottom edge, so they never drift apart. */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 aspect-[4/3] lg:aspect-[4/5]">
          <picture>
            <source media="(min-width: 1024px)" srcSet={asset("/img/ask/phong-doc.webp")} width={1440} height={1800} />
            <img
              src={asset("/img/ask/phong-ngang.webp")}
              width={1440}
              height={1080}
              alt=""
              loading="eager"
              fetchPriority="high"
              className="h-full w-full [mask-image:linear-gradient(transparent,#000_24%)]"
            />
          </picture>
          <img
            src={asset(`/img/lucy/lucy-${lucy}.webp`)}
            width={512}
            height={512}
            alt=""
            className="absolute bottom-[9%] left-[6%] w-[40%] lg:bottom-[5%] lg:left-[1%] lg:w-[49%]"
          />
          <motion.img
            key={hopSeq}
            src={asset(`/img/ask/bill-${fox}.webp`)}
            width={720}
            height={534}
            alt=""
            animate={lite || !hopSeq ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 0.36 }}
            className="absolute bottom-[9%] left-[42%] w-[55%] lg:bottom-[5%] lg:left-[35%] lg:w-[64%]"
          />
          <picture>
            <source media="(min-width: 1024px)" srcSet={asset("/img/ask/ban-doc.webp")} width={1440} height={134} />
            <img src={asset("/img/ask/ban-ngang.webp")} width={1440} height={142} alt="" className="absolute inset-x-0 bottom-0 w-full" />
          </picture>
        </div>
        {/* where height is short the title gives its room to the characters and the answers */}
        <h1
          className={`${compact ? "max-lg:sr-only " : "low:sr-only "}mb-2.5 mt-3.5 text-center text-[clamp(20px,6.5vw,34px)] font-black leading-[1.06] tracking-[-0.04em] text-white [text-shadow:0_4px_#101129] lg:mb-6 lg:ml-[8%] lg:mt-10 lg:text-left lg:text-[min(4.65vw,68px)] short:mb-3 short:mt-6 short:text-[min(3.4vw,42px)]`}
        >
          {intro}<span className="text-amber">Bill</span> <span className="lg:block short:inline">{ending}</span>
        </h1>
        <motion.div
          key={line}
          initial={lite ? false : { y: 4 }}
          animate={{ y: 0 }}
          className={`${compact ? "max-lg:mt-3 " : ""}relative mx-[4%] mt-auto rounded-[15px] bg-[#e2dbff] px-3.5 py-2.5 text-[14px] font-extrabold leading-snug text-[#211d3c] shadow-[0_5px_#101127] sm:text-[17px] lg:mx-[8%] lg:rounded-[23px] lg:px-6 lg:py-4 lg:text-[19px] low:mt-2.5 low:px-3 low:py-1.5 low:text-[13px] short:py-3 short:text-[17px]`}
        >
          <span className="block text-balance">
            <b className="mr-1 text-[#6044a7]">{ASK.lucy}</b> {line}
          </span>
          <span className="absolute left-[21%] top-[99%] border-[9px] border-transparent border-l-[4px] border-t-[16px] border-l-[#e2dbff] border-t-[#e2dbff] low:border-t-[10px]" />
        </motion.div>
        {/* as tall as the characters, so the bubble always ends above their heads */}
        <div className="flex-none pt-[50%] lg:pt-[59%]" />
      </div>
    </div>
  );
}
