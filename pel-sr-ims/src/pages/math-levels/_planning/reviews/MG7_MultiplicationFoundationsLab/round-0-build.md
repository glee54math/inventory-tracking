# MG7 Multiplication Foundations: round 0 build (2026-12-06)

Builder: math-lab-builder (round 0). Source: the approved mockup (`mockup/index.html`), Mr. Lee's
answers (`mockup/answers.json`), `look-2026-12-05.md` and `fact-warmup-spec.md`.

## What was built

Units 1–5 were rebuilt from scratch on the shared step player (Watch carousel, KCheck Checks,
StepCheck pictures). They are in the new order (3A). Unit 6, Multiplying by Tens, is unchanged and
comes last. Its only change: `tensLogic.ts` now uses the shared place words.

Order in `units/index.ts`: What × Means → Word Problems → Turn It and Break It Apart → Facts →
Patterns → Multiplying by Tens. The unit ids (the saved-progress keys) are kept.

Pictures are dots (6A), drawn by a new `DotScene` in `shared/anim/DotFrames.tsx`:
- bags of dots, in rows of 5
- arrays, with a gap after 5
- turning, by rotating the whole picture
- break-apart parts in green and pink
- columns, pairs, twins and the 9s

All pictures are in `MG7/MultiplicationFoundationsLab/diagrams/mfScenes.tsx`. Each builder returns
its frames and named steps. The Watch, the Check show-its and Practice Show me all play the same
steps. Skip counts run inside one step at about 0.5 s per group.

Colors: groups/rows are blue, "in each" is orange and the total is violet. Break-apart parts are
green and pink. A taken row is red, with a red slash. Colors are used in Explore, Checks and
Practice, never on Tests.

### Unit 1: What × Means (3.OA.1)
Watch:
- Pair:
  - 3 bags of 4. It fills bag 1 one dot at a time, skip counts, then says "We write 3 × 4. We say 3 times 4."
  - Not equal groups: bags of 4, 2 and 3. One dot from bag 1 moves INTO bag 2's picture (U1 note), and then every bag has 3.
- Tab "Rows: each row is a group": 3 rows of 5 (2A).

Practice buckets:
- groupsTotal
- arrayTotal
- pickPicture
- equalOrNot (Yes/No, then a typed follow-up)
- fromEquation (words first)

### Unit 2: Word Problems (3.OA.3)
Watch:
- Pair:
  - 4 plates of 5 cookies.
  - "Ben has 4 apples, Kim gives him 5 more". It shows not equal groups, the 5 join the 4, and says "4 + 5 = 9". There is no counting on (U3 note).
- Tabs:
  - Ribbons end to end (no ruler, 9A)
  - Size first: "Each bag holds 10"
  - Times as many: 4 groups of 3 (8B)

Practice buckets:
- groupsStory
- arrayStory
- measureStory (the length, then "feet or ribbons?")
- addOrMultiply (the student picks the operation, 8B)
- sizeFirst
- timesAsMany

### Unit 3: Turn It and Break It Apart (3.OA.5; title 7A, no property names, no parentheses)
Watch:
- Pair:
  - Turn 4 rows of 8: the picture rotates 90°, then "now 8 rows of 4", skip count by 4s, "the same total".
  - Break 3 rows of 8 after 5: green 3 rows of 5, pink 3 rows of 3, then add.
- Tab: three numbers 3 × 2 × 5. It does 2 × 5 = 10 first, then the other pair, 3 × 2 = 6 rows of 5 (U2 note).

Practice buckets:
- turnIt
- chooseCut: buttons for every split with both parts ≤ 5. Any split works. If it isn't 5, the feedback says "That works. Next time, try 5 and …".
- checkCut: Yes/No on a break-apart that keeps or loses rows, then the total.
- threeNums
- sameTotal

### Unit 4: Facts (3.OA.7; strategy steps every time, 10B)
Watch:
- Pair:
  - 4 × 6: double the 2s.
  - 9 × 6: add 1 row to make 10 rows, 10 × 6 = 6 tens = 60, then "9 rows is 10 rows take away 1 row". This is the in-between step from the U4 note; it never says "add a zero" (11A).
