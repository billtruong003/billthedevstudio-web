"use client";

import { useState } from "react";
import clsx from "clsx";
import { ASK, DONATE_TIERS } from "@/content/ask";
import { buildVietQrUrl, parseAskBank } from "@/lib/ask";

const DEFAULT_TIER = DONATE_TIERS[2]?.amount ?? DONATE_TIERS[0]?.amount ?? null;

export function Donate({ code }: { code: string }) {
  const bank = parseAskBank();
  const [amount, setAmount] = useState<number | null>(DEFAULT_TIER);

  if (!bank) return null;

  const qrUrl = buildVietQrUrl(bank, code, amount);

  return (
    <div className="flex flex-col gap-3.5 rounded-2xl border border-line bg-sheet p-4 sm:p-5">
      <div className="flex flex-col gap-1">
        <h3 className="m-0 text-[18px] font-black text-white sm:text-[20px]">{ASK.donate.title}</h3>
        <p className="m-0 text-[14px] leading-relaxed text-soft sm:text-[15px]">{ASK.donate.text}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {DONATE_TIERS.map((tier) => {
          const active = amount === tier.amount;
          return (
            <button
              key={tier.amount}
              type="button"
              aria-pressed={active}
              onClick={() => setAmount(tier.amount)}
              className={clsx(
                "min-h-[44px] rounded-xl border px-3 py-2 text-left text-[14px] font-bold transition-colors",
                active
                  ? "border-amber bg-raise text-white"
                  : "border-line2 bg-card text-soft hover:border-amber hover:text-white",
              )}
            >
              <span className="block text-white">{tier.label}</span>
              <span className="block text-[13px] text-label">{tier.amount.toLocaleString("vi-VN")}₫</span>
            </button>
          );
        })}
        <button
          type="button"
          aria-pressed={amount === null}
          onClick={() => setAmount(null)}
          className={clsx(
            "inline-flex min-h-[44px] items-center rounded-xl border px-3.5 py-2 text-[14px] font-bold transition-colors",
            amount === null
              ? "border-amber bg-raise text-white"
              : "border-line2 bg-card text-soft hover:border-amber hover:text-white",
          )}
        >
          {ASK.donate.free}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-line bg-card p-3.5">
        <img
          src={qrUrl}
          alt={ASK.donate.scan}
          width={200}
          height={200}
          className="h-[200px] w-[200px] flex-none rounded-xl bg-[#FFFFFF] p-2"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="m-0 text-[16px] font-black text-white [overflow-wrap:anywhere]">
            {bank.bankId} · {bank.account}
          </p>
          <p className="m-0 text-[14px] font-bold text-soft [overflow-wrap:anywhere]">{bank.accountName}</p>
          <p className="m-0 mt-1.5 text-[14px] text-muted">
            {ASK.donate.memo}: <b className="font-black text-amber">{code}</b>
          </p>
          <p className="m-0 text-[13px] text-faint">{ASK.donate.scan}</p>
        </div>
      </div>
    </div>
  );
}
