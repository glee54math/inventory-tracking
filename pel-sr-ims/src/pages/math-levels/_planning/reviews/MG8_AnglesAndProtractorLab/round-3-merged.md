# MG8 Angles & Protractor — Round 3 merged fix list

- Lab: MG8 Angles & Protractor (grade 4)
- Round: 3 (final round for this sitting; no round 4)
- Date: 2026-12-17
- Sources: round-3-curriculum.md (0 Blocker · 1 Major · 4 Minor · 3 Polish), round-3-english.md (0 Blocker · 0 Major · 1 Minor · 3 Polish)
- Decisions: 11 Fix · 1 Skip · 0 Ask user (Mr. Lee is away; lead calls marked)

| ID(s) | Severity | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C3-01 | Major | MG8_AnglesAndProtractorLab_styles.css:439–446 (landscape sticky picture, from C2-10) | In landscape (1180×820+) the pinned Unit 2/3 Practice picture (511–565 px) covers Show me text, the Got it button, the answer box and feedback. | Fix (lead call) | Remove the landscape pin. Instead, when a step starts, a miss shows its reason, or Show me opens, scroll so the picture's top and the active step/box are both in view when they fit together; if they can't both fit, put the active step in view (the work is never covered). Re-check at 1180×820, 1366×1024 and 820×1180 that no box, button, feedback or Show me text sits under anything, including with the iPad keyboard open (visual-viewport height). |
| C3-02 | Minor | Unit 3 Watch new steps (2 right angles → straight; 4 → full turn), DrawAnAngle.tsx | Right angles drawn as small overlapping square marks and never counted; these are the Look here for "How many 90° angles…". | Fix | Draw numbered quarter wedges (1, 2 / 1, 2, 3, 4) in turn, each with its own color, and count them in caption + speech ("1, 2. Two right angles make a straight angle." / "1, 2, 3, 4. Four right angles make a full turn."). Keep the Watch full-height reserve (0 px movement). |
| E3-48 | Minor | DrawAnAngle.tsx:344, :386 (Right and straight hints) | Hints "90 + 90 = ?" / "180 + 180 = ?" ask for a total while the box asks "how many", so following the hint gives 180/360. | Fix | Hints count the angles instead: "A right angle is 90°. How many 90s make 180?" → keep that question, but the number sentence becomes "90 + 90 = 180. That is ☐ right angles." (or drop the sum and say "Count the 90s: 90, 180."). The hint must never end on a box whose answer is the total. |
| C3-03 | Minor | U1 Turns, U2 "How far from a right angle", U2 Place it yourself, U3 Pick the dot, U4 Add the parts, U1 In between | Common slips still get only "Not yet. Look at the diagram". | Fix | Add named reasons: typing 90 on a half / three-quarter turn ("90° is a quarter turn. This turn is more."); typing the clock minutes (30) on a clock story ("30 is the minutes. Count the degrees."); typing the angle itself in "how far from a right angle" ("That is the angle. How far is it from 90°?"); off-by-ten (answer ± 10: "Close. Check the tens."). Lab-local only. |
| C3-04 | Minor | U1 "In between" picture draws | The acute/obtuse pick is always settled by the range picked just before. | Fix | Ask acute/obtuse before the range on half of picture draws (or ask the kind on a separate draw), so the kind is not given away by the range. Keep the Yes/No/answer spread near 50%. |
| C3-05 | Minor | U1/U2 by-eye follow-ups ("How many 15°/30°/45°/60° angles fill this angle?") | Show me is text only. | Fix | Show me draws the angle cut into the small wedges, numbered and counted in turn (~1 s each), ending on the answer. |
| E3-49 | Polish | DrawAnAngle.tsx:136 | Broken sentence "That is to a straight angle, 180°." | Fix | "That goes all the way to a straight angle, 180°." (or the lab's usual wording for that slip). |
| E3-50 | Polish | 14 reasons starting "That adds." / "That subtracts." | Odd English for learners. | Fix | "You added." / "You subtracted." |
| E3-51 | Polish | two hints "take the smaller number from"; MeasureWithAProtractor.tsx:334 "the reading on the other numbers" | Inconsistent wording; untaught noun "reading". | Fix | "Take the smaller number away from the bigger one." Replace the "reading" line with the lab's usual "how far it is from a straight angle" line. |
| C3-06 | Polish | U4 "Three parts" | A found n turns blue (part 1's color). | Fix | Keep the unknown's own color after it's found. |
| C3-07 | Polish | wrapped unit list at 820 wide | 3 rows (~147 px) pinned. | Fix | Shorter tab labels or smaller gaps so the list fits in 2 rows at 768–860 wide; no change elsewhere. |
| C3-08 | Polish | rare number coincidences (9 in 4,000) | Rare. | Skip | Too rare to be worth the risk in the final round. |

## Carried, not fixed here (shared code; for Stage 6 SHARED_FIXES_LOG)
- E2-40: skip-then-miss Look here plays an example with other numbers without "In this example" (U4 Check Q1).
- Shared em-dash fill-in line; "Not yet. Look at the diagram" fallback (StepProblem.tsx ~:337).
- PictureBox 520 px max width (lab works around it; a maxWidth prop would be cleaner).
- Empty dashed picture box on no-picture Practice draws until first miss (shared planVisual).
- E2-47: double speech in dev (React StrictMode only).

## Still needs Mr. Lee
- E1-01: "Right!" praise for a right No in a lab about right angles (currently "Yes! … is right." wording kept; his rule unchanged).

## Proposed rules (for Stage 6)
- Pinned/sticky pictures never cover the work (box, button, feedback, Show me). (curriculum, C3-01)
- Watch frames for "How many …?" questions count the items one by one. (curriculum, C3-02)
- A hint's number sentence must end on the box's own answer, not a nearby total. (English, E3-48)
