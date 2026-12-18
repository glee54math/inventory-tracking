# Angles & Protractor Lab (MG8): plan, as built

- **Level:** MG8 · **Lab:** `AnglesAndProtractorLab` · **Grade:** 4 (first time with angle measure; any-grade students may take it)
- **Standards:** 4.MD.5a, 4.MD.5b, 4.MD.6, 4.MD.7
- **Rebuilt:** 2026-12-17 (round 0) to every current builder rule. The old plan is kept as `plan-2026-old.md`; the old unit files are kept unlisted as `units/*Old.tsx` (the MG8 Factors precedent).
- **Look + decisions:** `_planning/reviews/MG8_AnglesAndProtractorLab/look-2026-12-11.md` and `mockup/index.html`. Mr. Lee did not answer the mockup. On 2026-12-17 he said he trusts the recommendations, so every card took its "(Recommended)" option. Each one is marked **[lead call: Recommended option, Mr. Lee did not answer the mockup]** below.
- **Audience:** alone on an iPad, read-aloud on, iPad keyboard (no number pad). English: `.claude/reference/english-for-math/grade-4.md`.
- **Comes after:** MG8 Lines, Angles & Shape Classification (ray, angle, vertex, right / acute / obtuse, the corner checker). `LAB_NEEDS` already lists it; the MG8 level list now shows Lines before this lab (`src/utils/levelSubsections.ts`).

## Decisions (all 13 mockup cards)

| # | Decision | Built as |
|---|---|---|
| 1 | Lab order | **1A** Lines lab first. Unit 1 recalls ray / angle / vertex / right / acute / obtuse in one Watch tab ("Right, acute, obtuse", with the corner checker) and adds degrees. New word: straight angle. [lead call: Recommended option, Mr. Lee did not answer the mockup] |
| 2 | Unit 1 opening | **2A** MG7-style clock: the minute hand turns a quarter, a half, three quarters, a full turn. [lead call: Recommended option, Mr. Lee did not answer the mockup] |
| 3 | Turns past 180° | **3A** Unit 1 only (270°, 360°); Units 2–4 stay 0–180°. [lead call: Recommended option, Mr. Lee did not answer the mockup] |
| 4 | The iPad protractor | **4A** Drag the protractor to move it (the center snaps onto the vertex within 18 px); turn it by the round ⟲ handle (snaps within 4° onto a ray); turn the violet ray by its big dot; ±1° buttons; touches only on the handles, so the page still scrolls. Early problems have the protractor on; later ones say "Put the protractor on". [lead call: Recommended option, Mr. Lee did not answer the mockup] |
| 5 | How to read the scale | **5A** "Find the 0 on the black ray. Count up from it": the tens, then the small marks; then check against a right angle. [lead call: Recommended option, Mr. Lee did not answer the mockup] |
| 6 | Two scales | **6A** Blue numbers inside (0 on the right), orange outside (0 on the left), everywhere including Tests; one Watch tab ("Between the marks (one color)") uses a one-color protractor. [lead call: Recommended option, Mr. Lee did not answer the mockup] |
| 7 | Neither ray on 0 | **7A** Unit 2 Compare ways bucket (required): Way 1 turn the protractor, Way 2 read both numbers and subtract, then pick a way and a true reason (never graded). [lead call: Recommended option, Mr. Lee did not answer the mockup] |
| 8 | Missing part | **8A** Unit 4 Compare ways bucket (required): subtract, or count up to the next ten and on. [lead call: Recommended option, Mr. Lee did not answer the mockup] |
| 9 | Drawing on Tests | **9A** Unit 3 Test: 3 of 10 are draw-its; Module Test: 1 draw-it; exact whole degree. [lead call: Recommended option, Mr. Lee did not answer the mockup] |
| 10 | Equations | **10A** The student types "☐ + n = ☐" (letter n) in Check, Practice and Tests. [lead call: Recommended option, Mr. Lee did not answer the mockup] |
| 11 | Overlap | **11A** One Watch tab ("Overlap"), no graded item. [lead call: Recommended option, Mr. Lee did not answer the mockup] |
| 12 | Colors | **12A** Start ray black; turning ray and its wedge violet; right-angle marks violet; Unit 4 parts blue and orange, the whole violet. [lead call: Recommended option, Mr. Lee did not answer the mockup] |
| 13 | Unit names | **13A** "Angles Are Turns", "Measure with a Protractor", "Draw an Angle", "Add Angles and Find Missing Angles". Unit ids kept (`whatIsAnAngle`, `measuringWithAProtractor`, `sketchingAngles`, `angleAddition`) so saved progress still matches. [lead call: Recommended option, Mr. Lee did not answer the mockup] |

