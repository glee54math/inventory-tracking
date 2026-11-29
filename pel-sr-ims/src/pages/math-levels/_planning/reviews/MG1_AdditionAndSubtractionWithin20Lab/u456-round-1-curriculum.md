# MG1 Addition & Subtraction Within 20 — cycle "u456", round 1 — curriculum review

- **Lab:** MG1 `AdditionAndSubtractionWithin20Lab`, Units 4–6 only (Put Together and Compare Stories; Fast Facts to 20; Equal Sign and Number Sentences): Explore, CFU, Practice, Unit Test.
- **Round:** 1 of cycle u456 (full review of the scoped units). Date: 2026-11-26.
- **Grade band assessed:** K–1 (1st graders seeing this for the first time + behind 2nd graders, alone on an iPad, mostly non-readers, audio-first).
- **Inputs:** plan.md (unchanged), CCSS reference (1.OA.1–1.OA.8; condensed text was enough, no finding depends on exact wording), builder rules incl. "Models paint one concept and its efficient procedure" (2026-11-26), brief `u456-round-0-brief.md`, build report `u456-round-0-build.md`, the three unit files, their Test files, `AnimKit.tsx`, `JoinAnimations.tsx`, `EqualSides.tsx`, `CompareRows.tsx`.
- **Assumed:** the shell (`MG1_AdditionAndSubtractionWithin20Lab.tsx`) did not change this cycle (it is not in git status), so the retry lock, CFU gate, cfuJustPassed latch and honest stars were not re-checked in the browser. Units 2–3 were not re-checked: the builder reports identical reduced-motion screenshots before and after the refactor, and I saw no risk in the kit code.
- **Evidence:** screenshots in `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\1cdd81ad-e70f-4cd9-93ad-f04a77285df2\scratchpad\u456-review-r1-cur\` (Explore at 0/5/14 s, every CFU question at ask → wrong 1 → wrong 2 + Look here → wrong 3 (show-it) → done, one Practice problem per bucket at wrong → wrong → Show me, edge values of every new picture with reduced motion, 560 px and 1180×820). Brute-force output: `brute.json` in the same folder (6,000 problems per bucket, 3,000 Test sittings per unit).

## 1. Verdict

**Ready after fixes.** The new Explore pictures are a big step up: every one now plays before → action → after, counts on from the bigger number, keeps colors with their counters and shows the equation above with a dashed "?". The biggest remaining gap is that the strategy the pictures now teach so well stops at Explore: **Practice and the Unit 6 true/false items still teach "count back 8" on 14 − 8, and two required compare kinds (bigger unknown, smaller unknown) are never acted out in Explore.**

## 2. Top 5 changes

1. **C1-02** — Stop teaching brute-force count-back on big subtractions (U4 smaller-unknown, U5 within-10, U6 true/false and "a − ☐"): count back only 1–3; otherwise count up ("To take away, you can add", which U5 Explore now teaches).
2. **C1-01** — Give Explore's compare a "More than" / "Fewer than" case where the bigger or smaller amount is the unknown (2 of 7 required buckets, 2 Test questions), acted out with the same rows.
3. **C1-04** — Replace the Unit 6 Test's "What does = mean?" word question with the CFU's picture question.
4. **C1-03** — Make CFU show-it and Practice Show me pictures move (count along with numbered counters) instead of a still "after" picture. Lab-wide; needs the user's decision on scope.
5. **C1-05** — Pick one numbering for the compare extras (counter labels 1, 2, 3 vs caption "3 … 4, 5, 6").

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| U4 Put Together & Compare | OK | Strong | **Weak** — bigger/smaller-unknown compare never shown in Explore (C1-01) | OK | OK — compare numbering (C1-05); show-it still (C1-03) | Strong | Strong | OK |
| U5 Fast Facts | Strong | Strong | OK | OK | OK — colors flip between Explore and Practice (C1-08) | Strong | Strong | Strong |
| U6 Equal Sign | Strong | **Weak** — Test asks a word question (C1-04) | OK | **Weak** — Show me counts back 8–9 (C1-02) | OK | Strong | OK — fixed-answer Yes/No (C1-11, C1-12) | Strong |

## 4. All findings

### Cross-unit

**C1-02 · Major · Layers 4, 5 · Show me and hints brute-force big take-aways, when the units teach counting up**
- *Who it hurts:* the behind 2nd grader, who counts on fingers. On "14 − 8 = 7. Is it true?" (U6), Show me says "Start at 14. Count back 8: 13, 12, 11, 10, 9, 8, 7, 6." while 8 counters are crossed out one by one. Unit 5 Explore teaches the same kind of fact as "12 − 8: start at 8, count on to 12, 4 more", and Unit 1 teaches count back only for a small number.
- *Evidence:* `EqualSignAndEquations.tsx:668` (subtract kind: "Count back ${b}", b up to 9), `:803` (`a − ☐ = c`: "Count back to c", up to 9 counts); `FluencyFactsWithin20.tsx:413–414` (within 10: always "Count back.", up to "Count back 10"); `PutTogetherCompareWordProblems.tsx:642–643` (smaller unknown: "Count back ${diff}", up to 9). Brute force: count-back of 5 or more in 26% of U5 within-10 take-aways, 30% of U4 smaller-unknown problems, 45% of U6 subtract true/false items. Screenshot `u6-prac-trueFalseTrap-s0-showme-b.png`.
- *Fix:* one shared rule in the three units. If the number taken away is 1–3, keep "Count back"; otherwise hint "Start at {b}. Count on to {a}." and Show me "Start at {b}. Count on to {a}: … That is {a − b}." (U5's `factsWithin20` subtraction wording). In U4 smaller unknown with diff ≥ 4, use "{a} − {diff}: start at {diff}, count on to {a}" or the make-ten break from Unit 2 ("Take {a − 10} to get to 10, then {rest} more"). Draw it as in U5's past-10 help picture (the part, then the counted-on counters numbered 1, 2, 3 …), not 8 crossed out. Builder-rule source: "Models paint one concept and its efficient procedure", item 5.

**C1-03 · Major · Layers 4, 5 · CFU show-it and Practice Show me are still pictures, not the moving model** (Needs the user's decision on scope)
- *Who it hurts:* the first-timer who can't read, on the 3rd CFU miss and on Practice Show me. The voice says "Count the rest: 1, 2, 3, 4" or "Start at 6. Count on 5: 7, 8, 9, 10, 11", but the picture is one still frame with no numbers on the counters and nothing moving. Explore now teaches the same idea with counters hopping in one per second, numbered.
- *Evidence:* every CFU `picture(m)` in U4–U6 and every Practice `visual` uses `TenFrameGroup` (still); screenshots `u4-cfu-q2-wrong3.png`, `u4-prac-ptaTotalUnknown-s2-showme-b.png`, `u6-cfu-q3-wrong3.png`. The rule lists "two still pictures" as a Major finding. Units 2–3 have the same gap (their CFU uses `StoryStrip`), so this is lab-wide.
- *Fix (recommended):* add a play-once mode to the kit (`JoinLoop` with `useSteps({ playing: true, keepEnd: true })`, and `MissingBoxesPlayer` for part-missing) and use it for the "show" mode of each U4–U6 CFU question and for `help.showMe` on each Practice main step: count on from the bigger number with numbered counters, cross out ✕ for take-away. The timing already matches `showMeHoldMs` (about 1 s per item). *Options for the user:* (a) U4–U6 now, U2–U3 later; (b) all MG1 units at once; (c) accept still pictures outside Explore. Recommendation: (a).

### Unit 4 — Put Together and Compare Stories

**C1-01 · Major · Layers 1, 3, 5 · Compare with the bigger or the smaller amount unknown is never acted out**
- *Who it hurts:* the guesser and the behind 2nd grader, on "Ben has 4. Lily has 2 more than Ben. How many does Lily have?" (bucket `compareBiggerUnknown`) and "…5 fewer than…" (`compareSmallerUnknown`): 2 of 7 required buckets and 2 Unit Test questions.
- *Evidence:* `CompareLoop` always draws both full rows and solves for the gap (`JoinAnimations.tsx:487–539`). "More than" only rewrites the equation as `3 + ? = 8` with the gap still the "?", while the read-aloud line under it says "So Lily has 3 + 5 = 8" (`PutTogetherCompareWordProblems.tsx:230`), a bigger-unknown story. The picture and the sentence tell two different stories (rule item 7). The Key Idea "To compare, line them up. Find the extras." does not describe what you do when the extras are given.
- *Fix:* make "More than" a bigger-unknown case and "Fewer than" a smaller-unknown case with the same rows: More than: Ben's 3 shown, Lily's row a dashed "?" box; Lily's matching 3 appear under Ben's, then the 5 extras hop in numbered 4 … 8 (counting on), "?" → 8, equation `3 + 5 = ?`. Fewer than: Lily's 8 shown, Ben's row "?"; Ben gets the 8 matched, 5 extras at the end are crossed out (or count up from 5, per C1-02), "?" → 3, equation `8 − 5 = ?`. Keep "The gap" as it is. Key Idea: "To compare, line them up. The extras are the gap."

**C1-05 · Minor · Layer 5 · Two numberings on the same compare counters**
- *Evidence:* the extras are labeled 1, 2, 3 while the caption counts "3 … 4, 5, 6" (`CompareLoop`, screenshot `u4-explore-t5.png`); the caption ends on 8, the bigger amount, which is the classic wrong answer (the CFU's own `why` for 9: "That is all of Lily's."). The brief asked for one numbering with a matching caption. Unit 3's change-missing uses the same pattern, so this is Minor.
- *Fix:* keep the counter labels 1, 2, 3 … (they are the answer) and make the caption count the extras: "Count the extras: 1, 2, 3, 4, 5." → "The gap is 5." Same in U6 box mode ("5 … 6, 7, 8, 9" → "Count up: 1, 2, 3, 4").

**C1-07 · Minor · Layer 5 · "Part missing" is drawn two ways**
- *Evidence:* Explore's Part tab starts with 13 purple counters, crosses out 6 (they turn green with ✕), and the rest turn orange (`putTogetherSteps`). CFU Q2/Q3 show-it and Practice `ptaAddendUnknown` help show a green part and an orange rest with no ✕ (`u4-cfu-q2-wrong3.png`, `u4-prac-ptaAddendUnknown-s2-showme-b.png`). The Part tab also copies the total into the missing box while the Total box still shows 13 (two copies of one quantity, rule item 4).
- *Fix:* use the Explore model in the CFU/Practice help: the total in one color, the known part crossed out with ✕ in its color, the rest numbered 1, 2, 3 … in orange (`Cells` with `cross` and `t`). If C1-03 is done, this comes with it.

**C1-13 · Polish · Layer 8 · Two "6 + 7 = ?" count-on pictures stacked on one screen**
- *Evidence:* the put-together loop and the carousel's "Total" tab show the same equation and the same count-on (`u4-explore-t0.png`). Unit 4 Explore has 5 control rows and 3 moving pictures, a lot for one K screen.
- *Fix:* drop the "Total" tab and make the carousel "Part missing" only, with Play. Or keep the tab but hide the loop's equation while the carousel plays.

**C1-14 · Polish · Layer 4 · "Look here" into the carousel lands on a still "?"**
- *Evidence:* the `ptc-part` request switches to Part and stops playback (`u4-cfu-q2-lookhere.png`); a non-reader must find ▶️ Play.
- *Fix:* after the scroll, start Play once (`setPlaying(true)` on the request), so the spot acts out "Start with the total. Take away the part."

### Unit 5 — Fast Facts to 20

**C1-08 · Minor · Layers 5, 8 · Colors swap between Explore and Practice**
- *Evidence:* (a) Within 10: Explore colors by position (First green, Second orange: 3 + 5 has the orange 5 as "Start"); Practice `TwoFrames` colors by size (the bigger green). (b) 12 − 8: Explore `CountUpTo` makes the starting 8 green and the counted-on 4 orange; Practice past-10 subtraction help makes the 8 orange and the found part green, with a green answer box (`FluencyFactsWithin20.tsx:483–503`, `u5-prac-factsWithin20-s1-wrong1.png`).
- *Fix:* match Practice to Explore: in the subtraction help, `<TenFrameGroup value={start} tone="a" splitAt={sub} tone2="b" />`, answer box `tone: "b"`; in `TwoFrames`, color by position (first green, second orange) and mark the bigger with a "Start" tag or the lit frame.

**C1-09 · Minor · Layer 5 · The third addend is purple, the Total's color**
- *Evidence:* `ThreeNumbersPicture` uses tone c for the third number, and the Total box is also purple, so the "Then add" counters disappear into a same-color box (`edge-three-9-9-2.png`). In Units 3–4 purple means End/Total.
- *Fix:* keep the Total purple and draw the third number in a fourth palette tone, or in the second number's orange with a "Then add" tag. If no fourth tone exists, add `--qd` to the lab stylesheet.

**C1-10 · Minor · Layer 3 · The CFU never checks subtraction or "To take away, you can add"**
- *Evidence:* the 4 CFU questions are all addition; half of `factsWithin10` / `factsWithin20` and 3 of 10 Test items subtract. The new `flu-take-add` spot has no CFU question pointing to it.
- *Fix:* add Q5 (typed): "14 − 9 = ?" (answer 5, not Explore's 4), with the fact shown big. On the first miss, show 9 in a frame with dashed spots up to 14, nudge "Start at 9. Count on to 14." Look here → `flu-take-add` ("Look here. Start at 8. Count on."). Then 4 of 5 questions are typed.

### Unit 6 — Equal Sign and Number Sentences

**C1-04 · Major · Layers 2, 7 · The Unit Test asks "What does = mean?" with two sentence buttons**
- *Who it hurts:* the first-timer who can't read; this is a vocabulary question, which the K–1 band rules out. The CFU's version was removed in the last cycle (C2-01) for this reason, but the Test kept it. Its answer is the same in every sitting, and it is a 50/50 guess.
- *Evidence:* `EqualSignAndEquationsTest.tsx:34–44`; `brute.json` → t6 q0 always "Both sides are the same amount".
- *Fix:* replace it with the CFU Q1 design as a Test `pictureChoice`: "Which one is the same on both sides?" with three `MiniEq` buttons (n = n + k, n = n, n = n − k), random n 3–15 and random button order.

**C1-11 · Minor · Layer 7 · Test Yes/No answers are fixed by the sentence's shape**
- *Evidence:* "total = a + b" is always Yes (q3), "n = n" always Yes (q4), "a + b = wrong" always No (q5) (`brute.json`). A student who sat the Test once can pass these by shape.
- *Fix:* decide true/false 50/50 in `backwardsEquationTrueFalseQuestion` (total first, sometimes off by 1–2) and `deliberateFalseQuestion` (sum on the right, sometimes right). Keep `n = n` as a no-adding item, but make it "n = m" (false) half the time.

**C1-12 · Minor · Layer 7 · Practice "n = n" is a single two-button step whose answer is always Yes**
- *Evidence:* 20% of `trueFalseTrap` problems (1,198 / 6,000) have no typed step, and the answer is always "Yes, true" (`EqualSignAndEquations.tsx:637–653`). A guesser who taps Yes can earn the bucket's two clean solves from these. (Known since the first cycle's C1-09; left as is.)
- *Fix:* make it "n = m?" with n = m half the time, plus a typed step: "How many on this side?" (n), then Yes/No.

**C1-15 · Polish · Layer 3 · Explore has no "no adding needed" case**
- *Evidence:* CFU Q1/Q4 (`8 = 8`) point to `eq-balance`, a sentence; `TwoSides` only shows a + b vs c + d. The brief asked for pictures of `8 = 8` and `5 + 2 = 2 + 5` if Explore has them.
- *Fix:* add a small button row under Two sides with presets "8 = 8" (Second and Fourth set to 0, drawn as single frames) and "5 + 2 = 2 + 5"; point Q4's Look here at the first.

**C1-16 · Polish · Layer 2 · "≠" appears without being needed**
- *Evidence:* the Explore sign and read-aloud line use "≠" ("9 ≠ 7"). It is not in 1.OA.7, and no CFU, Practice or Test item uses it.
- *Fix:* keep the red "Not the same" label and show a red "?" or crossed "=" without naming ≠ in the read-aloud line ("Not the same. 9 is not 7.").

### Read-aloud lines that state the answer (Units 4–6)

**C1-06 · Minor · Layer 5 · The always-on read-aloud line states the answer while the picture still shows "?"**
- *Evidence:* "6 green and 7 orange make 13 in all. 6 + 7 = 13." under a dashed "?" (U4); "Lily has 8. Ben has 3. The gap is 5." (U4); "Same! 6 + 3 = 5 + 4. Both sides are 9." in green before the sign is found (U6); "3 + 5 = 8. Start at 5 …" (U5). Rule item 7 says the number pops in only when the picture finds it. Unit 3 has the same pattern, so Minor.
- *Fix:* make each line describe the action without the result ("Put the two parts together. Start at the bigger number. Count on."; "Line them up. Count the extras."; "Add up this side. Add up that side. Are they the same?"), and let the animated caption carry the result.

## 5. Persona walkthrough highlights

- **Behind 2nd grader, U6 Practice "14 − 8 = 7. Is it true?":** types 5, then 7. Show me makes them count back 8 times on a picture with 8 counters crossed from the end. They finish, but they practiced the slowest strategy, right after Unit 5 showed "start at 8, count on to 12". (C1-02)
- **Guesser, U4 Practice "Ben has 4. Lily has 2 more. How many does Lily have?":** taps "4 + 2 = ☐", types 7, sees the rows with the extras ringed, counts 6. The rows help, but nothing in Explore ever showed a row growing by "2 more", and the Explore "More than" line said a different story than its picture. (C1-01)
- **Non-reader, U6 Unit Test Q1:** hears "What does = mean? Both sides are the same amount. The answer comes next." Two sentences, no picture: a coin flip. (C1-04)

## 6. What's working well

- Every new Explore picture plays before → action → after on its own, counts on from the bigger number (labels 7 … 8, 9, 10), pops "10!" at ten, keeps colors with their counters, and puts the equation above with the same dashed "?" (`u4-explore-t5.png`, `edge-pt-10-10.png`).
- "Move one over" visibly hops one counter while the Total stays: a clear picture of "the total stays the same".
- U6 Two sides joins each side with the count-on, then rings the extras with "Not the same"; box mode counts up out of the "?" box instead of re-counting from 1 (`edge-sides-6-3-5-2.png`, `edge-sides-box-9-9-18.png`).
- All 16 CFU Look-here pointers exist, speak their line, switch mode/tab, and land on the spot that teaches the question; no Explore default equals a CFU answer.
- Brute force: no false math, all numbers and answers in 0–20, no duplicate choices, no repeated Test prompts, true/false split 50/50 in Practice. Edge values (0 + 0, 10 + 10, 20 vs 0, ties, 9 + 9 + 2, box = 0) draw correctly with nothing clipped.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. Under "Models paint one concept…", item 5 (from MG1 u456, K–2): "**Help uses the efficient strategy too.** A hint or Show me counts back only 1–3; to take away more, it counts up from the number taken away (or makes a ten). Check every subtraction `hint`/`showMe` template in Practice and the Test, not only Explore."
2. Under item 7 (from MG1 u456 Unit 4, all grades): "**Each Say-it / mode case acts out its own unknown.** If a mode's sentence finds a different quantity (the bigger amount, not the gap), the picture's '?' moves to that quantity and the animation finds it."
3. Under Unit Test (from MG1 u456 Unit 6, K–1): "**When a CFU question is replaced for the K–1 band, replace its Test twin too.** No K–1 Test item may be a vocabulary question or a choice between sentences."
4. Under item 3 (from MG1 u456, all grades): "**Show me and the CFU show-it use the same moving model as Explore,** played once, paced to `showMeHoldMs`; a still 'after' picture is two still pictures."

## 8. What I could not check

- Real iPad speech and touch; speech was captured with a stub (lines logged, e.g. every Look-here spoke its `say` line).
- The shell's retry lock, CFU gate and stars (shell unchanged; not driven in this round).
- Units 2–3 after the refactor (relied on the builder's identical-screenshot check).
- Dark mode.
