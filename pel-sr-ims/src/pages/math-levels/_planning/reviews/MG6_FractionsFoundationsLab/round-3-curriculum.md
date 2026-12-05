# MG6 Fractions Foundations: round 3 (last round), curriculum and design review (2026-12-05)

- **Lab:** MG6 Fractions Foundations (`MG6/MG6_FractionsFoundationsLab.tsx`, `MG6/FractionsFoundationsLab/`)
- **Round:** 3, re-review after `round-2-fixes.md` (the last planned round).
- **Grade band I checked against:** 2nd–3rd (grade 3, 3.NF.1–3). Students work at 3rd-grade level, any age, see fractions as numbers for the first time, on an iPad, with read-aloud.
- **What I took as approved (not re-flagged):** `decisions-2026-12-05.md`, the lead calls in `round-1-merged.md` and `round-2-merged.md`, and the fixer's own round-2 calls: weighted bottom numbers in Units 1–2, dropping 1 half vs 4 eighths, Sam cover "2" at about 40% and "Cut each part again" at about 40%. C2-11 (shared Yes / No button look) stays with the lead.
- **Evidence:**
  - Code (file:line; paths are under `MG6/FractionsFoundationsLab/` unless they say otherwise).
  - A brute-force script over every Practice kind (20,000 draws each) and every Unit Test and the Module Test (3,000 sittings each). It ran in the scratchpad and is deleted.
  - Playwright (headless Chromium) on Vite port 9954, through a temporary harness page (the lab inside `StudentProvider`, no student). Mostly 820×1180 with touch on; the tap-mark and toolbar checks also at 1180×820. The harness is deleted and the server is stopped.
  - The real shared reader (`buildChunks`) run on 97 prompt blocks from Units 3 and 5 (Check and Practice).
  - Screenshots: `screenshots/r3c-*.png`, all kept.
- **Walked fully:** Unit 3 and Unit 5 (Watch, Check with wrong answers at every step, Practice help ladder, Test). **Spot-checked:** Units 1, 2 and 4 (Check passed, one Practice kind each) and the Module Test (all 25 questions).

## 0. Status of last round's fixes

