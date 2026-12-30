"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ASK, GUESSES, type Faq, type FoxPose, type Guess, type Pose } from "@/content/ask";
import { askLucyApi, formatGuessShare, matchFaq, postGuess } from "@/lib/ask";
import { Container } from "@/components/ui";
import { Icon } from "@/components/icons";
import { Chat, type ChatTurn } from "./Chat";
import { GuessGame, type GuessTurn } from "./GuessGame";
import { QuestionForm, type FormDraft, type FormStatus } from "./QuestionForm";
import { Stage, type StageSpeech } from "./Stage";

type Step = "hello" | "guess" | "chat" | "form";

function readStepFromLocation(): Step {
  if (typeof window === "undefined") return "hello";
  const hash = window.location.hash;
  if (hash === "#chat") return "chat";
  if (hash === "#gui") return "form";
  const state: unknown = window.history.state;
  if (typeof state === "object" && state !== null && (state as { askStep?: unknown }).askStep === "guess") {
    return "guess";
  }
  return "hello";
}

export function AskPage() {
  const [step, setStep] = useState<Step>("hello");
  const [focusSeq, setFocusSeq] = useState(0);

  // Guess game state (preserved across #chat / #gui jumps and browser Back)
  const [guessIndex, setGuessIndex] = useState(0);
  const [guessTurns, setGuessTurns] = useState<Record<string, GuessTurn>>({});
  const guessReqSeq = useRef(0);

  // Chat state
  const [chatBusy, setChatBusy] = useState(false);
  const [chatTurn, setChatTurn] = useState<ChatTurn | null>(null);
  const [chatPoses, setChatPoses] = useState<{ lucy: Pose; fox: FoxPose }>({ lucy: "wave", fox: "smug" });
  const chatReqSeq = useRef(0);

  // Form state synced to Stage
  const [formDraft, setFormDraft] = useState<FormDraft | null>(null);
  const [formState, setFormState] = useState<{ status: FormStatus; code?: string }>({ status: "idle" });
  const draftSeq = useRef(0);

  // Fox hop counter + hello primary button ref
  const [hopSeq, setHopSeq] = useState(0);
  const startBtnRef = useRef<HTMLButtonElement>(null);
  const mountedRef = useRef(false);
  const stepRef = useRef<Step>("hello");

  useEffect(() => {
    const sync = () => {
      const next = readStepFromLocation();
      const moved = next !== stepRef.current;
      stepRef.current = next;
      setStep(next);
      if (mountedRef.current && moved) setFocusSeq((n) => n + 1);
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

  useEffect(() => {
    if (focusSeq === 0 || step !== "hello") return;
    startBtnRef.current?.focus({ preventScroll: true });
  }, [focusSeq, step]);

  const navigate = useCallback((next: Step) => {
    if (typeof window !== "undefined") {
      const base = `${window.location.pathname}${window.location.search}`;
      const url = next === "chat" ? `${base}#chat` : next === "form" ? `${base}#gui` : base;
      const currentState = typeof window.history.state === "object" && window.history.state !== null ? window.history.state : {};
      if (window.location.pathname + window.location.search + window.location.hash !== url || currentState.askStep !== next) {
        // Next.js adds its own fields; copying them here would make it miss the new address
        window.history.pushState({ askStep: next }, "", url);
      }
    }
    stepRef.current = next;
    setStep(next);
    setFocusSeq((n) => n + 1);
  }, []);

  const openFormWithDraft = useCallback(
    (question = "", suggest?: string, topic?: string) => {
      if (question || suggest || topic) {
        setFormDraft({ id: ++draftSeq.current, question, suggest, topic });
        setFormState({ status: "idle" });
      }
      navigate("form");
    },
    [navigate],
  );

  const handlePickGuess = async (g: Guess, optionId: string) => {
    const seq = ++guessReqSeq.current;
    setGuessTurns((prev) => ({ ...prev, [g.id]: { optionId, waiting: true } }));
    const reply = await postGuess(g.id, optionId);
    if (seq !== guessReqSeq.current) return;
    const share = formatGuessShare(reply);
    setGuessTurns((prev) => ({ ...prev, [g.id]: { optionId, waiting: false, share } }));
    setHopSeq((n) => n + 1);
  };

  /** Back into the game where it was left; a finished game starts over. */
  const startGuess = () => {
    if (GUESSES.every((g) => guessTurns[g.id] && !guessTurns[g.id].waiting)) {
      setGuessIndex(0);
      setGuessTurns({});
    }
    navigate("guess");
  };

  const handleNextGuess = () => {
    if (guessIndex < GUESSES.length - 1) {
      setGuessIndex((i) => i + 1);
      setFocusSeq((n) => n + 1);
    } else {
      navigate("chat");
    }
  };

  const handleSelectFaq = (faq: Faq) => {
    chatReqSeq.current++;
    setChatBusy(false);
    setChatPoses({
      lucy: faq.pose,
      fox: faq.tier === "public" ? "cheer" : faq.tier === "story" ? "point" : faq.tier === "bill" ? "smug" : "shock",
    });
    setChatTurn({
      question: faq.q,
      answer: faq.a,
      faqId: faq.id,
      canPass: faq.tier === "story" || faq.tier === "bill",
      suggest: faq.suggest,
      topic: faq.topic || undefined,
    });
  };

  const handleSubmitChat = async (text: string) => {
    const hit = matchFaq(text);
    if (hit) {
      chatReqSeq.current++;
      setChatBusy(false);
      setChatPoses({
        lucy: hit.pose,
        fox: hit.tier === "public" ? "cheer" : hit.tier === "story" ? "point" : hit.tier === "bill" ? "smug" : "shock",
      });
      setChatTurn({
        question: text,
        answer: hit.a,
        faqId: hit.id,
        canPass: hit.tier === "story" || hit.tier === "bill",
        suggest: hit.suggest,
        topic: hit.topic || undefined,
      });
      return;
    }

    const seq = ++chatReqSeq.current;
    setChatBusy(true);
    setChatTurn({ question: text, answer: "", canPass: false });
    const res = await askLucyApi(text);
    if (seq !== chatReqSeq.current) return;
    setChatBusy(false);
    setChatPoses({ lucy: res.ok ? "explain" : "neutral", fox: res.ok ? "point" : "shock" });
    setChatTurn({ question: text, answer: res.text, canPass: true });
  };

  const handleFormStatus = useCallback((status: FormStatus, code?: string) => {
    setFormState({ status, code });
    if (status === "sent") setHopSeq((n) => n + 1);
  }, []);

  // Derive Stage poses and Lucy's visual-novel speech for the active step
  const currentGuess = GUESSES[guessIndex];
  const currentGuessTurn = guessTurns[currentGuess.id] ?? null;

  let lucyPose: Pose = "wave";
  let foxPose: FoxPose = "smug";
  let speech: StageSpeech = {
    lines: ASK.hello,
    speechKey: "hello",
  };

  if (step === "guess") {
    if (!currentGuessTurn) {
      lucyPose = "present";
      foxPose = "smug";
      speech = {
        lines: [currentGuess.question],
        speechKey: `guess-q-${currentGuess.id}`,
      };
    } else if (currentGuessTurn.waiting) {
      lucyPose = "think";
      foxPose = "think";
      speech = {
        lines: [],
        thinking: true,
        speechKey: `guess-wait-${currentGuess.id}`,
      };
    } else {
      const verdict =
        currentGuess.answer === null
          ? { badge: ASK.guess.kept, tone: "kept" as const }
          : currentGuessTurn.optionId === currentGuess.answer
            ? { badge: ASK.guess.right, tone: "right" as const }
            : { badge: ASK.guess.wrong, tone: "wrong" as const };
      lucyPose = "explain";
      foxPose = currentGuess.fox;
      speech = {
        badge: verdict.badge,
        badgeTone: verdict.tone,
        lines: [currentGuess.reveal, ...(currentGuessTurn.share ? [currentGuessTurn.share] : [])],
        speechKey: `guess-rev-${currentGuess.id}-${currentGuessTurn.optionId}`,
      };
    }
  } else if (step === "chat") {
    if (chatBusy) {
      lucyPose = "think";
      foxPose = "think";
      speech = {
        you: chatTurn?.question,
        lines: [],
        thinking: true,
        speechKey: `chat-wait-${chatTurn?.question ?? ""}`,
      };
    } else if (chatTurn) {
      lucyPose = chatPoses.lucy;
      foxPose = chatPoses.fox;
      speech = {
        you: chatTurn.question,
        lines: [chatTurn.answer],
        speechKey: `chat-ans-${chatTurn.question}-${chatTurn.answer.slice(0, 24)}`,
      };
    } else {
      lucyPose = "wave";
      foxPose = "smug";
      speech = {
        lines: [ASK.chat.lead],
        speechKey: "chat-lead",
      };
    }
  } else if (step === "form") {
    if (formState.status === "sending") {
      lucyPose = "think";
      foxPose = "think";
      speech = {
        lines: [],
        thinking: true,
        speechKey: "form-sending",
      };
    } else if (formState.status === "sent" && formState.code) {
      lucyPose = "wave";
      foxPose = "cheer";
      speech = {
        badge: ASK.form.sentTitle,
        badgeTone: "right",
        lines: [`${ASK.form.sent} ${formState.code}.`],
        speechKey: `form-sent-${formState.code}`,
      };
    } else if (formState.status === "failed" || formState.status === "limited" || formState.status === "short") {
      lucyPose = "neutral";
      foxPose = "shock";
      const errLine =
        formState.status === "short"
          ? ASK.form.short
          : formState.status === "limited"
            ? ASK.form.limited
            : ASK.form.failed;
      speech = {
        lines: [errLine],
        speechKey: `form-err-${formState.status}`,
      };
    } else {
      lucyPose = "present";
      foxPose = "point";
      speech = {
        lines: [ASK.form.lead],
        speechKey: "form-lead",
      };
    }
  }

  // an answer tapped from far down the page would land above the screen
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stageRef.current;
    if (!el || el.getBoundingClientRect().top >= 72) return;
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 84 });
  }, [speech.speechKey]);

  return (
    <Container className="flex flex-col gap-2.5 pb-12 pt-2.5 sm:gap-6 sm:pb-20 sm:pt-8">
      <div className="flex items-center justify-between gap-3">
        <h1 className="m-0 text-[21px] font-black leading-tight tracking-[-0.015em] text-white sm:text-[32px] lg:text-[40px]">
          {ASK.title}
        </h1>
        {step !== "form" && (
          <button
            type="button"
            onClick={() => openFormWithDraft()}
            className="hidden min-h-[44px] flex-none items-center rounded-xl border border-line2 bg-card px-3.5 text-[15px] font-bold text-white transition-colors hover:border-amber sm:inline-flex"
          >
            {ASK.skipToSend}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-8">
        <div ref={stageRef} className="lg:sticky lg:top-24">
          <Stage lucyPose={lucyPose} foxPose={foxPose} hopSeq={hopSeq} speech={speech} />
        </div>

        <div className="min-w-0">
          {step === "hello" && (
            <section aria-label={ASK.title} className="flex flex-col gap-2.5 rounded-2xl border border-line bg-card p-3.5 sm:gap-3 sm:p-6">
              <button
                ref={startBtnRef}
                type="button"
                onClick={startGuess}
                className="on-amber inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 text-[17px] font-black transition-transform active:scale-[0.98]"
              >
                <span>{ASK.start}</span>
                <Icon name="arrow" size={18} />
              </button>
              <button
                type="button"
                onClick={() => navigate("chat")}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border-[1.5px] border-lav/70 bg-sheet px-5 text-[16px] font-extrabold text-white transition-colors hover:border-lav"
              >
                {ASK.skipToChat}
              </button>
              <button
                type="button"
                onClick={() => openFormWithDraft()}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-line2 bg-sheet px-5 text-[16px] font-bold text-soft transition-colors hover:border-amber hover:text-white"
              >
                {ASK.skipToSend}
              </button>
            </section>
          )}

          {step === "guess" && (
            <GuessGame
              index={guessIndex}
              turn={currentGuessTurn}
              focusTrigger={focusSeq}
              onPick={handlePickGuess}
              onNext={handleNextGuess}
              onSkipToChat={() => navigate("chat")}
              onOpenForm={() => openFormWithDraft()}
            />
          )}

          {step === "chat" && (
            <Chat
              busy={chatBusy}
              lastTurn={chatTurn}
              focusTrigger={focusSeq}
              onSelectFaq={handleSelectFaq}
              onSubmitText={handleSubmitChat}
              onPassToForm={(turn) => openFormWithDraft(turn.question, turn.suggest, turn.topic)}
              onOpenForm={() => openFormWithDraft()}
              onStartGuess={startGuess}
            />
          )}

          <div className={step === "form" ? "block" : "hidden"}>
            <QuestionForm
              draft={formDraft}
              focusTrigger={step === "form" ? focusSeq : 0}
              onStatusChange={handleFormStatus}
              onBackToChat={() => navigate("chat")}
              onStartGuess={startGuess}
            />
          </div>
        </div>
      </div>
    </Container>
  );
}