- Tabs:
  - 7 × 4: 5 rows and 2 more rows
  - 7 × 8: the square 7 × 7 and one more in each row

Strategies (`mfLogic.factParts`, the same words in Checks, Practice and Tests):

| Fact | Strategy |
|---|---|
| × 0, × 1 | said directly |
| 2s | double |
| 4s | double the 2s |
| 8s | double the 4s |
| 5s | skip count the columns |
| 10s | "b tens" |
| 3s | 2 rows + 1 row |
| 6s | 5 rows + 1 row |
| 7s | 5 rows + 2 rows |
| 9s | 10 rows − 1 row |
| squares' neighbors | the square + 1 in each row |

Practice buckets:
- easy
- doubles
- plusRows
- nines
- squares
- nearMiss (Yes/No "Mia says …", then the fact)

`reintroEverySolved: 20` is kept.

### Unit 5: Patterns (3.OA.9)
Watch:
- Pair:
  - The 6s column fills, adding 6 each step.
  - 3 groups of 5 as pairs: the left-overs pair up and one is still alone, so it is odd. Then the rule in words (12A).
- Tabs:
  - 3 groups of 4: even, "even × any number is even"
  - Twins 2 × 4 / 4 × 2 across the line
  - The 9s: add 10, take away 1. The digits add to 9.

Practice buckets:
- column
- evenOdd
- ruleCheck (Yes/No, then the product)
- twins
- nines (add 10, then take away 1)

### Tests
- 10 questions per unit. Plain words, with no colored words and no Key Idea. U1 shows still pictures (the asked step, no counts).
- Every Yes/No question has a follow-up, and both parts must be right. Within a sitting, Yes is right in 1 of the 2 Yes/No questions (`yesNoSlots`).
- `distinctQ` (words + picture label + follow-up) means no question appears twice.
- Module Test: 30 questions (5 per unit), pass 28 (`moduleStars`).

### Fact Warm-up (new shared piece, per the spec)
- `shared/engine/factWarmup.ts`:
  - drawing: 10 facts, no repeats, both orders; missed or slow facts come back first, up to 4
  - the record format and the localStorage cache of the last 5
  - `FACT_KNOWN_MS = 3000`
  - the report's fact colors
- `shared/components/FactWarmup.tsx`:
  - the start card: "10 facts. You will be timed. Go as fast as you can and still be right."
  - a spoken "3… 2… 1… Go!", spoken only when read-aloud is on
  - a ticking timer at the top right
  - typed answers (`inputMode="numeric"`, Enter or Check)
  - a wrong answer shows "Not yet. Try again."; the 3rd wrong try shows the answer for 2 s
  - a right answer gets a ✓
  - the end card: total time, "N of 10 right on the first try", facts to work on (misses + slowest 2), best time, "Back to Practice" / "Do another warm-up"
  - closing mid-way logs `finished: false`; a hidden tab pauses the clock (`paused: true`)
- **The operation is a parameter** (lead's request after Division's answers):
  - `op: "×" | "÷"` on the component, the drawing, the cache key and the record.
  - A ÷ item is shown as total ÷ divisor and filed under its × fact.
  - Only × is turned on; ÷ is not built.
- In the lab:
  - A "⚡ Fact Warm-up" button sits at the top of Practice in Units 4, 5 and 6 once the Facts Check is passed. Each Practice visit also offers it once ("Warm up first? 10 timed facts." / "Not now").
  - Met groups: 0s, 1s, 2s, 5s and 10s once the Check is passed; 4s and 8s after doubles; 3s, 6s and 7s after plusRows; 9s after nines; squares and neighbors after squares.
  - It is logged with `logModuleAttempt(..., { mode: "warmup", warmup })`, only for a logged-in student. There are no stars and progress is never touched.