| ID | Finding | Status | Evidence |
|---|---|---|---|
| C2-01 (Major) | "Land on a whole number": the line end gave the answer | **Fixed** | `diagrams/scenes3.tsx:221-224`: for every allowed (d, k) both ends k + 1 and k + 2 fit in 16 marks, so the end is 1 or 2 past the answer at 50 / 50. Practice "Hop 6 halves", line to 4 (`r3c-u3-landon-ask.png`); Unit 3 Test "Hop 6 halves", line to 5 (`r3c-u3-test-q09.png`). |
| C2-02 (Major) | "= ?" asked under the "k wholes" labels | **Fixed, with a small new problem** | Practice "8/4 = ?" asks on the counted bars with no labels (`r3c-u3-whole-whole-s3-ask.png`); the rings come only after a miss (`-s3-wrong1`). Check Q1 step 3 asks on the plain count (`r3c-u3-check-q1s3-ask-4s.png`). **But** the right-answer replay of the step before it ends on "1 whole" and "6 sixths fill 1 whole bar" (C3-03). |
| E2-39 (Major) | "more parts" said one way | Fixed (spot check) | `units/ComparingFractions.tsx:117, 376, 593`; heard in the Check walk. |
| E2-40 | "box" → "blank" | Fixed | Every sign question says "Which sign goes in the blank?" (Check, Practice, Test, Module Test walks). |
| C2-03 | Practice answer spreads | **Fixed** | My brute force: no typed Practice step above 40.0%. Highest: "Same top number" cover 2 = 40.0%, "Cut each part again" 8 = 40.0%, "Same or not?" 4 = 39.7%, "Name the point" hops 2 = 39.3%, "Sam says…" 2 = 39.4%, "A whole number?" last step 1 = 35.8%. |
| C2-04 | Bar count predicted Yes / No | **Fixed** | `diagrams/scenes3.tsx:238-252`: whole and not-whole draws now give 1 / 2 / 3 bars with the same chances (1/3, 1/6, 1/2), so each bar count is Yes 50% of the time. Practice Yes / No is 50.1 / 49.9. |
| C2-05 | Cross pairs always No | **Fixed** | 2 fourths vs 3 sixths drawn and walked (`r3c-u4-same-crossyes-*.png`). Small teaching gap noted as C3-07 (Polish). |
| C2-06 | Stretched Sam bar drawn badly | **Fixed** | Thin outline, one thin cut, no orange block (`r3c-u5-sam-diff-wrong1.png`, `r3c-u5-sam-diff2-showme.png`). |
| C2-07 | Sam cover step had no hint picture | **Fixed** | After a miss the bars are stretched onto the same whole (`r3c-u5-sam-diff-wrong1.png`). Show me still states the count in words only (C3-04, not caused by the fix). |
| C2-08 + C2-14 | Unit 5 Check Q4 | **Fixed** | "2/6 < ?/6". The show-it shades 3 sixths, then 4 (`r3c-u5-check-q4-show.png`). Look here plays the Watch's 3 eighths vs 5 eighths (different numbers). "9" says "The bar has only 6 sixths. Type 6 or less." 5 is accepted and praised. |
| C2-09 | Toolbar over the Check / Look here buttons | **Fixed** | At the page bottom the last button is at 871 px, toolbar top 1112 px (820×1180); 507 vs 752 (1180×820). "Look here!" is clear of the toolbar (`r3c-u3-check-q1-wrong2.png`). |
| C2-10 | Tap marks at least 44 px | **Partly fixed** | 820×1180: 60 × 105 px per eighth. **1180×820 (iPad landscape): 30 × 53 px** (C3-01). |
| E2-41 to E2-47 | English Minors | Fixed (spot check) | Seen in the walks (Watch "Same whole?" caption, Unit 3 Key Idea, "No. The last bar is not full.", "Make the marks, then place it"). English lane owns the line-by-line check. |
| Out of lane: Test labels | Test picture labels gave answers | Fixed | Labels are generic ("Bars in fourths, some parts blue", "A number line from 0 to 5 in halves"). |
| Out of lane: k = 1 empty bar | | Fixed | `scenes3.tsx:241`. |
| Out of lane: Sam step 1 hint | | Fixed | "Make the wholes the same size. Lay fourths on 1 half. Count them." |
| C2-12, C2-13, C2-15 | Polish | Fixed | `scenes2.tsx:28` (space numbers at y + 38); `FractionsOnANumberLine.tsx:177`; `scenes1.tsx:198-200`. |
| C2-16 | Unit 5 Test had 1 typed answer | Fixed | Test Q10 is the typed "How many more d-ths…" (`ComparingFractionsTest.tsx:108-121`). |
| §6 "what number" | Reader said "…blue what number" | Fixed | 97 Unit 3 and Unit 5 prompt blocks through the real reader: no "what number" anywhere except the approved "= ?" form. The lead's shared fix also works on its own: "How many parts are **blue**?" now reads as a question. |

**Totals:** of the round-2 Fix items, **all are Fixed except C2-10 (Partly fixed)**. **1 fix caused a small new problem** (C2-02 → C3-03). **0 Not fixed.**

## 1. Verdict

**Ready for students after a few small fixes.** No Blocker or Major is left. Both round-2 Majors are truly fixed: the number line no longer gives its answer away, and "8 fourths = ?" is asked on a plain picture. What is left are four Minors. The biggest one is that the place-a-fraction marks are only 30 px wide on an iPad held sideways.

## 2. Top 5 changes

