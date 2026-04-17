export type Team = {
  id: string;
  name: string;
  flag: string;
};

export type Match = {
  id: string;
  home: string;
  away: string;
  homeFlag: string;
  awayFlag: string;
  score: string;
  date: string;
  stage: string;
  tournament: string;
};

export type Reaction = {
  id: string;
  emoji: string;
  label: string;
};

export const TEAMS: Team[] = [
  { id: "brazil", name: "Brazil", flag: "🇧🇷" },
  { id: "argentina", name: "Argentina", flag: "🇦🇷" },
  { id: "france", name: "France", flag: "🇫🇷" },
  { id: "england", name: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  { id: "germany", name: "Germany", flag: "🇩🇪" },
  { id: "spain", name: "Spain", flag: "🇪🇸" },
  { id: "portugal", name: "Portugal", flag: "🇵🇹" },
  { id: "netherlands", name: "Netherlands", flag: "🇳🇱" },
  { id: "morocco", name: "Morocco", flag: "🇲🇦" },
  { id: "usa", name: "USA", flag: "🇺🇸" },
  { id: "mexico", name: "Mexico", flag: "🇲🇽" },
  { id: "japan", name: "Japan", flag: "🇯🇵" },
  { id: "croatia", name: "Croatia", flag: "🇭🇷" },
  { id: "uruguay", name: "Uruguay", flag: "🇺🇾" },
  { id: "senegal", name: "Senegal", flag: "🇸🇳" },
  { id: "other", name: "Other", flag: "🌍" },
];

export const MATCHES: Match[] = [
  {
    id: "final-2022",
    home: "Argentina",
    away: "France",
    homeFlag: "🇦🇷",
    awayFlag: "🇫🇷",
    score: "3 – 3 (4–2 pen)",
    date: "18 Dec 2022",
    stage: "Final",
    tournament: "Qatar 2022",
  },
  {
    id: "arg-ned-qf",
    home: "Argentina",
    away: "Netherlands",
    homeFlag: "🇦🇷",
    awayFlag: "🇳🇱",
    score: "2 – 2 (4–3 pen)",
    date: "9 Dec 2022",
    stage: "Quarter-final",
    tournament: "Qatar 2022",
  },
  {
    id: "mar-por-qf",
    home: "Morocco",
    away: "Portugal",
    homeFlag: "🇲🇦",
    awayFlag: "🇵🇹",
    score: "1 – 0",
    date: "10 Dec 2022",
    stage: "Quarter-final",
    tournament: "Qatar 2022",
  },
  {
    id: "eng-fra-qf",
    home: "England",
    away: "France",
    homeFlag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    awayFlag: "🇫🇷",
    score: "1 – 2",
    date: "10 Dec 2022",
    stage: "Quarter-final",
    tournament: "Qatar 2022",
  },
  {
    id: "bra-cro-qf",
    home: "Brazil",
    away: "Croatia",
    homeFlag: "🇧🇷",
    awayFlag: "🇭🇷",
    score: "1 – 1 (2–4 pen)",
    date: "9 Dec 2022",
    stage: "Quarter-final",
    tournament: "Qatar 2022",
  },
  {
    id: "arg-cro-sf",
    home: "Argentina",
    away: "Croatia",
    homeFlag: "🇦🇷",
    awayFlag: "🇭🇷",
    score: "3 – 0",
    date: "13 Dec 2022",
    stage: "Semi-final",
    tournament: "Qatar 2022",
  },
  {
    id: "fra-mar-sf",
    home: "France",
    away: "Morocco",
    homeFlag: "🇫🇷",
    awayFlag: "🇲🇦",
    score: "2 – 0",
    date: "14 Dec 2022",
    stage: "Semi-final",
    tournament: "Qatar 2022",
  },
  {
    id: "esp-ger-gs",
    home: "Spain",
    away: "Germany",
    homeFlag: "🇪🇸",
    awayFlag: "🇩🇪",
    score: "1 – 1",
    date: "27 Nov 2022",
    stage: "Group stage",
    tournament: "Qatar 2022",
  },
  {
    id: "por-gha-gs",
    home: "Portugal",
    away: "Ghana",
    homeFlag: "🇵🇹",
    awayFlag: "🇬🇭",
    score: "3 – 2",
    date: "24 Nov 2022",
    stage: "Group stage",
    tournament: "Qatar 2022",
  },
  {
    id: "jpn-ger-gs",
    home: "Japan",
    away: "Germany",
    homeFlag: "🇯🇵",
    awayFlag: "🇩🇪",
    score: "2 – 1",
    date: "23 Nov 2022",
    stage: "Group stage",
    tournament: "Qatar 2022",
  },
];

export const REACTIONS: Reaction[] = [
  { id: "legendary", emoji: "🏆", label: "Legendary" },
  { id: "electric", emoji: "⚡", label: "Electric" },
  { id: "heartbreak", emoji: "💔", label: "Heartbreak" },
  { id: "solid", emoji: "👍", label: "Solid" },
  { id: "forgettable", emoji: "😑", label: "Forgettable" },
];
