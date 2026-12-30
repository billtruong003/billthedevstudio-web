"use client";

import { useState } from "react";
import { ASK } from "@/content/ask";
import { QuestionForm, type FormStatus } from "./QuestionForm";
import { Stage } from "./Stage";

export function AskPage() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const sent = status === "sent";

  return (
    <div id="ask-card" className="mx-auto mb-12 mt-3 grid w-[92%] max-w-[580px] overflow-clip rounded-[18px] border border-line2 bg-card md:max-w-[680px] lg:mb-[72px] lg:mt-12 lg:max-w-[1160px] lg:rounded-[26px] side:grid-cols-[48%_52%] low:mt-2 low:w-[96%] low:max-w-none short:mt-4">
      <Stage
        line={sent ? ASK.form.thanks : ASK.form.lead}
        lucy={sent ? "present" : status === "sending" ? "think" : "wave"}
        fox={sent ? "cheer" : "glance"}
      />
      <div className="min-w-0 px-[15px] pb-[22px] pt-[18px] sm:px-[7%] sm:pb-9 sm:pt-8 low:px-4 low:pb-4 low:pt-3 short:pb-5 short:pt-5">
        <QuestionForm onStatusChange={setStatus} />
      </div>
    </div>
  );
}