- Fact Warm-up Report (`pages/admin-fact-warmups/`, lazy on All Levels after the glossary board, "Only you see this"):
  - Pick a location. Each operation gets its own section (× now, ÷ "No ÷ warm-ups yet").
  - Class table (sortable): warm-ups done, last one, latest and best time, last-5 bars, first-try %, facts known out of 100, 3 facts to work on.
  - Student page:
    - a 0–10 fact grid (green, yellow, red, grey; tap for history)
    - average time
    - slowest 5 and most-missed 5
    - common wrong answers
    - strong and weak groups
    - the warm-up list (expand to see the facts)
  - It reads through a new `loadWarmupAttempts()` and never writes.

## Every Check question

**Unit 1:**
1. 5 bags of 2 (picture):
   - "How many in each bag?" → 2
   - "Skip count by 2s: 2, 4, 6, 8, ☐" → 10
   - "We write ☐ × 2. How many groups?" → 5
2. 2 bags of 5:
   - "Lee says this picture is 5 × 2. Is he right?" → No ("Right! 2 bags, so 2 comes first.")
   - "Skip count by 5s: 5, ☐" → 10
   - "☐ × 5 = 10" → 2
3. 4 rows of 3:
   - "Each row is a group. How many rows?" → 4
   - "Skip count by 3s: 3, 6, 9, ☐" → 12
   - "4 × ☐ = 12" → 3
4. Bags 4, 4, 3:
   - "Are these equal groups?" → No ("Right! 3 is not 4.")
   - "Not equal groups, so add them: 4 + 4 + 3 = ☐" → 11

**Unit 2:**
1. "Each box holds 6 eggs. Sam has 3 boxes. How many boxes?" → 3
   - "Which one fits the story?" → 3 × 6 (3 + 6, 6 − 3)
   - "Skip count by 6s: 6, 12, ☐" → 18
2. "Kai plants 4 rows of beans. There are 5 in each row. Which one fits?" → 4 × 5 (4 + 5)
   - "4 × 5 = ☐" → 20
3. "Kim has 3 shells. She finds 6 more. Are these equal groups?" → No ("Right! A 3 and a 6. Not the same size.")
   - "Which one fits the story?" → 3 + 6 (3 × 6)
   - "3 + 6 = ☐" → 9
4. "Each ribbon is 4 feet long. Ella has 3 ribbons. She lays them end to end. Skip count: 4, 8, ☐" → 12
   - "12 what?" → 12 feet (12 ribbons)

**Unit 3:**
1. "5 rows of 7. Turn it. Now it is 7 rows of ☐." → 5
   - "Skip count by 5s. 7 × 5 = ☐" → 35
   - "Does turning it change the total?" → No ("Right! Every dot is still there.")
   - "So 5 × 7 = ☐" → 35
2. "Leo cuts 4 rows of 7 after 4. Does that work?" → Yes
   - "Green: 4 rows of 4 = ☐" → 16
   - "Pink: 4 rows of 3 = ☐" → 12
   - "16 + 12 = ☐" → 28
3. "7 rows of 6. Cut after 5. Green: 7 rows of 5 = ☐" → 35
   - "Pink: 7 rows of 1 = ☐" → 7
   - "35 + 7 = ☐" → 42
4. "4 trays. Each tray has 2 rows of 5. 2 × 5 = ☐" → 10
   - "4 × 10 = ☐" → 40
   - "Does 4 × 2 first give 40 too?" → Yes
   - "4 × 2 = ☐ rows" → 8
   - "8 rows of 5 = ☐" → 40

**Unit 4:**
1. "4 × 8. Start with 2 rows of 8. 2 × 8 = ☐" → 16
   - "Double it. 4 × 8 = 16 + 16 = ☐" → 32
2. "9 × 7. Add 1 more row. 10 rows of 7. 10 × 7 = ☐" → 70
   - "9 rows is 10 rows take away 1 row. Take away 1 row of ☐." → 7
   - "9 × 7 = 70 − 7 = ☐" → 63
