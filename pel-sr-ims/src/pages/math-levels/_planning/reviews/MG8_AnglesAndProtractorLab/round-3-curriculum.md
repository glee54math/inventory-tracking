# MG8 Angles & Protractor: curriculum review, round 3 (re-review, final round this sitting)

- **Lab:** MG8 Angles & Protractor (`MG8_AnglesAndProtractorLab`)
- **Round:** 3, re-review (curriculum checker). Inputs: `round-2-merged.md`, `round-2-fixes.md`, `round-2-curriculum.md`.
- **Date:** 2026-12-17
- **Grade band assessed:** 4th grade and up. The student works at grade-4 level (any age), measures angles for the first time, works alone on an iPad with read-aloud on, types on the iPad keyboard, and moves the protractor and rays by finger.
- **Standards:** 4.MD.5a, 4.MD.5b, 4.MD.6, 4.MD.7 (no scope change since round 2).
- **Not re-raised:** E1-01 ("Right!" praise in a right-angle lab), still waiting for Mr. Lee. Items the merge marked Skip (E2-47, dev-only double speech).
- **Evidence:**
  - **Code read:** all 4 units, `apKit` (new `WatchCarousel` / `HoldHeight`), `u1Scenes`, `u3Scenes`, `u4Scenes`, the lab CSS and the shell's new keyboard watcher.
  - **Brute force:** 4,000 draws of every Practice kind and 2,000 sittings of every Unit Test and the Module Test (the round-2 script, re-run), plus a new wrong-answer walk: 1,500 draws per kind, trying ±10, +1, the step before's answer, 90, 180 and 360 on every typed step and recording which ones get only the generic line.
  - **Browser:** headless Edge on port 9352 (closed when done), speech stub logging every spoken line. Unit 1 Check Q1 (820×1180) and Practice clock story; Unit 2 Check, all 4 questions, right and wrong answers (820×1180 and 1180×820); Unit 3 Check, all 6 parts with drags (1180×820); Unit 4 Practice "Three parts, one missing" with Show me (820×1180); Watch hold for 60 s (Unit 4, 1180×820); landscape Practice in Units 2 and 3 with the new pinned picture (1180×820).
  - **Screenshots:** `screenshots/round-3/r3-*.png`.
- **Assumed:** the dev page had saved progress (stars, Checks passed), so each Check was opened with its button. In Unit 3 the Watch had not played yet, so the first miss on Q1 ran skip-then-miss (it played the right Look here step).

## 0. Status of last round's fixes

