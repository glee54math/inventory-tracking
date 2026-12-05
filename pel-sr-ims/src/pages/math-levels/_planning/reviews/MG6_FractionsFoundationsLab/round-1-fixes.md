# MG6 Fractions Foundations: round 1 fixes (2026-12-05)

- **Fixer:** math-lab-fixer, round 1. Source list: `round-1-merged.md` (every lead call applied), with the text from `round-1-curriculum.md` (C1-xx) and `round-1-english.md` (E1-xx).
- **Mr. Lee was away.** Every call below marked "Claude's call" is mine or the lead's, made from the saved rules.
- **Paths** are relative to `src/pages/math-levels/MG6/FractionsFoundationsLab/` unless they start with `MG6/` or `_planning/`.
- **Shared files:** none touched. `shared/anim/GeoCheck.tsx`, `shared/components/KCheck.tsx` and the engine are unchanged by this round, so no `MG6_COORDINATION.md` line was needed. The general Yes / No fix (M5) lives in this lab's own `diagrams/practice.tsx`.
- **Screenshots:** `screenshots/r1f-*.png` (kept). The builder's `b0-*` shots and the checker's `r1c-*` shots are untouched.

## 1. Fix-first list (Blocker + Major)

| # | Findings | What changed |
|---|---|---|
| M1 | E1-01 + C1-05 "Sam says…" | **One draw for Practice and the Test:** `samDraw()` in `diagrams/scenes5.tsx` (~line 155–200). Sam's claim names the fractions: "Sam says 1 third is bigger than 1 half." Never a pictured piece. **Same-size wholes in 40% of draws:** new same-size branch in `sameWholeFrames` ("The wholes are the same size. Compare the blue parts."). **The other 60%:** half honest (the bigger fraction also looks bigger), half a trick (it sits on a small bar). Sam is right half the time. **Cover pairs:** 2 in 40%, 3 in 30%, 4 in 30%. **Where it's used:** Check Q3 (`units/ComparingFractions.tsx` ~178–215, now names 1/3 and 1/2, with a Look here), Practice `samProblem` (~537), Test `samQuestion` (`units/ComparingFractionsTest.tsx` ~95), Module Q24. Brute-force numbers are in §4. |
| M2 | C1-01 Unit 4 "Same point?" label shows the answer | `twoLinesFrames(..., { hideB })` in `diagrams/scenes4.tsx` ~110–124: the second point's label stays hidden until its hops are counted, then shows. Used in Check Q3 (`units/EquivalentFractions.tsx:71`), Practice `explainProblem` (`:461`), Test `hopsToPointQuestion`. Screenshots: `r1f-u4-practice-samepoint-before.png` (no 5/8 label) and `-after.png` (label shown). |
| M3 | C1-02 + E1-07 Now you try makes twelfths / sixteenths, and a right answer throws | **Lead call applied:** the "Cut each part …" buttons are grayed unless the result stays in 2, 3, 4, 6, 8 (`diagrams/tools.tsx:162`, `disabled={!DENOMS.includes(d * j)}`). Labels are now "Cut each part in half" / "Cut each part into 3". **The crash:** `fw`, `many` and `one` in `diagrams/ff.tsx:53–56` no longer throw on an unnamed bottom number. Screenshot: `r1f-u4-nowtry-grayed.png` (3/4: only "in half" can be tapped). |
| M4 | C1-03 never asks to place a given fraction | **Practice:** "Make the marks" became "Make the marks and place" (`units/FractionsOnANumberLine.tsx` `partitionProblem` ~437). The student makes the marks, then taps the mark for n / d with the new `TapMark` tool (`diagrams/tools.tsx:212`). Bucket renamed `partition-then-place`. **Check:** Q3 has a new follow-up with lettered marks A–G ("Where does 3/8 go? Tap the letter of its mark.", answer C; `placeFrames(..., { letters })` in `diagrams/scenes2.tsx:146–149`). **Unit Test:** `placeQuestion` (`units/FractionsOnANumberLineTest.tsx:85`) replaces "marks between". **Module Test:** the same slot (`units/ModuleTest.tsx:36`). Lines use 3, 4, 6, 8 (2 has only one mark). Screenshot: `r1f-u2-practice-place.png`. |
| M5 | C1-04 a wrong Yes / No tap in Practice shows nothing new | **The general fix:** new `ffSteps()` in `diagrams/practice.tsx` wraps the shared `geoSteps`. A step marked `choice: true` plays its show-it (from → to) once after a wrong tap. The same question stays, and the student answers again. **Every Practice Yes / No step uses it:** Unit 1 "Equal parts?", Unit 2 "Past 1?", Unit 3 "A whole number?", Unit 4 "Same or not?" and "Same point?", Unit 5 "Sam says…". A tapped "Show hint" with no wrong tap still shows the still hint frame. `GeoCheck.tsx` is not edited. No screenshot of the wrong tap (see §4). |
| M6 | C1-06 "Same bottom number" only copies printed numbers | **Practice** (`units/ComparingFractions.tsx` ~351–460): picture draws hide both fraction labels and the compare line (`sameBottomFrames(..., { hideFr })`). The student counts the blue parts in the first bar, then in the second bar, then picks the sign. **Words draws (30%):** the sign first, then "How many more sixths are in 4/6 than in 2/6?" (or "…in one than in the other?" when equal: answer 0). **Check Q1:** the labels are hidden, and it asks the first-bar and second-bar counts (`:62`). |
| M7 | C1-07 Tests repeat questions | New `units/testKit.ts`: `distinctTest()` keeps a used set per sitting and redraws a clash. The idea is copied from the Place Value lab's `distinct()`, not imported. `keyed()` / `pairKey()` give a sign question or a pair its own sorted key, so "1/3 ☐ 1/6" and "1/6 ☐ 1/3" clash. Yes / No slots are drawn once per sitting, half Yes. All 5 Unit Tests and the Module Test use it. 100,000 sittings each: see §4. |
| M8 | C1-08 Unit 3 Test "12/3 = ?" never practiced | "Count the wholes" (`units/FractionsEqualToWholeNumbers.tsx` `wholeMultipleProblem` ~413) is now about half no-picture "kd / d = ?" draws, k = 1 to 4. Step 1 is "How many fourths make 1 whole?". |
| M9 | C1-09 "8 fourths and 2 are the same point" dropped | **New Practice kind:** "Land on a whole number" (`wholeLineProblem` ~516, bucket `wholeline`, now required). Hop kd / d on a line, then "Which whole number do you land on?". The next step asks the next whole as a fraction. Frames come from `lineWholesFrames` (`diagrams/scenes3.tsx:189`). **Unit Test:** `landOnQuestion` (`units/FractionsEqualToWholeNumbersTest.tsx:94`). |
| M10 | C1-11 + E1-14 "Write a whole number as a fraction" prints the answer | **Picture draws:** "Here are some whole bars. Each bar is 1 whole." with no count, then "How many wholes?" from the picture. **Words draws:** they need the count, so they start straight at "3 = ? over 2" (E1-14). **Over-1 draws (no picture):** "5 = ? over 1", then "Cut each whole in half. 5 = ? over 2." (`writeWholeProblem` ~579). |
| M11 | E1-02 "top" / "bottom" for places on the screen (41 lines) | Units 4–5 captions, prompts, hints and Look heres now say "the first bar" / "the second bar", "the line in fourths" and "the first point" / "the second point". The changes are in `diagrams/scenes4.tsx`, `scenes5.tsx`, `units/EquivalentFractions*.tsx` and `units/ComparingFractions*.tsx`. A grep for "on top / top bar / bottom point / top line / bottom line" in student text finds none. |
| M12 | E1-03 Unit 1 Look here order | **Lead call:** `LOOK.write.say` (`units/WhatAFractionIs.tsx:32`) is now "Look here. Top number first: the blue parts. Then the bottom number: the equal parts." |
| M13 | E1-04 sign questions spoken "what number" | Every sign question is now "4/6 ☐ 2/6. Which sign goes in the box?": Check, Practice `signStep`, Test `signPick`. The box is "☐", which `mathSpeech.ts` reads as "blank", not "what number". See §6 for the box / blank wording. |
| M14 | E1-05 words-only draws mention a missing picture | Words draws in "Same bottom number" and "Same top number" use fraction names only: no "on top", "blue" or "picture". |
| M15 | E1-06 "whole number" never taught | Unit 3 Watch "4 fourths make 1 whole" gets one more step: "Whole numbers are 0, 1, 2, 3 and so on." It is spoken like every caption (`wholesFrames(..., { wholeWord })`, `diagrams/scenes3.tsx:132`; used at `units/FractionsEqualToWholeNumbers.tsx:36`). |