3. "6 × 8. Start with 5 rows. 5 × 8 = ☐" → 40
   - "1 more row of 8. 6 × 8 = 40 + 8 = ☐" → 48
4. "Mia says 6 × 7 = 48. Is she right?" → No ("Right! 48 is too big.")
   - "Start with 5 rows. 5 × 7 = ☐" → 35
   - "1 more row. 6 × 7 = 35 + 7 = ☐" → 42
   - "Mia mixed it up. 48 is 6 × ☐" → 8

**Unit 5:**
1. "The 4s column. 3 × 4 = 12. 4 × 4 = ☐" → 16
   - "Each step down adds ☐." → 4
   - "Keep adding 4. 7 × 4 = ☐" → 28
2. "Lee says every answer in the 3s column is odd. Is he right?" → No ("Right! 6 is even.")
   - "2 × 3 = ☐" → 6
   - "Is 6 even or odd?" → even
3. "8 × 3 = 24. Is 3 × 8 the same total?" → Yes
   - "3 × 8 = ☐" → 24
4. "The 9s column. 7 × 9 = 63. Add 10: 63 + 10 = ☐" → 73
   - "Take away 1. 8 × 9 = ☐" → 72
   - "The digits of 72: 7 + 2 = ☐" → 9

Typed share of Check steps:

| Unit | Typed steps | Share |
|---|---|---|
| U1 | 9 of 11 | 82% |
| U2 | 5 of 10 | 50% |
| U3 | 12 of 14 | 86% |
| U4 | 8 of 9 | 89% |
| U5 | 7 of 10 | 70% |

All are at least 40%. The Watch numbers are never the Check numbers.

## Mr. Lee's notes and how each was handled
| Note | Handled |
|---|---|
| 1A × from the start, Area's words | U1 Watch: skip count, then "We write 3 × 4. We say 3 times 4." Key Idea says the same. |
| 2A groups first, rows in a tab | U1 pair = bags; tab "Rows: each row is a group". |
| 3A unit order, ids kept | `units/index.ts` reordered; ids unchanged; Module Test regrouped. |
| 4A sizes before Facts | `skipOk`: groups of 2–5 or 10 up to 10 groups; 6–9 up to 3 groups (U1–U2 draws). Bigger only by turning/breaking (U3). |
| 5A first number is the groups; other order after Turn it | U1 Check Q2 "5 × 2?" is No; U3 "same total" and twins accept the other order. |
| 6A dots | Every U1–U5 picture is dots. |
| 7A title, no names, no parentheses | Title "Turn It and Break It Apart"; no "commutative/distributive/associative"; no parentheses anywhere. |
| 8B times as many informal; student decides the operation | U2 tab + bucket "times as many" = groups; "Add or multiply?" bucket and Test questions. |
| 9A no ruler | Ribbons/ropes/pencils/boards end to end, the story states the length. |
| 10B strategy steps everywhere | `factParts` in Check, Practice and Test (Test = first strategy step + the fact as follow-up). |
| 11A "6 tens: 60", 9 × 6 = 10 rows − 1 row | 10s: "10 rows of b is b tens"; 9s: add a row, 10 × b, take away 1 row. Never "add a zero". |
| 12A pairs picture, then the rules | U5 pairs Watch ends with the rule in words; Key Idea states the rules. |
| U1: dot moves INTO bag 2 | `unequalScene` move: the dot slides to its slot inside bag 2's picture (violet). |
| U2 (three numbers) pick an easy pair, watch sizes | U3 tab: 2 × 5 = 10 first, then the other pair (3 × 2 = 6 rows of 5), "the same total either way". |
| U3 (word problems): no counting on, affirm 3 + 6 = 9; fast skip counts | `addScene` joins the group and states the sum; skip counts are one step at 0.52 s per group. |
| U4: in-between step for 9 × 6 | Steps: "Add 1 more row" → "10 rows of 6 is 6 tens" → "9 rows is 10 rows take away 1 row" → 60 − 6. |

