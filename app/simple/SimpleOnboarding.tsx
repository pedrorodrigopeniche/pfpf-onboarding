"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/app/components/Logo";
import { StepDiaryName } from "@/app/components/StepDiaryName";
import {
  TEAMS,
  MATCHES,
  REACTIONS,
  type Team,
  type Match,
} from "@/lib/simple-data";

function ProgressBar({ step }: { step: number }) {
  return (
    <div className="w-full h-0.5 bg-zinc-800">
      <div
        className="h-full bg-white transition-all duration-500 ease-out"
        style={{ width: `${(step / 5) * 100}%` }}
      />
    </div>
  );
}

function Step1({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 py-16 text-center gap-10">
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold tracking-tight leading-snug">
          Some matches stopped time.
        </h1>
        <p className="text-zinc-400 text-lg leading-relaxed">
          Most of them, you've already forgotten.
        </p>
      </div>
      <button
        onClick={onNext}
        className="w-full max-w-xs bg-white text-black font-semibold text-base rounded-2xl py-4 active:scale-95 transition-transform"
      >
        Let's change that
      </button>
    </div>
  );
}

function Step2({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex-1 flex flex-col justify-between px-6 py-10 gap-8">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-tight">
            A diary for every match you watch.
          </h1>
          <p className="text-zinc-400 text-sm">
            Pick a team and one match. That's your first entry.
          </p>
        </div>

        {/* Honest preview card */}
        <div className="bg-zinc-900 rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-600 text-lg">
              ?
            </div>
            <div className="flex flex-col gap-0.5">
              <div className="text-sm font-semibold text-zinc-500">
                Your team
              </div>
              <div className="text-xs text-zinc-700">Your fan profile</div>
            </div>
          </div>

          <div className="h-px bg-zinc-800" />

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="h-2 w-20 rounded bg-zinc-800" />
              <div className="h-2 w-12 rounded bg-zinc-800" />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-zinc-800" />
                <div className="h-2 w-14 rounded bg-zinc-800" />
              </div>
              <div className="h-2 w-8 rounded bg-zinc-800" />
              <div className="flex items-center gap-2">
                <div className="h-2 w-14 rounded bg-zinc-800" />
                <div className="w-7 h-7 rounded-full bg-zinc-800" />
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
              <div className="h-2 w-16 rounded bg-zinc-800" />
              <div className="h-2 w-10 rounded bg-zinc-800" />
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={onNext}
        className="w-full bg-white text-black font-semibold text-base rounded-2xl py-4 active:scale-95 transition-transform"
      >
        Let's go
      </button>
    </div>
  );
}

