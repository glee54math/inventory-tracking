# MG8 Angles & Protractor: curriculum review, round 2 (re-review)

- **Lab:** MG8 Angles & Protractor (`MG8_AnglesAndProtractorLab`)
- **Round:** 2, re-review (curriculum checker). Inputs: `round-1-merged.md`, `round-1-fixes.md`.
- **Date:** 2026-12-17
- **Grade band assessed:** 4th grade and up. The student works at grade-4 level, can be any age, is measuring angles for the first time, and works alone on an iPad. Read-aloud is on, typing uses the iPad keyboard, and the protractor and rays move by finger.
- **Standards:** 4.MD.5a, 4.MD.5b, 4.MD.6, 4.MD.7.
- **Not re-raised:** E1-01 ("Right!" praise in a right-angle lab). It is waiting for Mr. Lee.
- **Evidence:**
  - **Code read:** all 4 units, the 4 Tests, the Module Test, `apKit`, the u1–u4 scenes, the lab CSS, and the two shared edits (`shared/tts/mathSpeech.ts`, `KCheck` `TypeCheck pair`).
  - **Brute force:** 3,000 draws of every Practice kind and 3,000 sittings of every Test, through the shared `drawDistinct`. The script is in the scratchpad.
  - **Browser:** headless Edge on port 9352 against the dev page, with a speech stub that logs every spoken line.
    - Unit 1 Check at 820×1180. Unit 2, 3 and 4 Checks at 1180×820, **including the Unit 3 drags**: draw with the wrong numbers, a tens slip, a small-mark slip and the right answer, and move and turn the protractor in Q3.
    - Practice wrong-answer walks in Units 1 and 4.
    - Watch stability for 70 s: Unit 3 at 820×1180 and Unit 4 at 1180×820.
    - Clipping scan at the 6 sizes.
  - **Screenshots:** `screenshots/round-2/r2-*.png`. The `e2-*` files there belong to the English checker.
- **Assumed:** the dev page had saved progress, so every Check was already passed. I opened each Check with its button. The page reloaded once during the Unit 2 Check (hot reload), so I redid those steps.

## 0. Status of last round's fixes