Also applied:
- iPad keyboard (no number pad); read-aloud on.
- One question at a time.
- Every Yes/No has a follow-up, and a right No is praised with "Right!".
- Look here / Show me use the existing KCheck ladder, with `look` targets on every question and step.
- Try one like it comes from the shell's makeUnlike.
- Watch first now applies to every unit.
- Side-by-side pairs; only one picture moves at a time (StepCarousel).
- Rows of 5.
- Key Idea hidden on Tests (shell CSS) and never gives Check answers.
- No grade references.

## Shared changes (all additive; logged in MG7_COORDINATION.md)
- `shared/anim/DotFrames.tsx`:
  - appended DotMark, DotLayer, DotScene, bagDotPos, bagSize, bagsLayout, arrayLayout and skipList
  - nothing above them changed, so MG5 looks the same
- `shared/anim/StepCheck.tsx`: optional `hint?: number` on PicPlan.
- New `shared/engine/factWarmup.ts`, `shared/components/FactWarmup.tsx`.
- `utils/moduleProgressTypes.ts`: `mode` + `"warmup"`, optional `warmup` field (op "×" | "÷").
- `utils/moduleProgressService.ts`: new read-only `loadWarmupAttempts()` (filter by mode, no index).
- New `pages/admin-fact-warmups/` (FactWarmups.tsx + .css); lazy mount in `pages/AllLevelsPage.tsx`.
- Lab-local:
  - the shell got the warm-up and new hero words
  - `MG7_MultiplicationFoundationsLab_styles.css` got the pink and red word classes
  - `tensLogic.ts` re-exports the shared place words
  - old `diagrams/EqualGroups.tsx`, `MultTable.tsx` and `index.ts` were deleted (nothing imports them; Division has its own copy)

## Checks
- `npx tsc --noEmit -p tsconfig.app.json`: 0 errors.
- eslint on the changed files: 0 errors. The only warnings are the usual react-refresh "only export components" warnings, plus one unused eslint-disable that was already in the shell.
- `npx vite build`: built.
- `node scripts/english-check.cjs --grade 3`:
  - 0 sentences over 15 words.
  - Flags kept:
    - "times as many" (8B, on purpose)
    - "You will be timed" (passive, Mr. Lee's spec words)
    - "in all" (plain phrase)
    - "pair" (math sense)
    - echo-question diagnose lines
  - "What does it mean?" was renamed "From × to groups".
- Brute-force script (scratchpad, 250 draws per bucket, 400 Test sittings, 200 Module sittings):
  - 0 errors
  - every answer is a whole number
  - no duplicate choices
  - every Yes/No has a follow-up
  - Practice Yes/No is right 51–54% of the time; Tests 50%; Module 49%
  - 0 repeated questions in any sitting
  - every Explore, preview and Practice picture rendered (SSR)
  - warm-up draws: 10 distinct facts, all from the pool; a missed fact comes back
- Screenshots: `screenshots/` at 820x1180 and 1180x820. They cover:
  - home
  - each unit's Explore first and last step, Check Q1, Practice and Test
  - the warm-up: start, countdown, question with the timer, wrong try, end card
  - the report: class table and student page with a local sample (no Firestore)

## Open items
1. Picture size: at 820 wide the bags and arrays in a side-by-side pair are small (the stage scales to about half the column). Readable, but the review may want bigger dots or a taller stage.
2. Row labels: "N rows" sat at the left edge in the Facts and break-apart pictures. The margins were widened and the final screenshots show them in full.
3. Practice rings: the dot pictures are one layer, so a miss shows the asked frame without a ring. Look here / Show me still point to the Explore step.
4. Fact Warm-up:
   - the spoken countdown uses read-aloud's voice only when auto-read is on
   - quitting during the countdown logs nothing
   - leaving the page mid-warm-up without the ✕ logs nothing
5. Report: loads every student's attempts one by one. That is fine for a class; a big location may take a few seconds.
6. The glossary entry ("Fact Warm-up") and LAB_STATUS are left for the lead.
