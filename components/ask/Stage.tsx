"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useLite } from "@/components/motion";
import { ASK } from "@/content/ask";
import { asset } from "@/lib/site";

export function Stage({ pose }: { pose: "glance" | "cheer" }) {
  const lite = useLite();
  const [intro, ending] = ASK.title.split("Bill");

  // the other pose arrives after the page, so Bill does not vanish for a moment when it changes
  useEffect(() => {
    const timer = window.setTimeout(() => (new Image().src = asset("/img/ask/bill-cheer.webp")), 600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    // Beside the panel the scene stays in sight while a long panel scrolls; what shows below it is the front of the desk.
    <div className="bg-[#5a2b10]">
      <div className="relative isolate flex flex-col overflow-hidden bg-[#031943] side:sticky side:top-[73px] side:h-[min(100%,calc(100svh-89px))] lg:min-h-[min(53vw,665px)] low:min-h-[240px] short:min-h-[470px]">
        {/* Room, Bill and desk are one box standing on the bottom edge, so they never drift apart. */}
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
          <motion.img
            key={pose}
            src={asset(`/img/ask/bill-${pose}.webp`)}
            width={720}
            height={534}
            alt=""
            animate={lite || pose !== "cheer" ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 0.36 }}
            className="absolute bottom-[9%] left-[18%] w-[64%] lg:bottom-[5%] lg:left-[6%] lg:w-[88%]"
          />
          <picture>
            <source media="(min-width: 1024px)" srcSet={asset("/img/ask/ban-doc.webp")} width={1440} height={134} />
            <img src={asset("/img/ask/ban-ngang.webp")} width={1440} height={142} alt="" className="absolute inset-x-0 bottom-0 w-full" />
          </picture>
        </div>
        <h1
          className="mb-auto mt-3.5 low:mt-2.5 low:text-[20px] text-center text-[clamp(20px,6.5vw,34px)] font-black leading-[1.06] tracking-[-0.04em] text-white [text-shadow:0_4px_#101129] lg:ml-[8%] lg:mt-10 lg:text-left lg:text-[min(4.65vw,68px)] short:mt-6 short:text-[min(3.4vw,42px)]"
        >
          {intro}<span className="text-amber">Bill</span> <span className="lg:block short:inline">{ending}</span>
        </h1>
        {/* as tall as Bill, so the title always ends above his ears */}
        <div className="flex-none pt-[53%] lg:pt-[65%]" />
      </div>
    </div>
  );
}
