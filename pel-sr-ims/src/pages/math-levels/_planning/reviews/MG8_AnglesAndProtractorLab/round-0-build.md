# MG8 Angles & Protractor: round-0 build report (2026-12-17)

Builder: math-lab-builder (following `.claude/agents/math-lab-builder.md`). Not committed.

The lab was rebuilt to every current rule. Mr. Lee did not answer the look mockup (`look-2026-12-11.md`, `mockup/index.html`). On 2026-12-17 he said he trusts the recommendations, so all 13 cards took their "(Recommended)" option. Each one is recorded as **[lead call: Recommended option, Mr. Lee did not answer the mockup]** in `_planning/Grade-4/AnglesAndProtractorLab/plan.md`.

## Files

Lab folder `src/pages/math-levels/MG8/AnglesAndProtractorLab/`:
- `apKit.tsx` (new): `AngleScene` (the Watch frame builder), `still`, `pick`, `deg`, random helpers, `CHECKER` (Kai, Jo, Mia, Sam). It re-exports the MG7 mbKit Check helpers.
- `diagrams/AngleNode.tsx` (new): one angle picture for the whole lab. It draws rays, wedges, a protractor (any place, any turn, blue / orange or one color, counting pops, rings), a clock, a turn circle, lettered dots and the corner checker. In Watch it tweens between frames.
- `diagrams/ProtractorTool.tsx` (new): the iPad tool. Drag to move (the center snaps onto the vertex), the ⟲ handle turns it (it snaps onto a ray), the violet ray turns by its big dot, plus ±1° buttons. Only the handles take touches. Also `drawWhy`, `isPlaced` and `onEnd`.
- `diagrams/u1Scenes.tsx`, `u2Scenes.tsx`, `u3Scenes.tsx`, `u4Scenes.tsx` (new): frames and stills per unit. `u3Scenes` also has `DrawTool`, `DrawInput` (Practice / Test widget) and `DrawCheck` (a hand-built Check like MG7 SetClockCheck).
- `units/AnglesAreTurns.tsx` + `Test`, `MeasureWithAProtractor.tsx` + `Test`, `DrawAnAngle.tsx` + `Test`, `AddAndFindAngles.tsx` + `Test`, `ModuleTest.tsx`, `index.ts` (new or rewritten). The old units are kept unlisted as `*Old.tsx` (the Factors precedent). `cfuParts.tsx`, `lib/`, `Protractor.tsx`, `AngleFigure.tsx`, `pictures.tsx` and `angleGeometry.ts` were left as they were. The new code only uses `angleGeometry.ts`.
- Shell `MG8/MG8_AnglesAndProtractorLab.tsx`: rewritten from the Factors shell (tab stars, honest stars, skip-then-miss, Try one like it, Key Idea hidden on Tests, Module Test).
- Styles `MG8/MG8_AnglesAndProtractorLab_styles.css`: new color comment; `.ap-pop` (with reduced motion), `.ap-tool`, `.ap-try`.

Outside the lab folder (no edits to `shared/**` or `lab-base.css`):
- `src/utils/levelSubsections.ts`: the MG8 list now shows Lines, Angles & Shape Classification before Angles & Protractor (decision 1A). This only swaps two entries and adds a comment. `LAB_NEEDS` already had Lines as this lab's prerequisite.
- `src/pages/admin-glossary/glossaryData.ts`: a new entry, "iPad protractor (move, turn, draw)". The "Compare ways" levels now include MG8 Angles Units 2 and 4.
- `_planning/Grade-4/AnglesAndProtractorLab/plan.md` (rewritten; the old one is kept as `plan-2026-old.md`), `vocabulary.md` (new), `_planning/reviews/LAB_STATUS.md` (row updated).

## Decisions (all lead calls: Recommended option, Mr. Lee did not answer the mockup)

