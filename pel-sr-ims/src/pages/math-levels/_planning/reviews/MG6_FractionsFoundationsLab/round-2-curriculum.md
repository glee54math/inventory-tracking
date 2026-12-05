# MG6 Fractions Foundations: round 2, curriculum and design review (2026-12-05)

- **Lab:** MG6 Fractions Foundations (`MG6/MG6_FractionsFoundationsLab.tsx`, `MG6/FractionsFoundationsLab/`)
- **Round:** 2 (re-review after `round-1-fixes.md`)
- **Grade band I checked against:** 2nd–3rd (grade 3, 3.NF.1–3). Students work at 3rd-grade level, any age, see fractions as numbers for the first time, on an iPad, with read-aloud.
- **What I took as approved (not re-flagged):** `decisions-2026-12-05.md`, the lead calls in `round-1-merged.md`, and the fixer's own calls for M1 (picture cue counted within different-size wholes), M3 (gray out cuts), M4 (place is step 2 of "Make the marks") and M9 (new bucket `wholeline`). C1-28 stays deferred.
- **Evidence:**
  - Code (file:line; paths are under `MG6/FractionsFoundationsLab/` unless they say otherwise).
  - A brute-force script over every Practice kind (20,000 draws each) and every Test (5,000 sittings each). The script was in the scratchpad and is now deleted.
  - Playwright (headless Chromium) on Vite port 9954, at 820×1180 with touch on, through a temporary harness page. The harness is deleted and the server is stopped.
  - Screenshots are saved as `screenshots/r2c-*.png`. All are kept. `r2c-dbg.png` is a debugging shot.
- **The two shots the fixer could not take are now captured:**
  - Unit 5 Check Q4: `r2c-u5-check-q4-ask.png`, `-wrong1`, `-wrong2`, `-wrong2-show`, `-right`.
  - A Practice wrong Yes / No tap after its show-it plays, in four units:
    - Unit 1: `r2c-u1-practice-trap-wrong-after-show.png`
    - Unit 3: `r2c-u3-practice-whole-wrong-after-show.png`
    - Unit 4: `r2c-u4-practice-samepoint-wrong-after-show.png`
    - Unit 5: `r2c-u5-practice-sam-wrong-after-show.png`

## 0. Status of last round's fixes