## 2. Minor and Polish

### Curriculum findings (C1)

- **C1-10:** "Parts of the same size" words draws: half are now the reverse. "Ana takes 6/8 of the paper strip. How many parts did she take?" Then "How many parts are left?" (`units/WhatAFractionIs.tsx` `nonunitProblem`).
- **C1-12:** Unit 4 Check Q1 step 2 is now Yes / No: "Is 1/2 the same amount as 4/8?" (`units/EquivalentFractions.tsx:97`), with a Look here.
- **C1-13:** "Same or not?" near misses: about 1 in 3 No draws come from the CROSS list (1/3 vs 2/4, 2/3 vs 3/4, 1/2 vs 2/3, 3/4 vs 5/6). That is in Practice (`:299`) and the Test.
- **C1-14 / C1-16:** Now you try pairs (`units/ComparingFractions.tsx:247`): 1/2 vs 1/8, 1/4 vs 1/8, 1/2 vs 1/6, then 2/3 vs 2/6. The first pair is no longer the Watch pair, and a top number above 1 is shown before Practice asks it.
- **C1-15:** In flipped draws the compare line follows the question's order (`sameTopFrames(..., { flip })`).
- **C1-17:** Check Q4 accepts 4 to 8. Typing 9 or more says "The bar has only 8 eighths. Type 8 or less." (`:230`).
- **C1-18:** The Unit 2 Watch "Make the marks" tab is now sixths: "Cut it in half. Then cut each space into 3." (`units/FractionsOnANumberLine.tsx:41`). The dead-end message says "You have 4 spaces. More cuts will not make 6. Tap Start over." plus how to make d (`marksWhy`, `diagrams/tools.tsx:88`).
- **C1-19:** Unit 2 Check Q3 uses eighths, so its Look here (sixths) does not play the same problem.
- **C1-20:** "A whole number?" No draws: about 1 in 3 are just under 1 (one bar, 1 or 2 parts white).
- **C1-21:** The "How many d-ths make 2 wholes?" step has its own picture of 2 wholes, counted on from the given d (`wholesFrames(..., { given })`, `units/FractionsEqualToWholeNumbers.tsx:347`).
- **C1-22:** "Show the fraction": the hint frame shows only the equal parts, with no blue (`nameFrames(..., { fill })`). Show me still fills the blue.
- **C1-23:** The Unit 1 Watch "Count the fourths" has one more step: a blue part moves to the end. "Move a blue part to the end. The blue parts are apart. It is still 3 fourths." (`diagrams/scenes1.tsx` `apart`). There is a new Look here spot `u1-apart`.
- **C1-24:** Unit 1 Check Q3 is now 2/8 blue, so the follow-up answer is 6 white, not 5.
- **C1-25:** Every Check step now has a Look here.
  - Unit 1: Q2 step 1, Q3 follow-up, Q4 step 3.
  - Unit 2: Q1 step 3, Q3 step 2, Q4 steps 2–3.
  - Unit 3: Q1 step 2, Q2 steps 2–3, Q3 step 2.
  - Unit 4: Q1 step 2, Q3 step 1, Q4 step 2.
  - Unit 5: Q1 step 2, Q2 steps 1 and 3, Q3 step 2.
  - New spots: `u1-apart`, `u2-write`, `u2-past1`, `u3-line`, `u4-eq`, `u4-hops`.