1A Lines lab first. Unit 1 recalls ray, angle, vertex, right, acute and obtuse, then adds degrees. New word: straight angle.
2A Unit 1 opens with the MG7 clock minute hand.
3A Turns past 180° appear in Unit 1 only.
4A The iPad protractor: drag, ⟲ handle, the violet ray's big dot, ±1°. Early problems have it placed; later ones say "Put the protractor on".
5A "Find the 0 on the black ray. Count up from it." Tens, then the small marks, then check against a right angle.
6A Blue numbers inside (0 on the right) and orange outside, everywhere including Tests. One Watch tab uses a one-color protractor.
7A Unit 2 Compare ways, a required Practice kind: turn the protractor, or read both numbers and subtract.
8A Unit 4 Compare ways, a required Practice kind: subtract, or count up to the next ten and on.
9A Unit 3 Test has 3 of 10 draw-its; the Module Test has 1. Exact whole degree.
10A The student types "☐ + n = ☐".
11A Overlap is one Watch tab with no graded item.
12A Colors: start ray black; turning ray, wedge and right-angle marks violet; parts blue and orange, the whole violet.
13A Unit names "Angles Are Turns", "Measure with a Protractor", "Draw an Angle", "Add Angles and Find Missing Angles". The unit ids are kept, so saved progress still matches.

## What was built, per unit (exact Check questions)

### Unit 1: Angles Are Turns (4.MD.5a, 4.MD.5b)
- **Watch pair:** the clock minute hand (quarter, two rays, vertex, half, three-quarter, full) and 360 tiny turns (1°, 1/360, 50°, 90°, 90 + 90 + 90 + 90 = 360). **Tabs:** "Right, acute, obtuse" (corner checker, 40°, 130°, 180° straight) and "Long rays, the same turn" (60°).
- **Now you try:** a violet ray on a dashed circle, with a readout (m/360 and its kind).
- **Check:**
  1. "A full turn is 360°. A quarter turn is ☐°." (90), then "What part of a full turn is 1°?" (1/360; also offers 1/100 and 1/90)
  2. "The minute hand turns from 12 to 9. What part of a full turn is that?" (3/4), then "How many degrees did the hand turn? ☐°" (270)
  3. "Which angle has more turn?" (A 40° with long rays, B 70° with short rays, or the same: B), then "Angle A is 40°. Make its rays twice as long. Now Angle A is ☐°." (40)
  4. "An angle turns through 125 one-degree angles. It measures ☐°." (125), then acute or obtuse (obtuse), then "125° is ☐° more than a right angle." (35)
- **Practice kinds:** turns, between, rayLength, oneDegree. Half of the turns and between draws are words only.
- **Test:** 10 questions, pass 9.

### Unit 2: Measure with a Protractor (4.MD.6)
- **Watch pair:** measure 40° (the protractor slides on, turns, then find the 0, count, read, check) and 130° (orange; "the blue number there is 50"). **Tabs:** "Between the marks (one color)" 67° and "Neither ray on 0 (two ways)" 30 → 110.
- **Now you try:** put the protractor on an angle; it says when it is on.
- **Check:**
  1. "Which numbers have their 0 on the black ray?" (the blue numbers), then "What is the angle? ☐°" (60; 120 gets "120 is on the orange numbers…")
  2. "Is this angle smaller or bigger than a right angle?" (bigger), then "What is the angle? ☐°" (145; 35 and 135 get reasons)
  3. "Put the protractor on the angle. Then measure it. ☐°" (75, with the live tool on a slanted angle)
  4. "Jo says: "Always read the blue numbers." Is Jo right?" (No; "Right! Jo is not right…"), then "Measure this angle. ☐°" (110; 70 gets "That is what Jo would read")
- **Practice kinds:**
  - placed: which numbers, read, acute or obtuse. A third of the draws are "Jo says the angle is x°. Is Jo right?", then which numbers Jo read.
  - between: to the degree, then how far from a right angle.
  - placeIt: the live tool, then the other color's number at the violet ray.
  - compare: Way 1 turns the protractor (its answer stays hidden until the pick); Way 2 reads both rays; subtract; then pick a way and a true reason.