| # | Finding | Status | Note |
|---|---|---|---|
| M1 | C1-05 / E1-01 "Sam says…" | **Fixed, with a new picture problem** | Brute force: same-size wholes in 40% of draws, Sam right 50%, cover answers 2 = 40%, 3 = 30%, 4 = 30%. Sam names the fractions. But the stretched bar draws badly when it stretches a lot (C2-06), and the cover step has no hint picture (C2-07). |
| M2 | C1-01 "Same point?" label | **Fixed** | `r2c-u4-check-q3-ask.png`: the line in sixths shows no 3 over 6 until the hops are counted (`r2c-u4-check-q3-step2.png`). The same holds in Practice and Test Q7 (`hideB`). |
| M3 | C1-02 Now you try twelfths, and a right answer crashes | **Fixed** | `tools.tsx:161-165`: only "in half" can be tapped for 3 fourths. `many()` / `one()` no longer throw (`ff.tsx:55-56`). |
| M4 | C1-03 place a fraction | **Fixed** | Practice step 2 (`FractionsOnANumberLine.tsx:474-495`), Check Q3 follow-up A–G (`:198-217`), Unit Test and Module Test `placeQuestion`. Walked it: wrong tap → hint ring, 2nd wrong → Show me hops to the mark (`r2c-u2-practice-place-wrong1.png`, `-showme.png`). Minor tap-size note in C2-10. |
| M5 | C1-04 Practice wrong Yes / No shows nothing | **Fixed** | `practice.tsx:31-32`. After a wrong tap the show-it plays (count → lay on → "does not fit", hops → line down → "misses"). The same question stays. Verified in Units 1, 3, 4 and 5. Small engine note in C2-11. |
| M6 | C1-06 "Same bottom number" copies printed numbers | **Fixed** | Labels hidden until the sign step, in Practice and Check Q1. Words draws ask "How many more" (0 in 34% of those draws, no answer above 40%). |
| M7 | C1-07 Test repeats | **Fixed** | 0 repeated prompts in 5,000 sittings of every Unit Test and the Module Test. No typed Test slot has one answer above 40%. |
| M8 | C1-08 bare "12 over 3 = ?" | **Fixed** | About half of the "Count the wholes" draws have no picture. k is 1 to 4. |
| M9 | C1-09 "8 fourths and 2 are the same point" | **Fixed, but caused a new problem** | The new "Land on a whole number" kind and Test item can be answered from the end of the line without hopping (**C2-01, Major**). |
| M10 | C1-11 / E1-14 "Write a whole number" copies | **Fixed** | No copyable count in picture or words draws. The "over 1" draws then ask "cut in half" (2w). |
| M11–M15 | English items | Not re-checked line by line (English lane) | Spot checks are fine: "the first bar / the second bar", "Which sign goes in the box?", "Whole numbers are 0, 1, 2, 3 and so on." |
| C1-10 | reverse "parts of size 1 over d" | Fixed | Its 2nd step has a spread problem (C2-03). |
| C1-12 | Unit 4 Check Q1 repeat | Fixed | Now Yes / No "Is 1 half the same amount as 4 eighths?" |
| C1-13 | near-miss cross pairs | **Fixed, with a new cue** | Cross pairs are always No (C2-05). |
| C1-14 / C1-16 | Now you try pairs | Fixed | |
| C1-15 | compare-line order | Fixed | `flip` in `sameTopFrames` / `sameWholeFrames`. |
| C1-17 | Check Q4 accept 4–8 | Fixed | 10 and up get the plain nudge (C2-14, Polish). |
| C1-18 | Make sixths | Fixed | The Watch tab makes sixths. A dead end says "Start over" and how. |
| C1-19 | Unit 2 Check Q3 Look here | Fixed | The word "eighths" still gives the 8 (C2-13, Polish). |
| C1-20 | just under 1 | Fixed | |
| C1-21 | 2 wholes picture | Fixed | |
| C1-22 | build hint shows blue | Fixed | |
| C1-23 | apart in the Watch | Fixed | |
| C1-24 | Unit 1 Check Q3 | Fixed | 2 eighths blue, white = 6. |
| C1-25 | Look here on every Check step | Fixed | Every `then` step in the 5 Checks has `look`. |
| C1-26 | Key Ideas give answers | Fixed | |
| C1-27 | plain Test fractions | Fixed | |

**Totals:** 26 Fix items checked. **23 Fixed**, **3 Fixed but caused a new problem** (M1, M9, C1-13). **0 Not fixed.** The English items M11–M15 were only spot-checked.

## 1. Verdict

**Ready after fixes.** Every round-1 Major is fixed, and the two missing screenshots now show the help working. Two new Majors are left, both in Unit 3:

- **C2-01:** the new number-line kind can be answered without hopping. The line always ends one whole past the answer.
- **C2-02:** the "= ?" step in "A whole number?" is asked under a picture that already says "2 wholes".

Several Practice steps still lean on one answer (48–58%) when the topic does not force it.

## 2. Top 5 changes

1. **C2-01:** Let the "Land on a whole number" line run 1 or 2 wholes past the answer, at random, in Practice and the Test. Then "the number before the end" stops working.
2. **C2-02:** In "A whole number?", ask "n over d = ?" on the counted picture, without the "1 whole / 2 wholes" words. Show those words only in the show-it.
3. **C2-03:** Spread the answers in four Practice steps. Draw from flat (top, bottom) pair lists, and draw k = 1–3 and "how many more" evenly.
4. **C2-04 + C2-05:** Remove the two layout tells:
   - The bar count in "A whole number?".
   - "Cross" pairs that are always No in "Same or not?". Add Yes cross pairs such as 1 half vs 3 sixths.
5. **C2-06 + C2-07:** Draw the stretched Sam bar cleanly, and show the stretched picture as the hint on the cover step.

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 What a Fraction Is | Strong | Strong | Strong | Strong | OK | Strong | OK: "2 blue" in 48%, "1 left" in 48% | OK |
| 2 Number Line | Strong (place added) | Strong | Strong | Strong | OK: labels crowd at eighths | Strong | OK: hops = 2 in 48% | OK: small tap marks |
| 3 Whole Numbers | Strong | Strong | OK | OK | **Weak:** the "2 wholes" label sits over "= ?" | Strong | **Weak:** the line end gives the answer; "1" in 58%; the bar count is a cue | OK |
| 4 Equivalent | Strong | Strong | Strong | Strong | Strong | Strong | OK: cross pairs are always No | OK |
| 5 Comparing | Strong | Strong | OK: Q4's Look here shows its own numbers | OK: no stretched hint | **Weak:** the stretched bar is distorted | Strong | Strong | OK |