- **C1-26:** The Key Ideas state the method only:
  - **Unit 1:** "The bottom number counts the equal parts in 1 whole. The top number counts the parts we take."
  - **Unit 3:** "Each whole can be 1 part: put 1 on the bottom. Or cut…"
  - **Unit 4:** rewritten without the Check pair.
  - **Unit 2:** E1-31 text.
  - **Unit 5:** method only (round 0).
- **C1-27 (Polish, done):** Test pictures use plain fractions (`plain: true` on every Test frame builder). Colors stay in Explore, Check and Practice.
- **C1-28 (Polish, not done):** "Write the coarser equivalent" is not a one-line change. See §7.

### English findings (E1)

- **E1-08:** "This bar has equal parts. How many equal parts are there?", "This circle has equal parts. 1 part is blue.", "This bar has 6 equal parts.", "Mia cut a line from 0 to 1 into fourths.", "You cut each blue part into 3."
- **E1-09:** "What whole number is the same as 6/6?", "How many fourths from 0 to the middle mark?", "Cut each fourth in half. How many eighths make 1/4?"
- **E1-10:** Plurals at 1 are fixed:
  - "1 is blue / 3 are blue"
  - "1 more fourth makes…"
  - "1 space"
  - "1 part is white" (found by brute force)
  - "1 hop: top 1" (found by brute force, Unit 2 Show me)
