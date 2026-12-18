# MG8 Lines, Angles & Shape Classification — Round 3 merged fix list

- Lab: MG8 Lines, Angles & Shape Classification (grade 4)
- Round: 3 (final round for this sitting; no round 4)
- Date: 2026-12-17
- Sources: round-3-curriculum.md (0 Blocker · 1 Major · 8 Minor · 3 Polish), round-3-english.md (0 Blocker · 1 Major · 5 Minor · 6 Polish)
- Mr. Lee is away: **[lead call]** items are decided from the saved rules and easy to undo. 0 Ask user.

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C3-01 | Major | Units 1–4 Check Q1 Look here (skip-then-miss and 2nd miss) | The Watch step played states that question's answer (U2 gap 3; U4 "2 pairs. It is a parallelogram."; U3 "All 3 sides are 6 cm", Q2 uses the Watch's 6-8-10 triangle; U1 "This is a ray." answers the follow-up). | Fix | Give each Check question its own numbers/shape that differ from the Watch (different gap, different triangle lengths, a different shape family / figure than the Watch result shown), and/or point Look here at the method step, not the result frame. Script-check every Check part's Look-here text and picture against every answer in that question (0 matches). |
| E2-26 (E3 carry) | Major | shared `shared/tts/mathSpeech.ts:217` `isLetterA`; lab answer buttons "A B" | A plain side-name button "A B" reaches the voice as "A B." and can be heard "uh B". | Fix [lead call, narrow shared change] | In `isLetterA`, treat "A" as the letter when the next token is a single capital letter (A–Z) followed by end, punctuation or space (e.g. "A B", "A B.", "A C,"). Before/after: run every lab's spoken strings you can reach (grep for `A [A-Z]\b` in math-levels) and list each line whose speech changes; it must only change letter pairs. Log in round-3-fixes.md for SHARED_FIXES_LOG. |
| C3-02 | Minor | U1 "Angles in a shape", U4 "Special shapes" / "Name the shape" hint pictures | After a typed miss the hint picture shows the ✓/✗ count. | Fix | Same as Unit 2: plain picture, tool kept, no marks that give the count. |
| C3-03 | Minor | U3 By angles Yes branch; U3 Check Q2 | After a Yes, "Name it by its angles" is always right triangle; a wrong-tap replay ends with ✓ on the corner the next step asks. | Fix | Ask the name step before the right-angle Yes/No (or ask the kind first then "Is there a right angle?"), so a later step isn't fixed by an earlier one; replays stop before marking the next step's corner. |
| C3-04 | Minor | rhombus generator | 16°–23° slivers (~1 in 9), tap circles overlap. | Fix | Keep rhombus angles 45°–80° (and supplements); every tap circle ≥ 44 px apart. Also C2-15 thin shapes / C3-12 row number touching a circle. |
| C3-05 (+C2-06) | Minor | U4 Test quadrilaterals | Side lengths written only on rectangles/rhombuses/squares, so their presence tells the family. | Fix | Same treatment for every family on Tests: use what Practice teaches (tick marks / side strip tool), no written lengths on any; or written lengths on all. Fixer picks the one Practice already uses. |
| C3-06 | Minor | U1 "What is it?" angle draws (U1 typed 39.7%) | No typed step. | Fix [lead call] | Add a typed step to angle draws: "Which point is the vertex? Type its letter." (letter varies). Re-measure U1 typed share ≥ 40%. |
| C3-07 + C2-11 | Minor | U5 candidate "corner to corner" folds | Folds use the picture box's diagonals, not the shape's corners; the phrase means two things. | Fix | Candidate diagonal folds go through the shape's own corners; one meaning of "corner to corner" everywhere. |
| C3-08 (+C2-09) | Minor | U2 "Which line is perpendicular?" No branch | "no line" right 64–65%. | Fix | Balance to ≤ 50% on Practice and Test; keep the right-angle follow-up count spread (re-measure). |
| C3-09 | Minor | U3 row of 4 at 820×1180 | Row mostly off screen by step 4. | Fix | Lab-local: keep the active triangle and its step in view (scroll on step start/miss), or wrap the row 2 × 2 in portrait. Check at 820×1180, 768×1024, 1180×820. |
| E3-41 | Minor | U3 Practice/Test lengths in "in" and "m" | Spoken "blank in." / "9 in". | Fix | Spoken form uses full words ("9 inches", "9 meters"); screen keeps the short form. Check no unit is spoken as "in"/"m". |
| E3-39 | Minor | U3 row wrap-up | "1 of the 4 triangles is right." reads as "correct"; opening "It" points to nothing. | Fix | "…is a right triangle." / "2 are right triangles."; name the subject. |
| E3-40 | Minor | diagrams/scenes3.tsx:264 | "Triangle 4 is acute triangle." | Fix | Add the article ("an acute triangle", "a right triangle"). |
| E3-42 | Minor | ParallelPerpendicular.tsx:609 | "No line is perpendicular to the blue line. That is 4 right angles." when green ⟂ orange. | Fix | "No line is perpendicular to the blue line. The green and orange lines cross at right angles: 4 right angles." (true per draw). |
| E3-43 | Minor | U2 Test | "So are the lines parallel?" after one gap. | Fix | Drop "So"; and (curriculum note) ask/show the gap at both dots before "parallel?" as Practice does. |
| C3-10 | Polish | U1 shapes | ✗ marks sit on corner letters. | Fix | Offset marks off the letters. |
| C3-11 | Polish | angle Show me pictures | Same-length ticks stay on. | Fix | Hide ticks in angle-only Show me. |
| E3 Polish (4 lab-local) | Polish | Explain/Test review lines lower-case start; "0 sides the same"; "bigger than the checker"; typed 0 → "Check the other pair … too"; "The checker does not fit at both." | | Fix | Capitalize; "No sides the same: scalene."; "bigger than a right angle"; a true line for 0; "The checker fits at neither corner." |
| E3 Polish (Show me says the answer 3 times) | Polish | shared engine | | Skip (shared) | Log for SHARED_FIXES_LOG. |

## Carried / shared (log only)
- reading.ts no pause after buttons with own spoken text (E2-25 cause, other labs).
- Engine answer chip can't show a button's display version; engine fallback says "diagram".
- BlockFramePlayer.tsx:226 mixed transitionDuration warning.
- Check miss line spoken twice in the speech log (needs an iPad listen).
- Show me states the answer three times (engine).

## Still needs Mr. Lee
- E1-01 "Right!" for a right No in a right-angle lab.

## Proposed rules (for Stage 6)
- Check questions never reuse the Watch's numbers/shape, so Look here never shows the answer (curriculum C3-01; also seen in Angles C2-01 → 2 labs).
- Test pictures carry the same marks for every answer family (no family-only labels) (curriculum C3-05).
- Spoken unit abbreviations are full words (English E3-41).