## 4. All findings

### Unit 3 · Fractions Equal to Whole Numbers

**C2-01 · Major · "Land on a whole number": the end of the line gives the answer** (Layers 5 and 7; caused by M9)
- **Who it hurts:** the procedure-follower and the guesser, in Practice "Land on a whole number" (step 1) and in Unit 3 Test Q10.
- **Evidence:**
  - `diagrams/scenes3.tsx:189-193`: `lineWholesFrames(d, k)` always draws the line from 0 to `wn = k + 1`.
  - `units/FractionsEqualToWholeNumbers.tsx:516-544`: the step asks "Hop kd over d from 0. Which whole number do you land on?", and the answer is k.
  - `units/FractionsEqualToWholeNumbersTest.tsx:94-107`: the Test uses the same picture.
  - So the answer is always the last whole-number label minus 1. Screenshot `r2c-u3-practice-landon-ask.png`: "Hop 4 halves", the line runs 0, 1, 2, 3, and the answer is 2.
  - A student who never hops gets every one right, in Practice and on the Test. This is the only place where 3.NF.3c "the same point" is practiced and tested.
- **Fix:** draw `wn = k + pick([1, 2])` (keep `d * wn ≤ 16` so the marks stay readable; with d = 4 and k = 2 that allows wn = 3 or 4). Keep step 2 "How many d-ths from 0 to k + 1?" as is. Do the same in `landOnQuestion`. Re-run the spread check: the answer should equal the last label minus 1 in 40–60% of draws.

**C2-02 · Major · "A whole number?" (whole draws): the "= ?" step is asked under "1 whole / 2 wholes" labels** (Layers 5 and 7; review checklist "No answer before its step")
- **Who it hurts:** the procedure-follower, in Practice "A whole number?", in the half of the draws that are whole numbers.
- **Evidence:**
  - `units/FractionsEqualToWholeNumbers.tsx:713`: step 3's plan is `ask: f.at.wholes`.
  - The `wholes` frame (`diagrams/scenes3.tsx:110-120`) rings every full bar and writes "1 whole", "2 wholes" above them.
  - Step 3 asks "8 over 4 = ?" with the answer 2, right under the "2 wholes" label. See `r2c-u3-practice-whole-step3.png`.
  - Copying the last label gives a clean typed step, and that step is the 3.NF.3c part of the kind.
  - Smaller case of the same thing: Unit 3 Check Q1 step 3, "What whole number is the same as 6 over 6?", is asked on `q1.at.wholes` (`:130`), which says "1 whole".
- **Fix:** for whole draws, use `{ ask: f.at.count, hint: f.at.wholes, from: f.at.count, to: f.at.eq }`. Then the rings and "k wholes" come in as help after a miss. Do the same for Check Q1 step 3.

**C2-03 · Minor · Practice steps that lean on one answer when the topic does not force it** (Layer 7; review checklist "Answers spread out")

The brute force found these typed steps above 40% (20,000 draws each):

| Kind · step | Top answer | Why | Where |
|---|---|---|---|
| Unit 1 "Count the parts", how many blue | 2 in **48%** | d is picked first, then n from 2 to d − 1, so thirds always give 2 | `units/WhatAFractionIs.tsx:405-406` |
| Unit 1 "Parts of the same size" (reverse), how many left | 1 in **48%** | Same draw (d − n) | same lines |
| Unit 2 "Name the point", hops | 2 in **48%** | Same pattern | `units/FractionsOnANumberLine.tsx:387-388` |
| Unit 3 "A whole number?", last step | 1 in **58%** | Whole draws: k is 1 in 62% (k ∈ {1, 2}, and d = 6 forces 1). Not-whole draws: "how many more" is 1 in 55% (halves force 1; under-1 draws give 1 or 2) | `units/FractionsEqualToWholeNumbers.tsx:691-699` |

