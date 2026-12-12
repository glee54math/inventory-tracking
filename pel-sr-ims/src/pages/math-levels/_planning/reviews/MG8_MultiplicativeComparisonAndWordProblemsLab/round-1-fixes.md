# MG8 Multiplicative Comparison & Word Problems: round 1 fixes (2026-12-12)

Source: `round-1-merged.md` (every C1 and E1 finding is Fix, plus merged items and Lead's calls L1–L6).
Paths below are relative to `src/pages/math-levels/MG8/MultiplicativeComparisonAndWordProblemsLab/` unless they start with `src/` or `shared/`.

## Summary
- **Fixed:** all 17 curriculum findings (C1-01 to C1-17), all 32 English findings (E1-01 to E1-32) and L1–L6.
- **Not committed.** The old unlinked unit files and `units/ModuleTestOld.tsx` are kept.
- **Shared change:** one additive block in `shared/styles/lab-base.css` (L6). It uses the same values as the copies in MG7 Multiply by One Digit and MG8 One-Digit Division, so no lab looks different.
- **Not touched:** the other agent's files (`MG8/OneDigitDivisionLab/`, `DivisionLadder.tsx`, shared engine).
- **Checks:**
  - `tsc --noEmit -p tsconfig.app.json` is clean.
  - `vite build` is clean.
  - The brute-force checks all pass: asked numbers 0, right-claim copies 0, Yes/No 47.5–52%, twins swap 48.8–49.6%, Test fact repeats 0, "R 0" 0, grammar at 1 0.
- **Needs decision:** none. L2 (statement kinds) and L3 (sharing wording) are the Lead's calls and easy to undo.

## Item table

### Merged items

| ID | Status | Change | Where |
|---|---|---|---|
| C1-01 + C1-15 + E1-05 | Fixed | Pictures, Show me, replays and wrong-answer lines no longer show the number a box asks for. | See the list below. |
| C1-05 a/b/c + C1-06 + E1-10 + E1-28 | Fixed | Unit 1 Check Q4 and Unit 4 Check Q3/Q4 replays now stop before the answer. | See the list below. |
| C1-03 + E1-24 | Fixed | The Unit 2 Watch now teaches "how much longer" on the bars, and its Look here points there. | See the list below. |
| C1-04 + E1-27 | Fixed | Mixed mode shows the neutral title "Story". | Shell `MG8_MultiplicativeComparisonAndWordProblemsLab.tsx:220` |
| C1-02 | Fixed | A right claim's follow-up now asks for real work, not a number the claim already printed. | See the list below. |
| C1-09 | Fixed | Twin stories swap places, so Story A is "times" about half the time. | `TimesOrMore.tsx:431` `twinsProblem`; `TimesOrMoreTest.tsx:65` `twinsQ` |
| C1-13 | Fixed | In Compare ways, after Way 1 is right, Way 2 starts on the all-boxes frame, so every box bracket shows its 20s. | `MultistepStories.tsx:318` `compareWaysProblem` |

**C1-01 + C1-15 + E1-05: what changed**
- Lay-along frames:
  - They show the equation before the count, label only the last copy, and hide the middle labels.
  - At most k − 2 copies are laid before the equation.
  - A new `drawLay` helper leaves out 3 and 6, 3 and 9, and 4 and 8.
- The share-change, packs, boxes and three-step frames now put the equation frame before the numbers appear.
- Practice plans ask on the frame before each step's answer.
- "Is it about right?" never draws an estimate equal to the exact answer or to a story number.
- One-equation "−" stories skip c % e = 0.
- Remainders skip (q+1) % d = 0.
- Messages name the idea, not the number ("That is the total…").
- Where:
  - `diagrams/mcScenes.tsx:546` `layAlongFrames`, `:738` `packsFrames`, `:835` `shareChangeFrames`, `:987` `boxesFrames`, `:1086` `threeStepFrames`
  - `TimesOrMore.tsx:310` `drawLay`, `:317`, `:482`
  - `MultistepStories.tsx:250–395` (plans)
  - `mcLogic.ts:83` `drawMultFirst`, `:170` `drawAbout`, `drawRem`
  - `RemaindersInStories.tsx:361` `whichQuestionProblem` (Show me states the decision only)

**C1-05 a/b/c + C1-06 + E1-10 + E1-28: what changed**
- Unit 1 Check Q4 is now "5 times as many as 9" vs 14:
  - Its picture is `notMoreFrames(…, {hideTimes})`, with the total hidden until the end.
  - The replay stops at `more`.
  - The follow-up is "5 times as many as 9 is ☐."
- Unit 4 Check Q3: the replay stops at the full boats, and the reason asks "Does everyone have a seat?"
- Unit 4 Check Q4: 26 cookies, bags of 4 (different from the Watch), with a left-over follow-up.
- "Which question?" draws with `apart`, so N is never a story number.
- The Key Idea states the method only.
- Where:
  - `TimesAsMany.tsx:40` `Check`
  - `RemaindersInStories.tsx:44` `Check`, `:361`
  - `diagrams/mcScenes.tsx:464` `notMoreFrames`
  - `mcLogic.ts` `drawRem({apart})`

**C1-03 + E1-24: what changed**
- `layAlongFrames` gains a `diff` frame (a green "32 feet longer" part, with the copies dimmed) and a `both` frame.
- The Watch's lay example has the Look here target `u2-longer`.
- Check Q1–Q4 follow-ups ask "how much longer/more" on the diff frame.
- Replies no longer echo the number back.
- Where: `diagrams/mcScenes.tsx:546`; `TimesOrMore.tsx:24` `LOOK`, `:45` `Check`, `:222` `Watch`

**C1-02: what changed**
- Claims use k ≥ 3.
- A right "times" claim asks for "☐ more than"; a wrong one asks for the right number.
- Unit 2 Test: a right claim asks "how many longer"; a wrong one asks for the frame's k.
- Unit 4: a right "needed" claim asks how many are left over; a right "full" claim asks how many groups are needed.
- Where:
  - `TimesAsMany.tsx:339` `claimTimesProblem`
  - `TimesAsManyTest.tsx:61` `claimQ`
  - `TimesOrMoreTest.tsx:111` `claimQ`
  - `RemaindersInStories.tsx:411` `claimProblem`
  - `RemaindersInStoriesTest.tsx:44` `claimQ`
  - Module Test via these

### Lead's calls

| ID | Status | Change | Where |
|---|---|---|---|
| L1 (E1-01) | Fixed | Every holder has a `spot` word (a spot, a team, a bag, a pack, a seat, a cup). Questions read "How many cartons do we need so **every** egg has a spot?" and claims read "…so **every** player has a team." "every" is bold and underlined in Practice and plain in Tests. | `mcLogic.ts:220` Holder; `remStories.tsx` needed text and node; `RemaindersInStories.tsx:411`, `:425`; `RemaindersInStoriesTest.tsx:44` |
| L2 (C1-10) | Fixed | Five statements, two true: one "times" kind (times as long, or k shorts fit along) and one additive kind (longer or shorter). Three traps come from a pool of five, in shuffled order. Every prompt says "Pick the 2 true statements." | `mcKit.tsx:406` `lengthStatements`; `TimesOrMore.tsx:482`; `TimesOrMoreTest.tsx:90` |
| L3 (E1-02) | Fixed | The story now reads "…keeps 16. Rosa shares the rest equally into 8 bags. How many stickers are in each bag?" | `msStories.tsx:106`; `MultistepStories.tsx:63` Check Q2 |
| L4 (E1-04) | Fixed | The story now reads "5 kids go on a trip. The trip costs $16 for each kid. They also pay $46 for the bus." | `msStories.tsx` (trip story) |
| L5 (E1-16) | Fixed | Check Q1 now uses n ("Call it n."). Letters are now only n, k, p, w, s and h. | `MultistepStories.tsx:63` |
| L6 (C1-17) | Fixed (shared, additive) | `.mb-compare-pick` rules moved to lab-base.css; a comment replaces the lab block. | `shared/styles/lab-base.css:2562–2575`; lab `_styles.css` |

### Curriculum findings

| ID | Status | Change | Where |
|---|---|---|---|
| C1-07 | Fixed | "Read the equation" gets a 3rd typed step: write the equation N = one × k. | `TimesAsMany.tsx:285` `readEqProblem` |
| C1-08 | Fixed | Test no-repeat is keyed by the sorted pair, so 7×4 and 4×7 count as one fact. | `mcKit.tsx:33` `tagQ` |
| C1-11 | Fixed | The first rounding box is no longer mostly 20. The ten of e is drawn from 10–50: 10 is 9%, 20–50 are 20–24% each. | `mcLogic.ts:170` `drawAbout` |
| C1-12 | Fixed | Slip kinds are sign, no-multiply, step-1-only and place ±100. The story kind and the side of a wrong claim are drawn first: wrong claims are above the estimate 48–50% of the time for both kinds. | `mcLogic.ts:170` |
| C1-14 | Fixed | Unit 3 Test Q9 is now a three-step story (`threeQ`). `compareQ` is kept but no longer used. | `MultistepStoriesTest.tsx:48`, `:104` |
| C1-16 | Fixed | The bare division prompt is always "Divide. Write the answer." | `remStories.tsx:74` |

### English findings

| ID | Status | Change | Where |
|---|---|---|---|
| E1-03 | Fixed | Prompts name the numbers to round: "Round 47 and 36 to the nearest ten. Keep the 4." | `MultistepStories.tsx:395`; `MultistepStoriesTest.tsx:56` |
| E1-06 | Fixed | "Sentence to equation" gets a full equation caption. | `TimesAsMany.tsx:406` |
| E1-07 | Fixed | Weight and cost pools use real plurals (`smalls`); "trunk" became "suitcase". | `mcLogic.ts` COSTS/WEIGHTS; `cutFrames` 8th param |
| E1-08 | Fixed | The words-only prompt is now "How many 5s make Ben's shells?", which works without the picture. | `TimesAsMany.tsx:235` |
| E1-09 | Fixed | Frame form: "The hose is ☐ times as long as the rope." | `TimesOrMore.tsx:317`; `TimesOrMoreTest.tsx:35` |
| E1-11 | Fixed | Grammar is right at 1: "1 cookie is left over", "The 1 person left over needs a seat too", and `nOf` for blocks. | `RemaindersInStories.tsx:161`, `:297–304`; `TimesAsMany.tsx:375` |
| E1-12 | Fixed | Lines now read "3 is the number of kids left over." | `RemaindersInStories.tsx:297` `questionStep`, Check |
| E1-13 | Fixed | The picture part is called "blocks" everywhere, including the default turned reason. | `mcKit.tsx`; Unit 1 and 2 texts |
| E1-14 | Fixed | "one more piece of" replaces "a small piece". | `mcScenes.tsx:358` `barsFrames` |
| E1-15 | Fixed | The Unit 2 Watch uses Max (not Ty); Unit 3 Check Q2 uses Rosa (not Ana). | `TimesOrMore.tsx:33`; `MultistepStories.tsx:63` |
| E1-17 | Fixed | Stories and replies use active voice ("Then 33 eggs break", the share story, the books story). | `msStories.tsx` |
| E1-18 | Fixed | Sign reasons are sentences (`sw()`). | `msStories.tsx` |
| E1-19 | Fixed | Rounding lines have no "→". | `MultistepStories.tsx:194` Watch, `:395` |
| E1-20 | Fixed | "About right" prompts name only what is on screen. | `MultistepStories.tsx:395` |
| E1-21 | Fixed | The find-the-smaller story ends in a question with no possessive. Hint: "the goat weighs as much as 4 puppies". | `TimesOrMore.tsx:363`; `mcScenes.tsx:658` `cutFrames` |
| E1-22 | Fixed | "every" is bold and underlined in Practice (L1). | as L1 |
| E1-23 | Fixed | Captions use the pool's verb and "in each" phrase. | `mcScenes.tsx:1264` `vansFrames`; `RemaindersInStories.tsx:293` |
| E1-25 | Fixed | The home intro now says "Learn how times as many is different from more than." | Shell `:101` |
| E1-26 | Fixed | No equation is the subject of a sentence (goal and Key Idea). | `TimesAsMany.tsx:468` |
| E1-27 | Fixed | One wording per question ("Pick the 2 true statements."; "What number is …"). | `TimesOrMore*.tsx`; `TimesAsManyTest.tsx:113` |
| E1-29 | Fixed | Unit 2 Check Q3 reworded. | `TimesOrMore.tsx:45` |
| E1-30 | Fixed | Small Unit 3 fixes: "answer to Step 2", "Now check.", "Call it n.", why mentions the bus. | `MultistepStories.tsx`; `msStories.tsx` |
| E1-31 | Fixed | The remainder work line is "q R r". | `mcScenes.tsx:1473` `writeRFrames` |
| E1-32 | Fixed | The Unit 3 Key Idea names both orders (multiply first; add or take away first) as a method. | `MultistepStories.tsx` Key Idea |

The other E1 items are covered by the merged items and Lead's calls above:
- E1-01 → L1
- E1-02 → L3
- E1-04 → L4
- E1-05 → C1-01
- E1-10 → C1-05
- E1-16 → L5
- E1-24 → C1-03
- E1-28 → C1-05

## Changed files
- **Lab folder** (`MG8/MultiplicativeComparisonAndWordProblemsLab/`):
  - `mcLogic.ts`, `mcKit.tsx`, `msStories.tsx`, `remStories.tsx`, `diagrams/mcScenes.tsx`
  - `units/TimesAsMany.tsx`, `units/TimesAsManyTest.tsx`, `units/TimesOrMore.tsx`, `units/TimesOrMoreTest.tsx`
  - `units/MultistepStories.tsx`, `units/MultistepStoriesTest.tsx`
  - `units/RemaindersInStories.tsx`, `units/RemaindersInStoriesTest.tsx`
- **Shell:** `MG8/MG8_MultiplicativeComparisonAndWordProblemsLab.tsx` and `MG8/MG8_MultiplicativeComparisonAndWordProblemsLab_styles.css`.
- **SHARED:** `shared/styles/lab-base.css`, with an additive `.lab-base .mb-compare-pick` block appended.
- **Plan:**
  - `_planning/Grade-4/MultiplicativeComparisonAndWordProblemsLab/plan.md` (Unit 1 Q4, readEq/claim; Unit 2 Watch/Check/Practice; Units 3 and 4 Check/Practice/Test).
  - `vocabulary.md` (blocks, one more piece, frame form, "Pick the 2 true statements", "fit along", "fee" removed, rounding names, "into bags", "so every … has a spot", and a Round 1 section).

## New or rewritten student text (samples)
- "How many cartons do we need so **every** egg has a spot?" / "Ty says we need 19 teams so **every** player has a team."
- "The hose is ☐ times as long as the rope." / "Keep going to 40. 5 ropes fit along the hose. k = 5." / "How much longer? Take away: 40 − 8 = 32. The hose is 32 feet longer."
- "5 times as many as 9 is ☐." / "7 times as many as 6 is ☐ more than 6."
- "How many 5s make Ben's shells?"
- "Rosa has 96 stickers. Rosa keeps 16. Rosa shares the rest equally into 8 bags. How many stickers are in each bag? Call it s."
- "5 kids go on a trip. The trip costs $16 for each kid. They also pay $46 for the bus."
- "Round 47 and 36 to the nearest ten. Keep the 4." / "Now check. 4 × 18 = ☐"
- "1 cookie is left over." / "3 is the number of kids left over." / "Divide. Write the answer."
- "Learn how times as many is different from more than."
- "Pick the 2 true statements." / "Right! You picked both true statements." / "Not yet. You missed a true statement. Read each one again."

## Verification
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` is clean.
- **Build:** `npx vite build` built in 40 s with no warnings or errors shown.
- **Lint:** eslint on the touched files shows 0 errors (react-refresh warnings only).
- **English check:** english-check for grade 4 shows 0 over-length lines. The 6 flags are placeholders, plus one if-first Key Idea sentence that E1-32 asked for.
- **Imports:** no Test↔unit cross imports.
- **Brute force:** esbuild bundle of the real generators, 2000 Practice draws per kind, 5000 sittings per Unit Test and 10000 for the Module Test.
  - Ask picture prints a fresh asked number: **0** (number-line tick labels left out; see Noticed-not-fixed).
  - Show me prints the next box's answer: **0**.
  - Right-claim follow-up copies: **0** in Practice (2017 claims), in every Unit Test and in the Module Test (17,471).
  - Yes/No share (Yes is right):
    - Unit 1: 48.2%
    - Unit 3: 49.4%
    - Unit 4: 47.5%
    - Test slots: 48.3–52.0%
  - Twins, Story A is "times":
    - Practice: 48.8%
    - Unit 2 Test: 49.6%
    - Module Test: 49.1%
  - Test sittings with a repeated fact: **0** in every Test and the Module Test.
  - "R 0": **0**. Grammar/word scan at 1: **0**. Unit 4 `apart` violations: 0 / 20000.
- **Screenshots** (`screenshots/round-1-fixes/`, 820×1180, touch, temporary harness now deleted):
  - Frames: `frames-lay.png` (rope/hose and pen/book, all frames including diff and both), `frames-notmore.png`, `frames-packs.png`, `frames-share.png`, `frames-boxes.png`, `frames-three.png`, `frames-cut.png`, `frames-vans.png`
  - Practice: `u2-practice-statements.png`, `u2-practice-twins.png`, `u3-practice-about.png`, `u3-practice-compare.png`, `u4-practice-claim.png`
  - Explore: `u1-explore.png`, `u2-explore.png`, `u4-explore.png`

## Noticed, not fixed
- **Number-line ticks can equal an asked number.** In "Is it about right?", the scale ticks (0, 50, 100, …) can equal the rounded number being asked. This happens in 395 of 1000 draws. They are fixed scale ticks, not answer labels.
- **The take-away slash covers part of the number.** In the share-change frames (solve/end), the red slash sits over part of the "16" in the one-part block (`frames-share.png`). The number is readable. This is a geometry tweak for later.
- **Unit 1 Test asks "more than" before it is taught.** `TimesAsManyTest.tsx:93` `timesVsMoreQ` is a "more than" item, which Unit 2 teaches.
- **First-miss hints give the equation.** Practice first-miss hints in Unit 3 state the equation (English report §5). The self-learning hint rule allows this.
- **Test aboutQ prints the computation.** It prints the computation in its follow-up ("Now check. 4 × 18 = ☐"). Check this against the no-printed-computation rule for grade 3+.
- **Most "about right" slips are place-value slips.** About 75% of slips are place ±100.
- **Take-away-share answers can equal a story number.** `drawTakeShare` answers equal a story number in about 8% of draws. Nothing asks for that number on a picture, so it is not a leak.
- **The remainder generator skips some numbers.** `drawRem` now skips (q+1) % d = 0 when there is a remainder, a small bias in the numbers drawn.
