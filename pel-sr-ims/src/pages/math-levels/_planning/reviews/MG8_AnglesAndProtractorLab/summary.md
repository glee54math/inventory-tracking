# MG8 Angles & Protractor — review summary (2026-12-17)

Grade 4 · 4.MD.5, 4.MD.6, 4.MD.7 · plan `_planning/Grade-4/AnglesAndProtractorLab/plan.md`
Rebuilt today from the look mockup (`look-2026-12-11.md`; all 13 cards took the Recommended option as a
**[lead call]**, Mr. Lee was away), then 3 review rounds (the cap). Nothing committed.

## Rounds

| Round | Found (curriculum + English) | Result |
|---|---|---|
| 1 | 3 Blocker · 13 Major · 28 Minor · 13 Polish | All fixed (`round-1-fixes.md`) |
| 2 | 0 Blocker · 3 Major · 19 Minor · 6 Polish | All lab items fixed; shared items logged (`round-2-fixes.md`) |
| 3 | 0 Blocker · 1 Major · 5 Minor · 6 Polish | 11 fixed, 1 skipped (rare number coincidences, 9 in 4,000) (`round-3-fixes.md`) |

Main fixes:
- **Round 1:** the clock story turned "the short way" for a 270° turn. A Check line gave a false reading that was also the next answer. Replays showed the next number. The protractor grew to 609 px (4.15 px per degree). The 1° idea now has one name, and the voice says "1 degree" and "a 35-degree angle".
- **Round 2:** Look here lines and praise no longer give the answer. Each common slip got its own reason. The Watch keeps its full height, so nothing below it moves.
- **Round 3:**
  - The landscape picture pin from round 2 covered Show me and the answer boxes. It was removed; the page now scrolls so the work is always in view.
  - The Draw an Angle hints count the 90s instead of adding them.
  - The right-angle Watch steps draw numbered wedges and count them.
  - More named reasons for common slips.
  - Show me pictures for the by-eye follow-ups.

## Lead calls (easy to undo; tell me if wrong)
1. All 13 look-mockup cards: the Recommended option.
2. Protractor at full column width, 609 px (C1-05).
3. The Watch keeps its full finished height from the start, and no step cards are hidden (C2-07 undid the round 1 hiding).
4. The landscape picture pin is removed; a lab-only scroll keeps the work in view instead (C3-01).
5. "Right!" in a right-angle lab (E1-01): your "Right!" rule stays. Questions now ask "Do you agree with Jo?", and no line uses "right" two ways.

## Shared code
- **Changed:**
  - `shared/tts/mathSpeech.ts`: "degree" singular and adjective forms, ninetieth, three-hundred-sixtieth. MM1 "1°C" now reads "1 degree C".
  - `shared/components/KCheck.tsx`: an optional TypeCheck `pair` prop.
- **Logged, not changed** (SHARED_FIXES_LOG.md):
  - Em-dash fill-in line.
  - "Not yet. Look at the diagram" fallback.
  - The skip-then-miss Look here doesn't say "In this example" (E2-40).
  - PictureBox 520 px max width.
  - Empty picture box on no-picture draws.
  - Keep-the-work-in-view scroll for StepProblem.
  - Double speech in dev only (StrictMode).

## Open
- E1-01 needs Mr. Lee (see the rule-proposals page).
- Some answers off by 10 still get the general line: U1 story / Turns / Fill a turn, U3 "to a full turn", U4 "two parts you know", U2 Compare ways Way 1.
- In U3 Draw it, Got it is held about 45–50 s at Slow speed while Show me plays.
- In the U1 Watch clock, the "ray" labels overlap the 12 and the 3.
- Not tested: the real iPad keyboard with the new scroll, iOS voice, and touch feel. **A manual iPad pass is needed.**


## Mr. Lee's answers (2026-12-17, AllLabs_RuleProposals_2026-12-17/answers.json)
- R1 Add: a Check uses its own example (builder, all grades).
- R2 Add: count each X for "how many X make Y?" (builder + fractions strand, all grades).
- Q1 B: a right No is praised "Yes, you are correct!" in labs that teach right angles (26 lines changed across MG8 Lines and MG8 Angles; "Right!" stays elsewhere). E1-01 closed.
- Q2: "never mark a true statement wrong" stays a reviewer check, not a written rule.
- Lead calls L1–L4 all kept (Angles landscape scroll, Factors stop question, Lines Unit 3 typed steps, mockup Recommended options).