- Borderline but within the line: Unit 5 Sam cover = 2 (40.3%), Unit 4 "Cut each part again" parts = 6 / 8 (40%), and Unit 4 "Same or not?" count = 2 (39%).
- Also in Unit 4 "Cut each part again", the typed top number equals the number printed in the story ("into 3 / into 4 equal parts", when n = 1) in 40% of draws.
- **Fix:**
  - Unit 1 and Unit 2: draw (n, d) from one flat list of every pair with 2 ≤ n ≤ d − 1 and d ∈ {3, 4, 6, 8} (14 pairs). Then 2 is 29% and 1-left is 29%.
  - Unit 3 whole draws: k ∈ {1, 2, 3}, with d ∈ {2, 3, 4} when k = 3.
  - Unit 3 not-whole draws: draw "how many more" evenly from 1 to d − 1, then set r, with d from {3, 4, 6} (drop halves from the not-whole draws, or keep them rare).
  - Re-run the spread check.

**C2-04 · Minor · "A whole number?": the number of bars predicts Yes / No** (Layer 7; review checklist "no layout predicts a Yes / No answer")
- **Evidence:**
  - Practice: `units/FractionsEqualToWholeNumbers.tsx:693-698`.
  - Test: `units/FractionsEqualToWholeNumbersTest.tsx:75-83`.
  - Whole draws always show 2 bars (`Math.max(k, 2)`). Not-whole draws show 1 bar (under 1) or 3 bars (k = 2).
  - The rule "2 bars → Yes, 1 or 3 bars → No" is right in about **79%** of draws (worked out from the draw code).
- **Fix:** let whole draws show k bars or k + 1 bars (the last one empty), with k from 1 to 3. Let not-whole draws use k + 1 bars with k from 0 to 2. The bar count should then predict nothing (Yes in 40–60% for every count).

### Unit 5 · Comparing Fractions

**C2-06 · Minor · The stretched "small bar" draws a thick black end and a wide orange block** (Layer 5; caused by M1)
- **Evidence:**
  - `diagrams/scenes5.tsx:140-144` stretches the bar's parts, cuts and outline with `scale(k, 1)`. The strokes stretch too.
  - In trick draws `botW = 0.7·250·a / b`, so k is up to about 5.7 (1 half on a bar about 44 px wide).
  - Screenshots `r2c-u5-practice-sam-before.png` and `r2c-u5-check-q3.png`: the stretched 1 half bar has black slabs at both ends, and its cut is an orange block about 20 px wide. It reads as three parts (blue, orange, white).
  - This is the picture the student counts on ("how many eighths cover 1 half").
- **Fix:** after the stretch, swap in a bar drawn at full width (fade or `set` it in), or put `vector-effect: non-scaling-stroke` on the cut lines and the outline.

**C2-07 · Minor · Sam step 1 asks "on the same whole" while the picture still shows different wholes, and a miss shows nothing new** (Layer 4)
- **Evidence:** `units/ComparingFractions.tsx:556`. Step 1's plan has no `hint`, so after a wrong cover count the picture stays unstretched. The hint text says "Make the wholes the same size", but the student can't stretch anything. Only Show me stretches.
- **Fix:** add `hint: f.at.stretch` to step 1's plan. Showing the stretched picture after a miss is help in Practice, which is allowed.

**C2-08 · Minor · Check Q4: the show-it never shows a bigger fraction, and the Look here plays the question's own numbers** (Layers 3 and 4)
- **Evidence:**
  - `units/ComparingFractions.tsx:217-235`: "3 over 8 < ? over 8", with the picture `nameFrames(8, [0, 1, 2])`.
  - The show-it plays ask → blue, which only re-counts the 3 blue eighths (`r2c-u5-check-q4-wrong2-show.png`). Nothing shows 4 or more eighths.
  - Its Look here (`LOOK.bottom`) plays the Watch "Same bottom number": 3 over 8 vs 5 over 8, ending "3 eighths is less than 5 eighths" (`:31`). That is a copyable answer (5), and it goes against decision 13 (Check numbers kept off the Watch numbers).
- **Fix:**
  - Change Q4 to "2 over 6 < ? over 6" on a bar in sixths (accept 3–6).
  - Give it its own frames: shade 1 more part at a time ("3 sixths is more than 2 sixths").

### Unit 4 · Equivalent Fractions

