"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ASK, type Faq, type FoxPose, type Pose } from "@/content/ask";
import { askLucyApi, matchFaq } from "@/lib/ask";
import { Icon } from "@/components/icons";
import { Chat, type ChatTurn } from "./Chat";
import { QuestionForm, type FormDraft, type FormStatus } from "./QuestionForm";
import { Stage, type Scene } from "./Stage";

const steps = ["form", "chat"] as const;
type Step = (typeof steps)[number];

function readStepFromLocation(): Step {
  return typeof window !== "undefined" && window.location.hash === "#chat" ? "chat" : "form";
}

export function AskPage() {
  const [step, setStep] = useState<Step>("form");
  const [focusSeq, setFocusSeq] = useState(0);

  // Chat state
  const [chatBusy, setChatBusy] = useState(false);
  const [chatTurn, setChatTurn] = useState<ChatTurn | null>(null);
  const [chatPoses, setChatPoses] = useState<{ lucy: Pose; fox: FoxPose }>({ lucy: "wave", fox: "smug" });
  const chatReqSeq = useRef(0);

  // Form state synced to Stage
  const [formDraft, setFormDraft] = useState<FormDraft | null>(null);
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [suggesting, setSuggesting] = useState(false);
  const draftSeq = useRef(0);

  const [hopSeq, setHopSeq] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(false);
  const stepRef = useRef<Step>("form");

  useEffect(() => {
    const sync = () => {
      const next = readStepFromLocation();
      const moved = next !== stepRef.current;
      stepRef.current = next;
      setStep(next);
      if (mountedRef.current && moved) tabs.current?.querySelector<HTMLButtonElement>(`#ask-tab-${next}`)?.focus();
    };
    sync();
    mountedRef.current = true;
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const navigate = useCallback((next: Step) => {
    if (typeof window !== "undefined") {
      const base = `${window.location.pathname}${window.location.search}`;
      const url = `${base}${next === "chat" ? "#chat" : "#gui"}`;
      const currentState = typeof window.history.state === "object" && window.history.state !== null ? window.history.state : {};
      if (window.location.pathname + window.location.search + window.location.hash !== url || currentState.askStep !== next) {
        // Next.js adds its own fields; copying them here would make it miss the new address
        window.history.pushState({ askStep: next }, "", url);
      }
    }
    stepRef.current = next;
    setStep(next);
  }, []);

  const openFormWithDraft = useCallback(
    (question = "", suggest?: string, topic?: string) => {
      if (question || suggest || topic) {
        setFormDraft({ id: ++draftSeq.current, question, suggest, topic });
        setFormStatus("idle");
      }
      navigate("form");
      setFocusSeq((n) => n + 1);
    },
    [navigate],
  );

  // another tab starts at the characters again: their reaction is half the fun
  const cardRef = useRef<HTMLDivElement>(null);
  const shownStep = useRef(step);
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    const top = cardRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 73) window.scrollTo({ top: window.scrollY + top - 85, behavior: "instant" });
  }, [step]);

  const handleSelectFaq = (faq: Faq, question = faq.q) => {
    chatReqSeq.current++;
    setChatBusy(false);
    setChatPoses({
      lucy: faq.pose,
      fox: faq.tier === "public" ? "cheer" : faq.tier === "story" ? "point" : faq.tier === "bill" ? "smug" : "shock",
    });
    setChatTurn({
      question,
      answer: faq.a,
      faqId: faq.id,
      canPass: faq.tier === "story" || faq.tier === "bill",
      suggest: faq.suggest,
      topic: faq.topic || undefined,
    });
  };

  const handleSubmitChat = async (text: string) => {
    const hit = matchFaq(text);
    if (hit) return handleSelectFaq(hit, text);

    const seq = ++chatReqSeq.current;
    setChatBusy(true);
    setChatTurn({ question: text, answer: "", canPass: false });
    const res = await askLucyApi(text);
    if (seq !== chatReqSeq.current) return;
    setChatBusy(false);
    setChatPoses({ lucy: res.ok ? "explain" : "neutral", fox: res.ok ? "point" : "shock" });
    setChatTurn({ question: text, answer: res.text, canPass: true });
  };

  const handleFormStatus = useCallback((status: FormStatus) => {
    setFormStatus(status);
    if (status === "sent") setHopSeq((n) => n + 1);
  }, []);

  function selectTab(next: Step) {
    if (step !== next) navigate(next);
    tabs.current?.querySelector<HTMLButtonElement>(`#ask-tab-${next}`)?.focus();
  }

  const scene = (): Scene => {
    if (step === "chat") {
      if (chatBusy) return { line: ASK.chat.thinking, lucy: "think", fox: "think" };
      if (chatTurn) return { line: chatTurn.faqId === "private" ? ASK.chat.declined : ASK.chat.more, ...chatPoses };
      return { line: ASK.chat.lead, lucy: "present", fox: "think" };
    }
    if (formStatus === "sent") return { line: ASK.form.thanks, lucy: "present", fox: "cheer" };
    if (suggesting) return { line: ASK.form.suggesting, lucy: "present", fox: "glance" };
    return { line: ASK.form.lead, lucy: formStatus === "sending" ? "think" : "wave", fox: "glance" };
  };

  return (
    <div ref={cardRef} id="ask-card" className="mx-auto mb-12 mt-3 grid w-[92%] max-w-[580px] overflow-clip rounded-[18px] border border-line2 bg-card md:max-w-[680px] lg:mb-[72px] lg:mt-12 lg:max-w-[1160px] lg:rounded-[26px] side:grid-cols-[48%_52%] low:mt-2 low:w-[96%] low:max-w-none short:mt-4">
      <Stage {...scene()} hopSeq={hopSeq} compact={step !== "form"} />
      <div className="min-w-0">
        <div ref={tabs} role="tablist" aria-label={ASK.tabs.label} className="flex border-b border-line2 bg-sheet">
          {steps.map((key, i) => (
            <button
              key={key}
              id={`ask-tab-${key}`}
              role="tab"
              aria-selected={key === step}
              aria-controls={`ask-panel-${key}`}
              tabIndex={key === step ? 0 : -1}
              onClick={() => selectTab(key)}
              onKeyDown={(e) => {
                const keys: Record<string, number> = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: steps.length - 1 };
                if (!(e.key in keys)) return;
                e.preventDefault();
                selectTab(steps[(keys[e.key] + steps.length) % steps.length]);
              }}
              className={`relative flex min-h-[54px] flex-1 items-center justify-center gap-1.5 text-[14px] font-extrabold focus-visible:-outline-offset-4 sm:min-h-[70px] sm:gap-2.5 sm:text-[17px] low:min-h-[46px] low:text-[14px] short:min-h-[56px] ${
                key === step ? "bg-card " + (key === "chat" ? "text-lav" : "text-amber") : "text-soft hover:text-white"
              }`}
            >
              <Icon name={key === "form" ? "email" : "chat"} size={19} />
              {ASK.tabs[key]}
              {key === step && <span className="absolute -bottom-px h-1 w-3/4 rounded-full bg-current" />}
            </button>
          ))}
        </div>
        {steps.map((key) => (
          <div
            key={key}
            id={`ask-panel-${key}`}
            role="tabpanel"
            aria-labelledby={`ask-tab-${key}`}
            hidden={key !== step}
            className="px-[15px] pb-[22px] pt-[18px] sm:px-[7%] sm:pb-9 sm:pt-8 low:px-4 low:pb-4 low:pt-3 short:pb-5 short:pt-5"
          >
            {key === "form" && (
              <QuestionForm
                draft={formDraft}
                focusTrigger={focusSeq}
                onSuggestionChange={setSuggesting}
                onStatusChange={handleFormStatus}
              />
            )}
            {key === "chat" && (
              <Chat
                active={step === key}
                busy={chatBusy}
                lastTurn={chatTurn}
                onSelectFaq={handleSelectFaq}
                onSubmitText={handleSubmitChat}
                onPassToForm={(item) => openFormWithDraft(item.question, item.suggest, item.topic)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
