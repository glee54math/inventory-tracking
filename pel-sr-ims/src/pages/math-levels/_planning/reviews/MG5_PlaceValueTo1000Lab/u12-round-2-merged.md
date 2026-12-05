# MG5 Place Value to 1000 — Units 1–2 step player, round 2 merged fix list (2026-12-04)

Sources: `u12-round-2-curriculum.md` (U12C2-nn), `u12-round-2-english.md` (U12E2-nn).
Round 2: 0 Blocker, 0 Major → last round (stopping rule). Fix the items below, then wrap up.

## Decided by Mr. Lee (2026-12-04)
- **U12C2-01 / U12E2-12 show-it timing → "Faster picture".** Shorten the pauses in a silent show-it
  (about 300 ms hold, about 1000 ms minimum per step, as the curriculum report gives) so the picture
  keeps up with the Check's spoken show line. Shared player only (`shared/anim/StepFramePlayer.tsx`);
  no student text changes. Check MG5 Extending's Practice "Show me" timing, which reads from the same
  numbers (it must still fit its own hold). Applies to Place Value Units 1–4 and MG5 Extending.

## Fix
1. **U12E2-11** Sam and Mia show lines: one sentence per picture step, Q1 pattern
   ("…10 ones make a ten. 10 tens make a new hundred. 200!"), with the right numbers (199/200, 599/600).
   Keep "Not 1100." / "Not 5100." only if it still fits after the answer.
2. **U12E2-19** `vocabulary.md` stale bits (Q2 now 758; line refs).
3. **U12C2-02 (shared)** At 375 px the "Look here!" button sits half under the read-aloud bar: scroll it
   into view with room for the bar when it first appears (`shared/components/CfuPointers.tsx`).
4. **U12C2-03** Look here to "The 4 is worth 40.": only show the step before when the target step moves pieces.
5. **U12E2-13 … -18 (Polish)** as the English report gives them.

## Not fixed: for Mr. Lee
- **U12C2-04** Mia's 5-big-square show-it is very small at 375 px (phones only; iPad fine).
- Unit 2 "By fives from 47" tab, Unit 2 Practice "Show me" old picture (round 1).
- Rule proposals (curriculum §8, English checklist lines): at wrap-up, with picture pages.
