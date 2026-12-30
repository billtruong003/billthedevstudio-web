"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import clsx from "clsx";
import { ASK, type FoxPose, type Pose } from "@/content/ask";
import { asset } from "@/lib/site";
import { useLite } from "@/components/motion";

const FOX_WIDTH: Record<FoxPose, number> = {
  smug: 412,
  shock: 468,
  think: 380,
  cheer: 533,
  point: 621,
};

export type StageSpeech = {
  you?: string;
  badge?: string;
  badgeTone?: "right" | "wrong" | "kept";
  lines: string[];
  thinking?: boolean;
  speechKey: string;
};

/** Visual-novel stage: Lucy (left) and the fox Bill (right) on one ground line above Lucy's dialogue box. */
export function Stage({
  lucyPose,
  foxPose,
  hopSeq,
  speech,
}: {
  lucyPose: Pose;
  foxPose: FoxPose;
  hopSeq: number;
  speech: StageSpeech;
}) {
  const reduce = useLite();
  const talk = useAnimationControls();
  const hop = useAnimationControls();

  useEffect(() => {
    if (reduce || speech.thinking) return;
    talk.start({
      y: [0, -5, 0, -3.5, 0, -2, 0],
      transition: { duration: 0.85, ease: "easeInOut", times: [0, 0.15, 0.32, 0.5, 0.68, 0.84, 1] },
    });
  }, [speech.speechKey, speech.thinking, reduce, talk]);

  useEffect(() => {
    if (reduce || hopSeq === 0) return;
    hop.start({
      y: [0, -18, 0, -7, 0],
      scaleY: [1, 1.04, 0.96, 1.01, 1],
      transition: { duration: 0.52, ease: "easeOut", times: [0, 0.3, 0.62, 0.82, 1] },
    });
  }, [hopSeq, reduce, hop]);

  return (
    <div className="flex flex-col">
      <div
        aria-hidden="true"
        className="relative flex items-end justify-center gap-3 overflow-hidden sm:justify-between rounded-t-2xl border border-b-0 border-line bg-sheet px-3 pt-2.5 sm:px-7 sm:pt-5"
      >
        {/* Lucy bust on the left, standing flush on the ground line */}
        <motion.div animate={talk} className="origin-bottom">
          <div className={speech.thinking ? "lucy-think" : "lucy-idle"}>
            <div className="lucy-breathe-soft relative h-[132px] w-[132px] origin-bottom sm:h-[168px] sm:w-[168px] lg:h-[208px] lg:w-[208px]">
              <AnimatePresence initial={false}>
                <motion.img
                  key={lucyPose}
                  src={asset(`/img/lucy/lucy-${lucyPose}.webp`)}
                  alt=""
                  width={512}
                  height={512}
                  draggable={false}
                  className="absolute inset-0 block h-full w-full origin-bottom object-contain object-bottom"
                  initial={reduce ? false : { opacity: 0, y: 10, scaleY: 0.96, scaleX: 1.03 }}
                  animate={{ opacity: 1, y: 0, scaleY: 1, scaleX: 1, transition: { type: "spring", stiffness: 500, damping: 18, opacity: { duration: 0.12 } } }}
                  exit={reduce ? undefined : { opacity: 0, y: -5, transition: { duration: 0.16, ease: "easeOut" } }}
                />
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Fox Bill cut-out on the right, standing flush on the same ground line */}
        <motion.div animate={hop} className="origin-bottom">
          <div className="relative flex h-[148px] items-end justify-end sm:h-[192px] lg:h-[236px]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={foxPose}
                src={asset(`/img/ask/fox-${foxPose}.webp`)}
                alt=""
                width={FOX_WIDTH[foxPose]}
                height={800}
                draggable={false}
                className="block h-full w-auto origin-bottom object-contain object-bottom"
                initial={reduce ? false : { opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 460, damping: 22, opacity: { duration: 0.12 } } }}
                exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.14 } }}
              />
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Lucy's visual-novel dialogue box; top border IS the characters' ground line */}
      <div className="relative min-h-[108px] rounded-b-2xl border-2 border-lav bg-card px-4 pb-3.5 pt-5 sm:min-h-[132px] sm:px-5 sm:pb-4 sm:pt-6">
        <span className="absolute -top-3.5 left-3.5 rounded-md bg-lav px-3 py-0.5 text-[13px] font-black tracking-[0.06em] text-[#1B1640]">
          L.U.C.Y
        </span>
        <div aria-live="polite" aria-atomic="true" className="flex flex-col gap-1.5">
          {speech.you && (
            <p className="m-0 text-[14px] font-bold leading-snug text-lav">{speech.you}</p>
          )}
          {speech.thinking ? (
            <p className="m-0 mt-1.5 flex items-center gap-1.5 py-1" role="status" aria-label={ASK.chat.thinking}>
              <span className="lucy-dot" />
              <span className="lucy-dot" />
              <span className="lucy-dot" />
            </p>
          ) : (
            <div key={speech.speechKey} className="flex flex-col gap-1.5">
              {speech.badge && (
                <p
                  className={clsx(
                    "m-0 text-[15px] font-black leading-snug",
                    speech.badgeTone === "right" && "text-amber",
                    speech.badgeTone === "kept" && "text-lav",
                    speech.badgeTone === "wrong" && "text-white",
                  )}
                >
                  {speech.badge}
                </p>
              )}
              {speech.lines.map((line, i) => (
                <p key={i} className="m-0 text-[15px] leading-relaxed text-soft sm:text-[16px]">
                  {line}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
