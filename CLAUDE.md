# Project: World Cup Onboarding MVP

We are building a mobile-first MVP prototype for a sports diary app similar to Letterboxd, but for football matches.

## Product concept
Users log matches they watched and attach memory context:
- where they watched
- who they watched with
- how memorable it was
- a short note or reaction

The product becomes a personal archive of football memories.

## Core insight
Users do not naturally log matches.
The value is not obvious upfront.
We need onboarding to create desire, not assume it.

The emotional insight:
Fans watch many World Cup matches, but forget far more than they think.

## Goal of this MVP
Build two onboarding flows inside one app so we can compare philosophies for a co-founder presentation.

### 1. Simple onboarding
This is the lightweight version.

Goals:
- fast
- low friction
- under ~45 seconds
- optimized for time to first meaningful log
- minimal inputs
- no deep quiz
- onboarding should become the first match log

Simple onboarding flow:
1. memory trigger
2. value teaser
3. pick your team
4. log your last watched match from a curated list
5. rate + react
6. reveal populated profile preview

### 2. Complex onboarding
This is the emotionally driven version.

Goals:
- game-like
- under ~90 seconds
- create a realization that memory fades
- feel personalized
- lead to a high-quality first match log

Complex onboarding flow:
1. era anchor
2. fan identity probe
3. timed memory challenge round 1
4. timed memory challenge round 2
5. profile reveal
6. personalized value message
7. emotionally weighted first match log

Complex onboarding rules:
- branching should feel personalized
- use static/local data only
- use a local question bank
- use countdown timers
- support branching based on era, attachment style, and challenge performance

## Product constraints
- no backend
- no auth required
- local state and/or localStorage only
- static datasets
- prototype quality > production scalability
- mobile-first UI
- presentation-ready for co-founders

## Build requirements
- Next.js App Router
- TypeScript
- Tailwind
- routes:
  - /
  - /simple
  - /complex
- homepage should link to both versions
- use local static data files for matches, questions, and profiles

## UX requirements
- avoid placeholder junk
- flows should feel real, not like wireframes
- first log should feel emotionally meaningful
- focus on interaction logic over visual complexity

## Working style
When asked to build:
1. first inspect the current codebase
2. then propose a concise file plan
3. then implement in small batches
4. then explain what was added
5. then suggest how to test locally