function Step3({ onSelect }: { onSelect: (team: Team) => void }) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (team: Team) => {
    setSelected(team.id);
    setTimeout(() => onSelect(team), 180);
  };

  return (
    <div className="flex-1 flex flex-col px-6 py-10 gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">
          Who are you supporting?
        </h1>
        <p className="text-zinc-400 text-sm">
          Pick your team for World Cup 2026.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {TEAMS.map((team) => (
          <button
            key={team.id}
            onClick={() => handleSelect(team)}
            className={`flex flex-col items-center gap-1.5 rounded-xl py-3 px-1 transition-all duration-150 active:scale-95 ${
              selected === team.id
                ? "bg-white text-black"
                : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
            }`}
          >
            <span className="text-2xl leading-none">{team.flag}</span>
            <span className="text-[10px] font-medium leading-tight text-center">
              {team.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Step4({ onSelect }: { onSelect: (match: Match) => void }) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (match: Match) => {
    setSelected(match.id);
    setTimeout(() => onSelect(match), 180);
  };

  return (
    <div className="flex-1 flex flex-col px-6 py-10 gap-6 overflow-hidden">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">
          The matches everyone was talking about.
        </h1>
        <p className="text-zinc-400 text-sm">Tap the one you watched.</p>
      </div>

      <div className="flex flex-col gap-2 overflow-y-auto pb-4">
        {MATCHES.map((match) => (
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
              <span
                className={`text-[10px] font-semibold uppercase tracking-widest ${
                  selected === match.id ? "text-zinc-500" : "text-zinc-500"
                }`}
              >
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
                <span className="font-medium text-sm">{match.home}</span>
              </div>
              <span
                className={`font-mono text-sm ${
                  selected === match.id ? "text-zinc-600" : "text-zinc-400"
                }`}
              >
                {match.score}
              </span>
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm">{match.away}</span>
                <span className="text-xl">{match.awayFlag}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function Step5({
  match,
  rating,
  reaction,
  note,
  onRate,
  onReact,
  onNote,
  onNext,
}: {
  match: Match;
  rating: number;
  reaction: string;
  note: string;
  onRate: (r: number) => void;
  onReact: (r: string) => void;
  onNote: (n: string) => void;
  onNext: () => void;
}) {
  const canSave = rating > 0 && reaction !== "";

  return (
    <div className="flex-1 flex flex-col justify-between px-6 py-10 gap-8">
      <div className="flex flex-col gap-6">
        <h1 className="text-2xl font-bold tracking-tight">How was it?</h1>

        {/* Match recap */}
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

        {/* Star rating */}
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-zinc-400">Your rating</p>
          <div className="flex gap-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => onRate(star)}
                className={`text-4xl transition-all duration-100 active:scale-90 ${
                  star <= rating ? "opacity-100" : "opacity-20"
                }`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        {/* Reaction pills */}
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-zinc-400">Your reaction</p>
          <div className="flex flex-wrap gap-2">
            {REACTIONS.map((r) => (
              <button
                key={r.id}
                onClick={() => onReact(r.id)}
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

        {/* Optional note */}
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-zinc-400">
            What do you remember?{" "}
            <span className="text-zinc-600 font-normal">optional</span>
          </p>
          <textarea
            rows={2}
            maxLength={200}
            value={note}
            onChange={(e) => onNote(e.target.value)}
            placeholder="Where were you? Who were you with? What did it feel like?"
            className="w-full bg-zinc-900 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 resize-none focus:outline-none focus:ring-1 focus:ring-zinc-700"
          />
        </div>
      </div>

      <button
        onClick={onNext}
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

function Step6({
  name,
  team,
  match,
  rating,
  reaction,
  note,
}: {
  name: string;
  team: Team;
  match: Match;
  rating: number;
  reaction: string;
  note: string;
}) {
  const reactionData = REACTIONS.find((r) => r.id === reaction);
  const stars = "★".repeat(rating) + "☆".repeat(5 - rating);

  return (
    <div className="flex-1 flex flex-col justify-between px-6 py-16 gap-8">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            {name}&apos;s diary
          </p>
          <h1 className="text-2xl font-bold tracking-tight leading-snug">
            Your football diary has started.
          </h1>
        </div>

        {/* Profile card */}
        <div className="bg-zinc-900 rounded-2xl p-5 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-2xl">
              {team.flag}
            </div>
            <div>
              <div className="font-semibold">{team.name} Fan</div>
              <div className="text-xs text-zinc-500">
                Since April 2026 · 1 match logged
              </div>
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
                "{note.trim()}"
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

export default function SimpleOnboarding() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [team, setTeam] = useState<Team | null>(null);
  const [match, setMatch] = useState<Match | null>(null);
  const [rating, setRating] = useState(0);
  const [reaction, setReaction] = useState("");
  const [note, setNote] = useState("");

  const next = () => setStep((s) => s + 1);

  const handleName = (n: string) => {
    setName(n);
    next();
  };

  const handleTeam = (t: Team) => {
    setTeam(t);
    setTimeout(next, 180);
  };

  const handleMatch = (m: Match) => {
    setMatch(m);
    setTimeout(next, 180);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col max-w-sm mx-auto">
      <div className="px-6 pt-8 pb-4">
        <Logo />
      </div>
      {step > 1 && step <= 6 && <ProgressBar step={step - 1} />}

      <div key={step} className="step-in flex-1 flex flex-col">
        {step === 1 && <StepDiaryName onNext={handleName} />}
        {step === 2 && <Step1 onNext={next} />}
        {step === 3 && <Step2 onNext={next} />}
        {step === 4 && <Step3 onSelect={handleTeam} />}
        {step === 5 && <Step4 onSelect={handleMatch} />}
        {step === 6 && match && (
          <Step5
            match={match}
            rating={rating}
            reaction={reaction}
            note={note}
            onRate={setRating}
            onReact={setReaction}
            onNote={setNote}
            onNext={next}
          />
        )}
        {step === 7 && team && match && (
          <Step6
            name={name}
            team={team}
            match={match}
            rating={rating}
            reaction={reaction}
            note={note}
          />
        )}
      </div>
    </div>
  );
}
