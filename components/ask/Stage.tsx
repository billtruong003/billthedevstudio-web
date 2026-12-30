"use client";

import { motion } from "framer-motion";
import { useLite } from "@/components/motion";
import { ASK, type FoxPose, type Pose } from "@/content/ask";
import { asset } from "@/lib/site";

export type Scene = { line: string; lucy: Pose; fox: FoxPose };

export function Stage({ line, lucy, fox, hopSeq, compact }: Scene & { hopSeq: number; compact: boolean }) {
  const lite = useLite();
  const [intro, ending] = ASK.title.split("Bill");

  return (
    <div className="relative isolate flex flex-col overflow-hidden bg-[#031943] lg:min-h-[min(53vw,665px)]">
      {/* Room and desk share a bottom anchor. Only the ceiling can be cropped. */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 aspect-[4/3] lg:aspect-[4/5]">
        <picture>
          <source media="(min-width: 1024px)" srcSet={asset("/img/ask/phong-doc.webp")} width={1440} height={1800} />
          <img src={asset("/img/ask/phong-ngang.webp")} width={1440} height={1080} alt="" loading="eager" fetchPriority="high" className="h-full w-full" />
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
          className="absolute bottom-[9%] left-[42%] w-[55%] lg:bottom-[5%] lg:left-[37%] lg:w-[68%]"
        />
        <picture>
          <source media="(min-width: 1024px)" srcSet={asset("/img/ask/ban-doc.webp")} width={1440} height={134} />
          <img src={asset("/img/ask/ban-ngang.webp")} width={1440} height={142} alt="" className="absolute inset-x-0 bottom-0 w-full" />
        </picture>
      </div>
      {/* on a phone the title gives its room to the game and the answers */}
      <h1 className={`${compact ? "max-lg:sr-only " : ""}mb-2.5 mt-3.5 text-center text-[clamp(23px,6.5vw,34px)] font-black leading-[1.06] tracking-[-0.04em] text-white [text-shadow:0_4px_#101129] lg:mb-6 lg:ml-[8%] lg:mt-10 lg:text-left lg:text-[min(4.65vw,68px)]`}>
        {intro}<span className="text-amber">Bill</span> <span className="lg:block">{ending}</span>
      </h1>
      <motion.div
        key={line}
        initial={lite ? false : { y: 4 }}
        animate={{ y: 0 }}
        className={`${compact ? "max-lg:mt-3 " : "mt-auto "}relative mx-[4%] lg:mt-auto rounded-[15px] bg-[#e2dbff] px-3.5 py-2.5 text-[14px] font-extrabold leading-snug text-[#211d3c] shadow-[0_5px_#101127] sm:text-[17px] lg:mx-[8%] lg:rounded-[23px] lg:px-6 lg:py-4 lg:text-[19px]`}
      >
        <b className="mr-1 text-[#6044a7]">{ASK.lucy}</b> {line}
        <span className="absolute left-[21%] top-[99%] border-[9px] border-transparent border-l-[4px] border-t-[16px] border-l-[#e2dbff] border-t-[#e2dbff]" />
      </motion.div>
      <div className="pt-[50%] lg:pt-[61%]" />
    </div>
  );
}
