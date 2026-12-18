# MG8 Angles & Protractor: curriculum review, round 1

- **Lab:** MG8 Angles & Protractor (`MG8_AnglesAndProtractorLab`), rebuilt 2026-12-17
- **Round:** 1 (full review), curriculum checker
- **Date:** 2026-12-17
- **Grade band assessed:** 4th grade and up (text-led reasoning, vocabulary and traps expected). The student is at grade-4 level, any age, measuring angles for the first time, alone on an iPad with read-aloud on, typing on the iPad keyboard, and moving the protractor and rays with a finger.
- **Plan used:** `_planning/Grade-4/AnglesAndProtractorLab/plan.md` and `vocabulary.md`. I took mockup cards 1A–13A as the plan. None of them is mathematically wrong or harmful. One of them (4A, protractor size) needs a follow-up; see C1-05.
- **Standards:** 4.MD.5a, 4.MD.5b, 4.MD.6, 4.MD.7 (`_planning/CCSS_K8_STANDARDS_REFERENCE.md`).
- **Evidence:**
  - Code read in full: the shell, 4 units, 4 Tests, the Module Test, `apKit`, `AngleNode`/`ProtractorTool`, and the u1–u4 scenes. The `*Old.tsx` files were ignored.
  - A brute-force script ran 3,000 draws of every Practice kind and 4,000 sittings of every Unit Test and the Module Test, through the shared `drawDistinct`.
  - Headless Edge at 820×1180 (and 1180×820 for sizes) on the dev demo page. I gave right and wrong answers, did drag tests, ran the Show me ladder and timed the Watch.
  - Screenshots are in `screenshots/round-1/r1-*.png`. The `e-*` files there belong to the English checker.
- **Assumed:** the live dev server had saved progress (the Check was already passed in Units 1–4), so I opened each Check with the "Check for Understanding" button. The page reloaded once mid-test because another agent's edit triggered hot reload. I redid those steps.

## 1. Verdict

**Ready after fixes.** The arc is sound and the protractor tool works well: it snaps, the wrong-scale feedback is good, and the ±1° buttons help. Two things are false, though. A Unit 1 story says the 270° turn "turns the short way". A Unit 3 Check reason names the wrong number for dot A. Several replays and right claims also hand the student the number the next box asks for. The biggest learning risk is the protractor size: it is always drawn at 330 px, so the 1° marks are about 2 px apart on an iPad. That is too small to read whole degrees, and reading whole degrees is the skill 4.MD.6 asks for.

**Counts:** Blocker 2 · Major 6 · Minor 11 · Polish 4

## 2. Top 5 changes

1. **Fix the two false statements** (C1-01, C1-02). Also stop ringing the right dot after one wrong pick (C1-03).
2. **Draw the protractor bigger.** Fill the picture box, about 520–600 px wide at 820 portrait (C1-05).
3. **Hold the Watch area at its tallest step list**, so the Now-you-try tool and the Check stop sliding down 420–480 px while the Watch plays (C1-06).
4. **End every Yes/No and pick replay before the follow-up's number.** Change the follow-up after a right claim so it asks real work, not the claim's printed number (C1-04, C1-07).
5. **Give the "by eye" kinds real variety and fair checking.** No Yes/No step should always be Yes, and the grid should work on a slanted ray (C1-08, C1-15).

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Angles Are Turns | Strong | OK | Strong | OK | OK | **Weak** (C1-01) | OK | **Weak** (C1-06) |
| 2 Measure | Strong | OK | Strong | OK | **Weak** (C1-04, C1-05) | Strong | **Weak** (C1-07) | **Weak** (C1-05, C1-06) |
| 3 Draw | Strong | OK | OK | **Weak** (C1-02, C1-03) | OK | **Weak** (C1-02) | **Weak** (C1-07, C1-08) | **Weak** (C1-05, C1-06) |
| 4 Add / missing | Strong | OK | Strong | OK | **Weak** (C1-04) | Strong | **Weak** (C1-07) | OK |
| Tests / Module | Strong | OK | Strong | n/a | OK | OK | OK (C1-07, C1-12, C1-13) | OK (C1-14) |