- **E1-11:** Bare "the whole" now has its object:
  - Home: "Cut a bar into equal parts and name the fraction." (`MG6/MG6_FractionsFoundationsLab.tsx:95`)
  - Unit 1 goal: "Cut 1 whole bar into equal parts…"
  - "…make the whole circle"
  - "make the whole bar now"
- **E1-12:** "Each whole is 1 part. Count the parts: 3. 3 is 3 over 1."
- **E1-13:** "6 halves make 3 wholes. 3 = 6 halves too." The explain renders a stacked fraction.
- **E1-14:** See M10.
- **E1-15:** "No parts left over."
- **E1-16:** Hints say "Look straight down from the end of the blue part…" and the Look here says "Look straight down from the first point." The Watch captions keep "Draw a line down" (the line draws itself there).
- **E1-17:** "Each part is 1/6. How many parts make 4/6?" (Test), "Each blue part is 1/d. Write the fraction that is blue. Top number first.", and the wrap-ups "3 parts. Each part is 1/6. That makes 3/6."
- **E1-18 (lead call):** "garden" → "paper strip", "board" → "cracker". **Made these, tell me if wrong.**
- **E1-19:** `equivalentHint` names the thing ("this circle has 8 equal parts").
- **E1-20:** "The bottom number tells the spaces in 1 whole. Count them." / "…the equal parts. Count them."
- **E1-21:** Goal: "Compare two fractions of the same whole. Pick greater than, equal to or less than."
- **E1-22:** "Now you try. Lay one part on the other. Then pick the sign: 1/2 ☐ 1/8."
- **E1-23:** "Tap parts to shade them blue." Then Unit 1 says "blue" only. The Test says "Then shade the parts blue."
- **E1-24:** "There are some bars. Each bar is 1 whole, cut into thirds. All the parts are blue: 12/3."
- **E1-25:** Written: `_planning/Grade-3/FractionsFoundationsLab/vocabulary.md`, in the Place Value / Area lab format. It includes "whole number" and a "words never used" list.
- **Polish done (one-liners):**
  - **E1-26:** "How many equal spaces are there from 0 to 1?"
  - **E1-27:** "What does the 8 tell you?"
  - **E1-28:** "That counts the marks." / "9 counts the marks." / "2 counts the wholes."
  - **E1-29:** "not 3 sixths"
  - **E1-30:** "into 3"
  - **E1-31:** "Cut the line from 0 to 1 into equal spaces."
  - **E1-33:** "Two new fractions"
  - **E1-34:** "Yes! 4/6 is blue."
  - **E1-35:** "Then shade the parts blue."
  - **E1-36:** "Cut it in half. Cut each space in half. Then do it again."
  - **E1-37:** "The open side faces the greater fraction."