| ID(s) | Status | Evidence |
|---|---|---|
| C2-01 (+E2 note) U1 Q1 Look here said "90°" | **Fixed** | Wrong 360, then 4, then Look here!: the Watch plays step 8, "A full turn is 360°. It is cut into 4 equal quarter turns." No 90 in the caption, voice or picture (`r3-u1-q1-lookhere-820.png`). |
| C2-02 + E2-35 "In between" praise printed the angle | **Fixed** | Brute force: 0 "In between" explains print a later answer (picture way now "Yes! The violet ray is between 270° and 360°."). |
| C2-07 Watch hid earlier step cards | **Fixed** | Unit 4 at 1180×820, sampled every 5 s for 60 s while the Watch played: Check top 1390 px every time (0 px movement), Watch box 807 px; all 6 step cards of the first example on screen (`r3-u4-watch-hold-1180.png`). Unit 1 Look here shows steps 1–8 with step 8 highlighted (`r3-u1-q1-lookhere-820.png`). |
| C2-03 Check protractors too small | **Fixed** | Unit 2 Check pictures 609 px wide at 820×1180 and at 1180×820, the follow-up now under the picture (`r3-u2-q1-miss2-820.png`); Q3 tool 609 px. |
| C2-04 + E2-36 + E2-42 generic miss lines | **Fixed where listed; more remain** | Every line the merge listed is there: "Count the tens again.", "Count the small marks again past 140.", "Take away both parts you know, not just one.", "That adds. n is a part…", "That subtracts…", Unit 3 Q2 "Count up by tens again from 35." The new wrong-answer walk still finds common slips with only the generic line: see **C3-03**. |
| C2-05 U3 follow-up Look heres | **Fixed, small new problem** | Q2 opens the 65° "less than a right angle" step; Q5 the 120° check step; Q6 "full turn" and "straight angle" open the two new 90° steps (`r3-u3-q6-full-lookhere-1180.png`, `r3-u3-q6-straight-lookhere-1180.png`). The new steps draw the right angles as small overlapping squares and never count them: **C3-02**. |
| C2-06 clock story hint not a clock | **Fixed** | "From 6 to 12" story: the hint picture is the clock, from 6, clockwise, quarters numbered 1, 2 (`r3-u1-clock-miss2-820.png`). |
| C2-08 "Right and straight" follow-ups 2 / 4 | **Fixed, small new problem** | By-eye 90: 2 / 3 / 4 / 6 / 270 each 18–21%; by-eye 180: 2 / 3 / 4 / 6 each 21–25%; words draws spread. The new "How many 15° / 30° / 45° / 60° angles fill this angle?" steps have only a text Show me: **C3-05**. |
| C2-09 Sam right printed the equation | **Fixed** | `AddAndFindAngles.tsx:367`: "Yes! Sam is right." Yes 49% (brute force). |
| C2-10 landscape keyboard / protractor off screen | **Fixed, but caused a new problem (Major)** | The pinned picture works (stays at the top while scrolling, `r3-u2-prac-between-scrolled-1180.png`), but it now **covers the step under it**: Show me text, "Got it", the answer box and feedback slide under it. See **C3-01**. |
| C2-11 U3 Q4 start covers +1° | **Fixed** | At 1180×820 the −1° / +1° centers hit their buttons (elementFromPoint). |
| C2-12 landscape off-center | **Fixed** | Centered in its box (`r3-u2-prac-between-scrolled-1180.png`). |
| C2-13 Jo lines decided the color | **Fixed** | Code: "Yes! Jo read the numbers whose 0 is on the black ray." / "Right! Jo's number is not the angle." |
| C2-14 U3 Q2 replay dot / numbering | **Fixed** | The right-tap replay ends on the lettered "D" dot (`r3-u3-q3-replay-end-1180.png`); the Check is numbered 1–6. |
| C2-15 unknown part n colored like part 1; whole label on a ray | **Fixed, small new problem** | n is a dashed orange outline and the whole label is off the rays. Once n is found (Show me end, done picture) it turns blue, part 1's color: **C3-06**. |
| E2-37 "dot A make" | **Fixed** | "Dot A makes an angle with the black ray. How many degrees is it?" (`DrawAnAngle.tsx:480`). |
| E2-38 … E2-46 (English) | **Spot-checked, fixed** | Door only when ≤ 110° in all; "…did it open in all? Call it n."; U4 Check Q2/Q4 step on its own line. Wording belongs to the English checker. |
| Tab bar at 820 | **Fixed, polish note** | All 4 units and the Module Test show at 820 (`r3-u1-open-820.png`); the rail now takes 3 rows (about 147 px) pinned at the top: **C3-07**. |

**Count:** 18 rows. 11 Fixed. 5 Fixed with a small new problem (C2-05, C2-08, C2-15, C2-04 partly, tab bar). **1 Fixed but caused a Major new problem (C2-10).** 0 Not fixed. Shared items the fixer logged (em-dash fill-in line, E2-40, PictureBox max-width) were not re-checked.

## 1. Verdict

**Ready after one fix.** Every round-2 finding was addressed and the Checks now behave well in the browser: the right Look heres, full-size protractors, named reasons for the common slips, a Watch that never moves the Check, and 0% Test leaks or repeats. One new Major problem: the round-2 landscape fix pins the Practice picture at the top of the screen, and on iPad landscape it then **hides the step under it**. After Show me in Units 2 and 3 the page scrolls to the end, and the "Here's how" text and the "Got it" button sit under the pinned picture, so a finger tap hits the picture.

**Counts (new findings):** Blocker 0 · Major 1 · Minor 4 · Polish 3.
**Last round:** 11 Fixed · 5 Fixed with a small new problem · 1 Fixed with a Major new problem · 0 Not fixed.

## 2. Top changes (ranked)