1. **C3-01:** Move the "tap its mark" line into the big picture box (it sits empty during that step), so the marks are about 60 px wide on an iPad held either way.
2. **C3-04:** Make the Sam "Show me" count the small parts under 1 big part on the stretched bars, like "Same top number" does.
3. **C3-03:** In Unit 3 Check Q1, end step 2's show-it before the "1 whole" ring, and stop the first-miss message from saying "1 bar".
4. **C3-05:** Show the number line before Unit 3 Check Q2 asks "Are 8 fourths and 2 at the same point on the line?".
5. **C3-06:** "Which whole number is under the dot?" → "Which whole number do you land on?" (the dot is still at 0).

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 What a Fraction Is | Strong | Strong | Strong | Strong | Strong | Strong | Strong | OK |
| 2 Number Line | Strong | Strong | Strong | Strong | OK: empty picture box during "place it" | Strong | Strong | **Weak:** 30 px marks in landscape |
| 3 Whole Numbers | Strong | Strong | OK: Q2 asks about a line not shown | Strong | OK: a replay shows "1 whole" before it is asked | Strong | Strong | OK |
| 4 Equivalent | Strong | Strong | OK: cross Yes not shown in the Watch | Strong | Strong | Strong | Strong | OK |
| 5 Comparing | Strong | Strong | Strong | OK: Sam Show me doesn't count | Strong | Strong | Strong | OK |

## 4. All findings

### Unit 2 · Fractions on a Number Line

**C3-01 · Minor · Place-a-fraction marks are 30 px wide on an iPad held sideways** (Layer 8; rest of C2-10)
- **Who it hurts:** every student on a landscape iPad, in Practice "Make the marks, then place it" step 2 ("Put 4/8 on the line. Tap its mark."). The same `TapMark` is used by the Unit 2 Test and the Module Test place question.
- **Evidence:**
  - `diagrams/tools.tsx:222`: `width: min(560px, 92vw)` with `maxWidth: "100%"`. The tool sits inside the step card. In landscape that card is the narrow right column, so `maxWidth: 100%` shrinks the line.
  - Measured tap zones for eighths: **60 × 105 px at 820×1180**, **30 × 53 px at 1180×820**.
  - Screenshots: `r3c-u2-place-eighths-820x1180.png`, `r3c-u2-place-eighths-1180x820.png`. In landscape the big picture box on the left is an empty dashed strip while the line is squeezed on the right.
- **Fix:** draw the tap line as the step's picture (in the picture box), not inside the step card, so it gets the wide column. Or give the step card's tool `min-width: 440px` and let the card grow. Then re-measure at 820×1180, 1180×820 and 1366×768: each eighth at least 44 px wide.

**C3-02 · Polish · The picture box is an empty dashed strip during "Make the marks, then place it"** (Layer 8)
- **Evidence:** `r3c-u2-place-eighths-820x1180.png` (empty strip above the story) and the landscape shot.
- **Fix:** solved by C3-01 (put the tap line there). Otherwise hide the empty box.

### Unit 3 · Fractions Equal to Whole Numbers

**C3-03 · Minor · Check Q1: the answer to step 3 is shown and said just before step 3 asks it** (Layers 3 and 7; review checklist "No answer before its step"; caused by C2-02 + the approved right-answer replay)
- **Who it hurts:** the procedure-follower, in Unit 3 Check Q1.
- **Evidence:**
  - Step 2 ("Write the blue part as a fraction") has the show-it `count → wholes` (`units/FractionsEqualToWholeNumbers.tsx:111`). A right answer replays it (decision 8). The replay ends with the violet ring, the "1 whole" label and the line "6 sixths fill 1 whole bar. No parts are left over." (`r3c-u3-check-q1s3-ask.png`, taken as step 3 opened).
  - Step 3 then asks "What whole number is the same as 6/6?" (answer 1). Its own picture is now plain (`r3c-u3-check-q1s3-ask-4s.png`), but the student just saw and heard "1 whole".
  - Same step, first miss: typing 6 gets "6 parts, but they fill only 1 bar." (`:133`). That is the answer after one try, in a Check.
