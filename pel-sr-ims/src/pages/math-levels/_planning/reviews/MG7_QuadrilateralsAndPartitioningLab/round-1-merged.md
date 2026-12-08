# MG7 Quadrilaterals & Partitioning: round 1 merged fix list (2026-12-06)

- **Inputs:** `round-1-curriculum.md` (1 Blocker, 7 Major, 8 Minor + 3 sub-items, 1 Polish), `round-1-english.md` (1 Blocker, 10 Major, 16 Minor, 4 Polish), `round-0-build.md` (open items), `decisions-2026-12-06.md`.
- **Mr. Lee is away.** No Ask user items. Every item that needed a decision is a **Lead's call (Mr. Lee away)**, easy to undo, and listed again at the end for his review.
- **Rule used to merge:** the curriculum checker decides *what* the student is shown or told; the English checker decides *how it is worded*. Duplicates keep both IDs.
- **Result:** 49 items (E1-07 is listed twice, once with C1-13) → **47 Fix** (6 of them Lead's calls), **2 Skip**. Blockers 2 (both Fix).

## Lead's calls (Mr. Lee away)

| Item | Call | Undo |
|---|---|---|
| C1-03 right-answer replay | **Option A:** each Yes/No show-it (Check `showPicture`, Practice Yes/No Show me) ends on a frame that shows the decision but not the follow-up's count; the full count plays only in the follow-up's own show-it. | Point the show-its back at the full step frame. |
| C1-08 + E1-06 "best name" | **Option A:** no "best name". Ask "What is it?" with Practice's "only" choices: "a square", "a rectangle only", "a rhombus only", "none of the 3 kinds". A square IS a rectangle; no choice that is a true name is ever marked wrong. Add the same naming step to Unit 2 "Turned or look-alike" Practice (both groups). | Test `nameQuestion` / `nameGridQuestion`; Practice naming steps. |
| E1-05 "square corner" | Define it once in Unit 1's Watch "Check the corners", with the corner checker (decision 1: say "square corner", name "right angle" once): "This card has a square corner. It looks like the corner of a page." then "We call it the corner checker." Fix `vocabulary.md` (it said MG5 taught it). | One step in `cornersFrames`. |
| E1-26 "Unit Fractions" | Keep the Unit 3 title. Teach the term once, per FF1: last step of Watch "Cut into 4 equal parts": "1/4 is a unit fraction: 1 part of the whole. The top number is 1." | One caption in `fourthsFrames`. |
| E1-30 lab title | Rename the **display** title to "Quadrilaterals & Equal Parts". Component names, `MODULE_ID`, file names and unit ids stay, so saved progress keeps working. `utils/levelSubsections.ts:162` is lead-only: the exact one-line change is in `round-1-fixes.md` for the lead. | 3 strings in the shell + the lead's label. |
| E1-19 Unit 2 title | Rename to "Draw One That Is None of the 3 Kinds" (unit id unchanged). Follows decision 11 (titles count) and E1-14. | `title` in `DrawingNonExamples.tsx`. |
| C1-09 + E1-08 rings on the Test | The Test shows the rings with the shape (same picture as Practice step 2) and asks "Where does this shape go in the rings?". Ring choices everywhere (Check, Practice, Test) name the rings: "Quadrilaterals ring only", "Rectangles ring", "Rhombuses ring", "Both rings: the middle". | `RING` labels in 3 files. |

## Fix list

Order for the fixer: C1-01 first (then re-run the brute force), then shared pieces of the lab (`qp.tsx`, `scenes*.tsx`, `tools.tsx`), then each unit's Practice, Check / Explore, Test, the Module Test, the shell.

### Blockers

| ID | Decision | Change |
|---|---|---|
| **C1-01** | Fix | `squareCorners` counts a corner as square only when the shape turns the same way there as its winding (convex). The dart's dent (NONE[1]) → 0. Fix the third `lopsidedQuad`'s 90.2° corner too (C1-15). Re-run the shape-list, spread and Test scripts. |
| **E1-03** | Fix | Replace "This rectangle has ☐ sides the same length as side 1." with the Test's wording: "This rectangle has 2 long sides. How many short sides does it have?" (2). |

### Majors

| ID | Decision | Change |
|---|---|---|
| **C1-02 + E1-01** | Fix | Every Yes/No `explain` / Check `praise` says only the decision, never the follow-up's number: "Yes! It is a quadrilateral." / "Right! It is not a quadrilateral." / "Yes! It is a rectangle." / "Right! It is not a rectangle." / "Yes! It is a rectangle, even turned." / everyProblem: "Yes! Every square is a rectangle." / "Right! Not every rhombus is a square." (built from the question). Check U1 Q3 praise "Right! It is not a rectangle."; U2 Q3 "Right! Ana's shape is one of the kinds." Re-run the no-earlier-giveaway brute force (target 0). |
| **C1-03** | Lead's call: A | See above. Add a "decide" frame to `quadFrames` (sides lit with no numbers; the corner checker laid up to the first corner that does not fit; the side strip laid up to the first side that does not fit) and to `partsFrames` (parts tinted same / not the same as the blue part, no numbers). Yes/No show-its and their `showText` end there and state no count. |
| **C1-05** | Fix | Every Practice picture plan gets a `hint` frame (the decide frame above: the tool laid on the shape, sides lit; Unit 3: parts tinted, or the bottom number for work back). Hints say "Watch the corner checker. Check every corner." instead of naming a tool the student can't use. |
| **C1-04 + E1-02** | Fix | "Rectangle or not" story is "Look at the corners." for both answers. |
| **C1-06** | Fix | Practice "Is it equal?" draws a near-equal stair cut one square off (any size) for about 25% of draws (its No case); the Test's No stair uses the same sizes as its Yes. Add one step to Watch "Not thirds": a stair 9 and 7: "These look the same size. Count: 9 and 7. Not the same area." |
| **C1-07** | Fix | Build the one-off stair so both parts stay joined (flood-fill check, else draw again). Shared helper `offByOneStair` in `qp.tsx`, used by Practice and the Test. |
| **C1-08 + E1-06** | Lead's call: A | See above. |
| **E1-04** | Fix | `LOOK.pointsIn.say` → "Look here. This shape points in. It still has 4 sides." |
| **E1-05** | Lead's call | See above. |
| **E1-07** | Fix (with C1-13) | No "lopsided" in a Test follow-up; the Test follow-ups are reworded (C1-13). |
| **E1-14** | Fix | Watch "Change a square" first step shows the 3 kinds: "The 3 kinds: a square, a rectangle, a rhombus." then "Here is a square on dots." |
| **E1-15 + C1-16** | Fix | Rhombus No draws: "Right! It is a rhombus: 4 same-length sides." (decision only, per C1-02: "Right! It is a rhombus."); wrapUp "4 same-length sides. It is a rhombus." "It is just turned" only for TURNED draws. |
| **E1-20** | Fix | No bare "This whole …": "This rectangle has 4 parts." / "this shape" / "this square"; Test: "How many equal parts does this shape have?"; "The whole shape has more parts." |

### Minors

| ID | Decision | Change |
|---|---|---|
| C1-09 + E1-08 | Lead's call | Test rings question shows the rings; ring names in choices (see above). Practice "Is every one?" follow-ups get `wordFirst` too and Test-like wording. |
| C1-10 | Fix | Spreads: rings add rectangle/square looks more often and the 2-corner trapezoid; quad follow-up sometimes "How many corners?"; re-run the spread check. |
| C1-10b | Fix | Add NONE shapes with 1 and 2 square corners; dart's count is now 0 (C1-01). |
| C1-10c | Fix | Uneven wholes' blue part: any part that is not the "fair share" size; add an L whole in 3 parts to `ODD`. |
| C1-11 | Fix | U1 Test Q1 draws 3, 5 or 6 sides only; Q10 sometimes a 5-sided shape with a dent (answer 5). |
| C1-11b | Fix | U2 Test: one leo slot TURNED, the other RHOMBI + NONE; one name slot upright pictures, the other turned. |
| C1-11c | Fix | U3 Test: Q3 / Q9 and Q4 / Q10 use non-overlapping sizes (1–2 rows vs 3–4 rows). |
| C1-12 | Fix | Practice work back adds a part of 5 squares; Practice side counts add the hexagon; `noPic` 0.5. |
| C1-13 + E1-07 | Fix | Practice "Is every one?": each question drawn on its own (Yes 50%); Test follow-ups never name a counterexample and make sense after either pick, with 4 / 2 / 0 answers in both the Yes and No pools. |
| C1-14 | Fix | Unit 2 Check Q4: after the 2nd kind drawn, the Look-here pointer to "Change a square"; after the 3rd, the Change-a-square move plays on the card. |
| C1-15 | Fix | Ring reason "Check its corners. Not all 4 are square."; third lopsided shape moved (done with C1-01). |
| E1-09 | Fix | "not the look" → "not how it looks". |
| E1-10 | Fix | Practice title / label "Is every one?" → "Every one?" with a full question in the story. |
| E1-11 | Fix | "corner" in this lab's own text ("This corner points in", "Move one corner dot", "Take one corner dot away"); one bridge line in Watch "Count the sides": "A corner is an angle." Shared DotGridDraw text unchanged. |
| E1-12 | Fix | "This side strip is as long as this side." / "Lay the side strip on the next side. It does not fit." |
| E1-16 | Fix | "Two sides go straight across. Check the slanted sides too." |
| E1-17 | Fix | Gallery hint split into short sentences; Test gallery prompt question last. |
| E1-18 | Fix | `role="alert"` on the QuadDraw and CutTry feedback lines. |
| E1-21 | Fix | Say what is the same: "Each part must have the same number of squares." / "Make each part the same number of squares." / "Its sides are not the same length." / "not all sides the same length". |
| E1-22 | Fix | Diagnose lines rewritten as given. |
| E1-23 | Fix | "What fraction of the area is each part?" |
| E1-24 | Fix | "Here is a rectangle. It is cut into parts." → "Here is a rectangle in parts." (`word` = "a shape" / "a square" / "a rectangle"). |
| E1-25 | Fix | "This square has 2 parts. Do the parts have the same area?" |
| E1-26 | Lead's call | See above. |
| E1-28 | Fix | "Make {n} parts like the blue one. Count on by {p}." |
| E1-29 | Fix | Home: "Draw one that is not a square, a rectangle or a rhombus."; "Solve each type of problem 2 times with no help." |
| E1-31 | Fix | `vocabulary.md` updated (square corner, the 3 kinds, unit fraction, corner dot, copies, kind vs type; lopsided and best name removed). |

### Polish

| ID | Decision | Change |
|---|---|---|
| C1-17 | Fix | Cut tool: cuts but 1 part → "A cut goes all the way across. Finish your line." |
| E1-13 | Fix | "Count its sides. It still has 4." / "Its 4 sides are the same length. Find the Rhombuses ring." |
| E1-19 | Fix (title is a Lead's call) | Unit 2 title; "Tap Undo. Then tap a different dot." |
| E1-27 | Fix | Title "Equal parts?"; Key Idea "Same number of squares, same area. The shapes can be different." |
| E1-30 | Lead's call | See above. |

### Round-0 open item

| ID | Decision | Change |
|---|---|---|
| R0-1 | Fix | Unit 2 Watch "Change a square", last step: the side-strip ✓ above the picture's top. Give the stage room above the shape (or lay the strip where its mark stays inside). |
| R0-2 (MG8 comments name `QuadBuilder`) | Skip | Comments in another level's files; nothing breaks. Out of this lab. |
| R0-3 (read-aloud bar over tools in full-page shots) | Skip | Shared shell behavior, not this lab. |

## Proposed rule and guideline changes (for Stage 6, not fixes)

From the curriculum checker (tag: MG7 Quadrilaterals round 1):
1. (all grades with shape pictures) A corner that points in is never a square corner; the brute force lists every shape with one and its count.
2. (all grades) A Yes/No explain says only the decision; a Check show-it that replays after a right answer ends before the follow-up's answer.
3. (all grades) Every Practice picture plan step has a `hint` frame that acts out the hint; a hint never names a tool the student cannot use.
4. (all grades) A problem's title and story are the same for every answer of its Yes/No.
5. (grade 3 and up) When the trap is "looks equal but is not", Practice draws it with the Yes layouts; no layout is right more than 60% of the time for one answer.

From the English checker:
6. `checklist.md` Giveaways: a Yes/No story and title read the same whatever the answer (all grades).
7. `grade-3.md` New in 3rd: *square corner* with "It looks like the corner of a page"; name the link to *angle* once (grade 3).
8. `math-language-traps.md` §1: kind / type (grades 2–4).
9. `checklist.md` Also check: "best" in a Test choice must be taught first, or the wrong choices must be false (all grades).
