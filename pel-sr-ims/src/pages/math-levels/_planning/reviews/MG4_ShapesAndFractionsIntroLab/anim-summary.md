# MG4 Shapes and Fractions Intro: Explore animations + CFU rebuild, summary (2026-12-02)

**Built while Mr. Lee was away (Step 8), with no approved mockup.** Every decision below is
pending his OK, and all of them can be undone.

## What was built
- **Shared moves (MK4 unchanged):** Shape2D, ComposeShapes and countAlong moved to `shared/anim`; slide-and-turn players in `shared/anim/ShapePlayers.tsx`. MG4 imports MK4's StickBuilder (one opt-in prop added in round 3).
- **Shell:** early-learner setup, Watch first per student, "Try one like it", plain lines, button "Check for Understanding".
- **Explore (side by side + a 3rd tab):**
  - **Unit 1:** still a triangle / a bent side / an open corner.
  - **Unit 2:** triangles make a square / the same rectangle 2 ways / a house / half circles / a tower.
  - **Unit 3:** halves match / not halves / more parts make smaller parts, with "4 quarters", "the whole" and 2 fourths covering a half.
- **Check for Understanding:** rebuilt one question at a time, with typed answers, twins, Look here and finish-the-problem steps.
- **Practice and Test:** rewritten in grade-1 English. Every Practice kind has a typed step, pictures react to a miss and to Show me, answers vary, and no title gives an answer.

## Rounds
| Round | Curriculum | English | Result |
|---|---|---|---|
| 1 | 3 Blocker, 16 Major, 12 Minor, 3 Polish | 1 Blocker, 11 Major, 19 Minor, 5 Polish | All fixed: clipped shapes, square "not a rectangle", broken circle fourths, door question; steps always the same; answer-giving prompts; untaught words |
| 2 | 0 Blocker, 5 Major, 8 Minor, 2 Polish | 0 Blocker, 2 Major, 7 Minor, 3 Polish | Fixed: false "What makes it?" reasons, story giving the count, Unit 3 Test repeats, Unit 2 Test Q7, half circles back |
| 3 (final) | 0 Blocker, 1 Major, 6 Minor, 4 Polish | 0 Blocker, 0 Major, 2 Minor, 4 Polish | Fixed: Yes/No button wording giving the answer (C3-50); Test answers 75% the same; build step accepting every triangle; Towers help; E3 wording |

Reviewer generator scripts (scratchpad `mg4sim2.tsx`, `mg4r3.tsx`), final run:
- 0% clipped shapes;
- no button-label set decides an answer;
- no Test repeats;
- every step's most common answer at most 74%.

## Decisions made while Mr. Lee was away (please check)
**Builder's 10 picks** (`anim-round-0-build.md` §5, with the round 1 curriculum reviewer's recommendation):
1. No mockup; all pictures and wording are the builder's (accepted with fixes: two ways, the cut not drawn early).
2. "part" everywhere, not "piece" (accepted; "quarter" brought back as a second name, see round 1 #2).
3. Look here on counting questions shows halves (2) (accepted).
4. Unit 2 Q1 asks the house's outside sides (5) (accepted; a real square in the house).
5. Unit 1 Q4's Look here goes to "a side bends" (accepted).
6. New outline drawings for bent / open shapes (accepted; reused in Practice and Test for "closed").
7. "Make it red." (accepted; the fill is a real red).
8. Plainer unit titles: What Makes a Shape, Build Shapes, Halves and Fourths (ids unchanged).
9. Unit 2 Test Q10 typed outside sides (accepted, with a matching Practice step).
10. Practice steps changed so no answer is always the same (finished across rounds 1–3).

**Round 1** (`anim-round-1-merged.md`):
1. The 10 picks follow the reviewer's table.
2. "quarter": taught once ("4 fourths. We also say 4 quarters."), plus "2 halves / 4 fourths make the whole shape."
3. Unit 2 uses only taught shapes; the door question was rebuilt as the tall house, with spoken choices.
4. A build step with MK4's sticks (1.G.1 "build").
5. A "same shape two ways" Explore example.
6. No prompt states its answer; no NOT questions.

**Round 2** (`anim-round-2-merged.md`):
1. Half circles are back (1.G.2):
   - a "Half circles" Watch tab;
   - circles from 2 half circles and from 4 parts in "Same pieces";
   - the 4-part piece shown by picture and number, never named "quarter circle".
2. The build step names the shape by its sides; "Got it" waits for the count-along.

**Round 3:** C3-51 option (a): right claims now name a turn or a color too. "not" still appears only in wrong claims, as E2-40 decided.

## Still open
- **Build step:** the clay balls still sit on the corners, so the student doesn't choose the corners (C2-40). A free grid of balls needs new builder code and Mr. Lee's decision.
- **Not seen or heard:** no browser, iPad, speech or screenshot check. Worth checking:
  - the 5-tab Unit 2 Watch at 820 × 1180;
  - the pair columns at about 300 px;
  - the half-circle and house motion;
  - number pad placement;
  - the stick builder on touch.
- **Unit 2 Explore is long:** 5 Watch examples plus 2 sandboxes before the Check (English round 3 note).
- **Rule proposals waiting for Mr. Lee:** curriculum §7 in rounds 1, 2 and 3 (e.g. answer buttons carry no cue; no single word decides a claim; typed Test answers vary; attribute prompts accept every shape with that attribute) and English §6 in rounds 1–3.