Standards map (Layer 1): no empty cells.

| Standard part | Unit | Practice kind | Test |
|---|---|---|---|
| 4.MD.5a: an angle is two rays with a shared endpoint, measured as a fraction of a circle | 1 | turns, between | U1 Q1–Q4 |
| 4.MD.5a: 1° = 1/360 | 1 | Check Q1 + oneDegree | U1 Q7 |
| 4.MD.5b: n one-degree angles = n° | 1 | Check Q4, oneDegree | U1 Q7 (1° angles) |
| 4.MD.6: measure in whole degrees | 2 | placed, between, placeIt, compare | U2 all, Module Q6–Q10 |
| 4.MD.6: sketch an angle of a given measure | 3 | exact, slanted, pickDot, benchmark | U3 Q1–Q3 (draw-its), Module Q11 |
| 4.MD.7: angle measure is additive | 4 | whole, three | U4 Q1, Q2, Q8, Q9 |
| 4.MD.7: unknown angle in an equation, real-world stories | 4 | missing, missingCompare, story | U4 Q3–Q7, Q10 |

## 4. All findings

### Unit 1: Angles Are Turns

**C1-01 · Blocker · Layer 6 (math)**: A Practice story says a 270° turn "turns the short way".
- **Who it hurts:** every student, in the Turns kind (words only). It is about 7% of Turns draws: words × clock story × three quarters.
- **Evidence:** `units/AnglesAreTurns.tsx:395`: `story = "The minute hand turns from ${CLOCK_NUM[s0]} to ${CLOCK_NUM[(s0 + q) % 4]}. It turns the short way, like a clock."`
  - With q = 3 the story reads "from 12 to 9. It turns the short way, like a clock."
  - The short way from 12 to 9 is a quarter turn (90°), but the answer is 270°. A student who reads carefully types 90 and is marked wrong.
  - For q = 2 "the short way" means nothing, because both ways are equal.
- **Fix:** Say "It turns the way a clock turns." (the Test already says "the way a clock turns", `AnglesAreTurnsTest.tsx:37`).

**C1-09 · Minor · Layers 5/3**: "In between" with the black ray as the start (non-word draws) asks "How many more degrees would make a right angle?", but the picture never shows the angle's size.
- **Who it hurts:** the first-timer who skips the green explain line. About 1 in 6 "In between" draws.
- **Evidence:**
  - `units/AnglesAreTurns.tsx:545–546`: the step-2 ask frame is `f.at.counted` ("It is less than a quarter turn.", no number). The only place the angle (55°) appears is step 1's explain, "Yes! 55° is between 0° and 90°." Screenshot: `r1-u1-practice-between-L0.png`.
  - In the words-only version of the same case, "An angle is 20° more than the black ray. How many degrees is it?" just asks back the printed 20. The brute force found the answer printed in the prompt in every such draw, about 10% of word draws.