1. **Stop the pinned landscape picture from covering the steps (C3-01).** Simplest: remove the pin (accept C2-10's trade-off) or pin only while the step's box is below the picture.
2. **Count the right angles in the new Unit 3 Watch steps (C3-02)**, so "How many 90° angles make a full turn?" has a picture that shows 1, 2, 3, 4.
3. **Give the remaining common slips their own lines (C3-03)**, starting with "90" on a multi-quarter turn and "the angle itself" in "How far from a right angle?".
4. Make the "In between" acute / obtuse pick something the range step hasn't already decided (C3-04).
5. Give the new fill follow-ups a Show me picture (C3-05).

## 3. Scorecard (round 3)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Angles Are Turns | Strong | OK | Strong | OK (C3-03) | Strong | Strong | OK (C3-04) | Strong |
| 2 Measure | Strong | OK | Strong | OK (C3-03) | Strong | Strong | Strong | **Weak** (C3-01) |
| 3 Draw | Strong | OK | OK (C3-02) | OK (C3-05) | OK (C3-02) | Strong | Strong | **Weak** (C3-01) |
| 4 Add / missing | Strong | OK | Strong | OK (C3-03) | OK (C3-06) | Strong | Strong | Strong |
| Tests / Module | Strong | OK | Strong | n/a | OK | Strong | Strong | OK |

## 4. All findings

### Across Units 2 and 3 (landscape Practice)

**C3-01 · Major · Layers 4/8 (new problem from the C2-10 fix): the pinned Practice picture covers the step under it on iPad landscape.**

- **Who it hurts:** every student in landscape (1180×820, 1133×744, 1366×1024) in Unit 2 and Unit 3 Practice, worst for the stuck student who opens Show me.
- **What happens:**
  - The lab CSS (`MG8_AnglesAndProtractorLab_styles.css:439–446`) makes `.problem-visual` `position: sticky; top: 0; z-index: 3` with a solid background. It is 511 px tall (565 px while Show me plays its step list) in an 820 px screen.
  - **Show me:** in Unit 2 "Between the marks" and Unit 3 "Draw it", two misses then Show me scrolled the page to its end on its own. The "Here's how" text and the "Got it" button are then under the pinned picture: elementFromPoint at "Got it" hits the picture. The screen shows only the picture and an empty band below it (`r3-u2-sticky-showme-1180.png`, `r3-u3-sticky-showme-1180.png`). The student has to guess to scroll up about 150 px.
  - **Answer box:** with the box scrolled to mid-screen (what a focus scroll does), the question, the answer box and the Check button are under the picture (`r3-u2-sticky-center-1180.png`; covered: the input at y = 413, the feedback line, and both buttons).
  - The keyboard switch (`data-kb-open`) turns the pin off only while the iPad keyboard is open; Show me, Got it, the choice buttons and the draw Check button need no keyboard, so the pin is on for them.
- **Not a Blocker:** scrolling up a little brings "Got it" back into the band under the picture. But a stuck student sees a picture with nothing under it, which is exactly the moment the lab is meant to help.
- **Evidence:** `r3-u2-sticky-center-1180.png`, `r3-u2-sticky-showme-1180.png`, `r3-u2-sticky-step2-1180.png`, `r3-u3-sticky-showme-1180.png`; `cov()` check in the browser: "COVERED: … BUTTON:Got it@468" (Unit 2) and "@474" (Unit 3).
- **Fix (pick one; the first is the smallest):**
  - Remove the pin (undo C2-10's CSS and the `data-kb-open` watcher) and accept the round-2 trade-off: in landscape the student scrolls up to see the protractor again. The C2-10 concern was never verified on a real iPad.
  - Or keep two columns in landscape (picture left at ≥ 609 px, steps right) for Measure and Draw Practice, so nothing overlaps.
  - Or pin only while the current step's box is below the picture: turn the pin off during Show me and whenever the active step's top is under the picture's bottom.
  - Whatever is chosen, re-run the check: elementFromPoint at the center of every input, button and feedback line in each state (ask, 1st miss, 2nd miss, Show me playing, Got it, next step) at 1180×820, 1133×744 and 1366×1024. Target: 0 covered.

### Unit 1: Angles Are Turns

**C3-04 · Minor · Layer 7 (a follow-up the step before already decided)**: In "In between", picture draws, the acute / obtuse pick always matches the range just picked.

- **What happens:** L = 0 draws ("between 0° and 90°") always ask "Is a 35° angle acute or obtuse?" → acute. L = 90 draws ("between 90° and 180°") always → obtuse. That is 2 of every 3 picture draws (`AnglesAreTurns.tsx:538, 550`).
- **Who it hurts:** the procedure-follower, who learns "the second button is the range I just picked". It is a two-button step, so the star risk is small.
- **Fix:** On the L = 0 path ask the step the Test asks ("How far is m° from a right angle?" is already step 2) and drop the pick; on the L = 90 path replace the pick with "How far past a right angle is it? ☐°" (k), or keep the pick only on draws where the picture is shown without the range step (the "kind" mode already does this well).

### Unit 3: Draw an Angle

**C3-02 · Minor · Layers 3/5 (new problem from the C2-05 fix)**: The two new 90° Watch steps don't show the right angles you are meant to count.

- **What happens:** "Put 2 right angles side by side…" and "Keep adding right angles until they go all the way around, a full turn." draw each right angle as a 26 px square-corner mark at the vertex. The 2 or 4 marks overlap into one small box in the middle of the cross (`r3-u3-q6-full-lookhere-1180.png`), and neither step counts them.
- **Why it matters:** these are the Look-here steps for Check Q6's "How many 90° angles make a full turn? ☐" and "A straight angle is ☐°." Mr. Lee's own-test rule 2 (2026-12-15) asks for a Watch frame that counts the items one by one when a "How many…?" question depends on it.
- **Evidence:** `diagrams/u3Scenes.tsx:89–91` (`square: true, r: 26`).
- **Fix:** Draw each right angle as a filled quarter wedge (alternating blue / orange, radius 40–60, as the Unit 1 "four" step does) with a number 1, 2 (and 3, 4) on it, and say "1, 2 right angles" / "1, 2, 3, 4 right angles" in the captions. Don't add the degree totals (the Check asks 180).

**C3-05 · Minor · Layer 4 (new follow-ups without a Show me picture; from the C2-08 fix)**: The by-eye follow-ups added in round 2 ("How many 15° angles fill this angle?", "…30° / 45° / 60°…", "How many angles like this make 270°?", "How many more degrees would make a full turn?") get a text-only Show me ("90 ÷ 15 = 6.") over the still finished picture.

- **Who it hurts:** the student with a gap, who can't picture "fill with 15° angles".
- **Why it is only Minor:** Unit 1 "Fill a turn" teaches the idea with `fillFrames`, and the hint ("Count by 15s to 90") points the way.
- **Evidence:** `DrawAnAngle.tsx:376–390`; `drawStep`'s visual (`:305–319`) only draws a Show me for step 0.
- **Fix:** For step 1 Show me, reuse `fillFrames(k, 90 | 180)` from `u1Scenes` (and the quarter-turn frames for 270 / full-turn), or drop the fill variants and keep the 2 / 3 / 4 / 270 ones, which the new C3-02 frames will teach.

### Unit 4: Add Angles and Find Missing Angles

**C3-06 · Polish · Layer 5 (new problem from the C2-15 fix)**: In "Three parts, one missing", the unknown part is a dashed orange outline while it is n, then turns into a filled blue wedge (part 1's color) once found, on the Show me end and the done picture (`r3-u4-three-showme-end-820.png`).

- **Fix:** In `partsPic` (`u4Scenes.tsx:23`) keep the third part orange when its label is its found value (pass a `found` flag from `threeFrames`'s `sub` frame), so the color does not change between the question and the answer.

### Across units

**C3-03 · Minor · Layer 4 (wrong-answer walk, Mr. Lee's rule 1)**: The round-2 lines are in, but common slips still get only "Not yet. Look at the diagram and try again." (from the new walk: share of draws with no own line).

| Where | Likely wrong answer | Generic in |
|---|---|---|
| U1 Turns, "How many degrees is it / this turn?" (`AnglesAreTurns.tsx:405`) | 90 (counted one quarter on a half or three-quarter turn); 30 or 45 on a clock story (minutes, not degrees) | 61–68% of draws (every q ≥ 2); browser: 90 on "from 6 to 12" got the generic line |
| U2 Between the marks, "How far is m° from a right angle?" (`MeasureWithAProtractor.tsx:334`) | m itself (the angle typed again); ± 10 | 100% |
| U3 Pick the dot, "Dot X makes an angle…" and "What do the orange numbers show at dot X?" (`DrawAnAngle.tsx:453–483`) | ± 10 (tens slip) | 100% |
| U2 Place it yourself, "The orange numbers show ☐…" (`:365`) | ± 10 | 100% |
| U4 Add the parts, "What is the whole angle?" (`AddAndFindAngles.tsx:260`) | ± 10 (an addition slip) | 100% |
| U1 In between, "How far is m° from a right angle?" and "It turns k° past the L° line" (`:546, :577`) | ± 10 | 99% / 100% |
| U3 Right and straight, "…make a straight angle?" / "How far is k° from 90°?" (`:335, :365`) | ± 10 | 100% |

- **Fix:** Add the same short lines the lab already uses: v = 90 when q ≥ 2 → "That is one quarter turn. Count all the quarter turns."; v ∈ {15, 30, 45} on a clock story → "That is minutes. How many degrees did it turn?"; v = the angle → "That is the angle. How far is it from 90°?"; |v − answer| = 10 → "Count the tens again." / "Add the tens again." Never print the answer.

### Polish

- **C3-07 · Polish · Layer 8:** At 820×1180 the wrapped unit rail is 3 rows (about 147 px) and stays pinned at the top while scrolling (`r3-u1-q1-lookhere-820.png`), which leaves less room for the picture and boxes, more so with the keyboard open. Shorten the labels at ≤ 860 px (e.g. "1 Turns", "2 Measure", "3 Draw", "4 Add", "Module Test") so they fit on one or two rows.
- **C3-08 · Polish · Layer 7 (coincidences):** "Find n", Sam right, the part you know equals n (k = n, e.g. "Sam says n = 90°", then "☐ + n = 180" wants 90): 9 in 4,000 draws. U4 Compare ways, way 2 prints "count up from 35 to 40, then to 80", where the landing ten equals the second jump (w = 2t): about 7.6% of draws. Redraw when k = n, and when t = w − t.

## 5. Persona walkthrough highlights

- **The first-timer on an iPad in landscape, Unit 2 Practice "Between the marks".** Two wrong readings, then Show me. The page jumps to its end. The pinned protractor fills the screen and plays its steps; under it is an empty band. The "Here's how" text and "Got it" are behind the protractor. Without knowing to scroll up, the student is stuck on a screen that is meant to get them unstuck (C3-01).
- **The student with a gap, Unit 1 Turns clock story "from 6 to 12".** First try 360 got "360° is a full turn. This turn is only part of one." (good). Second try 90 (one quarter) got "Not yet. Look at the diagram and try again." The clock picture with quarters numbered 1, 2 then shows what to do (C2-06 works), but the line didn't name the slip (C3-03).
- **The skipper, Unit 3 Check Q1.** A miss before the Watch played locked the Check and played "Count up from it: 10, 20, … then 5 small marks to 65." Wrong drawings got their reasons: "Your angle is 150°. Find the 0 on the black ray…", "Your angle is 45°. Count the tens again.", and on the slanted ray "Your angle is 80°. You counted from the 0 on the other side." Good.

## 6. What's working well

- **Look heres:** every Look here tried in the browser opens a step that teaches its question and never says the answer. U1 Q1's step 8 is a model: it names the 4 equal quarter turns and leaves the 90 to the student.
- **Checks:** the Unit 2 and Unit 3 Checks give a named reason for every slip tried: tens, small marks, other color, "That is to a straight angle", "Switch them", "Take away both parts you know".
- **Protractors:** 609 px in every Check, Practice and Test protractor (4.15 px per degree).
- **Watch:** it holds its place (0 px movement over 60 s) and keeps every step card on screen, as the shared player promises.
- **Tests:** 0% answer leaks and 0 repeated prompts in 2,000 sittings of each Test. Every Yes/No slot is right 49–51% of the time, and so is every Practice claim.

## 7. Rule gaps (proposed lines for `math-lab-builder.md`)

1. **Pinned pictures never cover the work (all grades, iPad landscape; source C3-01, MG8 Angles round 3).** "A picture made sticky (pinned) must never cover the step's text, boxes, buttons, feedback or Show me. Check with elementFromPoint at the center of every input, button and feedback line in every state (ask, misses, Show me playing, Got it, next step) at 1180×820, 1133×744 and 1366×1024; target 0 covered. If the picture is more than half the screen tall, don't pin it: use two columns instead."
2. **Count-it Watch frames for 'how many' follow-ups (all grades; source C3-02).** "When a Watch step is the Look here for a 'How many X make Y?' question, its picture draws each X big enough to see at arm's length (not an overlapping corner mark) and numbers them 1, 2, 3…; the caption counts them without saying the total asked."

## 8. What I could not check

- A real iPad: real touch, the keyboard's height, and whether `visualViewport` resizes as the shell expects (C2-10's keyboard part). C3-01 was measured in headless Edge at iPad sizes; the covering does not depend on the keyboard.
- Real speech and a production build (the doubled readings in the log are React StrictMode in dev).
- Practice walks in the browser beyond Unit 1 Turns (clock), Unit 2 Between the marks, Unit 3 Draw it and Unit 4 Three parts. The other kinds were checked by code, the brute force and the wrong-answer walk.
- The Unit 2 Q3 and Unit 3 Q4 "put the protractor on" questions accept a right answer without the protractor being placed. The earlier rounds didn't raise this and I didn't re-weigh it.
- Dark mode; the English details (the English checker's).
