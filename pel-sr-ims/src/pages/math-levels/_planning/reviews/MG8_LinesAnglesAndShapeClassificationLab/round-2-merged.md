# MG8 Lines, Angles & Shape Classification: round 2 merged fix list (2026-12-17)

Sources: `round-2-curriculum.md` (0 Blocker, 7 Major, 10 Minor, 4 Polish) and `round-2-english.md`
(0 Blocker, 3 Major, 7 Minor, 4 Polish). Mr. Lee away: **[lead call]** items are easy to undo.
E1-01 ("Right!" for a right No) stays open for Mr. Lee.

| ID(s) | Sev | Problem | Decision | Agreed change |
|---|---|---|---|---|
| C2-01 | Major | Unit 3 wrong-tap replays answer the next steps ("…bigger than a right angle: an obtuse triangle"); By sides and Looks equilateral replays print the next answer | Fix | Every replay/show-it stops at what the current step asks (no-early-answer rule); check all Unit 3 kinds and the Check |
| C2-02 | Major | "At which vertex is the biggest angle / right angle?" over a picture that already marks it (76%) | Fix | Ask-picture has no mark on the answer vertex; marks appear only in help/after the answer |
| C2-03 | Major | "How many right angles does the shape have?" (Perpendicular sides kind + Check): checker tool disappears after a miss while the hint says to lay it; hint picture mark gives one-right-angle answers; Show me plays a frame about another step | Fix | Tool stays after a miss; hint marks nothing that gives the count; Show me lays the checker in each corner of THIS shape and counts |
| C2-04 | Major | "Which line is perpendicular?" — picking green when the answer is "both lines" gets a false "look for a gap" message; "both" is 70% of the bucket | Fix | True, pick-specific message; balance the answers (both / one / neither) ≤ 50% each |
| C2-05 | Major | Unit 3 Practice 27% typed; By angles has no typed step | Fix [lead call] | Curriculum proposal (a)+(b): (a) By sides and Two names: "How long is each of the matching sides? ☐ cm" (no matching sides → "How long is the longest side?"); (b) By angles ends with "How many of these triangles are right triangles?" over a row of 4 triangles (checker tool available). Re-measure: ≥ 40% typed, no answer above 35%. Also C2-07: add an acute equilateral pair to Two names |
| C2-06 | Major | equal sides still judged by eye: "Are all 4 sides the same length?" asked before any strip; unlabeled Test parallelograms offer "rhombus"; 22.6% near-equal sides | Fix | Strip/side lengths available while asking (tool, as with the corner checker); Tests show whole-number lengths whenever "rhombus"/"square" is a choice; generator keeps non-rhombus sides ≥ 25% apart |
| C2-08 | Major | Unit 3 Test follow-ups settled by the Yes/No (isosceles count 3 after Yes, 0 after No; equilateral 3 after Yes) — Unit 3 Test Q5, Q8, Module Q13, Q15 | Fix | Follow-ups ask something the Yes/No doesn't settle (e.g. a side length, which vertex), per Yes/No follow-up rule |
| E2-27 | Major | Perpendicular sides problem titled "Parallel sides" and under the "Parallel sides" tab (`ParallelPerpendicular.tsx:716`, `:882`) | Fix | Title + its own tab "Perpendicular sides" (tab stars kind names; re-run check-tab-stars) |
| E2-25 | Major | side-name buttons read as one run ("C D D eigh B C"): shared reader gives no pause after a button with its own spoken text (`shared/tts/reading.ts:134`) | Fix | Lab-only fix from the report (spoken text ends with a pause/punctuation). Log the shared cause for Stage 6 |
| E2-26 | Major | "A B": the A not spoken as the letter ("uh B") | Fix | Lab-only: speak letters so A gets its letter name (the report's form); verify with speakableText; real iPad listen stays open |
| C2 Minor/Polish (all), incl. C1-02/04/08/15 partly-fixed rest, C2-07 | Minor/Polish | see report | Fix | As the report says |
| E2 Minor/Polish (E2-28 "the blank", E2-29 "neither line", E2-30 false wrong reasons, E2-31 "Swap the numbers and turn", E2-32 rhombus folds line false, E2-33 plain-text names / "D A", E2-34 "it", units on numbers, cue words, passive, engine fallback line) | Minor/Polish | see report | Fix | As the report says; every wrong reason must be false and every right line true |