- **Test:** 10 questions, pass 9. Placed right and left; between right and left (obtuse); which numbers + read; Jo + read; place it yourself (live tool); neither ray on 0; acute or obtuse + read; the other number.

### Unit 3: Draw an Angle (4.MD.6); now has a Check gate
- **Watch pair:** draw 65° (the protractor slides on, find the 0, count up, dot, ray, check) and draw 120° from a slanted black ray (orange 0). **Tabs:** "90° by eye" (checker) and "180° by eye".
- **Now you try:** turn the violet ray; it says "Your angle is m°." and its kind.
- **Check:**
  1. Draw a 35° angle (DrawCheck: Look here after the 2nd miss, the show-it after the 3rd), then "How many more degrees would make a right angle? ☐°" (55)
  2. "Which dot makes a 150° angle with the black ray?" (D; A sits at the other-scale 30), then "What do the orange numbers show at dot D? ☐" (30)
  3. Draw 100° on a slanted ray after putting the protractor on, then "Is a 100° angle acute or obtuse?" (obtuse)
  4. "Which angle is 90°?" (80°, 90°, 100°: B), then "How many 90° angles make a full turn? ☐" (4), then "A straight angle is ☐°." (180)
- **Practice kinds:**
  - benchmark: by eye with a grid and a 5° snap; half the draws are words only, including "You drew a m° angle. How many more degrees would make a straight angle?"
  - exact: protractor on; then to a straight angle, or from a right angle.
  - slanted: place it yourself, then acute or obtuse.
  - pickDot: which dot, then the other color's number. A third of the draws are "Mia wants m°. She draws her ray to dot X. Is Mia right?", then the angle that dot makes.
  - The draw tool sits in the picture box and the Check button in the step, like MG7's set-the-clock.
- **Test:** 10 questions, pass 9, including 3 draw-its handed in with Done (`grade` / `inputText`).

### Unit 4: Add Angles and Find Missing Angles (4.MD.7)
- **Watch pair:** 30° + 45° = 75° (then measured) and the whole 120°, a part 50°, n (50 + n = 120, count up, or subtract). **Tabs:** "Hidden wholes: 90°" (35 + n), "Hidden wholes: 180°" (130 + n), "A story" (a door opens 25°, then 40°), "Overlap" (two 70° angles, the whole is 110° not 140°).
- **Check:**
  1. "The blue part is 35°. The orange part is 45°. What is the whole angle? ☐°" (80; 10 gets "That subtracts"), then "How many more degrees would make a right angle? ☐°" (10)
  2. "The whole angle is 150°. One part is 60°. The other part is n. Find n. ☐°" (90; 210 gets a reason), then "Write the equation. ☐ + n = ☐" (60 + n = 150; the switched order gets "Switch them")
  3. "The whole is 110°. One part is 45°. Sam says: "Add the numbers you see. n = 155." Is Sam right?" (No; "Right! …"), then "What is n? ☐°" (65)
  4. "This is a right angle. One part is 28°. What is n? ☐°" (62; 152 and 118 get reasons), then "Write the equation. ☐ + n = ☐" (28 + n = 90)
- **Practice kinds:**
  - whole: half the draws are words only; then type part + part = whole (either order is accepted).
  - missingCompare: Compare ways.
  - missing: a labeled, right or straight whole; type ☐ + n = ☐, then n. A third of the draws are "Sam says n = x°".
  - three: three parts.
  - story: a door, a sprinkler or a fan; half have no picture; no printed computation.
- **Test:** 10 questions, pass 9: whole (picture), whole (words), missing, hidden 90, hidden 180, the typed equation + n, Sam + n, three parts, story add (words), story missing (words).

