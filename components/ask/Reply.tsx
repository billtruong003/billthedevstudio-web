"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function Reply({ children, trigger }: { children: ReactNode; trigger?: unknown }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !el.getClientRects().length) return;
    // the characters' reaction and the answer in one view; when both don't fit, the whole answer wins
    const { top, bottom } = el.getBoundingClientRect();
    const toStage = Math.min(0, (el.closest("#ask-card")?.getBoundingClientRect().top ?? 0) - 85);
    const toEnd = bottom - window.innerHeight + 16;
    window.scrollBy({ top: Math.min(Math.max(toStage, toEnd), top - 92), behavior: "instant" });
  }, [trigger]);

  return <div ref={ref} className="scroll-mb-4 scroll-mt-24 [overflow-wrap:anywhere]">{children}</div>;
}