- **Fix:**
  - Step 2: `{ ask: q1.at.count, from: q1.at.ask, to: q1.at.count }` (replay the count of 6 parts, which is what 6/6 needs), so the "1 whole" ring first appears as step 3's hint.
  - Step 3 `why[6]`: "6 counts the parts. How many whole bars are blue?"

**C3-05 · Minor · Check Q2 step 3 asks about "the line", but no line is on screen** (Layers 3 and 5; review checklist "A step's picture is about that step")
- **Who it hurts:** the first-timer, in Unit 3 Check Q2: "Are 8/4 and 2 at the same point on the line?"
- **Evidence:** `units/FractionsEqualToWholeNumbers.tsx:186`: `ask: q2.at.wholes`. In `wholesFrames` the line only appears in the `line` frame, after the hops (`diagrams/scenes3.tsx:122-127`). Screenshot `r3c-u3-check-q2s3-ask2.png`: two bars, Yes / No, no line. The line only shows up in the show-it after a wrong tap (`r3c-u3-check-q2s3-wrongtap.png`). It is a two-button step, so a student can guess.
- **Fix:** in `wholesFrames` with `line`, add a frame after `showLine` and before the hops (the empty line, dot at 0), name it `lineAsk`, and use `{ ask: q2.at.lineAsk, from: q2.at.lineAsk, to: q2.at.eq }` for this step.

**C3-06 · Polish · "Which whole number is under the dot?" while the dot is still at 0** (Layer 4)
- **Evidence:** Practice "Land on a whole number" step 1, typing kd (6): "That counts the hops. Which whole number is under the dot?" (`units/FractionsEqualToWholeNumbers.tsx:547`). The picture has not hopped, so the dot is at 0 (`r3c-u3-landon-wrong1.png`). A literal student types 0.
- **Fix:** "That counts the hops. Which whole number do you land on?"

### Unit 4 · Equivalent Fractions

**C3-07 · Polish · The new cross Yes pairs are not shown anywhere before they are asked** (Layer 3; review checklist "New question kinds are taught"; from C2-05)
- **Evidence:**
  - `units/EquivalentFractions.tsx:313-330`: "2 fourths vs 3 sixths" and "1 half vs 3 sixths" are now Yes.
  - The Watch shows a Yes across lines in eighths and fourths (3/4 = 6/8) and a No across different cuts (1 third vs 2 fourths). It never shows a Yes across two cuts that aren't "cut again" pairs.
  - Step 1 asks "Cut each fourth in half. How many eighths make 2/4?" (4). That count can't be compared with sixths, so it doesn't help with step 2. The ends test does, and the show-it after a wrong tap draws it well (`r3c-u4-same-crossyes-wrongtap.png`).
- **Fix (optional):** add one line to the "Not the same" Watch caption chain or a 2nd Watch pair: "2 fourths and 3 sixths: the ends match. Same amount." Or, for cross draws, make step 1 "Draw a line down from the end of 2 fourths. How many sixths are under it?" (answer 3 on Yes draws; still varied on No draws).

### Unit 5 · Comparing Fractions

**C3-04 · Minor · "Sam says…" Show me for the cover count only says the number** (Layer 4)
- **Who it hurts:** the student with a gap, in Practice "Sam says…" step 1 ("On the same whole, how many eighths cover 1 half?") and, through the picture, Check Q3.
- **Evidence:**
  - `diagrams/scenes5.tsx:121-160`: `sameWholeFrames` has only `ask → stretch → sign`. Nothing marks the end of 1 big part or counts the small parts under it.
  - Show me plays ask → stretch and says "4 eighths cover 1 half." (`r3c-u5-sam-diff2-showme.png`). It gives the answer without showing where the 4 come from.
  - "Same top number" already has the right picture: a violet line down from the end of 1 part and the small parts numbered 1, 2, … (`sameTopFrames`, `scenes5.tsx:87-96`).