Checker names (one name, one role): Kai (Unit 1), Jo (Unit 2), Mia (Unit 3), Sam (Unit 4).

## Units

### Unit 1: Angles Are Turns (4.MD.5a, 4.MD.5b)
- **Goal:** An angle is a turn between two rays. A full turn is 360 one-degree angles.
- **Watch (pair):** the clock's minute hand turns (quarter, rays, vertex, half, three quarters, full) | 360 tiny turns (1° = 1/360, 50°, 90°, four quarters 90 + 90 + 90 + 90 = 360). Tabs: "Right, acute, obtuse" (checker, 40°, 130°, 180° straight); "Long rays, the same turn" (60°).
- **Now you try:** turn the violet ray on a dashed circle; it says the turn as a fraction of 360 and its kind.
- **Check (4 questions, one at a time):** Q1 a quarter turn is ☐° (90) → what part of a full turn is 1°? (1/360). Q2 the hand turns 12 → 9: what part? (3/4) → how many degrees? (270). Q3 which angle has more turn (long rays 40° vs short 70°: B) → rays twice as long, now ☐° (40). Q4 an angle made of 125 one-degree angles → ☐° (125) → acute or obtuse (obtuse) → ☐° more than a right angle (35).
- **Practice kinds:** turns, between, rayLength, oneDegree (half the turns / between draws are words only).
- **Test:** 10 questions, pass 9.

