# MG7 Quadrilaterals & Equal Parts: curriculum review, round 2 (re-review)

- **Lab:** MG7 Quadrilaterals & Equal Parts (display name; code names still "QuadrilateralsAndPartitioning"): `MG7/MG7_QuadrilateralsAndPartitioningLab.tsx`, `MG7/QuadrilateralsAndPartitioningLab/`
- **Round:** 2 (re-review of round 1's fixes, plus a check of the changed parts)
- **Date:** 2026-12-06
- **Band assessed:** 2nd–3rd (grade-3 level, any age). iPad, read-aloud on, iPad keyboard.
- **Inputs:** `round-1-merged.md`, `round-1-fixes.md`, my `round-1-curriculum.md`, `decisions-2026-12-06.md`, the fixer's screenshots in `screenshots/round-1/`.
- **How I checked:**
  - I rebuilt the lab's problem makers into a scratch bundle and re-ran my round-1 scripts on the current code:
    - every dot-grid shape list
    - 10,000 draws of every Practice group (answer spreads, answers printed before their step)
    - 20,000 sittings of each Unit Test and the Module Test (repeats, slot spreads)
  - I read every file the fixer changed, plus the shared `UnitTest.tsx` change (part 1 locks).
  - I looked at the fixer's screenshots.
  - **I did not drive the lab in a browser myself this round** (see section 8).
- Mr. Lee is away. Items that need a decision are marked **Lead decides (Mr. Lee away)**.

---

## 0. Status of round 1's fixes

47 items were marked Fix. **41 Fixed, 2 only partly fixed, 4 fixed but caused a new problem.**

| ID | Status | Notes |
|---|---|---|
| C1-01 square corner at a dent (Blocker) | **Fixed** | The dart has 0 square corners. All 7 grid lists match their kind (0 bad). Lopsided shapes have 0 square corners in 100% of draws, and `rightTrap` always has 2. |
| E1-03 "2 long sides" wording (Blocker) | **Fixed** | Its follow-up prints its own answer: see C2-04. |
| C1-02 + E1-01 explain says the decision only | **Fixed** | No Yes/No explain prints its follow-up's number (brute force: 0 real leaks; the regex hits were "All 4 sides", "3 kinds", "1/2"). |
| C1-03 show-it after a right answer ends before the count | **Fixed, new problem** | The decide frames work. The Unit 3 "tint" decide frame says something false: see C2-02. |
| C1-05 hint frames | **Fixed, new problem** | Every Practice picture step has a hint frame. Two of them print or hide too much: see C2-06 and C2-09. |
| C1-04 + E1-02 same story for Yes and No | **Fixed** | "Look at the corners." for both answers. |
| C1-06 near-equal "No" cuts | **Fixed** | 40% one-off stairs. The story word no longer predicts the answer (each about 50/50). Watch "Not thirds" shows the 9-and-7. |
| C1-07 stair splits a part | **Fixed** | `offByOneStair`: 0 split parts in 80,000 draws. Sizes always differ by 2. |
| C1-08 + E1-06 no "best name" | **Fixed** | "What is it?" with "only" choices in Practice and the Tests. |
| C1-09 + E1-08 rings on the Test | **Fixed** | The rings show (`test-u1-rings-*.png`). The shape waiting above them is tiny: see C2-07. |
| C1-10 spreads (Unit 1) | **Fixed** | The rings are now 4 / 0 / 2 = 44 / 34 / 22%. |
| C1-10b spreads (Unit 2) | **Partly** | "Find the one" follow-up: 0 is still 45%. See C2-08. |
| C1-10c spreads (Unit 3) | **Partly** | "Is it equal?" is fixed (2 is 32%). "Name the part" n = 2 is 44%, and U3 Test Q8 1/2 is 50%. See C2-08. |
| C1-11 U1 Test Q1 / Q10 | **Fixed** | Q1 is 3 / 5 / 6. Q10 is 4 / 5. |
| C1-11b U2 Test slots | **Fixed** | 0% repeated prompt and answer. |
| C1-11c U3 Test slots | **Fixed** | Small and tall wholes are split. 0% repeats. |
| C1-12 practiced sizes | **Fixed** | Work back uses parts of 2–5 squares, with no picture 50% of the time. Hexagon is in Practice (6 sides 14%). |
| C1-13 + E1-07 "Every one?" | **Fixed, new problem** | The 2 questions are independent (Yes/Yes, Yes/No, No/Yes, No/No about 25% each). No counterexample is named. But the help picture contradicts the answer (C2-01), and "must have 0" teaches a wrong idea (C2-03). |
| C1-14 U2 Check Q4 stuck drawing | **Fixed** | The pointer comes after 2 kinds drawn; the "Move one corner dot" play comes after 3. |
| C1-15 ring reason | **Fixed** | "Check its corners. Not all 4 are square." |
| E1-04, E1-05, E1-09–E1-25, E1-27–E1-29, E1-31 | **Fixed** | Spot-checked in code. The wording itself is the English checker's to judge. |
| E1-26 "unit fraction" | **Fixed, new problem** | The caption shows "1/4" as slash text: see C2-05. |
| E1-30 display title | **Fixed** | In the shell. The lead's line in `levelSubsections.ts:162` is still to do. |
| C1-17 half-drawn cut | **Fixed** | `tools.tsx:521` |
| R0-1 strip ✓ off the stage | **Fixed** | `stills-1180.png` |

**Shared Test engine change (part 1 locks once its follow-up shows, `UnitTest.tsx:92-99, 174-202`): it has landed and works for this lab.**
- Every two-part question here is a Yes/No followed by a typed count. Tapping Yes or No submits at once, then the follow-up shows with "Your answer: Yes/No" above it. "← Previous question" opens the follow-up, never part 1.
- 0 errors in 80,000 sittings.
- None of this lab's follow-up prompts prints part 1's answer, so the lock removes no giveaway here.
- Its only effect here: a mis-tapped Yes/No can no longer be taken back, and counting in the follow-up ("5 sides") can't be used to fix part 1. That fits a Test. It is not a finding, just a note for the lead, since the engine change is all-labs.

**"1/2" as slash text and the left-sitting Test picture: which is harness-only?**
- **Test and Practice prompts:** harness-only. `UnitTest` and `StepProblem` run prompts through `MathText`, and the shell wraps the lab in `<StackedFractions>` (shell lines 430/514).
- **Watch and show-it captions:** **real.** `StepFramePlayer.tsx:384` prints `{fr.cap}` raw, and `MathText` doesn't look inside components (`MathText.tsx` notes). So "Each part is 1/4 of the area." shows "1/4" with a slash in the real lab (C2-05).
- **Test picture sitting left:** likely real. `.lab-base .problem-visual` is a grid with no centering (`lab-base.css:710`), and the Test is one wide column. The picture also sits left at 820 (`test-u1-rings-820.png`). See C2-09 (Polish). I could not confirm this in the real shell.

## 1. Verdict

**Ready after fixes.** Round 1's Blocker (the dent counted as a square corner) and its giveaways are gone. The Tests now never repeat and don't leak.

**The biggest remaining problem is in Unit 1 "Every one?", the 3.G.1 heart of the lab:**
- The help picture for "Is every square a rhombus?" shows a rhombus with a ✗ on its corner.
- The follow-up then says a rhombus "must have 0 square corners", right after the student agreed a square is a rhombus.

## 2. Top 5 changes

1. **Give each "Every one?" Yes/No its own picture (C2-01).** Show a shape of the first kind tested for the second kind's must-have. Example: a square with the side strip fitting all 4 sides for "Is every square a rhombus?".
2. **Replace "must have 0 square corners" (C2-03)** with wording that doesn't say rhombuses or quadrilaterals have none.
3. **Fix the false tint caption (C2-02):** "An orange part does not have as many squares" is said about the bigger part.
4. **Stack the fractions in the Watch and show-it captions (C2-05).**
5. **Stop the "Is it equal?" count hint from printing the answer on Yes draws (C2-06).**

## 3. Scorecard (changed parts weighed most)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 What Makes a Quadrilateral | Strong | OK | OK | **Weak**: "Every one?" help picture contradicts the answer (C2-01) | OK | **Weak**: "must have 0 square corners" (C2-03) | Strong | OK (tiny rings shape, C2-07) |
| 2 Draw One That Is None of the 3 Kinds | Strong | OK | Strong | OK (count hint stops at the first miss, C2-10) | Strong | Strong | OK (gallery 0 at 45%) | OK |
| 3 Equal Areas and Unit Fractions | Strong | OK | Strong | OK (hint prints the answer on Yes, C2-06) | **Weak**: slash fractions in captions (C2-05) | **Weak**: false tint caption (C2-02) | Strong | OK |

## 4. All findings

### Unit 1

**C2-01 · Major · Layer 4/5 · Fix**
- **Problem:** in Practice "Every one?", each question's help picture (hint frame, wrong-tap show-it, Show me) is the picture made for its *follow-up*. That is the shape `look` with the decide frame of `order`. For 6 of the 8 questions the picture argues against the right answer or doesn't show the reason:
  - "Is every square a rhombus?" (Yes): a rhombus with the corner checker ✗ on its first corner.
  - "Is every rhombus a quadrilateral?" (Yes): a lopsided shape with ✗.
  - "Is every rhombus a rectangle?" (No): a rectangle with ✓ on every corner, while the voice says "Not every rhombus has what a rectangle must have."
  - "Is every rhombus a square?" (No): a square, all ✓.
  - "Is every rectangle a quadrilateral?" / "a square?": a rectangle with its sides lit, which shows nothing about the question.
- **Who it hurts:** the student with a gap who taps No for "Is every square a rhombus?". The show-it then plays a ✗ on a corner, which confirms their wrong idea while the words say the opposite.
- **Evidence:** `AttributesOfQuadrilaterals.tsx:634-643` (EVERY `look` / `order` belong to the follow-up), `:657-669` (both steps use `pics[i]`, `to: f.at[decide(x)]`). Every decide frame comes from `scenes1.tsx:82-117`.
- **Fix:** add per-question picture fields for the Yes/No (`qLook`, `qOrder`): a shape of kind `a`, checked with the must-have of `b`.
  - square→rectangle: a square with checker ✓✓✓✓
  - square→rhombus: a square with strip ✓✓✓✓
  - rectangle→quadrilateral: a rectangle with sides lit
  - rhombus→quadrilateral: a rhombus with sides lit
  - rhombus→rectangle: a rhombus with checker ✗
  - rhombus→square: a rhombus with checker ✗
  - quadrilateral→rectangle: a lopsided shape with checker ✗
  - rectangle→square: a long rectangle with strip ✗
  
  Keep the current picture for the follow-up. Re-check that no Yes/No picture contradicts its answer.

**C2-03 · Major · Layer 6 · Lead decides (Mr. Lee away)**
- **Problem:** "How many square corners must a rhombus have?" → 0, and "…must a quadrilateral have?" → 0.
  - A grade-3 student reads "must have 0" as "has none".
  - It comes right after "Is every square a rhombus? Yes", and a square is a rhombus with 4 square corners.
  - It teaches the very misconception 3.G.1 targets: that a rhombus or quadrilateral can't have square corners.
  - The explain line is better ("It needs 0 square corners"), but the prompt is what is asked.
- **Where:** Practice "Every one?" (50% of draws include one); U1 Test Q7/Q8 and Module Q3 ("Yes → 0" is 30% of a slot).
- **Evidence:** `AttributesOfQuadrilaterals.tsx:635, 637, 640`. The Test uses the same `EVERY` list (`tq.cjs` output: "Is every quadrilateral a rectangle? → How many square corners must a quadrilateral have? = 0").
- **Options:**
  - **(A, recommended)** "How many square corners does a shape need to be a rhombus?" (0). Keep the explain "It needs 0 square corners. It can have some."
  - (B) Swap these follow-ups for "How many same-length sides must a rhombus have?" (4) and "How many sides must a quadrilateral have?" (4). 4 then becomes about 60% of follow-ups; add a 2-answer item to balance it.

**C2-04 · Minor · Layer 7 · Fix**
- **Problem:** "A long rectangle has 2 long sides. How many short sides does it have?" is always 2, and 2 is printed in the prompt.
- **Where:** 25% of "Every one?" follow-ups, and the U1 Test / Module pool (it came in with E1-03).
- **Evidence:** `AttributesOfQuadrilaterals.tsx:636, 641`; `prac.cjs`: "s1 own prompt 25%".
- **Fix:** "How many sides of a long rectangle are short?" (2), with no number in the prompt. Or point it at the picture: "This rectangle is long. How many of its sides are long?"

**C2-07 · Minor · Layer 5/8 · Fix**
- **Problem:** on the Test rings question (U1 Q6, Module Q5) the only picture of the shape to judge is the small one waiting above the rings, about 40 px. Its tick marks cross it like an ✗ (`test-u1-rings-820.png`).
- **Who it hurts:** a student can't check its sides or corners, and there is no help on a Test.
- **Fix:** on the Test, draw the waiting shape at least 2× larger, or show the shape alone beside the rings. Scale the ticks and corner marks to the shape's size (the fixer noted this too).

### Unit 2

**C2-10 · Minor · Layer 4 · Fix**
- **Problem:** the hint frame for the count steps ("How many square corners does it have?") is `cornersDo`, which stops the checker at the first corner that doesn't fit.
  - For the look-alike trapezoid, the hint shows 1 checker with ✗ (`stills-1180.png`, "Hint/decide: corners (look-alike)").
  - The hint text says "Check every corner. Count where it fits."
  - So for a 1- or 2-square-corner shape, the picture never shows the corners still to check.
- **Evidence:** `DrawingNonExamples.tsx:451, 496`; `AttributesOfQuadrilaterals.tsx:459, 510`; `scenes1.tsx:30-34, 82`.
- **Fix:** keep `cornersDo` for the Yes/No. For the count step's hint, add a frame with the checker on every corner showing ✓/✗ but no number in the caption ("Count the ✓."). This is strong help, which is allowed in Practice.

**C2-08 · Minor · Layer 7 (spreads) · Fix** (finishes C1-10b / C1-10c)
- **Problem:** some answers are still above about 40% of draws:
  - "Find the one" follow-up: 0 is 45%
  - Rings Practice step 1: 4 is 44%
  - "Name the part": 2 and 1/2 are 44%
  - U3 Test Q8: 1/2 is 50%
  - U1 Test Q6 / Module Q5: "Quadrilaterals ring only" is 50%
  - U2 Test Q3: Yes is 61%; U1 Q2–Q4: Yes 60%
  - U2 Test Q8 and Q10 each have only 2 possible right answers (Q8: rectangle only / none; Q10: rhombus only / square), so a student who learns the slot can rule out half the choices.
- **Fix:**
  - Add 1-square-corner shapes to the gallery's odd pool.
  - Weight n = 3 / 4 / 6 up in "Name the part" and in Test Q8.
  - Give the Test rings slot fewer "Quadrilaterals ring only" draws.
  - Bring the Test Yes rates to 50%.
  - Let Q8 sometimes be an upright square and Q10 sometimes a turned look-alike.

### Unit 3

**C2-02 · Major · Layer 6 · Fix**
- **Problem:** the "tint" decide frame says "Count each part. An orange part does not have as many squares." for every uneven whole. The orange parts are the ones whose size differs from blue, so they are often *bigger*:
  - **Check Q2 always:** blue 2, orange 6. This frame is the show-it, played after a wrong tap and replayed after a right one.
  - **About half of Practice "Is it equal?" No draws:** C1-10c lets blue be either part of a one-off stair, or a small strip.
- **Who it hurts:** this is a false statement in the teaching picture, and it nudges toward "the different one is the small one".
- **Evidence:** `scenes3.tsx:93-97`; `PartitioningEqualAreas.tsx:58, 68, 120`; `stills-1180.png`, "U3 decide: tint (2,2,2,6)".
- **Fix:** "Count each part. An orange part has a different number of squares." Check the show-it texts that end there too: `showText` at `PartitioningEqualAreas.tsx:125` is fine.

**C2-05 · Major · Layer 2/5 (standing rule: every fraction is stacked) · Fix**
- **Problem:** Watch and show-it captions print fractions as slash text in the real lab:
  - "Each part is 1/{n} of the area." (`scenes3.tsx:123`, Practice "Name the part" / "Cut it" Show me too)
  - "This blue part is 1/{n} of a shape." (`:159`)
  - "1 part of 4 equal parts is 1/4 of the area." and work line "1/4 = 1 fourth" (`:219, 221`)
  - The new E1-26 line "1/4 is a unit fraction…" (`:226`)
  - "Each part is 1/2 of the area." (`:276`)
  - The tab label "Work back from 1/4" (`PartitioningEqualAreas.tsx:41`, LOOK label `:27`) depends on where those labels render.
- **Why it's real:** captions render raw (`shared/anim/StepFramePlayer.tsx:384`), and `<StackedFractions>` only reaches text that goes through `MathText`. The stacked "1/4" in the screenshots is the picture label (`OneOver`), not the caption.
- **Fix:**
  - Write the caption fractions with `<StackedNumber n={1} d={n} />` (exported from `shared/components/MathText.tsx`), or wrap each caption in `<MathText>`.
  - Check the tab and Look-here labels in the real shell.
  - Confirm with a screenshot of Watch "Cut into 4 equal parts", last step.

**C2-06 · Minor · Layer 4/5 · Fix**
- **Problem:** in "Is it equal?", the count step ("How many squares are in the blue part?") uses the `others` frame as its hint: every other part's count. That prints the answer whenever another part is the same size as blue:
  - every Yes draw (50%)
  - uneven strips where a second part matches blue (e.g. 2, 2, 2, 6 in `stills-1180.png`, "U3 hint: others")
- **Why it matters:** after one wrong try the answer can be copied. Self-learning allows strong hints, but not a finished, copyable answer.
- **Evidence:** `PartitioningEqualAreas.tsx:549`; `scenes3.tsx:98-102`.
- **Fix:** in the hint, show the counts only of parts whose size differs from blue. Or number the first row of blue squares ("1, 2, …") and let the student finish.

### Shared / layout

**C2-09 · Polish · Layer 8 · Fix (verify in the real shell first)**
- **Problem:** the Test picture sits at the left of a wide dashed box at 1180 and 820 (`test-u3-judge-1180.png`, `test-u1-rings-820.png`).
- **Evidence:** `.lab-base .problem-visual` is `display: grid` with no centering (`lab-base.css:710`).
- **Fix:** add `.qp-lab .test-question .problem-visual { justify-items: center; }` to the lab's stylesheet. Not `lab-base.css`: other labs' Tests would move.

## 5. Persona walkthrough highlights

- **The student with a gap ("a square is not a rhombus"), Unit 1 "Every one?"**
  - Taps No on "Is every square a rhombus?".
  - The show-it plays a rhombus with a red ✗ on its corner while the voice says "Every square has what a rhombus must have." The picture backs the wrong idea.
  - The follow-up then asks how many square corners a rhombus "must have": 0.
  - They leave more sure that squares and rhombuses don't mix. (C2-01, C2-03)
- **The procedure-follower, Unit 3 Check Q2.**
  - Hears "An orange part does not have as many squares" over a picture where the orange part has 6 and blue has 2.
  - Learns "different = smaller" and misjudges a whole where blue is the small part. (C2-02)
- **The guesser, Unit 3 "Is it equal?", a Yes draw.**
  - Types a wrong count once. The hint picture shows "4, 4, 4" on the other parts.
  - Types 4 and moves on without counting. Only "Try one like it" catches it, because the hint was tapped. (C2-06)

## 6. What's working well

- **The convex-corner fix is clean.** Every shape list passes, and the new 1- and 2-corner shapes spread the counts.
- **The decide frames do what was asked:**
  - the sides lit with no numbers
  - the checker up to the first miss
  - parts tinted with no counts
  
  Right-answer replays no longer give away the follow-ups.
- **The one-off stair** is in Practice, the Watch (9-and-7) and the Test, on the same sizes as the Yes draws. The layout no longer predicts the answer.
- **The Tests:** 0% repeats in 20,000 sittings of every Test, and the shared part-1 lock works with every two-part question.

## 7. Rule gaps (proposed for `math-lab-builder.md`; tag: source MG7 Quadrilaterals round 2)

1. **(all grades)** "A Yes/No step's help picture is about that question, not its follow-up. It shows the deciding check giving the right answer, and it never shows a ✗ for a Yes answer or only ✓ for a No."
2. **(grades 2–5, shape categories)** "Never ask how many of an attribute a category 'must have' when the answer is 0. Ask what a shape 'needs' instead, so a subcategory (a square in the rhombuses) is not ruled out."
3. **(all grades)** "A caption comparing parts never says 'fewer' or 'not as many' unless every draw's other part is smaller. Use 'a different number'."
4. **(all grades with fractions)** "Step-player captions and work lines are not stacked by `<StackedFractions>`. Write fractions in them with `StackedNumber` or wrap them in `MathText`. The brute force greps the scenes for `/{` and digit/digit."

## 8. What I could not check

- **No browser walkthrough by me this round.**
  - The real-shell look of captions (C2-05) and the Test picture position (C2-09) come from code and CSS, plus the fixer's harness shots.
  - Not checked: real iPad speech and touch, and real students.
- **English wording** is left to the English checker.
- **Scratch scripts and outputs** are in the session scratchpad `qp/` (`r1.cjs`, `prac.cjs`, `tests.cjs`, `rep2.cjs`, `ex2.cjs`, `tq.cjs`, `ev.cjs`). No lab code was changed.

**Counts (new this round):** Blocker 0 · Major 4 (C2-01, C2-02, C2-03, C2-05) · Minor 5 (C2-04, C2-06, C2-07, C2-08, C2-10) · Polish 1 (C2-09).
**Round 1 fixes:** 41 Fixed · 2 partly fixed (C1-10b, C1-10c → C2-08) · 4 fixed but caused a new problem (C1-03 → C2-02, C1-05 → C2-06 / C2-10, C1-13 → C2-01 / C2-03, E1-26 → C2-05).
