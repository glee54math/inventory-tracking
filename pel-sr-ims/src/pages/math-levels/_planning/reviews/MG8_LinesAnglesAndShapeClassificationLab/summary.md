# MG8 Lines, Angles & Shape Classification — review summary (2026-12-17)

Grade 4 · 4.G.1, 4.G.2, 4.G.3 · plan `_planning/Grade-4/LinesAnglesAndShapeClassificationLab/plan.md`
Rebuilt today from the look mockup (`look-2026-12-11.md`; all 12 cards took the Recommended option as a
**[lead call]**, Mr. Lee was away), then 3 review rounds (the cap). Nothing committed.

## Rounds

| Round | Found (curriculum + English) | Result |
|---|---|---|
| 1 | 0 Blocker · 18 Major · 26 Minor · 6 Polish | All fixed except C1-21 (skipped, below) (`round-1-fixes.md`) |
| 2 | 0 Blocker · 10 Major · 17 Minor · 8 Polish | All fixed; E2-26 partly (shared cause) (`round-2-fixes.md`) |
| 3 | 0 Blocker · 2 Major · 13 Minor · 9 Polish | All fixed; 1 shared Polish skipped (`round-3-fixes.md`) |

Main fixes:
- **Round 1:**
  - New corner checker tool on Practice and Test pictures, so right angles are never judged by eye.
  - Side strip and grid under the 4-sided shapes.
  - "Perpendicular sides" became its own kind.
  - Side names are spoken as separate letters.
  - All 3 sides labeled on every triangle.
- **Round 2:**
  - Replays stop at their own step.
  - The ask picture no longer marks the answer corner.
  - The tool stays in the student's hands after a miss.
  - Unit 3 now types lengths and counts a row of 4 triangles (typed share 27% → 43%).
  - Answer buttons are read one at a time.
- **Round 3:**
  - Each Check question uses its own numbers and shapes, not the Watch's, and every Look here opens a method step.
  - The voice reads the "A" in a button such as "A B" as the letter.
  - Spoken "inches/meters" instead of "in/m".
  - Rhombuses are no thinner than 45°.
  - "no line" is the answer half the time.
  - The row of 4 stays on screen in portrait.
  - Unit 1 asks a typed vertex letter.

## Lead calls (easy to undo; tell me if wrong)
1. All 12 look-mockup cards took the Recommended option. Trapezoid = at least 1 pair of parallel sides; isosceles = at least 2 equal sides.
2. **Corner checker on Tests too** (C1-01). Near-right angles (76–80°, 100–104°) are asked only where the checker can be used.
3. **All 3 sides labeled on every triangle** (C1-09). Right triangles use whole-number sets (3-4-5, 6-8-10…).
4. **"Draw an angle" is not practiced here** (C1-21). The Angles & Protractor lab's Draw an Angle unit covers it.
5. **Unit 3 typed steps** (C2-05): a matching-side length and a count over a row of 4 triangles.
6. **No written side lengths on Unit 4 Test shapes** (C3-05). Every Test picture has both tools.
7. **Shared voice change** (`isLetterA`): "A" before one capital letter is read as the letter. Checked over 217 strings: no spoken line in another lab changes.
8. **"Right!" in a right-angle lab** (E1-01): your rule stays. Claim questions now ask "Do you agree with Mia?". This still needs you.

## Shared code
- **Changed:** `shared/tts/mathSpeech.ts` `isLetterA` (round 3).
- **Logged, not changed** (SHARED_FIXES_LOG.md):
  - `reading.ts` gives no pause after buttons that have their own spoken text.
  - The engine answer chip can't show a button's display form.
  - The engine fallback line says "diagram".
  - Show me states the answer 3 times.
  - `BlockFramePlayer.tsx:226` style warning.
  - A Check miss line is spoken twice in the speech log.

## Open
- E1-01 needs Mr. Lee (rule-proposals page).
- The Unit 1 Test asks for the vertex as a pick, while Practice now types it.
- Unit 2 Practice still says "So are the lines parallel?" (the Test was fixed).
- **Portrait row of 4:** the picture sticks under the top bar, using a fixed 120 px offset. Measured: it doesn't cover the answer box. It still needs a look on a real iPad, because a sticky picture caused a Major problem in the Angles lab.
- A manual iPad pass is needed: iOS voice for "A B", "inches"; touch on the tap circles; the corner checker by finger.


## Mr. Lee's answers (2026-12-17, AllLabs_RuleProposals_2026-12-17/answers.json)
- R1 Add: a Check uses its own example (builder, all grades).
- R2 Add: count each X for "how many X make Y?" (builder + fractions strand, all grades).
- Q1 B: a right No is praised "Yes, you are correct!" in labs that teach right angles (26 lines changed across MG8 Lines and MG8 Angles; "Right!" stays elsewhere). E1-01 closed.
- Q2: "never mark a true statement wrong" stays a reviewer check, not a written rule.
- Lead calls L1–L4 all kept (Angles landscape scroll, Factors stop question, Lines Unit 3 typed steps, mockup Recommended options).