- **E1-32 (not done):** "Right. Sam is wrong." is not used. Every lab's praise starts with "Yes!" (the shared convention), and the wording after it already says what is true ("Yes! The parts are not equal."). Changing it is a cross-lab praise rule, so it is left to the lead.
- **Out-of-lane items from the English report, done too:**
  - **Test picture labels:** screen-reader labels no longer say the answer. "A bar in 6 equal parts, 4 blue" became "A bar in equal parts, some blue" (Unit 1 Test). Unit 3 Test labels were already changed in the C1-27 pass.
  - **Unit 1 Practice first hint:** "3 parts, each 1 fourth. That is 3 fourths." became "Each part is 1 fourth. The top number counts the parts Ben takes."

## 3. Extra fixes found by the brute force

- **Too many of one typed answer on the Tests:** some typed questions had one answer above 40%. Each pool was rebalanced so no answer is above about a third:
  - Unit 1 Q1 circle parts: 6 was 56%. The parts are now 4, 6 or 8.
  - Unit 4 "Cut each part again" and "hops": 2 was 41–47%. A fixed (n, d, k) list now gives answers 2, 3, 4, 6.
  - Unit 4 "How many parts now?": 6 or 8 was 46%. Now 4, 6, 8, a third each.
  - Unit 5 and Module "cover": 2 was 60–65%. Now 2, 3, 4.
  - Unit 3 "Land on": 1 was 47%. Now k = 1, 2, 3, a third each.
- **Unit 1 Test repeats:** a bar 2/4 and a circle 2/4 in one sitting now count as a repeat (key `write:n/d`).

## 4. Verification

- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` gives **0 errors** in the whole app, including the other MG6 labs at the time of the run.
- **ESLint** on the lab folder and the shell: **0 errors**, 62 warnings. They are all `react-refresh/only-export-components` plus one unused disable comment in the shell. These are the same kinds the builder had.
- **`npx vite build`:** passes (built in 32 s, into a scratch folder that is now deleted).
- **English check:** `node scripts/english-check.cjs --grade 3 <lab> <shell>`. 608 strings, 0% of task text over the limit (median 6 words).
  - Flags: 93 "whole" (kept by design: always "1 whole" or "whole bar"), 7 "left over" (kept), 2 "Same or not?" (fine), and 2 long button rows / Now-you-try screens.
  - The 9 "possible 1 plural" flags were each checked: none can be drawn with 1.
- **Brute force:** esbuild bundle in the scratchpad, run in Node.
  - **Practice:** 10,000 draws of every kind (21 kinds, all buckets), with 300 picture renders per kind at 5 help states. **0 render errors.**
  - **Slips:** 0 "undefined/NaN", 0 screen-position words, 0 unnamed bottom numbers, 0 slash fractions. After the two fixes above, 0 plural slips.
  - **Yes / No split:** Unit 1 50/50, Unit 2 50/50, Unit 3 52/48, Unit 4 51/49 and 50/50, Unit 5 50/50.
  - **"Try one like it":** `makeUnlike`, 2,000 tries per kind: **0 the same as the problem before**, in every kind.
  - **Sam (100,000 draws):**
    - Same-size wholes: 40.0%.
    - Sam right: 49.8%.
    - The picture cue is right in 49.9% of the different-size draws (69.9% overall, because same-size draws are always honest).
    - The bigger part is on the first bar 50.0% of the time.
    - Cover answers: 2 = 40%, 3 = 30%, 4 = 30%. No typed answer above 40%.
  - **Tests, 100,000 sittings each** (the key is my own, not `testKit`'s; a sign pair in the other order counts as a repeat):
    - **0 repeats** in all 5 Unit Tests and the Module Test.
    - Yes / No: exactly half Yes in every sitting (0 sittings off).
    - 0 render errors.
    - After the rebalance in §3, no typed Test question has one answer above 40%.
  - **No answer shown before it is asked:** every kind's first typed answer was checked against the story and prompt text. The ones that match by design are listed here:
    - Unit 3 "Count the wholes": the bottom number of 12/4 answers "How many fourths make 1 whole?". That is reading the bottom number.
    - "5 = ? over 1": that is the skill.
    - Unit 1 "Each part is 1/6", "How many equal parts make the whole?": that is 3.NF.1.
    - Unit 4 "Cut each half into 4 equal parts. How many eighths make 1/2?" = 4 when the top number is 1 (round 0 design).
    - "Write a whole number" words draws printed the count *and* asked a copyable step. That was found here and fixed (M10 above).
    - Pictures with an asked label: hidden (M2, M6).
- **Screenshots** (headless Edge, Vite on 9956, a temporary harness page, now deleted):
  - `r1f-u5-practice-sam-same.png` / `-1180x820`: same-size wholes.
  - `r1f-u5-practice-sam-different.png` / `-1366x768`: different-size wholes (a trick draw: 1/2 on the small bar).
  - `r1f-u4-practice-samepoint-before.png` / `-1180x820` and `-after.png`: Same point, label hidden, then shown.
  - `r1f-u4-nowtry-grayed.png` / `-1366x768`: 3/4, only "in half" can be tapped.
  - `r1f-u2-practice-place.png` / `-1366x768`: "Put 2/4 on the line. Tap its mark."
  - `r1f-u5-check-q1-v2.png` / `-v2-1180x820`: the retake of the builder's blank `b0-u5-check-q1.png` (kept). Both fraction labels are hidden while the student counts (M6).
  - `r1f-u5-check-q4-v2.png`, `r1f-u5-practice-sam-wrong-yesno(-v2).png`, `r1f-u1-practice-trap-wrong-yesno(-v2).png`: **these did not reach the target screen.** The scripted taps after the first answer did not register in headless Edge. The Check stays on Q1 step 2, and the Practice shots show the Yes / No step before the wrong tap. So **Check Q4 and the wrong-tap show-it have no screenshot.** The wrong-tap behaviour was checked in code only (`diagrams/practice.tsx`; `choice: true` on every Practice Yes / No step). These files are kept as asked. They should be retaken by hand or with Playwright (`r1c` style).
  - Earlier versions without `-v2` (`r1f-u5-check-q1.png`, `-1180x820`, `r1f-u5-check-q4.png`) were scrolled wrong. They are kept, not deleted, but are not evidence.

## 5. Lead calls applied

- **M3:** cuts stay inside 2, 3, 4, 6, 8. The others are grayed.
- **M12:** "Top number first. Then the bottom number." wording.
- **E1-18:** paper strip / cracker.
- **E1-25:** the vocabulary file.
- **C1-26:** Key Ideas give the method only.
- **C1-25:** every Check step has a Look here.
- **C1-10:** added.
- **b0 retake:** done.
- **C1-27:** done.
- **M1 interpretation (Claude's call):** "the picture cue is right 40–60% of the time" is read as within the different-size draws (49.9%). The same-size 40% are always honest, so the cue is right 69.9% overall. Reading it overall instead would mean same-size draws that lie, which can't happen.
- **M4 shape (Claude's call):** "place" is the second step of the existing "Make the marks" kind (bucket `partition-then-place`), not a new bucket. A student always makes the marks before placing. Unit 2 still has 4 required buckets.
- **M9 shape (Claude's call):** a new bucket `wholeline`, so Unit 3 now has 5 required buckets.

## 6. Notes and noticed-not-fixed

- **Box vs blank:** the sign prompt says "Which sign goes in the box?", but `mathSpeech.ts` reads "☐" as "blank" (the approved spoken form). So the voice says "4 sixths blank 2 sixths. Which sign goes in the box?". That is understandable, but it mixes two words. Saying "Which sign goes in the blank?" would match the voice. It was left as the merged list's text; **the lead can pick one.**
- **Practice answer spread (not Tests):** some Practice steps lean on one answer because the fraction set is small:
  - "Count the parts", blue count = 2: 39%.
  - "Name the point" hops = 2: 47%.
  - "A whole number?" "how many more" = 1: 59%.
  - The 40% rule in the merged list was for the Sam cover and the Tests, so these were not changed.
- **C1-28:** a "coarser equivalent" kind (6/8 = ?/4) is not asked anywhere. It needs a new Practice kind and Test item, so it waits for the lead.
- **Comment text:** a few code comments still say "bottom line" for the second number line (`units/EquivalentFractions.tsx:453`). They are not student text.

## 7. New rule ideas (lead handles them; no rule files edited)

- **R-FF1 (source: MG6 Fractions Foundations round 1, C1-04; all grades):** a Practice Yes / No step must teach on a wrong tap. The picture plays that step's show-it once (the same as the Check). Build it into the step-picture helper (here `ffSteps` with `choice: true`), so a lab can't forget it.
- **R-FF2 (source: MG6 FF round 1, C1-07; all grades):** Tests draw through a per-sitting "no repeats" helper. A pair in the other order is the same question, and a picture change alone does not make a new question (bar 2/4 = circle 2/4). Yes / No slots are fixed per sitting.
- **R-FF3 (source: MG6 FF round 1, C1-01 / C1-06; grades 2–5, any lab with labeled pictures):** a picture never shows a label for the number the current step asks. Hide it until the step is done.
- **R-FF4 (source: MG6 FF round 1, C1-02; grades 3–5 fraction labs):** a "cut again" or "make the marks" tool only offers moves that stay inside the lab's number set. Gray the others out, and say why on a dead end.
- **R-FF5 (source: MG6 FF round 1, brute force; all grades):** check every typed Test question for one answer above 40% (not just Practice), and rebalance the pool.

## 8. Changed files

- **Lab:**
  - `diagrams/ff.tsx`, `diagrams/tools.tsx`
  - `diagrams/scenes1.tsx` … `diagrams/scenes5.tsx`
  - `diagrams/practice.tsx` (new)
  - `units/testKit.ts` (new)
  - all five unit files and their five Tests
  - `units/ModuleTest.tsx`
- **Shell:** `MG6/MG6_FractionsFoundationsLab.tsx` (home line only).
- **Planning:** `_planning/Grade-3/FractionsFoundationsLab/vocabulary.md` (new), this file.
- **Not touched:**
  - Shared files, LAB_STATUS.md, glossaryData.ts, rule and agent files.
  - The other MG6 labs and their harness files.
  - Nothing is committed.

## 9. New student text (main lines)

- **Unit 1:**
  - "This bar has equal parts. How many equal parts are there?"
  - "Look here. Top number first: the blue parts. Then the bottom number: the equal parts."
  - "Move a blue part to the end. The blue parts are apart. It is still 3 fourths."
  - "Tap parts to shade them blue."
  - "Ana takes 6/8 of the paper strip. How many parts did Ana take?" / "How many parts are left?"
  - "Each part is 1/6. How many parts make 4/6?"
- **Unit 2:**
  - "Make fourths from 0 to 1." then "Put 2/4 on the line. Tap its mark."
  - "Where does 3/8 go? Tap the letter of its mark." (Check)
  - "You have 4 spaces. More cuts will not make 6. Tap Start over."
- **Unit 3:**
  - "Whole numbers are 0, 1, 2, 3 and so on."
  - "Hop 8/4 from 0. Which whole number do you land on?"
  - "12/4 = ?" (no picture)
  - "Here are some whole bars. Each bar is 1 whole."
- **Unit 4:**
  - "Is 1/2 the same amount as 4/8?"
  - "the first bar / the second bar", "the line in eighths"
  - "Cut each part in half / into 3" (grayed when it leaves 2–8)
- **Unit 5:**
  - "4/6 ☐ 2/6. Which sign goes in the box?"
  - "How many more sixths are in 4/6 than in 2/6?"
  - "Two bars, the same size. Sam says 1/8 is bigger than 1/2."
  - "The wholes are the same size. Compare the blue parts."
  - "The open side faces the greater fraction."