**C2-05 · Minor · "Same or not?": cross pairs are always No** (Layer 7; caused by C1-13)
- **Evidence:**
  - Practice: `units/EquivalentFractions.tsx:299-333`. Test: `units/EquivalentFractionsTest.tsx:195-246`.
  - In every non-cross draw, the second bar's bottom number equals the first fraction's parts after the cut. In every cross draw (about 17% of draws), it doesn't, and the answer is always No.
  - So "a different bottom number after the cut → No" is right 100% of the time. That strengthens the misconception that fractions with different bottom numbers can't be equivalent.
- **Fix:** add Yes cross pairs where the first fraction is still cut in half:
  - 1 half vs 3 sixths (fourths vs sixths)
  - 2 fourths vs 3 sixths (eighths vs sixths)

  Draw cross pairs in about a third of both the Yes and the No draws.

### Unit 2 · Fractions on a Number Line

**C2-10 · Minor · The new place-a-fraction marks are small targets on an iPad** (Layer 8; caused by M4)
- **Evidence:** `diagrams/tools.tsx:221-241`. The SVG is 320 wide, so at eighths each tap zone is about 34 px wide. The whole line is a small strip on an 820-wide screen (`r2c-u2-practice-place-ask.png`).
- **Fix:** draw `TapMark` at `width: min(560px, 92vw)` (viewBox unchanged) so each eighth zone is about 60 px wide. Optionally grow the dot.

**C2-12 · Polish · Space numbers crowd the 0 and 1 labels at eighths** (Layer 5)
- **Evidence:** `diagrams/scenes2.tsx:25` puts the space numbers at y + 12. `ff.tsx:244` puts the whole labels at y + 16. At eighths they read "01 2 3 … 81" (`r2c-u2-practice-place-showme.png`).
- **Fix:** move the space numbers above the line, under the hop arcs, or move the whole labels down by about 14.

**C2-13 · Polish · Check Q3 step 1 "Make eighths … How many equal spaces?" still names the answer** (Layer 7; rest of C1-19)
- **Evidence:** `units/FractionsOnANumberLine.tsx:177`. "Eighths" gives the 8, and the student doesn't make anything in this step.
- **Fix:** "Cut the line in half 3 times. How many equal spaces?" Keep "eighths" for the praise.

### Unit 1 · What a Fraction Is

**C2-15 · Polish · In the "Equal parts?" show-it, the "1 fourth" label stays at the top while the dashed part moves down** (Layer 5)
- **Evidence:** `diagrams/scenes1.tsx:186` and `:199`. See `r2c-u1-practice-trap-wrong-after-show.png`.
- **Fix:** move `copyW` with the copy (translate it 78 px), or hide it when the copy lands.

### Whole lab

**C2-09 · Minor · The read-aloud toolbar can cover the Check or "Look here!" button at the bottom of the screen** (Layer 8)
- **Evidence:**
  - At 820×1180, Playwright's tap on Unit 2 Check Q1 "Check" was blocked: "tts-toolbar … intercepts pointer events".
  - In `r2c-u2-check-q3-place-wrong2-show.png`, the orange "Look here!" button sits under the toolbar.
  - A student can scroll, but the most important button after a 2nd miss is hidden.
- **Fix:** give the lab page bottom padding at least as tall as the toolbar (about 100 px) in `MG6_FractionsFoundationsLab_styles.css`. Or, if every lab with the toolbar has this, add it to the shared toolbar layout (check one other read-aloud lab first, e.g. MG5).