### Unit 2: Measure with a Protractor (4.MD.6, measure)
- **Goal:** Put a protractor on an angle. Read it in whole degrees.
- **Watch (pair):** measure 40° (black ray right, blue) | 130° (black ray left, orange, then "the blue number there is 50"). Tabs: "Between the marks (one color)" 67°; "Black ray not on 0 (two ways)" 30 → 110.
- **Now you try:** move and turn the protractor onto an angle; it says when it is on.
- **Check:** Q1 which numbers have their 0 on the black ray? (blue) → read it (60; 120 gets "that is on the orange numbers"). Q2 smaller or bigger than a right angle? (bigger) → read it (145; 35 gets the wrong-scale line). Q3 place it yourself, measure (75). Q4 "Jo says: always read the blue numbers." (No, "Right!") → measure a left-side angle (110).
- **Practice kinds:** placed (which numbers → read → acute or obtuse; a third "Do you agree with Jo?" → which numbers Jo read), between (to the degree → how far from 90), placeIt (the tool → the other color's number there), compare (Compare ways, 7A).
- **Test:** 10 questions, pass 9 (placed right / left, between right / left obtuse, which numbers + read, Jo claim + read, place it yourself, neither, acute or obtuse + read, the other number).

### Unit 3: Draw an Angle (4.MD.6, sketch; now has a Check gate)
- **Goal:** Draw an angle of a given size with a protractor.
- **Watch (pair):** draw 65° (protractor slides on, count up, dot, ray, check) | draw 120° from a slanted black ray (orange 0). Tabs: "90° by eye" (checker), "180° by eye".
- **Now you try:** turn the violet ray; it says "Your angle is m°".
- **Check:** Q1 draw 35° → how many more degrees make a right angle? (55). Q2 which dot makes 150°? (D; A is the other-scale 30) → the orange number at D (30). Q3 put the protractor on a slanted ray and draw 100° → acute or obtuse (obtuse). Q4 which angle is 90°? (B) → how many 90° angles make a full turn? (4) → a straight angle is ☐° (180).
- **Practice kinds:** benchmark (by eye with a grid and 5° snap, or words only), exact (protractor on → to a straight angle / from a right angle), slanted (place it yourself → acute or obtuse), pickDot (which dot → the other color's number; a third "Do you agree with Mia?" → (Yes) the other color's number at her dot, (No) the angle her dot makes).
- **Test:** 10 questions, pass 9; 3 draw-its handed in with "Done" (9A).

### Unit 4: Add Angles and Find Missing Angles (4.MD.7)
- **Goal:** Add angle parts. Find a missing part with an equation.
- **Watch (pair):** 30° + 45° = 75° (then measured) | the whole 120°, one part 50°, n (50 + n = 120, count up, or subtract). Tabs: hidden wholes 90° (35 + n) and 180° (130 + n), a story (a door opens 25°, then 40°), overlap (11A).
- **Check:** Q1 35° + 45° → 80 → more to a right angle (10). Q2 the whole 150°, a part 60° → n (90) → type 60 + n = 150. Q3 "Sam says: add the numbers you see. n = 155." (No, "Right!") → n (65). Q4 a right angle with 28° → n (62) → type 28 + n = 90.
- **Practice kinds:** whole (half words only; then type part + part = whole, either order accepted), missingCompare (Compare ways, 8A), missing (labeled, right or straight whole; type ☐ + n = ☐ then n; a third "Do you agree with Sam?" (Yes → type the equation; No → n; Sam's wrong n: added, a tens slip, or the part copied)), three, story (half with no picture; no printed computation).
- **Test:** 10 questions, pass 9 (one typed equation).

### Module Test
20 questions, 5 per unit in unit order, pass 19, one draw-it; stars by the module percent bands.

## Notes for reviewers
- The protractor pictures are one shared lab component (`diagrams/AngleNode.tsx`) used by Watch (tweens), stills and the iPad tool (`diagrams/ProtractorTool.tsx`). Watch frames are `AngleScene` snaps (`apKit.tsx`).
- The draw tool reports a drawing as the angle between the black ray and the violet ray (0–180), so an angle drawn on the other side of the black ray with the right size counts as right.
- Not built (as planned): turns past 180° outside Unit 1 (3A), graded overlap items (11A).

## Round 1 changes (2026-12-17, `round-1-fixes.md`)

- Check order in Unit 4: the equation first, then n (Q2, Q4). Unit 2 Q2 / Q4 and Unit 4 Q3 replays stop before the next asked number.
- Unit 1 "In between": three ways (picture, story from a benchmark turn, acute or obtuse + how far from a right angle). Unit 3 "Right and straight": two in three by eye (flat black ray only), one in three words (changing numbers, Yes / No about half).
- The student's protractor is drawn about 600 px wide (lead call); the Watch keeps its size and only shows the current caption.
- Tests: every question tagged; `distinctQ` keeps answers out of other questions and readings from repeating.

## Round 2 changes (2026-12-17, `round-2-fixes.md`)

- The Watch shows every step card again (the round-1 "current card only" is gone). The Watch is as tall as its finished step list from the start, so nothing below it moves while it plays (`WatchCarousel` in `apKit.tsx`).
- New Watch steps (no answers in them): Unit 1 clock "A full turn is 360°. It is cut into 4 equal quarter turns." (Check Q1's Look here); Unit 3 "90° by eye" "Put 2 right angles side by side…" and "Keep adding right angles until they go all the way around…" (Check Q6 follow-ups). Unit 3 Check follow-ups point at the 65° / 120° examples' check steps.
- Unit 3 Check is numbered 1–6 (each follow-up card has its own number).
- Check protractors (Units 2 and 3) are drawn at the Practice size; a follow-up goes under the picture.
- In landscape the Measure and Draw Practice picture stays pinned at the top while the steps scroll under it (not while the iPad keyboard is open). (Removed in round 3.)
- Unit 4 stories: "…did it open in all?"; a door only when it opens 110° or less, and it opens "in two pushes".
- Unit 3 "Right and straight": the follow-up after a by-eye drawing changes (full turn, straight angle, 270°, 15°/30°/45°/60° angles that fill it, degrees to a full turn).

## Round 3 changes (2026-12-17, `round-3-fixes.md`)

- The landscape pinned Practice picture is gone (it covered Show me, Got it and the answer box). Instead, in Practice the lab scrolls so the picture's top and the step being worked are both on screen when they fit; if not, the step (its reason or Show me, down to its buttons) is on screen. This runs when a step starts, after a miss, when the hint or Show me opens, while Show me grows, and when the iPad keyboard opens (shell `useKeepWorkInView`).
- Unit 3 "90° by eye" Watch: the right angles are big numbered wedges (blue, orange) that appear one by one and are counted ("Count the right angles: 1, 2." / "… 1, 2, 3, 4."). No total is said.
- Unit 3 by-eye follow-ups ("How many 15° / 30° / 45° / 60° angles fill this angle?", "How many angles like this make…", "How many more degrees…") have a Show me picture: the small angles side by side, numbered, counted one by one.
- Unit 1 "In between", picture way below 180°: half the draws ask "Is this angle acute or obtuse?" first (from the picture), the other half ask no kind. The kind is never asked right after the range.
- Unit 4 "Three parts, one missing": a found n stays orange.
- At 860 px wide or less the unit list shows short names (Turns, Measure, Draw, Add).
- More named reasons for common slips (a quarter turn typed for a bigger turn, the clock's minutes, the angle typed for "how far", a tens slip). Reasons start "You added." / "You subtracted.".
