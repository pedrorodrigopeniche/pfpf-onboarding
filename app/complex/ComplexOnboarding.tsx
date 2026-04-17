"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Logo } from "@/app/components/Logo";
import { StepDiaryName } from "@/app/components/StepDiaryName";
import {
  ERAS,
  WATCH_STYLES,
  FAN_PULLS,
  SELF_LEVELS,
  CHALLENGE_1,
  CHALLENGE_2,
  CHALLENGE_2_AFTERMATH,
  getFanTier,
  getPersonalizedLines,
  getValueMessage,
  type Era,
  type ChallengeQuestion,
  type Aftermath,
} from "@/lib/complex-data";
import { MATCHES, REACTIONS, type Match } from "@/lib/simple-data";

const FEATURED_MATCHES = MATCHES.slice(0, 3);
const TOTAL_STEPS = 9;

function ProgressBar({ step }: { step: number }) {
  return (
    <div className="w-full h-0.5 bg-zinc-800">
      <div
        className="h-full bg-white transition-all duration-500 ease-out"
        style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
      />
    </div>
  );
}

// Step 1 — Era anchor
function Step1Era({ onSelect }: { onSelect: (era: Era) => void }) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (era: Era) => {
    setSelected(era.id);
    setTimeout(() => onSelect(era), 180);
  };

  return (
    <div className="flex-1 flex flex-col px-6 py-10 gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">
          When did football first really get you?
        </h1>
        <p className="text-zinc-400 text-sm">
          Your first World Cup that felt real.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        {ERAS.map((era) => (
          <button
            key={era.id}
            onClick={() => handleSelect(era)}
            className={`w-full text-left px-5 py-4 rounded-xl font-semibold transition-all duration-150 active:scale-[0.98] ${
              selected === era.id
                ? "bg-white text-black"
                : "bg-zinc-900 text-white hover:bg-zinc-800"
            }`}
          >
            {era.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// Step 2 — Fan identity
function Step2Identity({
  onNext,
}: {
  onNext: (watchStyle: string, fanPull: string) => void;
}) {
  const [watchStyle, setWatchStyle] = useState<string | null>(null);
  const [fanPull, setFanPull] = useState<string | null>(null);

  const selectWatch = (id: string) => {
    setWatchStyle(id);
    if (fanPull) setTimeout(() => onNext(id, fanPull), 250);
  };

  const selectPull = (id: string) => {
    setFanPull(id);
    if (watchStyle) setTimeout(() => onNext(watchStyle, id), 250);
  };

  return (
    <div className="flex-1 flex flex-col px-6 py-10 gap-8">
      <h1 className="text-2xl font-bold tracking-tight">Two quick ones.</h1>
      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-zinc-400">
          How do you usually watch?
        </p>
        <div className="grid grid-cols-2 gap-2">
          {WATCH_STYLES.map((opt) => (
            <button
              key={opt.id}
              onClick={() => selectWatch(opt.id)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 active:scale-95 ${
                watchStyle === opt.id
                  ? "bg-white text-black"
                  : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
              }`}
            >
              <span>{opt.emoji}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-zinc-400">
          What pulls you in most?
        </p>
        <div className="grid grid-cols-2 gap-2">
          {FAN_PULLS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => selectPull(opt.id)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 active:scale-95 ${
                fanPull === opt.id
                  ? "bg-white text-black"
                  : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
              }`}
            >
              <span>{opt.emoji}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Step 3 — Self-declared fan level
function Step3SelfLevel({ onSelect }: { onSelect: (level: string) => void }) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
    setTimeout(() => onSelect(id), 180);
  };

  return (
    <div className="flex-1 flex flex-col px-6 py-10 gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">
          How big of a football fan are you?
        </h1>
        <p className="text-zinc-400 text-sm">Be honest.</p>
      </div>
      <div className="flex flex-col gap-2">
        {SELF_LEVELS.map((level) => (
          <button
            key={level.id}
            onClick={() => handleSelect(level.id)}
            className={`w-full text-left flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-150 active:scale-[0.98] ${
              selected === level.id
                ? "bg-white text-black"
                : "bg-zinc-900 text-white hover:bg-zinc-800"
            }`}
          >
            <span className="text-2xl">{level.emoji}</span>
            <div className="flex flex-col gap-0.5">
              <span className="font-semibold">{level.label}</span>
              <span
                className={`text-xs ${
                  selected === level.id ? "text-zinc-500" : "text-zinc-500"
                }`}
              >
                {level.desc}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// Step 4 — Quiz intro
function Step4QuizIntro({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 py-16 text-center gap-10">
      <div className="flex flex-col gap-4">
        <span className="text-4xl">⚡</span>
        <h1 className="text-2xl font-bold tracking-tight leading-snug">
          Quick memory check.
        </h1>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-xs mx-auto">
          Two questions. Two timers. We&apos;ll see how much of what you watched
          actually stuck.
        </p>
        <p className="text-zinc-600 text-xs">No tricks. Just your memory.</p>
      </div>
      <button
        onClick={onNext}
        className="w-full max-w-xs bg-white text-black font-semibold text-base rounded-2xl py-4 active:scale-95 transition-transform"
      >
        I&apos;m ready
      </button>
    </div>
  );
}

// Steps 5 & 6 — Memory challenge (shared component)
function ChallengeStep({
  round,
  question,
  totalTime,
  aftermath,
  onResult,
}: {
  round: number;
  question: ChallengeQuestion;
  totalTime: number;
  aftermath?: Aftermath;
  onResult: (correct: boolean) => void;
}) {
  const [timeLeft, setTimeLeft] = useState(totalTime);
  const [selected, setSelected] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const answerTimeRef = useRef<number>(totalTime);
  const advanceDelay = aftermath ? 1800 : 900;

  useEffect(() => {
    if (selected !== null || timedOut) return;
    if (timeLeft <= 0) {
      setTimedOut(true);
      setTimeout(() => onResult(false), advanceDelay);
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, selected, timedOut]);

  const handleSelect = (index: number) => {
    if (selected !== null || timedOut) return;
    answerTimeRef.current = timeLeft;
    setSelected(index);
    const correct = index === question.correct;
    setTimeout(() => onResult(correct), advanceDelay);
  };

  const getAftermathLine = (): string | null => {
    if (!aftermath) return null;
    if (timedOut) return aftermath.wrong;
    if (selected === null) return null;
    if (selected !== question.correct) return aftermath.wrong;
    return answerTimeRef.current <= 1 ? aftermath.slow : aftermath.perfect;
  };

  const timerPct = (timeLeft / totalTime) * 100;
  const urgent = timeLeft <= 2 && selected === null && !timedOut;
  const showFeedback = selected !== null || timedOut;
  const aftermathLine = getAftermathLine();

  const getOptionStyle = (index: number) => {
    if (timedOut) {
      return index === question.correct
        ? "bg-green-700 text-white"
        : "bg-zinc-900 text-zinc-600";
    }
    if (selected === null) return "bg-zinc-900 text-white hover:bg-zinc-800";
    if (index === question.correct) return "bg-green-700 text-white";
    if (index === selected) return "bg-red-700 text-white";
    return "bg-zinc-900 text-zinc-600";
  };

  return (
    <div className="flex-1 flex flex-col px-6 py-10 gap-8">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">
            Round {round}
          </span>
          {timedOut && (
            <span className="text-xs font-semibold text-red-400 uppercase tracking-widest">
              Time&apos;s up
            </span>
          )}
        </div>
        {!showFeedback && (
          <div className="flex items-center gap-3">
            <span
              className={`text-2xl font-bold tabular-nums w-7 text-right ${
                urgent ? "text-red-400" : "text-white"
              }`}
            >
              {timeLeft}
            </span>
            <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-1000 ease-linear ${
                  urgent ? "bg-red-400" : "bg-white"
                }`}
                style={{ width: `${timerPct}%` }}
              />
            </div>
          </div>
        )}
        <h2 className="text-xl font-bold leading-snug">{question.question}</h2>
      </div>
      <div className="flex flex-col gap-2">
        {question.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            disabled={showFeedback}
            className={`w-full text-left px-5 py-4 rounded-xl font-medium transition-all duration-200 ${getOptionStyle(i)}`}
          >
            {opt}
          </button>
        ))}
      </div>
      {showFeedback && aftermathLine && (
        <p className="text-sm text-zinc-400 italic leading-relaxed step-in">
          {aftermathLine}
        </p>
      )}
    </div>
  );
}

// Step 7 — Profile reveal
function Step7Reveal({
  name,
  era,
  watchStyle,
  fanPull,
  score,
  onNext,
}: {
  name: string;
  era: string;
  watchStyle: string;
  fanPull: string;
  score: number;
  onNext: () => void;
}) {
  const tier = getFanTier(score);
  const lines = getPersonalizedLines(era, watchStyle, fanPull);

  return (
    <div className="flex-1 flex flex-col justify-between px-6 py-10 gap-8">
      <div className="flex flex-col gap-8">
        <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">
          {name}&apos;s fan profile
        </p>
        <div className="flex flex-col items-center gap-3 py-4">
          <span className="text-5xl">{tier.emoji}</span>
          <span className="text-2xl font-bold">{tier.label}</span>
          <span className="text-sm text-zinc-400 text-center max-w-xs leading-relaxed">
            {tier.description}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          {lines.map((line, i) => (
            <div
              key={i}
              className="flex items-start gap-3 bg-zinc-900 rounded-xl px-4 py-3"
            >
              <span className="text-zinc-600 text-sm mt-0.5 shrink-0">—</span>
              <p className="text-sm text-zinc-300 leading-relaxed">{line}</p>
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={onNext}
        className="w-full bg-white text-black font-semibold text-base rounded-2xl py-4 active:scale-95 transition-transform"
      >
        Continue
      </button>
    </div>
  );
}

// Step 8 — Value screen
function Step8Value({
  selfLevel,
  score,
  onNext,
}: {
  selfLevel: string;
  score: number;
  onNext: () => void;
}) {
  const tier = getFanTier(score);
  const { headline, body } = getValueMessage(selfLevel, tier.id);

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 py-16 text-center gap-10">
      <div className="flex flex-col gap-4">
        <p className="text-xs font-semibold text-zinc-600 uppercase tracking-widest">
          Why log matches?
        </p>
        <h1 className="text-2xl font-bold tracking-tight leading-snug">
          {headline}
        </h1>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-xs mx-auto">
          {body}
        </p>
      </div>
      <button
        onClick={onNext}
        className="w-full max-w-xs bg-white text-black font-semibold text-base rounded-2xl py-4 active:scale-95 transition-transform"
      >
        Log your first match
      </button>
    </div>
  );
}

// Step 9 — Pick a match
function Step9PickMatch({ onSelect }: { onSelect: (match: Match) => void }) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (match: Match) => {
    setSelected(match.id);
    setTimeout(() => onSelect(match), 180);
  };

  return (
    <div className="flex-1 flex flex-col px-6 py-10 gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">
          Three matches. One you watched.
        </h1>
        <p className="text-zinc-400 text-sm">Which one?</p>
      </div>
      <div className="flex flex-col gap-3">
        {FEATURED_MATCHES.map((match) => (
          <button
            key={match.id}
            onClick={() => handleSelect(match)}
            className={`w-full text-left rounded-xl p-4 transition-all duration-150 active:scale-[0.98] ${
              selected === match.id
                ? "bg-white text-black"
                : "bg-zinc-900 hover:bg-zinc-800 text-white"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                {match.stage} · {match.tournament}
              </span>
              <span
                className={`text-[10px] ${
                  selected === match.id ? "text-zinc-500" : "text-zinc-600"
                }`}
              >
                {match.date}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">{match.homeFlag}</span>
                <span className="font-semibold text-sm">{match.home}</span>
              </div>
              <span
                className={`font-mono text-sm ${
                  selected === match.id ? "text-zinc-600" : "text-zinc-400"
                }`}
              >
                {match.score}
              </span>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm">{match.away}</span>
                <span className="text-xl">{match.awayFlag}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// Step 10 — Rate + react + note, with inline completion
function Step10Log({ name, match, score }: { name: string; match: Match; score: number }) {
  const [rating, setRating] = useState(0);
  const [reaction, setReaction] = useState("");
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  const tier = getFanTier(score);
  const canSave = rating > 0 && reaction !== "";
  const reactionData = REACTIONS.find((r) => r.id === reaction);
  const stars = "★".repeat(rating) + "☆".repeat(5 - rating);

  if (saved) {
    return (
      <div className="flex-1 flex flex-col justify-between px-6 py-16 gap-8">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest">
              {name}&apos;s diary
            </p>
            <h1 className="text-2xl font-bold tracking-tight">
              Memory saved.
            </h1>
          </div>
          <div className="bg-zinc-900 rounded-2xl p-5 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-lg">
                {tier.emoji}
              </div>
              <div>
                <div className="font-semibold">{tier.label}</div>
                <div className="text-xs text-zinc-500">1 match logged</div>
              </div>
            </div>
            <div className="h-px bg-zinc-800" />
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-widest">
                  {match.stage} · {match.tournament}
                </span>
                <span className="text-[10px] text-zinc-600">{match.date}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{match.homeFlag}</span>
                  <span className="font-semibold text-sm">{match.home}</span>
                </div>
                <span className="text-zinc-500 font-mono text-sm">
                  {match.score}
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">{match.away}</span>
                  <span className="text-xl">{match.awayFlag}</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                <div className="flex items-center gap-2">
                  <span>{reactionData?.emoji}</span>
                  <span className="text-sm text-zinc-300">
                    {reactionData?.label}
                  </span>
                </div>
                <span className="text-yellow-400 text-sm tracking-tight">
                  {stars}
                </span>
              </div>
              {note.trim() && (
                <p className="text-sm text-zinc-400 italic leading-relaxed">
                  &ldquo;{note.trim()}&rdquo;
                </p>
              )}
            </div>
          </div>
        </div>
        <Link
          href="/"
          className="block w-full text-center bg-white text-black font-semibold text-base rounded-2xl py-4 active:scale-95 transition-transform"
        >
          Continue
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col justify-between px-6 py-10 gap-8">
      <div className="flex flex-col gap-6">
        <h1 className="text-2xl font-bold tracking-tight">How was it?</h1>
        <div className="bg-zinc-900 rounded-xl p-4">
          <div className="text-[10px] font-semibold text-zinc-500 uppercase tracking-widest mb-2">
            {match.stage} · {match.tournament}
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">{match.homeFlag}</span>
              <span className="font-semibold text-sm">{match.home}</span>
            </div>
            <span className="text-zinc-400 font-mono text-sm">
              {match.score}
            </span>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm">{match.away}</span>
              <span className="text-xl">{match.awayFlag}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-zinc-400">Your rating</p>
          <div className="flex gap-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className={`text-4xl transition-all duration-100 active:scale-90 ${
                  star <= rating ? "opacity-100" : "opacity-20"
                }`}
              >
                ★
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-zinc-400">Your reaction</p>
          <div className="flex flex-wrap gap-2">
            {REACTIONS.map((r) => (
              <button
                key={r.id}
                onClick={() => setReaction(r.id)}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm transition-all duration-150 active:scale-95 ${
                  reaction === r.id
                    ? "bg-white text-black font-semibold"
                    : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                }`}
              >
                <span>{r.emoji}</span>
                <span>{r.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-zinc-400">
            What do you remember?{" "}
            <span className="text-zinc-600 font-normal">optional</span>
          </p>
          <textarea
            rows={2}
            maxLength={200}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Where were you? Who were you with? What did it feel like?"
            className="w-full bg-zinc-900 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 resize-none focus:outline-none focus:ring-1 focus:ring-zinc-700"
          />
        </div>
      </div>
      <button
        onClick={() => setSaved(true)}
        disabled={!canSave}
        className={`w-full font-semibold text-base rounded-2xl py-4 transition-all active:scale-95 ${
          canSave
            ? "bg-white text-black"
            : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
        }`}
      >
        Save this memory
      </button>
    </div>
  );
}

export default function ComplexOnboarding() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [era, setEra] = useState("");
  const [watchStyle, setWatchStyle] = useState("");
  const [fanPull, setFanPull] = useState("");
  const [selfLevel, setSelfLevel] = useState("");
  const [score, setScore] = useState(0);
  const [match, setMatch] = useState<Match | null>(null);

  const next = () => setStep((s) => s + 1);

  const handleName = (n: string) => {
    setName(n);
    next();
  };

  const handleEra = (e: Era) => {
    setEra(e.id);
    setTimeout(next, 180);
  };

  const handleIdentity = (ws: string, fp: string) => {
    setWatchStyle(ws);
    setFanPull(fp);
    next();
  };

  const handleSelfLevel = (level: string) => {
    setSelfLevel(level);
    setTimeout(next, 180);
  };

  const handleChallenge = (correct: boolean) => {
    if (correct) setScore((s) => s + 1);
    next();
  };

  const handleMatchSelect = (m: Match) => {
    setMatch(m);
    setTimeout(next, 180);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col max-w-sm mx-auto">
      <div className="px-6 pt-8 pb-4">
        <Logo />
      </div>
      {step > 1 && step <= TOTAL_STEPS + 1 && <ProgressBar step={step - 1} />}

      <div key={step} className="step-in flex-1 flex flex-col">
        {step === 1 && <StepDiaryName onNext={handleName} />}
        {step === 2 && <Step1Era onSelect={handleEra} />}
        {step === 3 && <Step2Identity onNext={handleIdentity} />}
        {step === 4 && <Step3SelfLevel onSelect={handleSelfLevel} />}
        {step === 5 && <Step4QuizIntro onNext={next} />}
        {step === 6 && (
          <ChallengeStep
            round={1}
            question={CHALLENGE_1}
            totalTime={7}
            onResult={handleChallenge}
          />
        )}
        {step === 7 && (
          <ChallengeStep
            round={2}
            question={CHALLENGE_2}
            totalTime={5}
            aftermath={CHALLENGE_2_AFTERMATH}
            onResult={handleChallenge}
          />
        )}
        {step === 8 && (
          <Step7Reveal
            name={name}
            era={era}
            watchStyle={watchStyle}
            fanPull={fanPull}
            score={score}
            onNext={next}
          />
        )}
        {step === 9 && (
          <Step8Value selfLevel={selfLevel} score={score} onNext={next} />
        )}
        {step === 10 && <Step9PickMatch onSelect={handleMatchSelect} />}
        {step === 11 && match && (
          <Step10Log name={name} match={match} score={score} />
        )}
      </div>
    </div>
  );
}