- **Fix:** after `stretch`, add a `cover` frame in `sameWholeFrames`: the violet line down from the end of 1 a-th (in whichever bar holds the a-ths), and the b-ths under it numbered 1 to b ÷ a. Use `{ ask: f.at.ask, hint: f.at.stretch, from: f.at.ask, to: f.at.cover }` for step 1, and start step 2 and the sign step from `cover`.

## 5. Persona walkthrough highlights

- **The procedure-follower in Unit 3 "Land on a whole number"** used to type "last label minus 1". Now the line runs to 4 for 6 halves in Practice and to 5 in the Test, so that rule fails half the time. Wrong (6), wrong (4), Show me hops 1 to 6 and lands on 3 (`r3c-u3-landon-showme.png`). Then step 2, then "Try one like it". Mastery here is now real.
- **The same student in Unit 3 Check Q1** types 6/6, hears the replay "6 sixths fill 1 whole bar", then gets "What whole number is the same as 6/6?" right with no thinking (C3-03). Small, and only in this one Check question.
- **The student with a gap in "Sam says…"** (1 eighth on a small bar vs 1 half) types 8. The stretched bars appear as the hint (good, C2-07). On the 2nd miss, Show me says "4 eighths cover 1 half" but doesn't count them under the half (C3-04). They finish, and "New problem" stays locked until "Try one like it" is done (the retry lock works).

## 6. What's working well

- **Every round-2 Major is fixed and checked in the browser.** No Practice or Test answer leans past 40% unless forced. 0 repeats in 3,000 sittings of every Unit Test and the Module Test. Every Practice Yes / No is 49.5–50.5%.
- **The Unit 5 Check Q4 rebuild is good teaching:** "2/6 < ?/6" accepts 3–6, explains 2 ("equal, not greater"), 9 ("only 6 sixths") and 1 ("less"), and the show-it shades one more part at a time.
- **The stretched Sam bar is now clean,** and the hint picture appears after a miss.
- **The Check help ladder works as the rules say:** nudge → "Look here!" (2nd miss) → show-it (3rd miss), and two-button wrong taps mark ✗ and play the show-it (`r3c-u3-check-q2s3-wrongtap.png`, `r3c-u5-check-q3-wrongtap.png`).
- **The voice is clean.** The lead's shared reader fix and the lab's `QM` both read "…blue?" as a question.
- **The toolbar no longer hides buttons at the page bottom.**

## 7. Rule gaps (proposed lines for `math-lab-builder.md`; I did not edit it)

1. **Replays count as "said before"** (source: MG6 FF round 3, C3-03; all labs that replay a show-it on a right answer):
   > "A right answer's replayed show-it is printed and said right before the next step. Brute-force each step's from → to frames (labels and captions) against the next step's answer, the same as hints."
2. **Tap targets at every iPad size** (source: MG6 FF round 3, C3-01; all grades):
   > "Measure every tap target at 820×1180, 1180×820 and 1366×768. A tap tool goes in the picture box, not inside a step card, so landscape doesn't shrink it below 44 px."
3. **Ask about what is on screen** (source: MG6 FF round 3, C3-05; all grades):
   > "A question that names part of the picture ('on the line', 'the second bar') shows that part in its ask frame. Don't let the part appear only in the show-it."

## 8. What I could not check

- Real iPad touch and the iPad number keyboard over the stacked boxes; real speech (the reader was run on the page text, sound was off).
- A "Sam says…" draw with same-size wholes in the browser (two different-size draws came up; same-size was checked in code and in round 2).
- The 1366×768 tap-mark width (likely the same as 1180×820, since both use the two-column layout).
- Real students.

**Housekeeping:** the harness (`pel-sr-ims/ffr3c-harness.html`, `src/ffr3c-harness.tsx`) is deleted, Vite on 9954 is stopped, debug shots are deleted, and scratch scripts stayed in the scratchpad. No lab, shared or rule file was edited.
