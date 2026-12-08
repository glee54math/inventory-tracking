# MG7 Quadrilaterals & Equal Parts: round 3 merged fix list (2026-12-06, final round)

- **Inputs:** `round-3-curriculum.md` (1 Blocker, 1 Major, 2 Minor, 2 Polish), `round-3-english.md` (0 Blocker, 0 Major, 2 Minor, 2 Polish, plus out-of-lane notes), `round-2-merged.md`, `round-2-fixes.md`.
- **Mr. Lee is away.** No Ask user questions were sent. Items that needed a decision are marked **Lead's call (Mr. Lee away)**; each is easy to undo.
- **Merge rule:** the curriculum checker decides *what* the student is shown or told; the English checker decides *how it is worded*. Duplicates keep both IDs.
- **Not-fixed-twice check:** round 2 had 17 Fix items; 16 Fixed, 1 fixed with a known cost (C2-03, now C3-02). None is "Not fixed", so nothing is forced to Ask user.
- **This is the final round.** There is no round 4, so the fixer verifies every change in the browser (motion ON) and with the brute force.
- **Result:** 13 findings (6 curriculum + 4 English + 2 out-of-lane notes + 1 shared note) → **10 Fix items** (3 of them Lead's calls), **1 Keep as is (open item for Mr. Lee)**, **1 shared proposal for the lead (no code change)**.

## Lead's calls (Mr. Lee away)

| Item | Call | Undo |
|---|---|---|
| **C3-01** Show me crash on a rhombus | Fix first, as the report says (`first` / `second` from the draw's order). Then add a check to the brute force that renders every step's Show me plan on every draw (`from ≤ to`, frames exist, the slice is not empty) and run it over every Practice kind and every Check. | One line in `DrawingNonExamples.tsx`. |
| **C3-02** "Every one?" follow-ups are 4 in 87% | **Option C: keep as is for now.** It is the known cost of the round 2 call. Option A needs new teaching (a Watch step, a new picture, a Look-here) that cannot be re-reviewed in this final round. Open item for Mr. Lee (below). **No code change.** | n/a |
| **E3-45** "1 blue squares." | **Option B: never make a 1-square part blue** (filter the blue part to size > 1). Every sentence stays as it is. | The `can` filter in `PartitioningEqualAreas.tsx`. |
| **E3-44 + C3-03** same fact asked twice | Give each `EVERY` item a `topic` (e.g. `square-corners`, `rect-corners`) and never draw two with the same topic in one Practice problem; in the U1 Test (and through it the Module Test), skip an "every" item whose follow-up topic was already asked in the sitting (`s.taken`). | The `EVERY` lists and `draw()` / `everyQuestion`. |

## Open item for Mr. Lee (C3-02, kept as is this round)

**What happens:** every "Every one?" follow-up asks a count of the fact that decides the Yes / No (the round 2 lead's call, so no follow-up is a "must have 0"). Every deciding fact in 3.G.1 is a 4 (4 sides, 4 square corners, 4 same-length sides), so:
- Practice: the follow-up answer is 4 in **87%** of draws (first follow-up 87%, second 85%). The first follow-up's fact line prints "4" before the second follow-up in 72% of draws.
- U1 Test "every" slots Q7 / Q8: 4 in **87–88%**; Module Test Q3 the same.
- A pure guesser (taps Yes or No, types 4) gets a clean "Every one?" solve about **19%** of the time (≈ (0.5 × 0.87)²); with spread-out follow-ups it would be about 4%.
- The checklist line is "no typed answer above about 40% of draws".

**Where to look:** Unit 1 → Practice → "Every one?" (or Mixed); `AttributesOfQuadrilaterals.tsx` `EVERY` list (about :649–765); U1 Test Q7 / Q8 (`AttributesOfQuadrilateralsTest.tsx` `everyQuestion`). Source: `round-3-curriculum.md` C3-02; `round-2-merged.md` lead's call.

**Options:**
- **A (the checker's recommendation): Yes items ask "How many rings is it inside?"; No items keep the deciding fact.** square → 3, long rectangle → 2, rhombus (not a square) → 2; No items stay 4 / 4 / 4 / 2. Spread: 2 about 37%, 4 about 37%, 3 about 25%. Needs new teaching: a last Watch step on "A square is both" ("A square is inside 3 rings: Quadrilaterals, Rectangles, Rhombuses."), a ring-count picture and Show me, a Look-here, and a diagnose line "Count the big Quadrilaterals ring too." for 2 when the answer is 3.
- **B: counterexample counts for the No items, with a picture** ("How many square corners does this rhombus have?" 0; lopsided / one-corner / right trapezoid 0 / 1 / 2; long rectangle long sides 2). Yes items stay 4, so 4 is still about 50%. The Test "every" slots would need a picture.
- **C (taken this round): keep it.** The Yes / No is the real decision (still 50 / 50); the follow-up checks the fact. Cost as above.

**Lead's recommendation for Mr. Lee:** A, built and reviewed as a small follow-up pass after this lab ships.

## Fix list

Order for the fixer: the Blocker first (C3-01 + its brute-force check), then lab-local pictures (`scenes1.tsx`), Unit 1 (Practice, Test), Unit 2 (Practice, Test), Unit 3 (Practice), the stylesheet.

| ID | Sev | Decision | Change |
|---|---|---|---|
| **C3-01** | Blocker | Fix (lead's call on the check) | `DrawingNonExamples.tsx` `stillKindProblem` "What is it?" step: `const first = rh ? f.at.strip : f.at.corners; const second = rh ? f.at.corners : f.at.strip;` and the plan `{ ask: first, from: first, to: second }`. Then the brute force renders every step's Show me plan for every Practice kind (thousands of draws) and every Check show-it: `from ≤ to`, every index in range, frames exist, the slice is not empty. Browser: the rhombus draw, No → 0 → two wrong picks → Show me, motion ON: it plays, no white page. |
| **E3-44 + C3-03** | Minor | Fix (lead's call) | `topic` on every `EVERY` item (Practice and U1 Test lists); `draw()` keeps two items with the same topic apart (items 1 and 6: square corners of a square; items 5 and 7: square corners of a rectangle). U1 Test: `everyQuestion` gets the sitting's `taken` and skips an item whose topic was already asked (the Module Test uses it too). Brute force: 0 same-topic pairs in Practice; 0 repeated follow-ups in a Test sitting. |
| **C3-04** | Minor | Fix | U2 Test Q9: draw the square-corner count first (1 or 2, half each); add the 2-square-corner look-alikes the gallery uses (`LOOKALIKE[0]`, `LOOKALIKE[4]`) to the 2-corner choices. U2 Test Q10 (`nameGridQuestion`): pick the answer first, evenly from the answers not in `taken`, then draw a shape with that answer. Target: no typed answer above about 60% in Q9; Q10 answers even over sittings (pick slot, soft). |
| **E3-45** | Minor | Fix (lead's call, option B) | U3 Practice "Equal parts?": never make a 1-square part blue (`z > 1` in the blue-part filter). Brute force: 0 draws with a 1-square blue part. |
| **C3-05** | Polish | Fix | U2 look-alike "What is it?" Show me: `from: f.at.ask, to: f.at.corners` (the checker is laid again as the name is said). "Find the one" stays a still. |
| **C3-06** | Polish | Fix | Center the Practice picture in this lab's stylesheet only (`.qp-lab .problem-visual { justify-items: center; }` or the selector the real DOM uses), if the step-player controls still lay out well at 820×1180 and 1180×820. Not `lab-base.css`. |
| **E3-46** | Polish | Fix | `AttributesOfQuadrilaterals.tsx` items 3 and 4 `why`: "Count the sides of this rectangle. A quadrilateral must have that many sides." / "Count the sides of this rhombus. A quadrilateral must have that many sides." Same in the U1 Test list if it has these lines. |
| **E3-47** | Polish | Fix | `cornersAll` caption: "The corner checker is on each corner. Count the corners where it fits." Hints / nudges (`AttributesOfQuadrilaterals.tsx` Check nudge and rectangle count step; `DrawingNonExamples.tsx` Draw one and look-alike count step): "Look at the corner checker. Count the corners where it fits." |
| **E3 out of lane (side-strip ✓ on the corner-count hint)** | Minor | Fix | U2 "Turned or look-alike" with a rhombus (`order: ["strip", "corners"]`): the hint picture for "How many square corners does it have?" must show only the corner checker's marks, not the side strip's ✓ marks (a student counting ✓ gets 4; the answer is 0). Hint frame for the count step = the corner checks alone (e.g. a `cornersAll`-style frame without the strip). Check every other count-step hint that can follow a strip frame. Screenshot it. |
| **E3 out of lane (U1 Test same follow-up twice)** | Minor | Fix | Same as C3-03 (covered by the topic guard). |

## Keep as is / no code change

| ID | Decision | Reason |
|---|---|---|
| **C3-02** (+ E3 out-of-lane "4 in 7 of 8") | Keep as is (lead's call, Mr. Lee away) | Option C this round; open item above. |
| **Shared error boundary** (curriculum §7 note 3) | Shared proposal for the lead; no code change | The app has no React error boundary, so one bad picture plan whites out the whole student portal. Proposal: a shared error boundary around each lab ("Something went wrong. Tap to go back."). That turns a future Blocker like C3-01 into a Minor. Shared file, all labs: the lead decides. |

## Proposed rule and guideline changes (wait for Stage 6)

From `round-3-curriculum.md` §7 (source: MG7 Quadrilaterals round 3):
1. (all labs on the step player) Every picture plan has `from ≤ to` on every draw. When a step's frames come in a different order on some draws, compute `from` / `to` from that draw's order. The brute force renders every step's Show me for thousands of draws and fails on an empty or backwards slice.
2. (grades 2–5, shape categories) A follow-up tied to a category fact must still spread its answers (no typed answer above 40%). When every deciding fact has the same number, ask about membership (how many rings / kinds) or the pictured counterexample. (Waits on Mr. Lee's C3-02 answer.)
3. (shared, not a builder rule) A React error boundary around each lab.

From `round-3-english.md` §6:
4. `checklist.md` → Giveaways: two pool items that ask the same fact in different words count as the same item when a problem draws two; key them by topic, not text (all grades).
5. `checklist.md` → Generated sentences: check counts at the smallest value a picture can produce, including a 1-square part from a hand-made map list (all grades).
