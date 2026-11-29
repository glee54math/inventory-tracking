# MG1 Units 4–6 — cycle "u456", round 1 — fixes

- **Lab:** MG1 Addition & Subtraction Within 20, Units 4–6 · **Round:** 1 · **Date:** 2026-11-26 · **Fixer:** math-lab-fixer (run as a general-purpose agent)
- **Work order:** `u456-round-1-merged.md` (27 Fix items). User away; "Decided while away" items were done as decided.

## 1. Summary

**Fixed 26 · Partly fixed 1 · Needs decision 0 · Not fixed 0.**

- Partly fixed: **C1-16** ≠ is never said "does not equal" any more. But the always-on read-aloud line under Two sides now gives the action (C1-06), so the agreed "Not the same. 9 is not 7. Change the numbers…" line was not added. That sentence is in the picture caption instead.
- No shared engine (`shared/`) change was needed. Show me hold times come from each picture's own step timings, through the existing `showMeHoldMs`.
- Units 2–3 are unchanged. Their reduced-motion screenshots are byte-identical before and after the kit changes, and their timed / Play frames look the same.

## 2. Item table

| ID | Status | What changed | Where |
|---|---|---|---|
| C1-04 + E1-11 | Fixed | The Unit 6 Test's "What does = mean?" question is now `sameBothSidesPictureQuestion`. It is a picture choice, "Which one is the same on both sides?", with three `MiniEq` buttons (n = n + k, n = n, n = n − k). n is 3–15 and never 6, and the button order is random. The hint says "Count both sides. Are they the same?" and never names the answer. The Module Test import was renamed to match. | `EqualSignAndEquationsTest.tsx:34–80`, `ModuleTest.tsx:8,57` |
| C1-02 | Fixed | New shared rule `takeAwayWay` / `takeAwayHelp`: take away 0 says "take away 0"; take away all of it (4 or more) says "take away all"; 1–3 counts back; 4 or more counts on from the number taken away; when 10 or more are left, it keeps the ten. Every U4–U6 subtraction hint and Show me now uses it: Practice, U4 and U5 Tests, U6 true/false subtract, `a − ☐`, `c + ☐` with 10 or more in the box, and part-missing. No Show me counts more than 9 numbers (brute force). | `logic.ts:79–120`; uses in the three unit files and two Test files |
| C1-03 | Fixed | New kit playback `useRun` ("loop" / "once" / "end" / "start") and `playMs`. Each U4–U6 CFU question's show-it, and each Practice typed step's Show me, plays the Explore model once at about 1 second per item and holds the after state. The players are `CountOnPlayer`, `PartMissingPlayer`, `CountUpTo`, `TakeAwayPlayer` / `TakeAwayHelp`, `CompareLoop` (run once), `TwoSides` (run once), and `ThreeNumbersPicture` (run once). `showMeHoldMs` = the picture's own play time. With reduced motion, the after state shows. | `AnimKit.tsx` `useRun`/`playMs`; `JoinAnimations.tsx`; `EqualSides.tsx`; all U4–U6 CFU and Practice visuals |
| C1-01 | Fixed | `CompareLoop` acts out each mode's own unknown. **More than:** the smaller row is shown and the other row is a dashed "?". The matching counters appear, then the extras count on with labels 4, 5, 6 …, and the equation `3 + 5 = ?` becomes 8. **Fewer than:** the bigger row is shown and the other row is a "?". The last 5 counters are ringed 1–5, the other row fills under the rest, and `8 − 5 = ?` becomes 3. The read-aloud lines were rewritten for each mode. Key Idea: "To compare, match them up. The extras are the gap." `CompareRows` got optional `shown`, `unknownRow`, `ringed`, `popRow` and `matchN`. With none of them set, it draws exactly as before. | `JoinAnimations.tsx` `compareSteps`/`CompareLoop`; `CompareRows.tsx`; U4 `:247–255`, `:758` |
| C1-05 + E1-02 | Fixed | Compare captions now count the numbered counters: "Count the extras: 1, 2 …", then "5 extras. The gap is 5." / "5 extras. Ben has 3." / "5 more. Lily has 8." In U6 box mode the caption is "Count them: 1, 2 …" (not "Count up", which the lab avoids), then "4 in the box. Same! Both are 9." | `JoinAnimations.tsx` `compareSteps`; `EqualSides.tsx:98–131` |
| C1-07 | Fixed | One part-missing model everywhere (`partMissingSteps`). The Total frame (purple) acts it out. The known part turns green with ✕ (all at once, or one at a time when counting back 1–3). The rest is counted in orange 1, 2, 3 … (or keep the ten and count on from 10), and the Part box fills from the leftovers by hops. `MissingBoxesPlayer` got optional `actIn` / `keepEnd` / `at` / `boxWidth`; Unit 3 sets none of them and is unchanged. It is used in Explore, CFU Q2/Q3 show-it, Practice `ptaAddendUnknown` and `ptaBothAddendsUnknown`. | `JoinAnimations.tsx` `partMissingSteps`/`PartMissingPlayer`; `AnimKit.tsx` `MissingBoxesPlayer`; U4 Explore `:334–360` |
| C1-06 | Fixed | The read-aloud lines now say what to do: U4 "Put the two parts together. Start at the bigger number. Count on." (tie: "Start at one part."); compare lines per mode, and "Lily has more. Ben has fewer. It is the same gap."; U5 Within 10 "Start at the bigger number. Count on." (tie: "Start at 5. Count on 5."; 0: "Add 0. The number stays the same."); U5 three numbers "… make 10. Then add the last one."; "The total stays the same."; U6 "Add up the first side. Add up the other side. Are they the same?" (box mode keeps its question, and the result line appears only after Find it). | U4 `:247–255`, `:298`, `:393`; U5 `:301`, `:356`, `:375`; U6 `:443–449` |
| C1-08 | Fixed | Within 10 `TwoFrames byPosition`: the first number is green, the second orange, and the bigger has a "Start" tag. Show me / done use the same colors. In past-10 subtraction help, the starting number is green and the counted-on part orange; the answer box is orange (`tone: "b"`) and Show me is `CountUpTo`. The Test's within-10 picture also uses position colors. Past 10 addition keeps "bigger = green" to match Explore's Keep / Break apart. | U5 `TwoFrames`, `factsWithin10Problem`, `factsWithin20Problem`; `FluencyFactsWithin20Test.tsx` |
| C1-09 | Fixed | Fourth tone `--qd` / `--qd-soft` / `--qd-text` added (blue; light and dark). Tone `"d"` was added to `TenFrame`, `CompareRows`, `PartPartWhole` and the kit's `TONE`/`SOFT`. The third number is blue in Explore (with a `.tone-d` stepper), in `ThreeGroups`, and in the CFU / Show me three-number pictures. Total stays purple. | `MG1_…_styles.css`; `TenFrame.tsx:3–9`; `ThreeGroups.tsx:5`; U5 Explore |
| C1-10 | Fixed | New U5 CFU Q5 (typed): "14 − 9 = ?" (answer 5). Before a try, the fact is shown big. After a miss, the picture is 9 with dashed spots up to 14 (`CountUpTo run="start"`), and the nudge is "Start at 9. Count on to 14." Look here goes to `flu-take-add` ("Look here. Start at 8. Count on."), and show-it plays the count-up. The CFU now has 4 of 5 questions typed. Its concept is already covered by Practice bucket `factsWithin20` (the subtraction half) and Test `factsWithin20SubNumberQuestion`. | U5 `:186–201`; LOOK `:107` |
| C1-11 | Fixed | `backwardsEquationTrueFalseQuestion`, `deliberateFalseQuestion` and `trivialTrueFalseQuestion` decide true / false 50/50 first (a false one is off by 1–2; the last one is "n = m"). Over 3,000 sittings each answer was right 47–53% of the time. | `EqualSignAndEquationsTest.tsx:115–185` |
| C1-12 | Fixed | The `trueFalseTrap` "same" kind now has the story "Look at both sides.", two unlabeled frames n and m (n = m half the time), a typed step "How many on the first side?", then Yes/No on "n = m". trueFalseTrap is now 50/50 overall (20,000 trials). | U6 `trueFalseTrapProblem` "same" |
| C1-13 | Fixed | The carousel's Total tab and its read-aloud line are gone. "Part missing" has ▶️ Play / ⏹️ Stop: it plays once, holds, and can replay. | U4 Explore `:221–360` |
| C1-14 | Fixed | A Look-here request for `ptc-part` or `eq-missing` now plays once 0.7 s after the scroll. `flu-take-add` switches to Past 10 (it didn't before) and restarts its loop. Checked in the browser. | U4 `:238–244`; U6 `useLookHereRequest`; U5 `:233–240` |
| C1-15 | Fixed | New spot `eq-same` with buttons "9 = 9" (one frame a side, `hideZero`, so no "+ 0") and "5 + 2 = 2 + 5", and the line "Some need no adding. 9 is the same as 9." CFU Q4's Look here points there. I used 9 = 9, not 8 = 8, because Q4 is 8 = 8 and a Look here must not show a CFU's own question. | U6 `:451–464`; `EqualSides.tsx` `hideZero` |
| C1-16 + E1-13 | Partly fixed | ≠ stays red in the picture and is spoken "is not the same as" (`SAY_SIGN`). The caption says "Not the same. 9 is not 7." The read-aloud line that said "9 ≠ 7" (spoken "does not equal") is gone (see C1-06). | `EqualSides.tsx:126`; U6 `:443–449` |
| E1-01 | Fixed | "Line them up" → caption step 0 "Look at the two rows.", then "Match them up."; CFU nudges and why lines, `LOOK.diff`, the Explore header, Practice and Test hints, and the Key Idea all say "match them up". | U4 throughout; U4 Test hints |
| E1-03 | Fixed | Q1 show-it line: "Watch: start at 5. Count on 4: 6, 7, 8, 9." | U4 `:84` |
| E1-04 | Fixed | Test cluster Q1: "{person} has {total} {item}. {g} is/are {partA}. The rest are {partB}. How many are {partB}?" Q2: "Now …". Q1 now reads like `ptaAddendNumberQuestion`, so the cluster uses its own name pool (`CLUSTER_CONTEXTS`: Leo rocks, Ruby cups). Brute force: 0 repeated prompts. | `PutTogetherCompareWordProblemsTest.tsx:20–26, :100–118` |
| E1-05 | Fixed | Tie branches in U5 (and in U4's whole line). The U4 carousel half went away with C1-13. | see C1-06 |
| E1-06 | Fixed | "Part missing? Start with the total. Take away the part." | U4 `:358` |
| E1-07 | Fixed | Folded into C1-06 (the U4 line no longer says "in all"). | U4 `:298` |
| E1-08 | Fixed | "No two make 10. Add the first two. Then add the last one." | U5 `:356` |
| E1-09 | Fixed | The `CountUpTo` tag is "Start". | `JoinAnimations.tsx` `CountUpTo` |
| E1-10 | Fixed | "Past 10? Make a ten first. Then add the rest." The strips container is no longer a read-aloud part (`aria-hidden`). It only exists when `strips` is passed, so Unit 2 is unchanged. | U5 `:327`; `KeepBreakFrames.tsx:304–306` |
| E1-12 | Fixed | Tags "First side" / "Other side"; captions "First side: start at 6." / "Other side: …" / "Is the first side the same as the other side?". CFU show-it lines: "6 on one side. 6 on the other side." | `EqualSides.tsx`; U6 CFU |
| E1-14 | Fixed | vocabulary.md: the Unit 4–6 rows and line refs were refreshed; the new rows are "match them up", part missing, count back / count on to / keep the ten, first side / other side, "Some need no adding", "Count them", and the blue tone; finding 3 is marked fixed. | `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` |
| E-out-of-lane | Fixed | The `flu-within` spot now wraps the picture and its line. | U5 `:271–303` |

## 3. Changed files

All of them are under `src/pages/math-levels/`. There are **no `shared/` changes.**

- `MG1/AdditionAndSubtractionWithin20Lab/diagrams/AnimKit.tsx`: MG1 kit, used by Units 2–6. Adds `useRun` and `playMs`, tone d, and optional `MissingBoxesPlayer` props `actIn`, `keepEnd`, `at` and `boxWidth`; Unit 3 sets none of them.
- `…/diagrams/JoinAnimations.tsx`: `restWhole` / `totalFirst` / `compact` / `run` on `JoinLoop`; new `CountOnPlayer`, `partMissingSteps`, `PartMissingPlayer`, `TakeAwayPlayer` and `TakeAwayHelp`; `CompareLoop` rewritten; `CountUpTo` gets `run` / `form`; `ThreeNumbersPicture` gets `run` / `first`; and the timing helpers.
- `…/diagrams/EqualSides.tsx`: tags and captions, `run`, `hideZero`, box caption.
- `…/diagrams/CompareRows.tsx`: optional props (U4 CFU, Practice and Test use it with none set).
- `…/diagrams/TenFrame.tsx`, `PartPartWhole.tsx`: tone d (Unit 2 uses `PartPartWhole`, unchanged).
- `…/diagrams/ThreeGroups.tsx`: the third number is blue (U5 only).
- `…/diagrams/KeepBreakFrames.tsx`: the strips container is not read aloud (U5 only; Unit 2 passes no strips).
- `…/diagrams/index.ts`, `…/logic.ts` (new `countWords`, `takeAwayWay`, `takeAwayHelp`).
- `…/units/PutTogetherCompareWordProblems.tsx`, `…Test.tsx`, `FluencyFactsWithin20.tsx`, `…Test.tsx`, `EqualSignAndEquations.tsx`, `…Test.tsx`, `ModuleTest.tsx` (import rename only).
- `MG1/MG1_AdditionAndSubtractionWithin20Lab_styles.css` (`--qd` light and dark, `.tone-d` stepper).
- `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`.

## 4. New or rewritten student text

Animated captions are visual only (`aria-hidden`); they are marked *(caption)*.

**Unit 4**
- Read-aloud: "Put the two parts together. Start at the bigger number. Count on." / tie: "… Start at one part. Count on."; "Part missing? Start with the total. Take away the part."; "Compare: match them up. Find the extras."; gap: "{Big} has {n}. {Small} has {m}. Match them up. Count the extras."; more: "{Small} has {m}. {Big} has {d} more. Match them up. Then add the extras."; fewer: "{Big} has {n}. {Small} has {d} fewer. Count {d} extras. Match up the rest."; "{Big} has more. {Small} has fewer. It is the same gap."
- Key Idea: "To compare, match them up. The extras are the gap."
- *(caption)* "Look at the two rows." / "Match them up." / "Count the extras: 1, 2 …" / "{d} extras. The gap is {d}." / "Same! The gap is 0." / "{Small} has {m}. {Big} has {d} more." / "{m} … {m+1}, …" / "{d} more. {Big} has {n}." / "{Big} has {n}. {Small} has {d} fewer." / "Count {d} extras: 1, 2 …" / "Match up the rest." / "{d} extras. {Small} has {m}." / "Start with the total: 13." / "Take away 6." / "Count the rest: 1, 2 …" / "13 … 12, 11" / "Keep the ten: 10." / "10 … 11, 12" / "That is 7. The part is 7." / "10! 6 more is 16." / "Take away all 8."
- CFU: Q1 show "Watch: start at 5. Count on 4: 6, 7, 8, 9."; Q2 show "Watch: start at 6. Count back 2: 5, 4."; Q4/Q5 nudge "Match them up. Count the extras."; why "Don't add. Match them up."; Q6 show "Watch: 9 − 5 finds the extras."; LOOK.diff "Look here. Match them up. Count the extras."
- Practice Show me: part missing "Start with {T}. Count back {p}: …. The rest are {r}." / "Start with {T}. Take away the {p}. Count the rest: 1, …." / "Start with {T}. Take away the {p}. Keep the ten. Count on: 11, …." (r = 10: "… Keep the ten. The rest are 10."); ptaBoth step 2 adds "That is another way."; smaller unknown: "{B} has {d} fewer. " + the take-away line; hints from `takeAwayHelp`; compare hints "Match them up. Count the extras."
- Test: cluster "{P} has {T} {items}. {g} is/are {A}. The rest are {B}. How many are {B}?" / "Now {g} is/are {A}. How many are {B}?"; hints "Match them up. Count the extras."; smaller unknown hint from `takeAwayHelp`.

**Shared take-away help (`logic.ts`)**
- "Take away 0. What is left?" / "Take away 0. All {a} are left."
- "Take away all {a}. What is left?" / "Take away all {a}. 0 are left."
- "Start at {a}. Count back {b}." / "… Count back {b}: …."
- "Start at {b}. Count on to {a}." / "… Count on to {a}: …. That is {r}."
- "{a} is 10 and {a−10}. Keep the ten. Take away {b}." / "Keep the ten. Take away {b}. Count on from 10: …. That is {r}." (r = 10: "… That is 10.")

**Unit 5**
- Read-aloud: "Start at the bigger number. Count on." / "Start at {p}. Count on {q}." / "Add 0. The number stays the same."; "Past 10? Make a ten first. Then add the rest."; "{x} + {y} make 10. Then add the last one." / "No two make 10. Add the first two. Then add the last one."; "Move the numbers around. The total stays the same."
- CFU Q5: "14 − 9 = ?"; nudge "Start at 9. Count on to 14."; why 23 "Take away. Don't add.", 14/9 "Take away the 9."; show "Watch and listen: start at 9. 10, 11, 12, 13, 14. That is 5."; praise "Yes! 14 − 9 = 5."; Look here "Look here. Start at 8. Count on."
- Practice tag "Start" (within-10 picture); within-10 subtraction hint and Show me from `takeAwayHelp`; Test within-10 subtraction hint from `takeAwayHelp`.
- *(caption)* "Add 4 + 8 first."; tag "Start" on 12 − 8.

**Unit 6**
- Read-aloud: "Add up the first side. Add up the other side. Are they the same?"; "Some need no adding. 9 is the same as 9."; buttons "9 = 9" (spoken "9 is the same as 9"), "5 + 2 = 2 + 5".
- CFU: Q1 show "Watch: 6 on one side. 6 on the other side. They are the same."; Q2 show "Watch: the first side is 6. 2 and 3 make 5. 5 is not 6." (twin: "… is 7. 4 and 2 make 6. 6 is not 7."); Q4 show "Watch: 8 on one side. 8 on the other side." (twin 7).
- *(caption)* "Is the first side the same as the other side?" / "First side: start at 6." / "First side: 8." / "Other side: …" / "Count them: 1, 2 …" / "{d} in the box. Same! Both are {n}."; tags "First side" / "Other side".
- Practice: "same" kind story "Look at both sides."; "How many on the first side?"; hint "Count the first side. Start with the full ten." (only when n > 10; otherwise "Count the first side."); explain "The first side is {n}."; "{n} is not {m}. It is false."; wrap-up "{n} = {m} is false. {n} is not {m}."; `c + ☐` with 10 or more in the box: "{T} − {c}. " + the take-away line; `a − ☐ = 0`: "Take away all {a}. 0 are left. That is {a}."; count-up "Start at {c}. Count on to {a}: …. That is {k}."; new Show me lines on the two-sides sums "Start at {big}. Count on {small}: …."
- Test: "Which one is the same on both sides?" with buttons "{n} is the same as {m}"; hint "Count both sides. Are they the same?"; explain "{n} = {n}. Both sides are the same."; false explains "{a} + {b} = {t}, not {s}. It is false." / "{n} is not {m}. It is false."

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (clean) |
| `npx eslint` on all MG1 diagrams, units and logic | Pass: 0 errors; 55 warnings, all `react-refresh/only-export-components` (the existing pattern) |
| `npm run build` | Pass; no "does not provide an export" warnings (only the usual chunk-size note) |
| Test ↔ unit import check | Pass (Test files import only `../diagrams`, `../logic` and shared) |
| Brute force (10,000+ problems over U4–U6 buckets; 3,000 Test sittings per unit; 500 Module Tests) | Pass: answers 0–20, no number above 20 in Show me lines or stories, no "Count back" over 3, no duplicate choices, 0 repeated Test prompts, at most 9 numbers counted in any take-away Show me. True/false splits are about 50/50 in Practice (all kinds, including "same") and in Test q3–q6. Max Show me hold 18.3 s (three numbers, e.g. 9 + 8 + 3 counted on). |
| `english-check --grade 1` (changed files) | 0 real flags. The flags left are the U4 "them" plural false positives, the existing "Keep N whole" (Making Ten word), "How many in all?", the CSS keyframes string, and U6's concatenated screen text. |
| Browser, CFU walk (wrong ×3 → show-it mid / end → right), U4 6 Q, U5 5 Q, U6 6 Q, at 820 px | Pass: every show-it plays before → action → after; spoken lines logged; every CFU completes. `cfu-u{4,5,6}-q*-{show-mid,show-end,done}.png` |
| Browser, Practice help ladder (wrong, wrong, Show me) on 23 cases across every bucket and way (up / back / tens / all) | Pass: Show me plays this step's picture; "Got it" is gray at 1.6 s and live after the hold, in every case that has a Show me line. `pr-*-{wrong1,showme-mid,showme-end}.png` |
| Explore: U4 Part Play, More / Fewer, U5 three numbers (blue third), Within 10 spot, U6 9 = 9 / 5 + 2 = 2 + 5 / Find it | Pass: `ex-u4-*`, `ex-u5-*`, `ex-u6-*` |
| Look-here requests (ptc-part, eq-missing play once; eq-same, flu-take-add switch) | Pass: `look-*.png` |
| Reduced motion (compare More / Fewer, 8 vs 0) | Pass: after state at once (`reduced-u4-*.png`) |
| Units 2–3 unchanged | Pass: reduced-motion Explore and CFU screenshots for U2 / U3 are byte-identical before and after the kit changes (`u23-before-*` vs `u23-after-*`); the timed and Play frames match apart from animation timing. The `u23-final-*` set differs only because the harness now turns sound on (toolbar state). |
| Not done | Dark mode not screenshotted (the `--qd` dark values were added); the shell's retry lock, stars and Module Test were not driven (no shell change); 1180×820 / 1366×768 Test screens were not re-checked. |

Screenshots: `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\1cdd81ad-e70f-4cd9-93ad-f04a77285df2\scratchpad\u456-fix-r1\`. The harness folder was deleted and the dev server stopped.

## 6. Noticed, not fixed

1. **Two pictures for "fewer":** Explore's Fewer than matches rows (C1-01). Practice `compareSmallerUnknown` Show me follows C1-02 instead (count back 1–3, or count on from the number taken away, in a frame). Both are efficient, but they are different pictures. The reviewers should pick one.
2. The CFU-card pictures wrap: the Total box (3-part joins) and `TwoSides` "Other side" drop to a second line in the ~520 px CFU picture box. I added a compact size for joins and part-missing; `TwoSides` (minWidth 170) still wraps in the CFU.
3. A single-number side (`hideZero`, "9 = 9") shows the small frame and the big frame with the same count. A cleaner picture would drop the small frame.
4. "Keep the ten" (C1-02's tens case) is new wording built on Unit 2's 🔒 Keep. It is in vocabulary.md; the English checker should confirm it.
5. The C1-12 "same" kind's typed step only asks the student to count the first side, so the Yes/No part can still be read straight off the two numbers once they are printed.
6. Practice Show me holds run long for big counts (up to about 18 s for three numbers, about 13 s for an 8-count part-missing). That is 1 s per item as the rule asks, but it is long for a K–1 student.
7. Rule proposals in the merged list are still pending (Stage 6).