| ID(s) | Status | Evidence |
|---|---|---|
| C1-01 + E1-08 ("the short way") | **Fixed** | "…from 12 to 9, the way a clock turns." The 90° wrong answer gets "That is the rest of the turn…". The clock story's hint picture still turns the other way: see C2-06. |
| C1-02 (false dot A reason) | **Fixed** | Browser: "Dot A is at 150 on the orange numbers. Their 0 is on the other side…" (`r2-u3-check-q2-dotA-1180.png`). |
| C1-03 (ring on the answer dot) | **Fixed** | A wrong pick rings the blue 0 on the black ray, not dot D (same screenshot). |
| C1-04 (replays print the next answer) | **Fixed** | Unit 2 Q2 now stops at "the violet ray goes past it", with no reading (`r2-u2-check-q2-wrong-1180.png`). Unit 2 Q4 stops at the 0. Unit 4 Q3 stops at "45 + n = 110". Unit 3 Q2 counts "10, 20, and on to 150". |
| C1-05 + C1-16 (protractor too small) | **Partly fixed** | Now you try, Practice, Tests and the Unit 3 Check tools are 609 px wide (4.15 px per degree), and the numbers no longer overlap. **The Check pictures are still smaller:** 492 px at both sizes (3.4 px per degree), 404 px (2.75 px per degree) once the follow-up column opens in landscape, and the Unit 2 Q3 tool is about 500 px at 1180×820. See C2-03. |
| C1-06 (Watch pushes the Check down) | **Fixed, but caused a new problem** | The Check stayed in place for 70 s (Unit 3 at 820×1180: 0 px; Unit 4 at 1180×820: 0 px). The fix hides every earlier step card, though: see C2-07. |
| C1-07 (follow-up copies the claim; Sam's slips) | **Fixed, small new problem** | Mia right → the other color's number. Sam right → the equation. Jo on the Test → read first. Sam's slips are about a third each. New: Sam's "Yes!" line prints the numbers the equation box asks for (C2-09). |
| C1-08 (benchmark Yes/No always Yes) | **Fixed, small new problem** | Yes 50% (brute force). Words are 1/3 of draws, with changing numbers. The follow-ups now lean on two fixed answers: see C2-08. |
| C1-09 + E1-10 ("In between") | **Fixed, but caused a new problem** | The from-0 case now prints the size in the question. In the other picture case, the "Yes!" line right above step 2 prints step 2's answer: see **C2-02**. |
| C1-10 / C1-11 / C1-12 (Test leaks, spreads, repeats) | **Fixed** | 0.0% of sittings print a typed answer in another question (Units 1–4 and the Module Test). Unit 1 Q2: 33/33/34%. Unit 3 Q7: 34/34/32%, Q8 Yes 50%. Unit 2 Q1/Q2: no repeated reading. |
| C1-13 (Unit 4 Check order) | **Fixed** | Q2 and Q4 ask "☐ + n = ☐" first. Both blanks work, with "Switch them…" and "90 is n…" lines (`r2-u4-check-q2-miss2-1180.png`). |
| C1-14 (Test protractor resets) | **Fixed** (code; the fixer verified it in the browser) | `memo` on `placeItQ`. |
| C1-15 (by-eye on slanted rays) | **Fixed** | Flat bases only. A missed corner says "a little more" or "back a little". |
| C1-17 (Show me for the other numbers) | **Fixed** | The `other` frame is used in "Pick the dot" step 2 and in the Check Q2 follow-up. |
| C1-18 (show-it pushes the draw tool) | **Fixed** | The show-it sits under the tool (`r2-u3-check-q1-miss3-1180.png`). |
| C1-19 (n typed in the part box) | **Fixed** | Browser: "90 is n. The first box is the part you know: 60." |
| C1-20 (Angle B too small) | **Fixed** | `r2-u1-check-q3-miss2.png`. |
| C1-21 (off by 10 when drawing) | **Fixed** | Browser: "Your angle is 110°. Count the tens again." |
| C1-22 (Three parts has no Show me picture) | **Fixed** | Browser: the Show me adds the two known parts, then takes them from the whole (`r2-u4-three-showme-820.png`). |
| C1-23 | Verified last round | No change. |
| E1-02 (degree speech) | **Fixed** | Spoken: "1 degree is one three-hundred-sixtieth of a full turn.", "That is a 35 degree angle." The shared rule was tested: "21°" → "21 degrees", "1°C" → "1 degree C". "/90" and "/360" appear only in this lab. |
| E1-09, E1-11, E1-22, E1-28 | **Fixed** (spot-checked) | Wording belongs to the English checker. |
| E1 notes: Test Q10 practiced; words item printed its answer | **Fixed** | `kindProblem` practices Q10. The brute force found no word draw that prints its own answer (the Ray length "still the same" step is the concept, so it is not counted). |
| E1 note: Check Q1 Look here / voice twice | **Look here: fixed. Voice twice: dev only** (see "Noticed list" below). The Look here it now plays gives away the answer: see **C2-01**. |

**Count:** 21 rows. 17 fixed. 4 fixed but with a new problem (C1-06, C1-07, C1-08, C1-09). 1 partly fixed (C1-05). 0 not fixed. 0 made worse.

### The fixer's "Noticed, not fixed" list: confirmed or ruled out

| Item | Verdict |
|---|---|
| KCheck speaks first-miss reasons (and two-button show lines) twice | **Ruled out: dev only.** `src/main.tsx` wraps the app in React `StrictMode`. In dev, StrictMode runs a new element's mount effect twice, so `ReadAloud`'s `autoRead` fires twice. That matches the pattern exactly: twice only when the feedback line first appears (first miss, and the first two-button tap), once afterwards. In a production build the effect runs once. Even in dev, `play()` calls `stop()` first, so a real voice cancels the first reading and only the stub logs two. The same thing explains the DrawCheck praise said twice, because dragging clears the line and Check mounts it again. |
| "Angle A" read as "Angle eigh" | **Ruled out: intended.** `mathSpeech.ts` `LETTER_A = "eigh"` (2026-12-09, MG7 Division) is the spelling that makes the voice say the letter name "ay". The stub logs the spelling, not the sound. "n" → "en" works the same way. |
| Two-button wrong taps show the show-it text, not the reason | **Ruled out: by design** (KCheck: "a wrong tap goes straight to the show line"; Mr. Lee's two-button rule 2026-12-05). I read every two-button show line in this lab's Checks (U1 Q4b; U2 Q1, Q2, Q4; U3 Q3b; U4 Q3). Each one names the reason. The `why` text on those questions is never shown (harmless). |
| Shared fill-in miss line with an em dash | **Confirmed** (`shared/engine/StepProblem.tsx:337`). The em dash is the English checker's. In this lab it appears on two-blank fill-ins with no `diagnose`, and on `eqStep` mistakes it doesn't name. Part of C2-04. |
| Number steps falling back to "Not yet. Look at the diagram and try again." | **Confirmed** (`StepProblem.tsx:65/315`). It is a real wrong-answer-walk finding where a common mistake has no line of its own: C2-04. |
| Landscape protractor off-center | **Confirmed.** At 1180×820 the 609 px protractor sits left-aligned in a 761 px box: 21 px gap on the left, 131 px on the right (`r2-u2-practice-read-1180.png`). Polish, C2-12. |

## 1. Verdict

**Ready after a few fixes.** Round 1's false statements, answer-ringing and replay leaks are gone. The Unit 3 drag Check works with every wrong drawing I tried (wrong numbers, tens slip, small-mark slip). Two new Major problems need fixing first:

- In Unit 1, the very first Check question's Look here says the answer aloud: "A quarter turn is 90°."
- In one Unit 1 Practice case, the "Yes!" line prints the angle that the next box asks for.

**Counts (new findings):** Blocker 0 · Major 2 · Minor 9 · Polish 4.
**Last round:** 17 Fixed · 4 Fixed with a new problem · 1 Partly fixed · 0 Not fixed.

## 2. Top 5 changes

1. **Point Unit 1 Check Q1's Look here at a step that doesn't say "90°"** (C2-01).
2. **Stop the "In between" range line from printing the angle** before "How many degrees is the angle?" (C2-02).
3. **Give the common wrong answers their own lines:** Three parts, "Draw it" step 2, tens and small-mark slips in the Unit 2 Check, and far range picks (C2-04).
4. **Draw the Check protractors at the Practice size** (609 px), including in landscape with the follow-up column (C2-03).
5. **Make each Unit 3 Check follow-up's Look here open a step that teaches it** (C2-05). Use the clock picture for clock stories (C2-06).

## 3. Scorecard (round 2)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Angles Are Turns | Strong | OK | OK | OK | OK (C2-06) | Strong | **Weak** (C2-01, C2-02) | OK |
| 2 Measure | Strong | OK | Strong | OK (C2-04) | OK | Strong | OK | OK (C2-03, C2-10) |
| 3 Draw | Strong | OK | OK (C2-05) | OK | OK | Strong | OK (C2-08) | OK (C2-11) |
| 4 Add / missing | Strong | OK | Strong | OK (C2-04) | OK | Strong | OK (C2-09) | Strong |
| Tests / Module | Strong | OK | Strong | n/a | OK | Strong | Strong | OK |

## 4. All findings

### Unit 1: Angles Are Turns

**C2-01 · Major · Layers 3/7 (Look here says the answer)**: Check Q1, "A full turn is 360°. A quarter turn is ☐°." Its Look here plays the Watch step "90 one-degree angles make a quarter turn. A quarter turn is 90°."

- **Who it hurts:** the first-timer who skips the Watch, and the guesser.
- **What happens:**
  - With skip-then-miss, a first miss greys the Check and plays that step automatically. The voice says "…A quarter turn is 90 degrees." Then the student types 90 and the first question of the gating Check is passed.
  - The 2nd-miss "Look here!" button opens the same step.
- **Evidence:**
  - `units/AnglesAreTurns.tsx:190`: `look={LOOK.quarter}`. `LOOK.quarter` opens `exDeg.at.quarter` (`:70`).
  - Browser log after one wrong answer (360): "…¦ 90 one-degree angles make a quarter turn. A quarter turn is 90 degrees."
  - Screenshots `r2-u1-check-q1-miss2.png` (Check locked, "Watch this part first") and `r2-u1-q1-lookhere-watch.png` (the step on screen).
- **Also, milder:** Unit 2 Check Q1's Look here (`LOOK.zero`, the 40° example) reads "It is on the blue numbers", which is the word to pick. It is a two-button question, so the show line already says it after one wrong tap; no extra harm.
- **Fix:** Point Q1 at `LOOK.turn`/`exDeg.at.one`, or at a new `moreSpots` step "Cut the full turn into 4 equal quarter turns." with no number. Keep `LOOK.quarter` for the Q2 follow-up (270), where 90 is a tool, not the answer.

**C2-02 · Major · Layer 7 (answer printed above its step)**: In Practice "In between", on a picture draw whose angle is past 90°, step 1's "Yes!" line prints the angle. Step 2, right under it, asks for that angle.

- **Example:** "Yes! 335° is between 270° and 360°." Then "It turns 65° past the 270° line. How many degrees is the angle? ☐°" = 335.
- **Who it hurts:** the procedure-follower. They copy the number from the green line and get a clean solve toward the star.
- **How often:** about 1 in 3 "In between" draws (picture mode is 1/2, and L ≠ 0 is 4/6 of those).
- **Evidence:** `units/AnglesAreTurns.tsx:469` (`explain: Yes! ${m}° is ${RANGES[L / 90]}.`) and `:515`. Browser walk (Practice → In between): the explain line on screen above step 2. The English checker's `e2-u1-between-explain-leak.png` shows the same thing.
- **Fix:** Make the range explain say only the range, e.g. "Yes! It is between 270° and 360°.", on the picture path. The story path asks m first, so its explain may keep m.

**C2-06 · Minor · Layer 5 (picture matches the story)**: A clock story ("The minute hand turns from 12 to 9, the way a clock turns.") gets a hint and Show me picture that is not a clock.

- **What it shows:** a generic turn from a random start ray (here pointing down), counting quarter turns counter-clockwise. The story says "from 12" and "the way a clock turns".
- **Who it hurts:** the student who reads the direction carefully. This is the same direction confusion round 1 fixed in the words.
- **Evidence:** `units/AnglesAreTurns.tsx:396`: `f = turnFrames(b, m)` for every words draw. Screenshot `r2-u1-practice-turns-miss2.png`.
- **Fix:** For `clock` draws, use `clockFrames(q)` (as the Check does) for the plan, starting at the story's start number.

### Unit 2: Measure with a Protractor

**C2-03 · Minor · Layer 8 (C1-05 leftover)**: The Check pictures did not get the bigger protractor.

- **Measured** (`svg` width; 1° of rim = 2.44 × width / 358 px):
  - Q1 and Q2 pictures: 492 px at 820×1180 and at 1180×820 (3.4 px per degree).
  - Once a follow-up opens beside the question in landscape: 404 px (2.75 px per degree), for the Q2 follow-up that asks for 145 (`r2-u2-check-q2b-ask-1180.png`).
  - The Q3 tool at 1180×820: zoom 1.40, about 500 px.
  - Practice, Tests and the Unit 3 Check tools are 609 px.
- **Who it hurts:** every student in the gating Check, mostly in landscape. The Check's readings are 60, 145, 75 and 110, all multiples of 5, so this is Minor, not Major.
- **Fix:** Let the Check `PictureBox` grow to the column width for this lab's protractor pictures (`AngleScene` zoom BIG, `fluid`), or stack the follow-up under the picture for protractor questions in landscape. Re-measure ≥ 4 px per degree at the 6 sizes.

**C2-10 · Minor · Layer 8 (landscape with the keyboard; unverified on a real iPad)**: Measure and Draw Practice in landscape are now one column (protractor above the steps).

- **Measured:** at 1180×820, the protractor's top to the "Between the marks" Check button is 626 px. In portrait it is 599 px of 1180.
- **The risk:** with the iPad keyboard open in landscape (about 400 px), the protractor scrolls out of view while the student types the reading. After a miss they can't re-read the protractor without closing the keyboard.
- **Fix (pick one):**
  - Keep two columns in landscape, with the picture column wide enough for ≥ 4 px per degree.
  - Make the picture sticky.
  - Accept the trade-off (needs the lead's call).
- **Check:** measure at 1180×(820 − keyboard) on an iPad.

### Unit 3: Draw an Angle

**C2-05 · Minor · Layer 3 (Look here fits its step)**: Three Unit 3 Check follow-ups open a Watch step that does not teach them.

| Check part | Look here opens | Problem |
|---|---|---|
| Q1 follow-up, "How many more degrees would make it a right angle?" | `LOOK.count`: "Count up from it: 10, 20, … to 65." | Nothing about 90 |
| Q3 follow-up, "Is a 100° angle acute or obtuse?" | `LOOK.slant`: "The 0 on the black ray is orange." | Nothing about acute or obtuse |
| Q4 follow-ups, "How many 90° angles make a full turn?" and "A straight angle is ☐°." | `LOOK.eye`: "Turn the violet ray to make a square corner." | Not about either question |

- **Evidence:** `units/DrawAnAngle.tsx:144, 186, 210–211`. Screenshot `r2-u3-check-q1b-miss2-1180.png` (Look here! under Q1's follow-up).
- **Fix:**
  - Q1 follow-up: open the 65° example's `check` step ("less than a right angle", with the dashed 90° ray).
  - Q3 follow-up: open the 120° example's `check` step.
  - Q4 follow-ups: open the "180° by eye" example (it has no `spot` yet). Add a step "4 right angles make a full turn: 90, 180, 270, 360."

**C2-08 · Minor · Layer 7 (spreads)**: The typed follow-ups in "Right and straight" lean on two fixed answers.

- **Measured:** 2 in 47% of draws and 4 in 38% (brute force, 3,000 draws). A by-eye right angle is always followed by 4. A straight angle is always followed by 2. "Is a 90° angle a right angle? Yes" is always followed by 2.
- **Also:** "How many right angles make 180°?" is followed by "How many more degrees make a full turn?", whose answer is 180, the number printed in step 1 (3.8% of draws).
- **Who it hurts:** the guesser, who learns "square corner → 4, straight → 2". The drawing is still the real work, so this is Minor.
- **Evidence:** `units/DrawAnAngle.tsx:312–313, 328–329`.
- **Fix:** Vary the follow-up: "How many more degrees would make a straight angle / a full turn?", "How many of these make 270°?". Skip t = 180 for the "more to a full turn" step.

**C2-11 · Minor · Layer 8**: In Check Q3 ("place it yourself", 100° on a slanted ray) at 1180×820, the protractor's start position covers part of the "+1°" button and the "Violet ray:" row.

- **Details:** the protractor starts turned 50°. The +1° button's top-right corner hits the protractor's `path`; its center is still tappable. The overlap is gone once the protractor is placed.
- **Evidence:** `r2-u3-check-q3-ask-1180.png`, and an `elementFromPoint` test.
- **Fix:** Start the tilt toward the open side (`startFor(s, 1, +25)` for this setup), or give `geomFor(…, loose)` more room below (80 → 120 px).

### Unit 4: Add Angles and Find Missing Angles

**C2-09 · Minor · Layer 7 (Yes/No explain says more than the decision)**: In Practice "Find n", when Sam is right, the "Yes!" line prints the numbers the next box asks for.

- **Example:** "Yes! 28 + 62 = 90." Then "Write the equation. ☐ + n = ☐" (28, 90).
- **Why it matters:** on the right-angle and straight-angle draws, this names the hidden whole (90 or 180), which is exactly what that kind teaches the student to find.
- **How often:** about 1 Find n draw in 6.
- **Evidence:** `units/AddAndFindAngles.tsx:329`.
- **Fix:** "Yes! Sam is right." Keep the sum for the equation's own explain.

### Across units

**C2-04 · Minor · Layer 4 (wrong-answer walk)**: Common wrong answers still get a generic line.

| Where | Wrong answer typed | What the student gets |
|---|---|---|
| U4 Practice "Three parts, one missing", step 2 (`AddAndFindAngles.tsx:357`, no `diagnose`) | 68 (whole − one part) and 145 (added) | "Not yet. Look at the diagram and try again." (`r2-u4-three-showme-820.png` walk) |
| U4 "Three parts", step 1 | 4 (subtracted the parts) | the same generic line |
| U3 "Draw it", step 2 (`DrawAnAngle.tsx:338–339`, no `diagnose`) | 90 − m (to a right angle when straight was asked), m itself | generic |
| U4 `nStep` | a tens slip (n ± 10) | generic |
| U2 Check Q3, protractor already placed | 70 or 80 (small-mark slip) | "Slide the center mark onto the vertex…" |
| U2 Check Q1 follow-up | 50 (tens slip) | generic nudge |
| U2 Check Q4 follow-up | 100 (tens slip) | generic nudge |
| U2 Check Q2 follow-up | 135 (a tens slip) | "Count the small marks again past 140" |
| U1 "In between" range pick (`AnglesAreTurns.tsx:470`) | "between 0° and 90°" for a 335° turn (the most likely mistake: seeing the small gap) | "Not that one. Look again." (`why` only covers the two neighbours of the right range, and for L = 0 one of them is the right answer) |
| Two-blank fill-ins with no `diagnose` (U2 and U4 Compare ways way 2, U4 "Add the parts" equation, U4 story equation) | any mistake | the shared em-dash line |

- **Fix:** Add `diagnose` / `why` lines:
  - n ± 10 → "Count the tens again."
  - |v − answer| < 10 on a reading → "Count the small marks past 70 again."
  - Three parts: W − a → "Take away both parts you know: 27 + 23 first." and a + b + W → "That adds. n is a part."
  - Draw it step 2: 90 − m → "That makes a right angle. A straight angle is 180°."
  - Range pick, far wrong → "The violet ray turned almost all the way around. Look at the shaded part."
  - U2 Compare ways way 2: 180 − a → "Read the blue numbers."

**C2-07 · Minor · Layers 3/8 (the C1-06 fix hides the worked steps)**: The lab CSS hides every Watch step card except the current one (`MG8_AnglesAndProtractorLab_styles.css:370–377`).

- **What a returning student sees:** only the last line. For example, Unit 4 "A missing part" shows only "Or subtract: 120 − 50 = 70. So n = 70°." The equation and count-up steps are gone unless they press Back (`r2-u4-watch-1180.png`).
- **Look here:** it now shows a step with nothing before it. The shared player's design says "nothing is replaced or disappears" and that Look here "pauses there with the earlier steps on screen".
- **What the fix did right:** the Check no longer moves (0 px in 70 s, measured).
- **Fix (needs the lead's or Mr. Lee's call):**
  - Reserve the full height with all cards, as MG7 Time C7-04 did. This costs about 450 px of page.
  - Or show the cards in a fixed-height list that scrolls to the current card.
  - Or keep one card (calmer).

### Polish

- **C2-12 · Polish · Layer 8:** In landscape, the 609 px Practice protractor is left-aligned in a 761 px box (21 px / 131 px gaps). Center it (`margin-inline: auto` on the problem visual's svg). (Confirms the fixer's note.)
- **C2-13 · Polish · Layer 7:** Unit 2 Practice, "Do you agree with Jo?" The explain plus step 1's line decide step 3 ("Which numbers did Jo read?"):
  - A wrong claim gets "Right! Jo read the wrong numbers.", so the answer is the other color.
  - A right claim gets "Yes! Jo read it well.", so the answer is the color step 1's line named.

  Fix: drop "the wrong numbers" ("Right! Jo's number is not the angle."). Then the student has to find which color shows Jo's number.
- **C2-14 · Polish · Layer 5:**
  - Unit 3 Check Q2's replay and show-it make their own unlettered dot, so the replay never shows "dot D" (`r2-u3-check-q2-right-replay-1180.png`). Ring the D position with its letter.
  - Unit 3 Check follow-ups that are separate cards repeat the number ("1." twice, "3." twice).
- **C2-15 · Polish · Layer 5:** In "Three parts", the unknown third part is drawn blue like part 1, and the whole's label ("95°") sits on a ray (`r2-u4-three-showme-820.png`). Give n its own tone, or move the whole label out past the arc.

## 5. Persona walkthrough highlights

- **The first-timer who skips the Watch, Unit 1 Check Q1.** They type 360. The Check greys, the Watch jumps to "90 one-degree angles make a quarter turn. A quarter turn is 90°", and the voice reads it. They type 90 and pass the first gate question without working anything out (C2-01).
- **The procedure-follower, Unit 1 "In between".** They see "Yes! 335° is between 270° and 360°." and type 335 into "How many degrees is the angle?" A clean solve (C2-02).
- **The student with a gap (adds instead of subtracting), Unit 4 "Three parts".** They type 145, then 68. Both times they get "Not yet. Look at the diagram and try again." The Show me ("95 − 50 = 45") finally fixes it, but the two misses never named the mistake (C2-04).
- **What worked (Unit 3 drag Check, 1180×820):**
  - A drawing on the wrong numbers got "Your angle is 80°. You counted from the 0 on the other side…".
  - A tens slip got "Your angle is 110°. Count the tens again.".
  - The protractor snapped onto the vertex and the slanted black ray on the first drag and turn.
  - The show-it appeared under the tool, which did not move.

## 6. What's working well

- The Unit 3 draw Check and Practice tools are big (609 px), snap well and give the best feedback in the lab. They name the drawn angle and the kind of mistake.
- Every Check replay now stops at the decision. No Check picture or replay shows a later box's number (checked in the browser on U2 Q2 and Q4, U3 Q2, U4 Q3).
- The Unit 4 Check now goes equation → n. The typed "☐ + n = ☐" gives named lines for the switched equation, "n in the part box" and "straight instead of right".
- Tests: 0.0% answer leaks across 3,000 sittings of each Test, no repeated readings, Yes 50–51% on every claim slot, and each benchmark answer about a third of the time.
- The shared speech rule is narrow and correct: "1 degree", "a 35 degree angle", "one three-hundred-sixtieth"; other degrees still "degrees". Tab stars pass (`check-tab-stars.mjs`). No clipped text at the 6 sizes.

## 7. Rule gaps (proposed lines for `math-lab-builder.md`)

1. **Look-here steps are read against the answer (all grades; source C2-01, MG8 Angles round 2).** "The brute force reads the caption and `speak` of the Watch step each Check part's `look` opens (`lookFrom` or `moreSpots`). If that step states the part's answer (or the word to pick), point the part elsewhere. Skip-then-miss plays it automatically after one miss."
2. **Explains are read against later steps (all grades; source C2-02, C2-09).** "The brute force reads every step's `explain` (it stays on screen above the next step) against every later step's answer, not only prompts and pictures. A range or Yes/No line states the decision only."
3. **Watch fixes keep the step list (all grades; source C2-07).** "To keep the Check from moving, reserve the Watch's height (all step cards) or use a fixed-height scrolling list. Never hide earlier step cards in lab CSS. The shared player promises nothing disappears, and Look here shows the earlier steps."
4. **Check tools match Practice tools (grades 3–5 measuring tools; source C2-03).** "A measuring tool in the Check is drawn at the same size as in Practice (≥ 4 px per smallest mark) at the 6 sizes, including when a follow-up column opens beside it."

## 8. What I could not check

- Real iPad speech, real touch and the iPad keyboard height. The landscape keyboard concern in C2-10 is not verified.
- Production-build speech (the doubled reading is explained from code and StrictMode, not run in a production build).
- I walked every Check in the browser. In Practice I walked only Unit 1 Turns and In between, and Unit 4 Three parts. The other Practice kinds were checked from code and the brute force.
- The Unit 2 Test "place it yourself" memo (I relied on the code and the fixer's screenshot).
- Dark mode.