- **Fix:**
  - Non-words: put the size in the step-2 prompt ("This angle is 55°. How many more degrees would make a right angle?") or label the wedge on the step-2 ask frame.
  - Words: drop L = 0 from the words branch (use 90 / 180 / 270 only, as the Test's `betweenWordQ` does).

**C1-20 · Polish · Layer 5**: Check Q3 draws "Angle B" (70°, ray length 32) so small that its turn is hard to see, and the "1°" label sits on top of the ray tip in the 1° frames.
- **Evidence:** `r1-u1-check-q3-miss2.png`, `r1-u1-check-q1b-miss2.png`.
- **Fix:** Use ray length 45–50 for B (keep the trap: A's tips still farther apart). Move the "1°" note 10 px out from the ray.

### Unit 2: Measure with a Protractor

**C1-04 · Major · Layers 5/7 (replays show a later answer)**: Three Check pick replays print the number the next box asks for (Unit 2 Q2 and Q4, Unit 4 Q3).
- **Who it hurts:** every student, including one who taps right, because a right tap also replays (`PlayShowOnRight`).
- **Evidence:**
  - **U2 Check Q2** "smaller or bigger" (`MeasureWithAProtractor.tsx:129`): the show-it runs `f145.at.read → check`, which captions "The violet ray crosses 145. The angle is 145°". The wrong-tap still is `f145.at.check`, which keeps the "145°" wedge label. The follow-up then asks "What is the angle? ☐°" = 145.
  - **U2 Check Q4** "Jo says: always read the blue numbers" (line 182): the show-it runs `zero → other` and passes "The violet ray crosses 110. The angle is 110°." The follow-up "Measure this angle. ☐°" = 110. Screenshot: `r1-u2-check-q4-yes.png`.
  - **U4 Check Q3** Sam's claim (`AddAndFindAngles.tsx:131`): the show-it runs `eq → sub`, ending "Or subtract: 110 − 45 = 65. So n = 65°." The follow-up "What is n? ☐°" = 65. Screenshot `r1-u4-check-q3-yes-replay.png` (replay mid-way).
- **Fix:** End each of these show-its on the decision frame:
  - Q2 → stop at the frame with the dashed right angle and no reading. Add a `check`-style frame before `read`, or use `{from: zero, to: zero}` plus the dashed 90° ray.
  - Q4 → stop at `zero` ("the 0 on the black ray is orange").
  - Sam → stop at `eq` (with no subtraction). Its wrong-tap line "n is a part, so it is less than 110" is enough.
  - This is checklist rule "A Yes/No replay ends on the decision".

**C1-05 · Major · Layer 8 (device) + 4.MD.6 "whole degrees"**: The protractor is always drawn at 330 px, so on an iPad the 1° marks are about 2.2 px (0.4 mm) apart.
- **Who it hurts:** every student, in every Unit 2–3 reading and drawing task. That is half the lab and the whole of 4.MD.6.
- **Evidence:**
  - Every protractor SVG measured 330×170 to 330×242 CSS px at both 820×1180 and 1180×820, inside a picture box about 520 px wide. R = 126 px, so each degree is 2.2 px of rim and the numbers are 9.3–9.8 px.
  - Screenshots `r1-u2-check-q2b-miss2.png` and `r1-u2-practice-between-ask.png`: the 102° ray lands on top of the crowded "100 / 110" labels. You cannot tell 98 from 102 without zooming. Zoom: `r1-protractor-zoom-top-x3.png`.
  - The Check and Tests ask for the exact whole degree (Unit 2 Test pass 9/10, Module 19/20). A student who has the idea can still fail on eyesight.
- **Fix:** Let `AngleNode` / `ProtractorTool` scale to the picture box width (the `fluid` prop is already on the tool's AngleNode). Draw it at about 560 px wide at 820 portrait and about 600 px at 1180 landscape, which doubles the mark spacing to about 4.5 px. The tool's hit areas already scale with the SVG CTM. Recheck the drag snap radii (18 px, 4°) after scaling. If the box can't grow, **needs the user's decision**: accept "within 1°" on reading items (the plan's 9A says exact).

**C1-16 · Minor · Layer 8 (builder open item: crowded numbers)**: Confirmed. Near the top, the blue numbers "110 100 90" run together ("110100") at iPad size, not only on a phone.
- **Evidence:** `r1-protractor-zoom-top-x3.png`.
- **Fix:** C1-05 mostly solves it. Otherwise, set the inner labels on a radius 6–8 px smaller near 70–110, or rotate the labels to the radius.

**C1-14 · Minor · Layer 8 (builder open item: Test tool state)**: Confirmed. On the Unit 2 Test's "Put the protractor on the angle" question, going to Previous question and back resets the protractor to its start, while the typed answer (99) is kept.
- **Evidence:** `r1-u2-test-q7-after-previous.png` (knob back at its start position, input still 99).
- **Fix:** Keep the tool's `{rot, dx, dy}` per question. Pass it as the question's saved state, or hold it in a module-level map keyed by the question object, as `DrawInput` does with `prev`.

### Unit 3: Draw an Angle

**C1-02 · Blocker · Layer 6 (math) + Layer 4**: Check Q2's reason for dot A is false.
- **Who it hurts:** the student who makes the exact mistake this question is built to catch (counting on the orange numbers).
- **Evidence:**
  - `units/DrawAnAngle.tsx:124`: `A: "Dot A is at 30 on the orange numbers. ..."`. Dot A is at local 30, which is **30 on the blue** numbers and **150 on the orange** numbers.
  - The student reached A by counting the orange numbers up to 150. The message tells them the orange number there is 30, which is false.
  - It also matches the follow-up's answer: "What do the orange numbers show at dot D?" = 30. Screenshot: `r1-u3-check-q2-dotA.png`.
- **Fix:** "Dot A is at 150 on the orange numbers. Their 0 is on the other side. Find the 0 on the black ray first."

**C1-03 · Major · Layer 4 (help gives the answer away)**: Check Q2's wrong-pick picture rings the right dot.
- **Evidence:** `units/DrawAnAngle.tsx:120`: `ring={m === "wrong" ? "D" : undefined}`. After one wrong tap, dot D (the answer) gets a ring, so the guesser taps the ringed dot. Screenshot: `r1-u3-check-q2-dotA.png`.
- **Fix:** Ring the blue 0 on the black ray on a miss (the step's real starting point). Ring D only in the show-it. `DotsStill` can take a `zero` prop like the protractor's `zero: s.scale`.

**C1-08 · Major · Layer 7 (mastery)**: In the "Right and straight" kind, the "Is it a right angle?" Yes/No is always Yes, and the word facts have fixed answers.
- **Evidence:** `units/DrawAnAngle.tsx:298`:
  - The "half" draw asks "Half of a straight angle is ☐°." (90) and then "Is it a right angle?" (always Yes).
  - The other word draws have fixed answers: 2 & 180, 4 & 2, 270 & 90.
  - Half of the benchmark kind's draws are these word facts, so the kind's star can be earned with no drawing at all.
- **Fix:**
  - Make the Yes/No real and about 50/50, e.g. "Half of a straight angle is ☐°." then "Ana says 3 of these make a full turn. Is Ana right?", or vary the number ("Is a 95° angle a right angle?").
  - Draw the word facts from a pool with changing numbers, e.g. "You drew 135°. How many more degrees make a straight angle?" (already in `toStraight`).
  - Lower the words share to about 1/3 so the by-eye drawing is most of the kind.

**C1-15 · Minor · Layers 4/5**: The by-eye right angle on a slanted black ray (bases 30° and 150°) says "Use the grid lines", but the grid does not turn with the ray.
- **Detail:** The check needs exactly 90° (5° snap), and a miss says only "not a right angle yet", without which way to turn.
- **Evidence:** `units/DrawAnAngle.tsx:239`, `diagrams/ProtractorTool.tsx:194`, `u3Scenes.tsx` `DrawTool` (grid always square to the page). Screenshot `r1-u3-practice-byeye.png` (flat base).
- **Fix:**
  - Use flat bases only (0 / 180) for by-eye, or rotate the grid with the black ray.
  - Add the direction: "Turn it a little more." / "Turn it back a little."

**C1-17 · Minor · Layer 4 (Show me fits its step)**: In "Pick the dot", the follow-up "What do the orange numbers show at dot B?" plays the same Show me as step 1 (count up to the dot), which never shows reading the other color.
- **Evidence:**
  - `units/DrawAnAngle.tsx` `pickDotProblem` visual: `if (help?.showMe) return <ShowMe from={f.at.zero} to={f.at.dot}/>` for every step.
  - The Check's follow-up Look here (`LOOK.count`) points at "count up from the 0" too.
- **Fix:** Add an `other` frame to `drawFrames` ("The orange number at the dot is 30.", like `measureFrames`' `other`) and use it for step 2's Show me. Point the Look here to Unit 3's own frame for it.

**C1-18 · Minor · Layer 8 (layout jump)**: In DrawCheck, the show-it after the 3rd miss is inserted above the draw tool and pushes it down about 250 px while the student's finger is on it.
- **Evidence:** `u3Scenes.tsx` `DrawCheck` (`{showing && <PictureBox>…}` before `<DrawTool>`). Screenshot `r1-u3-check-q1-miss2.png`.
- **Fix:** Put the show-it below the tool and the Check button, or reserve its height from the start.

**C1-21 · Polish · Layer 4**: `drawWhy` says "Count the small marks again" when the drawing is off by exactly 10°. That is a tens slip.
- **Fix:** Mirror `readStep`: if |m − want| = 10, say "Count the tens again."

### Unit 4: Add Angles and Find Missing Angles

**C1-19 · Minor · Layer 4 (wrong-answer walk)**: In the typed equation, putting n's value in the part box ("90 + n = 150") gets the generic "Part + n = whole. Which number is the whole?"
- **Evidence:** Check Q2 run, `r1-u4-check-q2-eq-miss2.png`.
- **Fix:** Add a `why` for "n + n = whole" ("90 is n. The first box is the part you know: 60."). Practice `eqStep` needs the same in `diagnose` (v[0] === w − k).

**C1-22 · Polish · Layer 4**: "Three parts" has a still picture only, so Show me plays no picture for its two new numbers.
- **Evidence:** `AddAndFindAngles.tsx` `threeProblem` (visual is a fixed `PartsStill`).
- **Fix:** Build `addFrames`-style frames for three parts (label each part, then the sum, then the whole arc) and pass them through `hold` / `planVisual`.

**(For the English checker)** "A door opens 81°. … How many degrees has it **open** in all?" and "It has **open** 25° so far": the `what` for a door is "open", not "opened" (`AddAndFindAngles.tsx` `storyProblem`, `AddAndFindAnglesTest.tsx` `THINGS`). The brute force found it in every door story.

### Across units (Practice + Tests)

**C1-06 · Major · Layer 8 (Explore holds its place; builder open item confirmed)**: While the Watch autoplays, everything below it (the "Now you try" tool and the Check) slides down 418–476 px.
- **Who it hurts:** a student who starts the Now-you-try drag or the Check while the Watch plays. The page moves under the finger, so a ray lands off target or a tap misses.
- **Evidence:**
  - I sampled the top of `.ap-try` every 0.5 s for 60 s from a fresh load at 820×1180: Unit 1 moved 476 px, Unit 2 418 px, Unit 3 446 px, in steps of about 70 px.
  - The cause is the pair-layout step list, which adds one caption card per step. It is not only the caption height. Screenshot `r1-u3-explore-after-autoplay.png` (7 cards on the left side, 1 on the right).
- **Fix:** Reserve the Watch area's height at its tallest example, step list included (checklist "Explore holds its place", MG7 Time C7-04). Or cap the step list to the current step plus a scroll, like MG7 Time's fix. Re-measure 0–120 s at 820×1180 and 1180×820.

**C1-07 · Major · Layer 7 (follow-ups are not copies)**: After a right claim, the follow-up asks for the number the claim already printed. In Unit 4, a wrong claim is also always "the whole plus the part".
- **Evidence (brute force):**
  - **Unit 3 Practice "Pick the dot" (Mia):** "Mia wants a 100° angle. She draws her ray to dot B. Is Mia right?" → (Yes) → "What angle does dot B make with the black ray? ☐°" = 100. The answer is printed in about 17% of pickDot draws (`DrawAnAngle.tsx:361–366`). Same in the **Unit 3 Test** Q6 (`miaQ`) and **Module Test** Q13, 50% of sittings.
  - **Unit 4 Practice "Find n" (Sam):** "Sam says n = 82°. Is Sam right?" → (Yes) → "n = ☐°" = 82, in 16.5% of draws (`AddAndFindAngles.tsx:332–333`). Same in the **Unit 4 Test** Q7 and **Module** Q18, 50% of sittings.
  - Sam's wrong claim is always w + k (line 332), so "the claim is bigger than the whole → No" decides every Sam question without any work.
  - **Unit 2 Test** Q6 / **Module** Q8 (`joClaimQ`): "Jo says this angle is 71°. Is Jo right?" → "What is the angle? ☐°" = 71 when Jo is right. Practice does it in the safe order (read first, then Jo).
- **Fix:**
  - Unit 2 Test: read first, then the Jo claim, as Practice does.
  - Mia (right) → ask the other color's number at that dot (180 − m) or "How many more degrees to a right angle?"
  - Sam (right) → ask the equation, or "How many more degrees would make the part a right angle?"
  - Draw Sam's wrong claims from several slips: w + k, w − k ± 10 (a counting slip), k (the part copied). Keep each slip kind at 15–35% and "claim > whole" under 60% (checklist "Pick the wrong-claim kind first").

**C1-10 · Minor · Layer 7 (Tests: no answer printed in another question)**: The lab's Tests do not tag their questions, so the shared no-repeat only blocks identical wording.
- **Measured share of sittings where a typed answer of 10 or more appears in another question's text:** Unit 1 57.7%, Unit 2 14.4%, Unit 3 45.7%, Unit 4 45.4%, Module 89.6%.
- Most are chance matches of random two-digit numbers. These are real:
  - Unit 1 / Module: Q9 "An angle is 270°. How many more degrees make a full turn?" prints 270 / 180 / 90 next to Q1–Q2 "How many degrees is a three-quarter turn?"
  - Unit 3: Q7 "How many 90° angles make a straight angle?" sits next to Q8 "Half of a straight angle is ☐°" (90).
- **Fix:** Tag each question with its answers (`keyed`, or mbKit's `tagQ` + `distinctQ`) and redraw on a clash. Drop 90 / 180 / 270 from `toFullQ`'s pool (use 200, 225, 250, 300, 315, 330).

**C1-11 · Minor · Layer 7 (Test spreads)**: Some Test slots repeat the same answer too often.
- Unit 1 Test Q2 (`turnDegreesQ`): 270 in 67% of sittings (q from [2, 3, 3]).
- Unit 1 Q7 (1° angles): 90 or 360 only (51/49).
- Unit 3 Q7: 2 or 4 only. Q8: three fixed answers.
- **Fix:**
  - Q2: draw q from [1, 2, 3] evenly, or use a start number so the turn varies (from 3 to 12 = 270, from 9 to 3 = 180).
  - Unit 1 Q7: also ask "How many 1° angles fill a half turn / three quarters?"
  - Unit 3 Q7/Q8: see C1-08.

**C1-12 · Minor · Layer 7 (Tests never repeat)**: Unit 2 Test Q1 and Q2 ask "What is the angle?" on the same reading in 7.3% of sittings (e.g. both 150°, once with the black ray right and once left). That is one fact asked twice.
- **Fix:** Draw Q2's ten from the tens Q1 did not use (or `keyed` by the angle).

**C1-13 · Minor · Layer 3 (Check → Practice order)**: The Unit 4 Check asks n first and the equation second (Q2, Q4). Practice "Find n" and the Test ask for the equation first. The Key Idea says "write part + n = whole. Then count up or subtract".
- **Fix:** In Check Q2 and Q4, ask "Write the equation" first, then n, so the equation is the tool, not an afterthought.

**C1-23 · Polish · Layer 8**: While dragging in the Unit 2 Check Q3 tool, the picture box jumps 7–13 px (the old feedback line clears and the ring appears).
- **Evidence:** tool vertex y 578 → 585 → 572 across one move-and-turn.
- **Fix:** Reserve the feedback line's height.

## 5. Persona walkthroughs (highlights)

- **The student with a gap (reads the wrong scale), Unit 3 Check Q2.** They count the orange numbers to 150 and tap A. The lab tells them "Dot A is at 30 on the orange numbers" (false: it is 150) and rings dot D, so they tap D and pass. The trap is never fixed, and the next box asks "What do the orange numbers show at dot D?" (30), which the false line just mentioned. See C1-02 and C1-03.
- **The first-timer, Unit 2 Check Q2–Q4.** They tap "smaller" and watch the show-it read "The violet ray crosses 145. The angle is 145°", then type 145 in the next box. Q4 works the same way with 110. They pass the Check without ever reading a protractor on their own. See C1-04.
- **The procedure-follower, Unit 4 "Find n" with Sam.** They learn "Sam's number is bigger than the whole → No", and when Sam is right they copy his number into n. Both steps are clean, both count toward the star, and no subtraction was done. See C1-07.
- **Any student on an iPad, Unit 2 Explore.** They start the "Now you try" protractor while the Watch is still playing. The tool slides down 70 px each step, and their drag lands off target. See C1-06.
- **What worked:**
  - The wrong-scale draw (145° for 35°) got "Your angle is 145°. You counted from the 0 on the other side…", the best feedback in the lab (`r1-u3-check-q1-wrongscale.png`).
  - Place-it-yourself: dragging the body snapped the center onto the vertex, and the ⟲ handle snapped onto the black ray on the first try (`r1-u2-check-q3-placed.png`).

## 6. What's working well

- **Clear path through the four standards.** The lab moves turn → degrees → measure → draw → add. Each unit has a Check that gates Practice, and Practice has four or five kinds with tab stars. `check-tab-stars.mjs` passes, and Yes/No claims are right 49–51% in every slot.
- **Each unit tackles a real misconception.** Unit 1 covers ray length (the trap where the tips sit far apart but the turn is smaller). Units 2–3 cover the wrong scale, with named lines for 180 − m. Unit 4 covers "a part is less than the whole" and overlap.
- **The protractor tool is a good iPad design.** Only the handles take touches, the center and edge snap, there are ±1° buttons, feedback clears on finger-up, and the draw tool starts away from the answer.
- **The Watch steps are honest.** They teach "find the 0 on the black ray, tens, then small marks, then check against a right angle" on every protractor, and the same frames power the Show me (Practice ladder checked on "Between the marks": wrong, wrong + hint + Look here ring on the blue 0, Show me counts 10…100 then 101, 102, Try one like it).
- **Compare ways is built as a required kind in Units 2 and 4.** Way 1's answer stays hidden until the pick, as the rule says.
- The Key Idea is hidden on Tests, the Check stays open after it is passed, and Try one like it plus honest stars come from the shared shell.

## 7. Rule gaps (proposed builder lines; source: MG8 Angles & Protractor round 1, grade scope noted)

1. **Tool pictures scale to their box (grades 3–5 measuring tools; source C1-05).** "A measuring tool (protractor, ruler, scale) is drawn to fill its picture box, at least 520 px wide at 820×1180. Its smallest asked mark is at least 4 CSS px apart at every screen size; measure it at the 6 sizes."
2. **Pick-check wrong pictures (all grades; source C1-03).** "A PickCheck `picture(m === "wrong")` may ring where to start (the 0, the vertex, the first part), never the right choice. The right choice is ringed only in the show-it."
3. **Reasons for a wrong pick are checked like answers (all grades; source C1-02).** "The brute force reads every fixed `why` line against the picture's numbers: a number a `why` says is 'at' a place must be the number the picture shows there."
4. **Story words state the direction the math uses (all grades; source C1-01).** "A turn story names its direction the way the answer counts it ('the way a clock turns'). Never write 'the short way' unless every draw is the short way."

## 8. What I could not check

- **The full app route** (Lab map → locks → Check gate → Practice → Tests). The `/levels/...` routes are admin-only behind login. I used the dev demo page, which already had saved progress (the Check was passed in every unit).
- **Real touch on an iPad.** The drags were mouse events via CDP. They exercise the same pointer handlers, but not palm rejection, scroll-versus-drag on a real finger, or Safari.
- **Real iPad speech.** Speech was stubbed. I read the captions, not the voice.
- **Dark mode.**
- **Every Show me on every step.** I ran the full ladder on Unit 2 "Between the marks" and the Check ladders in Units 1–4. The other kinds' Show me frames were checked from code (`hold` plans), not on screen.
- I measured sizes at 820×1180 and 1180×820 only, not all 6 sizes.