**C2-11 · Polish · After a wrong Yes / No tap in Practice, the wrong button still looks pressed and can be tapped, with no ✗** (Layers 4 and 8; shared engine)
- **Evidence:** in `r2c-u1-practice-trap-wrong-2s.png`, "Yes" has a black border, both buttons are enabled, and there is no ✗. The memory rule "Two-button wrong tap" says "✗ + show-it plays, answer again".
- **Note:** this is how the shared `StepProblem` draws choice steps (not this lab's code). The show-it part (M5) works.
- **Fix:** for the lead. Mark the wrong button with ✗ and disable it in the shared engine, for all labs.

**C2-14 · Polish · Check Q4: typing 10 or more gets the generic nudge** (Layer 4)
- **Evidence:** `units/ComparingFractions.tsx:230`. Only "9" has the "Type 8 or less" message.
- **Fix:** with C2-08's change, any value above the bottom number says "The bar has only 6 sixths."

**C2-16 · Polish · The Unit 5 Test has 1 typed answer out of 10** (Layer 7)
- **Evidence:** `units/ComparingFractionsTest.tsx:107-121`. Seven sign picks, two Yes / No and one cover count.
- **Note:** passing still needs 9 of 10, so guessing can't pass. But Practice's typed "How many more sixths?" is never tested.
- **Fix:** replace the last `sameDenomQuestion(false)` with a "How many more d-ths are in a over d than in b over d?" item.

## 5. Persona walkthrough highlights

- **The procedure-follower in Unit 3 "Land on a whole number"** sees a line that ends at 3 and types 2 without hopping. Every draw and the Test item work the same way (C2-01). In "A whole number?" the same student types the number in the last "k wholes" label for "8 over 4 = ?" (C2-02).
- **The guesser in Unit 1 "Equal parts?"** taps Yes. The bar now plays the lay-on: the dashed fourth slides down, and a red "does not fit" gap shows (`r2c-u1-practice-trap-wrong-after-show.png`). They tap No and get "Solved, with help" with "Try one like it". The round-1 dead end is gone.
- **The student with a gap in Unit 5 "Sam says…"** (trick draw, 1 half on a small bar) gets the cover count wrong. The picture doesn't change. On Show me, the stretched half shows thick black ends and an orange block, so "4 eighths cover 1 half" is harder to see than it should be (C2-06, C2-07).

## 6. What's working well

- **Every round-1 Major is fixed.**
  - The Yes / No show-it after a wrong tap works in every unit I tried.
  - Labels stay hidden while their count is asked.
  - Sam now names fractions, and same-size wholes are honest.
  - There are no Test repeats (0 in 5,000 sittings each).
  - Students now place fractions, and Show me hops to the mark (`r2c-u2-practice-place-showme.png`).
- **The new A–G lettered place step in the Check works as designed.** A wrong letter gets a named reason ("That counts 0 as a mark", "That is 4 eighths") and the letter is disabled. The Look here plays the Watch hop example.
- **Unit 5 Check Q4 accepts any right top number** (6 worked after two misses), and the right answer replays its show-it.
- **Test pictures are plain, and no typed Test slot has one answer above 40%.**

## 7. Rule gaps (proposed lines for `math-lab-builder.md`; I did not edit it)

1. **Number-line ends** (source: MG6 FF round 2, C2-01; grades 2–5, any number line):
   > "A number line's last label is never the answer plus one in every draw. Let the line run past the answer by a random amount, so 'the label before the end' is not a rule."
2. **Ask frames are brute-forced too** (source: MG6 FF round 2, C2-02; all grades):
   > "The brute force reads each step's ask picture (its labels and caption) and flags any whose text contains that step's typed answer. A label can show only on the hint, show-it or done frame."
3. **Practice spreads, not just Tests** (source: MG6 FF round 1–2; all grades): the checklist rule already covers this, but the fixer applied it only to Tests. Proposed addition:
   > "The 40% check runs on every Practice kind's typed steps, not only the Tests. Draw (top, bottom) from one flat pair list rather than bottom first, then top."
4. **Stretched pictures** (source: MG6 FF round 2, C2-06; all grades):
   > "A picture that stretches a shape (scale) redraws it at its new size, or uses non-scaling strokes. Outlines and cuts never get thicker as the shape grows."

## 8. What I could not check

- Real iPad touch on the new `TapMark` targets, and the iPad keyboard over the stacked boxes.
- Real speech. I ran with sound off, so I didn't log what is spoken.
- Every Look here button. I opened Unit 2 Q3's; the others were checked in code only.
- A full Test sitting in the browser. My scripted run of the Unit 3 Test stopped at a Yes / No slot. The Tests were checked by brute force (5,000 sittings) and by code.
- Real students.

**Housekeeping:**
- My harness files (`pel-sr-ims/ffr2c-harness.html`, `src/ffr2c-harness.tsx`) are deleted.
- The Vite server on 9954 is stopped.
- The scratch scripts were in the scratchpad.
- The other MG6 labs' harness files (`r2f-harness.*`, `aap-r2f-harness.*`) and ports were not touched.
- No lab or shared file was edited.