### Module Test
20 questions, 5 per unit in unit order, pass 19. One draw-it (Unit 3 exact). Stars come from `moduleStars`.

## Decisions beyond the plan (builder's calls)

- **Unit ids kept.** Saved stars and progress stay attached to the units.
- **Draw-its count either side.** A drawing is graded by the angle between the black and violet rays (0–180°). An angle of the right size drawn on the other side of the black ray counts as right.
- **Feedback clears on finger-up.** A wrong-draw line clears when the finger lifts (the new `ProtractorTool.onEnd`), not while dragging. In a browser test, a feedback line vanishing mid-drag scrolled the page under the pointer and the ray landed about 20° off.
- **Picture boxes fit the setup** (`geomOf` / `geomFor`), so slanted protractors and rays are never clipped. A protractor starting off to one side gets room below.
- **Protractor labels shrunk.** Inner numbers are 9.3 px and outer 9.8 px (viewBox units) to cut crowding near 90.
- **Draw tool starts away from the answer.** The violet ray starts 150° (or 30°) from the black ray, never on the answer.
- **Pick-a-dot dots.** The dots are the answer, the other-color trap (180 − m) and near misses ±10 or ±20, in order.
- **Reworded hints.** "Find the difference between…" became "Count up from…" or "Take the smaller number away…" (the grade-4 trap list).

## Verification

- `npx tsc --noEmit -p tsconfig.app.json`: no errors in this lab, the shell, `levelSubsections.ts` or the glossary.
- `npx eslint` on all new files and the shell: 0 errors. The warnings are the usual react-refresh ones that every lab has.
- `npx vite build`: passes (built to a temp folder, since deleted).
- `node scripts/check-tab-stars.mjs`: "Every unit with kinds can show tab stars."
- `node scripts/english-check.cjs --grade 4`: 631 strings, 0 over 18 words. The two "difference between" trap flags were fixed. The rest are passive or "on the N numbers" false positives.
- **Brute force** (Vite SSR, scratch script): 400 draws of every Practice kind and 300 of every Unit Test, plus 200 Module Tests. 0 issues: whole-number answers 0–360, valid and distinct choices, every bucket required, no sentence over 18 words, no em dashes, visuals render. Test Yes shares are 0.47 in Units 2–4.
- **Headless Edge** (harness, since deleted):
  - Every unit's Explore, each Practice kind and each Test opened with no console errors.
  - At 375, 768, 820, 1024, 1180 and 1366 px: no sideways scroll, no clipped buttons or text, no SVG past the screen.
  - Drag tests: the ray dot landed on 145°, 36° and 35° exactly. The wrong-scale line showed for 145° on a 35° task ("You counted from the 0 on the other side…") and the near-miss line for 36°. ±1° works. The protractor body drag snapped to (0, 0).
  - Wrong-answer walk on Unit 4 Check Q1: 10 → the "That subtracts" reason; 2nd miss → nudge + Look here; 3rd → the show-it; 80 → praise → follow-up.
- Screenshots: `screenshots/round-0/`. A few were taken before the last fixes: `u3-practice-*` before the tool moved into the picture box, and `u2-explore-a` before the label shrink.

## Open items for review round 1

- **Watch caption height (shared StepCarousel).** Captions of different lengths change the Watch height while it autoplays. A finger dragging the tool below it at that moment moves with the page. Seen in testing only while the first Watch was still playing.
- **Unit 4 pictures** have spare space at the top: the box is sized for the protractor that appears in the last Watch step.
- **Protractor numbers** near the top are still close together at phone width.
- **Test tool state.** A Unit 2 "place it yourself" Test question does not keep the protractor's position on "Previous question"; the typed answer is kept.
- **Not checked:** dark mode screenshots, the full app route (Lab map → CFU gate → Practice → Tests), and real touch on an iPad.

Still worth a manual pass on a real iPad before calling this done.
