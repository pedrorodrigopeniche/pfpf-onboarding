export type Era = {
  id: string;
  label: string;
  year: number;
};

export type IdentityOption = {
  id: string;
  label: string;
  emoji: string;
};

export type SelfLevel = {
  id: string;
  label: string;
  emoji: string;
  desc: string;
};

export type ChallengeQuestion = {
  id: string;
  question: string;
  options: string[];
  correct: number;
};

export type FanTier = {
  id: string;
  label: string;
  emoji: string;
  description: string;
};

export type Aftermath = {
  wrong: string;
  slow: string;
  perfect: string;
};

export type ValueMessage = {
  headline: string;
  body: string;
};

export const ERAS: Era[] = [
  { id: "1998", label: "France '98", year: 1998 },
  { id: "2002", label: "Korea/Japan '02", year: 2002 },
  { id: "2006", label: "Germany '06", year: 2006 },
  { id: "2010", label: "South Africa '10", year: 2010 },
  { id: "2014", label: "Brazil '14", year: 2014 },
  { id: "2018", label: "Russia '18", year: 2018 },
  { id: "2022", label: "Qatar '22", year: 2022 },
];

export const WATCH_STYLES: IdentityOption[] = [
  { id: "solo", label: "Alone, fully focused", emoji: "🎯" },
  { id: "friends", label: "With friends", emoji: "👥" },
  { id: "bar", label: "In a bar or crowd", emoji: "🍺" },
  { id: "wherever", label: "Wherever I can", emoji: "📱" },
];

export const FAN_PULLS: IdentityOption[] = [
  { id: "drama", label: "The drama", emoji: "🎭" },
  { id: "tactics", label: "The tactics", emoji: "🧠" },
  { id: "goals", label: "The goals", emoji: "⚽" },
  { id: "passion", label: "The passion", emoji: "🔥" },
];

export const SELF_LEVELS: SelfLevel[] = [
  { id: "rookie", label: "Rookie", emoji: "👀", desc: "Just getting into it" },
  { id: "casual", label: "Casual", emoji: "📺", desc: "I watch the big games" },
  { id: "die-hard", label: "Die-hard", emoji: "🔥", desc: "I never miss a match" },
  { id: "mastermind", label: "Mastermind", emoji: "🧠", desc: "I know every stat" },
];

// Round 1: confidence-builder, 7 seconds
export const CHALLENGE_1: ChallengeQuestion = {
  id: "q1",
  question:
    "Which team became the first African nation to reach a World Cup semi-final?",
  options: ["Senegal", "Cameroon", "Morocco", "Nigeria"],
  correct: 2,
};

// Round 2: harder recall, 5 seconds — the crack moment
// All options are plausible drawn scores so the answer can't be eliminated by logic
export const CHALLENGE_2: ChallengeQuestion = {
  id: "q2",
  question:
    "Picture the 2022 Final. What was the score when the 90 minutes ended?",
  options: ["0 – 0", "1 – 1", "2 – 2", "3 – 3"],
  correct: 2, // 2–2 after 90 mins, before extra time
};

export const CHALLENGE_2_AFTERMATH: Aftermath = {
  wrong: "You watched this match. And you forgot.",
  slow: "You remembered… but not instantly.",
  perfect: "You're rare. But even that fades.",
};

export const FAN_TIERS: FanTier[] = [
  {
    id: "moment-fan",
    label: "Moment Fan",
    emoji: "❤️",
    description:
      "You're here for the feeling. The details blur, but the moments stay with you.",
  },
  {
    id: "true-fan",
    label: "True Fan",
    emoji: "⚽",
    description: "You remember what matters. Not every stat — the ones that hurt.",
  },
  {
    id: "football-mind",
    label: "Football Mind",
    emoji: "🏆",
    description: "Your memory is a highlight reel. Nothing gets past you.",
  },
];

export function getFanTier(score: number): FanTier {
  return FAN_TIERS[Math.min(score, 2)];
}

export function getPersonalizedLines(
  eraId: string,
  watchStyle: string,
  fanPull: string
): string[] {
  const year = parseInt(eraId);

  const eraLine =
    year <= 2006
      ? "You've been watching long enough to know — the best ones never really leave."
      : year <= 2014
      ? "You grew up watching some of the best football ever played."
      : "Qatar pulled you in at the right time. That final alone was worth a lifetime.";

  const watchLine =
    watchStyle === "solo"
      ? "You watch alone — locked in, no distractions."
      : watchStyle === "friends"
      ? "Football is better when there's someone to share it with."
      : watchStyle === "bar"
      ? "You know the energy a crowd brings to a big match."
      : "You watch wherever you can — because missing it isn't an option.";

  const pullLine =
    fanPull === "drama"
      ? "The tension before everything changes — that's what gets you."
      : fanPull === "tactics"
      ? "You see the game behind the game."
      : fanPull === "goals"
      ? "You're here for the moments that make you jump out of your seat."
      : "The passion on the pitch is what keeps you coming back.";

  return [eraLine, watchLine, pullLine];
}

const SELF_ORDINALS: Record<string, number> = {
  rookie: 0,
  casual: 1,
  "die-hard": 2,
  mastermind: 3,
};

const TIER_ORDINALS: Record<string, number> = {
  "moment-fan": 0,
  "true-fan": 1,
  "football-mind": 2,
};

export function getValueMessage(
  selfLevel: string,
  tierId: string
): ValueMessage {
  const selfOrdinal = SELF_ORDINALS[selfLevel] ?? 1;
  const tierOrdinal = TIER_ORDINALS[tierId] ?? 0;
  const gap = selfOrdinal - tierOrdinal;

  const selfLabel =
    SELF_LEVELS.find((l) => l.id === selfLevel)?.label.toLowerCase() ??
    "casual";

  if (gap >= 2) {
    return {
      headline: "Even die-hards forget.",
      body: `You called yourself ${selfLabel}. The quiz says the details are already fading. That's exactly what this app is for.`,
    };
  }
  if (gap === 1) {
    return {
      headline: "Memory fades faster than you think.",
      body: "Even strong fans forget more than they realise. The more you log, the more you keep.",
    };
  }
  if (gap === 0) {
    return {
      headline: "You know what you are.",
      body: "Now start keeping the evidence. Every match you log is a memory you won't lose.",
    };
  }
  // gap < 0: underestimate
  return {
    headline: "You're better than you think.",
    body: `You said ${selfLabel}. The quiz disagrees. Time to start keeping up with yourself.`,
  };
}
