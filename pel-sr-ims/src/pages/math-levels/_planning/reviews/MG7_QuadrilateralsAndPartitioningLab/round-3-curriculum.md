# MG7 Quadrilaterals & Equal Parts: curriculum review, round 3 (final re-review)

- **Lab:** MG7 Quadrilaterals & Equal Parts (code names "QuadrilateralsAndPartitioning"): `MG7/MG7_QuadrilateralsAndPartitioningLab.tsx`, `MG7/QuadrilateralsAndPartitioningLab/`
- **Round:** 3 (final). Re-review of round 2's fixes, then the changed parts, then a skim of the whole lab.
- **Date:** 2026-12-06
- **Band assessed:** 2nd–3rd (grade-3 level, any age). iPad, read-aloud on, iPad keyboard.
- **Inputs:** `round-2-merged.md`, `round-2-fixes.md`, my `round-2-curriculum.md`, `decisions-2026-12-06.md`, `screenshots/round-2/`, Mr. Lee's standing rules (MEMORY.md and its files).
- **How I checked:**
  - I rebuilt the problem makers into a scratch bundle and re-ran every earlier script on the current code: shape lists, 10,000 draws of each Practice group, 20,000 sittings of each Test (100,000 for the repeat checks).
  - **New script:** every Practice Show me's picture plan, for every step of every group (4,000 draws each). It records where the Show me starts, how many frames it plays, and any plan that is empty or a single still.
  - **Browser, motion ON (not reduced motion):** the real lab shell inside `StudentProvider`, guest progress, 820×1180, touch on, headless Edge. I took screenshots about 60 ms after each Show me, show-it or wrong tap, and again after 4 s. The harness (`pel-sr-ims/wfh-qp3/`, port 9741) is deleted and its server stopped.
  - Scripts, outputs and screenshots are in the session scratchpad: `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\675385a7-62b0-45a6-a6b3-93ac186f5331\scratchpad\qp\`. Scripts: `r3plans.cjs`, `r3ev.cjs`, `s3.mjs`, `s4.mjs`, `s5.mjs`. Outputs: `prac-r3.out`, `tests-r3.out`, `r1-r3.out`, `r2-r3.out`, `r2c-r3.out`, `s4.out`, `s4b.out`. Screenshots: `shots-r3\`.
- **Mr. Lee is away.** Items that need a decision are marked **Lead decides (Mr. Lee away)**.

---

## 0. Status of round 2's fixes

17 items were marked Fix. **16 Fixed, 0 Not fixed, 1 fixed but with a cost already known** (C2-03: the follow-up answer spread, now C3-02).

| ID | Status | Evidence |
|---|---|---|
| C2-01 + E2-33 "Every one?" Yes/No picture | **Fixed** | `r2-r3.out`: all 8 items pass. Each Yes picture fits (500/500 ✓), each No picture misses (500/500 ✗). No `why` line holds its follow-up's number. |
| C2-02 + E2-41 tint caption | **Fixed** | `r2c-r3.out`: "The orange part has / The orange parts have a different number of squares." No "fewer" or "not as many" anywhere. |
| C2-03 + E2-32 + C2-04 "must have 0" (lead's call) | **Fixed, known cost** | No follow-up asks for a 0 "must have", and no prompt prints its own answer. The cost: the follow-up answer is 4 in 87% of Practice draws and 87% of the Test "every" slots. See **C3-02**. |
| C2-05 slash fractions in captions | **Fixed** | `r2c-r3.out`: 0 slash captions; captions and work lines use `Frac`. In the browser, U3's Key Idea and Practice prompt show a stacked ¼ (`shots-r3\u3judge-showme2-60ms.png`). |
| C2-06 "Is it equal?" count hint | **Fixed** | 0 bad in 20,000 draws: the answer is never reached and no other part's count is shown. In the browser the hint numbers only the first row of blue ("1, 2") (`u3judge-showme2-60ms.png`). |
| C2-07 Test rings shape | **Fixed** | `screenshots/round-2/test-u1-q6-rings-820.png`: the shape is large, with its marks, above the empty rings. |
| C2-08 spreads | **Fixed, two drifts** | Every target in the fixer's table is met (`prac-r3.out`, `tests-r3.out`). U2 Test Q9 (Yes → 1 square corner, 42%) and Q10 ("a rhombus only", 44%) drifted. See **C3-04**. |
| C2-09 Test picture centered | **Fixed** | Lab stylesheet only. The Practice picture still sits left (C3-06, Polish). |
| C2-10 count-step hint (`cornersAll`) | **Fixed** | U1 and U2 count steps hint with `cornersAll` (`r3plans.cjs`). |
| E2-34, E2-35, E2-38 | **Fixed** | Checked in code: `scenes1.tsx:370`, `tools.tsx:100`, `DrawingNonExamples.tsx:27`, `scenes3.tsx:363`. |
| E2-36, E2-37, E2-39, E2-40, E2-42, E2-43 | **Fixed** | Checked in code (`sqText`; "The whole rectangle has 9 squares."; the "Both? Or none?" hint; "Does each part have the same number?"; "Make … parts like the blue one"; the Unit 2 goal). The wording itself is the English checker's to judge. |

**Shared code:** the fixer changed none, so no other lab needs a check.

## 0b. Do Show me's start before the action? (the MG7 Division round 3 check)

**Answer: yes. This lab does not have Division's problem.** I counted every picture plan in the unit files:

| | Count |
|---|---|
| Picture plans (Practice `geoSteps` / Check `geoPic`) | 48 |
| Check show-its (`showPicture`) | 9 |
| **Total** | **57** |
| Start at the step's own ask frame | 55 |
| Start at the frame just before the action (the step's hint frame) | 2 (U3 "Cut it" fraction step; U3 "Equal parts?" count step) |
| **Start ON the action frame** | **0** |
| One-frame stills | 2 (U2 look-alike "What is it?"; U2 "Find the one" pick). See C3-05. |
| **Plans that run backwards (an empty Show me)** | **1: it crashes the lab. See C3-01.** |

**Browser, motion ON** (screenshot at about 60 ms, then at 4 s):

- **U1 "Rectangle or not", Show me on "How many square corners?"** At 60 ms: "Step 1 of 4, Look at the shape.", the bare shape. The checker is laid later. (`shots-r3\u1rect-showme2-60ms.png`)
- **U1 Check Q1, wrong tap "No".** At 60 ms the show-it is at "Step 1 of 2, Look at the shape.". By 5 s it is at Step 2 of 2. (`u1check1-wrong-60ms.png`)
- **U1 Practice, wrong Yes tap.** At 60 ms the shape is bare. By 4 s the checker has been laid, ✓ on one corner and ✗ on the other. The change is seen happening. (`u1rect-tapYes-60ms.png`, `-4000ms.png`)
- **U3 "Equal parts?", Show me on the count step.** It starts at the hint frame ("Count the blue squares, row by row. Keep counting.", first row numbered 1, 2), Step 1 of 2, then counts on. (`u3judge-showme2-60ms.png`)

Not checked one by one: the right-answer replays. They use the same `GeoShow` from the ask frame, so they behave like the wrong-tap show-its.

---

## 1. Verdict

**Ready after one fix.**

- **The one fix:** one Show me in Unit 2 crashes the whole lab to a white page (C3-01). It is a one-line change.
- **The other open item:** Mr. Lee should know about the "Every one?" follow-ups. Their answer is 4 in 87% of draws, so a guesser who types 4 nearly always passes them (C3-02). I recommend a fix, but it is the lead's call.
- **Round 2's fixes:** all landed.
- **The Division check:** every Show me in this lab starts on the "before" picture, so the action plays.

## 2. Top 5 changes

1. **C3-01 (Blocker):** in the U2 "Turned or look-alike" group, the "What is it?" Show me on a rhombus has an empty picture plan. Tapping Show me turns the whole page white.
2. **C3-02 (Major, lead decides):** spread out the "Every one?" follow-up answers. My recommendation: the Yes items ask "How many rings is it inside?" (3 / 3 / 2 / 2). The No items keep the deciding fact (4 / 4 / 4 / 2).
3. **C3-04 (Minor):** U2 Test Q9: draw the 1- or 2-square-corner count first. U2 Test Q10: draw its answer evenly from the ones Q8 left.
4. **C3-03 (Minor):** the U1 Test can ask "How many square corners must a rectangle have?" twice in one sitting (3.4% of sittings).
5. **C3-05 / C3-06 (Polish):** the two still Show me's, and the Practice picture sitting left.

## 3. Scorecard (changed parts weighed most)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 What Makes a Quadrilateral | Strong | Strong | Strong | Strong | Strong | Strong | **Weak**: "Every one?" follow-up is 4 in 87% (C3-02) | OK |
| 2 Draw One That Is None of the 3 Kinds | Strong | OK | Strong | **Weak**: a Show me crashes the lab (C3-01) | Strong | Strong | OK (Q9 / Q10 drift, C3-04) | OK |
| 3 Equal Areas and Unit Fractions | Strong | OK | Strong | Strong | Strong | Strong | Strong | OK |

## 4. All findings

### Unit 2

**C3-01 · Blocker · Layer 4 · Fix**
- **Problem:** in "Turned or look-alike" → "None of the 3 kinds?" (`stillKindProblem`), when the shape is a rhombus the "What is it?" Show me crashes the lab. The page goes white and the student loses the lab.
- **Why it happens:**
  - The step's plan is `{ ask: f.at.corners, from: f.at.corners, to: f.at.strip }` (`DrawingNonExamples.tsx:453`).
  - For a rhombus the order is `["strip", "corners"]` (`:442`), so the strip frame comes before the corners frame.
  - `from` is then after `to`, the frame slice is empty, and `StepFramePlayer` reads `frames[0].pieces` of nothing.
  - The app has no error boundary (none in `src/`), so the whole page goes.
- **How often:** 18% of "None of the 3 kinds?" draws (all the rhombus No draws). About 9% of "Turned or look-alike" problems, and Mixed draws them too. It happens only when the student opens Show me on the 3rd step, after 2 wrong picks: exactly the stuck student.
- **Evidence:**
  - `r3plans.cjs`: "U2 stillKind s2 … empty=718 / 4000".
  - Browser: rhombus draw, No → 0 → "a square" → "a rectangle only" → Show me. White page (`shots-r3\u2-rhombus-name-showme-80ms.png`). Page error: `TypeError: Cannot read properties of undefined (reading 'pieces')` (`s4b.out`).
- **Who it hurts:** the student with a gap who thinks a rhombus is "a square". They miss twice, tap Show me, and the lab vanishes. Their only next move is to ask the teacher.
- **Fix:** start at the first check's result and play to the second:
  - `const first = rh ? f.at.strip : f.at.corners; const second = rh ? f.at.corners : f.at.strip;`
  - the step-3 plan becomes `{ ask: first, from: first, to: second }`.
  - Then add a check to the fixer's brute force: every plan in every group has `from <= to` (see §7).

**C3-04 · Minor · Layer 7 (spreads) · Fix** (round 2's two drifts)
- **U2 Test Q9** ("… says it is none of the 3 kinds", the rhombus slot):
  - **Problem:** the Yes follow-up is 1 square corner in 42% of sittings, which is 84% of its Yes draws. Five of the six shapes in its Yes pool (`some`, `DrawingNonExamplesTest.tsx:57`) have 1 square corner. A student who learns the slot types 1.
  - **Fix:** draw the count first, 1 or 2 half each. Add the 2-square-corner look-alikes that the gallery already uses (`LOOKALIKE[0]`, `LOOKALIKE[4]`) to the 2-corner choices.
- **U2 Test Q10** ("What is it?", slanted):
  - **Problem:** "a rhombus only" is 44%. When Q8 took "a rectangle only", Q10 is free to be any of its 3 answers, and the redraw-on-collision loop (`:206`) favors the rhombus pool.
  - **Fix:** in `nameGridQuestion`, pick the answer first from the answers not in `taken` (evenly), then draw a shape of that answer.
- Q10 is a 3-way pick, not a typed answer, so it is only a soft miss.

**C3-05 · Polish · Layer 5 · Fix (small)**
- **Problem:** two Show me's are a single still frame:
  - the look-alike "What is it?" plays corners → corners (`DrawingNonExamples.tsx:498`)
  - "Find the one" (the pick) shows the "Not these 3 kinds" picture only (`:556`)
- They are not wrong. The name is a conclusion, and the Show me's words carry it. But nothing moves.
- **Fix:** look-alike name step: `from: f.at.ask, to: f.at.corners`, so the checker is laid again as the name is said. Leave "Find the one" as it is.

### Unit 1

**C3-02 · Major · Layer 7 (mastery) · Lead decides (Mr. Lee away)**
- **Problem:** after round 2's lead call, every "Every one?" follow-up is a positive count of the deciding fact. Every such fact in 3.G.1 is a 4, so:
  - **Practice:** the follow-up is 4 in 87% of draws (first follow-up 87%, second 85%). The first follow-up's fact line prints "4" before the second follow-up in 72% of draws.
  - **U1 Test:** the "every" slots Q7 and Q8 are 4 in 87–88% (`r3fu.cjs`). The Module Test slot Q3 is the same.
  - **A pure guesser** (taps Yes or No, types 4) gets a clean "Every one?" solve about (0.5 × 0.87)² ≈ 19% of the time. With spread-out follow-ups it would be about 4%. The bucket's stars are earnable by guessing.
  - **The follow-up checks recall of "4", not the idea.** "How many square corners must a rectangle have?" after "Is every rhombus a rectangle? No" asks nothing about why a rhombus fails.
- **Is it a real answer-spread problem?** Yes:
  - The checklist line "no typed answer above ~40% of draws" exists for exactly this, and 87% is far past it.
  - Mr. Lee's own rule for Yes/No follow-ups (MG6) is that the follow-up checks the reason.
  - But it is not a math error, and the Yes/No itself is still 50/50. So it is Major, not a Blocker.
- **Evidence:** `prac-r3.out` (U1 every: s1 "4:87%", s3 "4:85%", leak 72%); `tests-r3.out` (U1 Q7 / Q8, Module Q3).
- **Options:**
  - **(A, recommended) Yes items ask how many rings the shape is inside; No items keep the deciding fact.**
    - The Yes follow-ups:
      - square → rectangle: "How many rings is a square inside?" → 3
      - square → rhombus: "How many rings is a square inside?" → 3. Practice already never pairs two items with the same follow-up (`everyProblem` `draw`), and the Test fix in C3-03 does the same.
      - rectangle → quadrilateral: "How many rings is a long rectangle inside?" → 2
      - rhombus → quadrilateral: "How many rings is a rhombus inside? It is not a square." → 2
    - The No items stay 4 / 4 / 4 / 2.
    - **Spread over draws:** 2 at about 37%, 4 at about 37%, 3 at about 25%. Nothing is above 40%, and "4" no longer passes Yes items.
    - **Why this one:** it checks the 3.G.1 core: a shape belongs to several kinds, and the square sits in the Quadrilaterals, Rectangles and Rhombuses rings. It needs no picture on the Test (the "every" slots stay no-picture). It is never a 0 "must have", so the lead's round 2 call holds.
    - **What it adds (rule: new question kinds are taught):**
      - a last Watch step on "A square is both": "A square is inside 3 rings: Quadrilaterals, Rectangles, Rhombuses."
      - the follow-up's picture and Show me: `ringPlaceFrames(look)` to its place, then the rings it sits in lit one by one ("1, 2, 3 rings").
      - a Look-here pointing at that step.
    - A common trap is forgetting the big Quadrilaterals ring (a square → 2). Add `diagnose: v === 2 && answer === 3 → "Count the big Quadrilaterals ring too."`
  - **(B) Counterexample counts for the No items, with a picture.**
    - "How many square corners does this rhombus have?" (0); "… this quadrilateral …" (0 / 1 / 2 from lopsided, oneCorner, rightTrap); "How many sides of this rectangle are long?" (2).
    - Yes items stay 4, so 4 is still about 50%.
    - The Test slots would need a picture.
  - **(C) Keep it.** The follow-up is a fact check, and the Yes/No is the real decision. Note the guess rate on the Module Test pass for Mr. Lee.

**C3-03 · Minor · Layer 7 (Tests never repeat) · Fix**
- **Problem:** the U1 Test's two "every" slots (Q7, Q8) can draw "Is every rhombus a rectangle?" and "Is every quadrilateral a rectangle?". Both then ask the same follow-up: "How many square corners must a rectangle have?" = 4. This happens in **3.41% of 100,000 sittings** (`r3ev.cjs`). Practice already guards against it (`e.follow !== not?.follow`); the Test does not.
- **Fix:** pass `s.taken` to `everyQuestion` (as U2's naming slots do) and skip an item whose follow-up was already asked. If C3-02 Option A is taken, the same guard covers the two "How many rings is a square inside?" items.

### Whole lab

**C3-06 · Polish · Layer 8 · Fix (lab stylesheet only)**
- **Problem:** the Practice picture sits at the left of its wide dashed box at 820 (`shots-r3\probe-u1rect-ask.png`). C2-09 centered only the Test.
- **Fix:** `.qp-lab .problem-visual { justify-items: center; }` in `MG7_QuadrilateralsAndPartitioningLab_styles.css`, if the step-player controls still lay out well. Otherwise leave it.

## 5. Persona walkthrough highlights

- **The student with a gap ("a rhombus is a square"), U2 "None of the 3 kinds?".**
  - Taps No (right), types 0 (right), then picks "a square", then "a rectangle only".
  - Opens Show me to learn the name, and the lab goes white (C3-01).
  - This is the one spot in the lab where a stuck student has no next move.
- **The guesser, U1 "Every one?".**
  - Taps Yes every time and types 4 for every follow-up. About 1 in 5 problems is a clean solve.
  - In the Test, "4" is right for 87% of the "every" follow-ups (C3-02).
- **The first-timer, U1 "Rectangle or not", motion on.**
  - A wrong Yes shows the corner checker being laid: a ✓ on the square corner, a ✗ on the slanted one.
  - Show me then starts again from the bare shape and lays the checker corner by corner.
  - The help plays as an action, not a finished picture.

## 6. What's working well

- **Show me's play the action.** 55 of 57 plans start at the step's ask frame, and the other 2 start at the frame just before the action. The step player's "first frame drawn finished" behavior (Division's problem) does no harm here.
- **Round 2's Yes/No pictures are right.**
  - Every Yes picture fits and every No picture misses.
  - The `why` lines never state their follow-up's count.
  - The hint frames point without counting.
- **The Tests never repeat** (0% repeated questions in all four Tests) and never throw. Every Yes/No slot is 49–51% Yes.
- **Stacked fractions everywhere** (captions, work lines, Key Idea, prompts).

## 7. Rule gaps (proposed for `math-lab-builder.md`; tag: source MG7 Quadrilaterals round 3)

1. **(all labs on the step player)** "Every picture plan has `from ≤ to` for every draw. When a step's frames come in a different order on some draws (a check that decides first), compute `from` and `to` from that draw's order. The brute force renders every step's Show me (`visual(k, { step: k, showMe: true })`) for thousands of draws and fails on an empty or backwards slice." (C3-01; an empty Show me crashes the lab, and the app has no error boundary.)
2. **(grades 2–5, shape categories)** "A follow-up tied to a category fact must still spread its answers (no typed answer above 40%). When every deciding fact has the same number, ask about membership (how many rings or kinds a shape is in) or about the pictured counterexample." (C3-02)
3. **(note for the lead, not a builder rule)** The app has no React error boundary. One bad picture plan whites out the whole student portal. A shared error boundary around each lab (showing "Something went wrong. Tap to go back.") would turn a future Blocker like C3-01 into a Minor.

## 8. What I could not check

- Real iPad touch and speech; real students. Speech was logged by the harness stub, not heard.
- **Right-answer replays (`PlayShowOnRight`):** not walked one by one. They use the same `GeoShow` and the same `from` as the wrong-tap show-its.
- **Sizes:** only 820×1180 was walked in the browser this round. The fixer's round-2 shots cover 1180×820.
- **English wording** is left to the English checker.

---

**Counts (new this round):** Blocker 1 (C3-01) · Major 1 (C3-02, lead decides) · Minor 2 (C3-03, C3-04) · Polish 2 (C3-05, C3-06).
**Round 2 fixes:** 16 Fixed · 0 Not fixed · 1 fixed with a known cost that is now C3-02 (C2-03). C2-08's two drifts are C3-04.
**Show me starts (Division check):** 57 plans: 55 at the ask frame, 2 at the frame just before the action, 0 on the action frame, 2 one-frame stills, 1 backwards (C3-01).
