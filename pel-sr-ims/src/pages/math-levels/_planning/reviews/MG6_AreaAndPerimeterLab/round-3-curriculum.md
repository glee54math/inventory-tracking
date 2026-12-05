# MG6 Area & Perimeter Lab: Round 3 Curriculum + Design Check (last round)

- **Lab:** MG6 Area & Perimeter (3.MD.5, 3.MD.6, 3.MD.7a–d, 3.MD.8)
- **Round:** 3 (re-review after `round-2-merged.md` and `round-2-fixes.md`)
- **Date:** 2026-12-05
- **Grade band:** 2nd–3rd (iPad, read-aloud on, no on-screen number pad)
- **Checker:** math-lab-curriculum-design-checker (read-only on lab code)
- **Assumptions:**
  - The lead's calls in `decisions-2026-12-05.md`, `round-1-merged.md` and `round-2-merged.md` count as approved. That includes "any cut that makes two rectangles is right".
  - The fixer's own calls in `round-2-fixes.md` §1 are judged below (section 0b), not assumed.
  - Paths are relative to `src/pages/math-levels/MG6/AreaAndPerimeterLab/` unless shown in full.
- **How I checked:**
  - I read every changed file: U3 and U4 units and Tests, `diagrams/scenes3.tsx`, `diagrams/scenes4.tsx`, `diagrams/CutPick.tsx`, the Module Test, and the U5 same-fence code.
  - A brute-force script (vite `ssrLoadModule`, scratchpad only): 4,000 draws of every U3 and U4 Practice type, 20,000 L draws for the equal-parts check, and 1,500 sittings each of the U3, U4 and U5 Tests and the Module Test.
  - I walked the app in headless Edge (vite on port 9964, a temporary harness page, own profile). The harness, the profile and the server are gone now.
  - Walked: U3 and U4 Watch, Check (wrong, wrong, Look here), Practice (wrong, wrong, Show me, Got it, then a miss) and Test. Spot-checked U1, U2 and U5, plus Module Test Q16, Q17 and Q25.

## 0. Status of last round's fixes

| ID | Status | Evidence |
|---|---|---|
| C2-01 (no picture after Show me on Choose the cut) | **Fixed** | `units/AreaDistributiveProperty.tsx:760-768` falls back to the cut after 5. Since C2-08 every line is right, so Show me on step 1 can't be reached at all. After a non-5 cut, Show me on the green step keeps its picture, and so does a miss on the pink step: `r3c-u3-cut-non5-showme-820.png`, `r3c-u3-cut-after-gotit-miss-820.png`. |
| C2-02 (green / pink asked over gray parts) | **Fixed** | Parts are tinted on the cut frame. Seen in the U4 Test green-part question (`r3c-u4-test-q2-green-820.png`), Its own side (`r3c-u4-ownside-ask-820.png`), Cut across (`r3c-u4-cutl-across-green-miss2-820.png`) and Stairs teal (`r3c-u4-stairs-step3-miss-820.png`, `r3c-module-q16-stairs-820.png`). The corner frames correctly drop the tint (`r3c-u4-test-q7-stairs-820.png`, which is really the Q6 corner question). |
| C2-03 (empty Look-here box) | **Fixed** | The plain shape sits above the tap widget in U3 and U4. Show hint lights rows of 5 and rings the top: `r3c-u3-cut-hint-before-820.png`, `r3c-u4-cutl-before-820.png`. |
| C2-04 (Stairs labels hidden) | **Fixed** | Two-line "7 rows / of 2" labels sit in their own columns. Readable at 820 and 1366×768 (`r3c-u4-stairs-step3-miss-*.png`). |
| C2-05 (pink rows = 2 about half the time) | **Fixed** | Its own side step 1: 5 / 4 / 2 / 3 at 28.8 / 25.8 / 23.1 / 22.3%. U4 Test Q3: top 28.3%. Module Q17: top 29.9%. |
| C2-06 (Stairs answers bunch up) | **Fixed** | The top answer per step is 14.1%, 23.9%, 24.3% and 12.5%. |
| C2-07 (Look here for 20 lands on "20 + 6 = 26") | **Fixed** | The Watch L is now 25 + 6 = 31 and the corner is 40 − 9 = 31. No Look-here frame for Check Q1 or Q4 shows 20. (A different, older number match is logged as C3-02.) |
| C2-08 + E2-33 (any cut is right) | **Fixed** | A cut after 3 on 4 rows of 7 gets ✓ and "That works. Rows of 5 are easy to add, too." The green, pink and whole steps use the student's cut (12, 16, 28), and the wrap-up says "A cut after 5 works too." A cut after 3 on 8 wide (pink is rows of 5) correctly gets "Rows of 5 are easy to add." |
| C2-09 (replay changes what "green" means) | **Fixed** | After a solve by cutting across, the replay reads "The other way: cut down." / "The left part: 6 rows of 5 …" / "How many rows does the right part have?" (from the text log of the run). |
| C2-10 (Polish, pick explain) | **Fixed** | "Cut across: the top part is 6 − 3 rows." |
| C1-25, C1-27 (shared) | Not fixed (by the list) | The "Turn on sound" banner still covers the bottom of every 820 screen until it is closed (every r3c shot). Shared, as before. |

**Totals:** 10 Fix items. **10 Fixed**, 0 Not fixed, 0 caused a new problem. The fixer's own sizes call (0b, call 2) causes one new Minor: C3-01.

### 0b. The fixer's own calls

| Call | Judgment |
|---|---|
| 1. The dashed lines start after 2 (no part 1 wide) | **Agree.** "R rows of 1" would print the answer, and 2 to Cn − 2 still gives 3–5 real choices. |
| 2. Only 7 sizes (2×7, 3×7, 4×7, 4×9, 5×7, 5×8, 5×9) | **Agree with the rule, but it skews the answers.** Each size is drawn 1 in 7, so 5 rows comes up 3 times in 7. The taught cut (after 5) then makes the green answer **25 in 43%** of draws, over the 40% line. See C3-01: adding 6 rows fixes it. |
| 3. Change the Watch for C2-07 (not Check Q1) | **Agree.** Check Q1 stays different from Now you try. The corner tab change was needed too. |
| 4. Parts tinted on the cut frame, in every scene | **Agree.** It also covers U3 and the Test stills with no extra hints, and the counted rows still read as the "after" state. |
| 5. Replay names parts by place | **Agree.** It reads naturally and keeps green and pink meaning the student's own parts. |

## 1. Verdict

**Ready for students.** Every round-2 item is fixed, and no new Blocker or Major turned up. What is left is 2 Minor findings (an answer above 40% in Choose the cut, and Watch numbers that match two Check answers) and 6 Polish findings. The fixer can do any of them in one-line changes; none needs another review round.

**Counts: 0 Blocker, 0 Major, 2 Minor, 6 Polish.** Old items: 10 Fixed, 0 Not fixed, 0 new problems. The shared C1-25 and C1-27 are still open.

## 2. Top 5 changes

1. **C3-01:** in Choose the cut, let the rectangle be 2–6 rows (`randInt(2, 6)`), so the cut-after-5 green answer is never above 30%.
2. **C3-02:** change the Unit 4 Watch numbers so the Look-here frames for Check Q2 (answer 5) and Q3 (answer 3) don't print a 5 or a 3.
3. **C3-03:** redraw a Cut and add L whose two parts have the same area (about 5% of draws).
4. **C3-05:** in the corner pictures, move the pink-top label out of the red corner.
5. **C3-04:** none needed. Keep "The same" in the same-fence question (reason below).

## 3. Scorecard (changed parts weighted)

| Unit | Standards | Audience | Learning arc | Getting unstuck | Pictures | Math | Mastery | Device |
|---|---|---|---|---|---|---|---|---|
| U1 Cover with squares | S | S | S | S | S | S | S | OK (C1-27) |
| U2 Rows × in a row | S | S | S | S | S | S | S | OK |
| U3 Split a rectangle | S | S | S | S | S | S | OK (C3-01) | OK |
| U4 Shapes of rectangles | S | S | OK (C3-02) | S | S | S | S | OK |
| U5 Perimeter | S | S | S | S | OK (C1-25) | S | S | OK |
| Tests / Module Test | S | S | S | n/a | S | S | S | OK |

## 4. Findings

### Unit 3: Split a Rectangle to Find Area

**C3-01 · Minor · Mastery: in Choose the cut, the cut-after-5 green answer is 25 in 43% of draws**
- **Where:** `units/AreaDistributiveProperty.tsx:630-633`. `R = randInt(2, 5)` with `cutClash` keeps 7 sizes, and the do/while draws each one 1 in 7. Three of them are 5 rows.
- **What happens:** the Key Idea, the hint and the "make the adding easy" prompt all steer toward the cut after 5. A student who always cuts there gets green = 25 in 43.5% of draws (script, 4,000 draws). Also, 7 in a row comes up 4 times in 7.
- **Breaks:** the checklist rule "no typed answer above ~40% of draws". This came from the fixer's call 2.
- **Fix:** `R = randInt(2, 6)`. Then 6×7, 6×8 and 6×9 also pass `cutClash` (checked by script), giving 10 sizes. The cut-after-5 green answers become 10 / 15 / 20 / 25 / 30 at 10 / 10 / 20 / 30 / 30%, and 7 in a row drops to 4 in 10. The unit already uses up to 6 rows elsewhere (header line 489), and `RectCutPick` sizes 6 rows at 30 px per cell. Re-run the spread check.

### Unit 4: Area of Shapes Made of Rectangles

**C3-02 · Minor · Learning arc: two Watch labels equal Check answers at their Look-here stops**
- **Where:**
  - `units/CompositeRectilinearAreas.tsx:39`: the Watch "A side with no number" is `{ gw: 5, gh: 6, pw: 3, ph: 2 }`.
  - Check Q2 ("How long is the pink part's top?", answer **5**) uses `LOOK.noNum`, which stops on that Watch's `bottom` frame. That frame prints the green top **5**, and the next frame says "The top of the green part is 5."
  - Check Q3 ("How many rows does the pink part have?", answer **3**) uses `LOOK.own`, which stops on "Cut the L" (`{ gw: 5, gh: 5, pw: 3, ph: 2 }`) at `pinkSide`. That frame prints the pink **top 3**.
- **What happens:** after the 2nd miss, the student is sent to a picture with the answer's number on it, in a different role. The student who copies the green top (Q2's own trap, "4 is the green top") or the pink top (Q3's trap, "5 is the pink top") off the Watch is marked right. These numbers are older than round 2 (the old Watch also had pw 3 and the green top 5). No line presents them as the answer, so this is Minor, not a leak like round 1's M1.
- **Fix:** pick Watch numbers with no 5 among the printed labels of "A side with no number" and no 3 among the labels of "Cut the L". A script can search `{gw, gh, pw, ph}` for Ls whose labels and areas avoid {3, 5} and the other Check answers (12, 8, 20, 10, 34, 15, 27, 24, 4). Keep the corner tab on the same L as Cut the L. Or, keeping the Watch, change Check Q3 to `{ gw: 2, gh: 6, pw: 5, ph: 4 }` (12 + 20 = 32; update its `why`, show text and praise) and Check Q2 to a whole bottom of 10 with a green top of 4 (pink top 6).

**C3-03 · Polish · Mastery: a Cut and add L can have two parts with the same area** *(the fixer noticed this)*
- **Where:** `units/CompositeRectilinearAreas.tsx:629` (words half) and `:661` (the pick half). `cleanL` has no rule that the two parts differ.
- **How often:** 6.0% of words-half draws. In the pick half, 4.0% when cut down and 0% when cut across. So about 5% of Cut and add problems. Choose the cut has the same thing only when 5 rows of 8 is cut after 4 (20 + 20). That one is the student's own choice; leave it.
- **What happens:** the pink answer equals the green answer just typed. A student who retypes it isn't learning anything wrong, and they can't predict when it happens. It just makes the step feel like a repeat.
- **Fix (optional, one line):** add `x.gw * x.gh === x.pw * x.ph` (and the across pair) to the redraw test in both `cleanL` calls, as `ownSideL` already does (`diagrams/scenes4.tsx:76`).

**C3-06 · Polish · Learning arc: the Stairs Watch tab shows 8 and 4, which are also Check answers** *(the fixer noticed this)*
- **Where:** `units/CompositeRectilinearAreas.tsx:41`, `stairsFrames([4, 3, 2], 2)` gives 8, 6, 4 and 18. Check Q1's pink part is 8 (2 rows of 4) and Q4's corner is 4 (2 rows of 2).
- **Judgment: keep as is.** No Check step's Look here points to this tab. It is one tap away, not on screen with the Check. 8 is drawn as 4 rows of 2, not 2 rows of 4. Only the corner's 2 × 2 = 4 is the same fact, and that is a fact the student still has to find. Changing the tab would just move the match onto other answers (w = 3 gives 12 = Q1 green).

**C3-07 · Polish · Pictures: the cut-pick steps show the shape twice**
- **Where:** U3 Choose the cut (`units/AreaDistributiveProperty.tsx:763-766`) and U4 Cut and add (`units/CompositeRectilinearAreas.tsx:717`).
- **What the student sees:** the C2-03 still of the plain shape in the top box, and the tap widget right below it: two copies of the same shape (`r3c-u3-cut-hint-before-820.png`, `r3c-u4-cutl-before-820.png`). A first-timer may try to tap the top copy, which has no dashed lines.
- **Fix (optional):** keep the top still, but caption it "Tap a dashed line below." Or draw it faded until the tap. Only Show hint needs it, for the rows-of-5 light-up.

**C3-08 · Polish · Device: the Stairs picture is small at 820**
- **Where:** `diagrams/scenes4.tsx:354`. The cell size is capped by `240 / (3w)` and `170 / maxH`.
- **What the student sees:** the whole stairs drawing is about 150 px wide in a 790 px box, and the labels are 13 px (`r3c-u4-stairs-step3-miss-820.png`). It is readable, but small next to the L pictures.
- **Fix (optional):** raise the caps to `300 / (3w)` and `200 / maxH` (y0 already leaves room for the labels). Check 4 wide and 7 tall at 1366×768.

**C3-05 · Polish · Pictures: in the corner pictures, the pink-top label sits inside the red corner**
- **Where:** `diagrams/scenes4.tsx:172` (`pTop` at `yP − 26`). In the corner frames the filled corner covers that spot.
- **What the student sees:** in the U4 Test corner-sentence question, the orange "2" sits on the red-tinted corner squares (`r3c-u4-test-q7-stairs-820.png`). It is readable but crowded, and in the Test it could read as the corner's number.
- **Fix:** in the corner frames, conceal `pTop` (the corner's own width is on the big rectangle's top). Or move it to the right side, next to the blue side label.

### Unit 5 / Module Test

**C3-04 · Polish · Mastery: "The same" is never right in the same-fence question** *(the fixer noticed this)*
- **Where:** `units/PerimeterTest.tsx:147-165` (U5 Test Q7, Module Test Q25) and Practice `units/Perimeter.tsx:820-831`.
- **Judgment: keep as is, no change.**
  - "The same" is the 3.MD.8 misconception itself (same fence, so same space). It is a named distractor, not a filler.
  - The right answer is A or B at 50.7 / 49.3% (U5 Test) and 51.5 / 48.5% (Module Q25), so the right button is not predictable.
  - In the same Module Test, the Unit 1 compare question (Q5) has "The same" right 33% of the time. So "never pick The same" doesn't pay across the test.
  - The only way to make "The same" right here is two copies of one rectangle, turned. That would give a free point and blur the lesson.
- **If Mr. Lee prefers otherwise:** (B) in about 1 sitting in 3, draw B as A turned, in both Practice and Test. Or (C) drop "The same" and make it two buttons, A / B, with the two-button rule (`playOnMiss`). I recommend keeping it.

### Shell / shared (carried)

- **C1-25 · Minor (shared):** the 820 Walk-around pair picture is small. Same status.
- **C1-27 · Minor (shared):** the "Turn on sound" banner covers the bottom of the screen at 820 until it is closed. Same status.

## 5. Persona walkthrough highlights

- **The procedure-follower in Choose the cut:**
  - Taps "after 3" on 4 rows of 7 because it is near the finger. Gets ✓ and "That works. Rows of 5 are easy to add, too."
  - Then gets 4 rows of 3, which they work by adding 3s. They miss twice, open Show me, and watch "Both parts keep all 4 rows … 3, 6, 9, 12" play on their own cut.
  - After Got it, the pink step's miss rings both sides and fills the pink rows. The student is never left without a picture (`r3c-u3-cut-after-gotit-miss-820.png`). The old dead end is gone.
- **The student with a gap (uses the whole left side) in Cut and add:**
  - Picks "Cut across" and types the whole-side area. They get "Green uses its own side: 3 rows of 5", over a picture where the top part is tinted green with its own side "3" next to it (`r3c-u4-cutl-across-green-miss2-820.png`). Round 2's gray picture made this a guess. Now the picture answers "which part is green?".
- **The first-timer at the Unit 4 Test:** "What is the area of the green part?" sits over a tinted green part, with no hint added (`r3c-u4-test-q2-green-820.png`). The coin flip is gone.

## 6. What's working well

- **Any cut is right, with one teaching line.** It matches what the unit teaches (Watch "Another cut", Check Q3, Now you try). The rows-of-5 nudge still steers toward the efficient cut without punishing a correct one.
- **The tint idea is cheap and general.** One soft fill per part on the cut frame fixed the color-word rule in every scene and every Test still at once, without adding help to the Tests.
- **Spreads are healthy across the lab:**
  - every Test slot is at or under 30.0% (the top is 29.9%);
  - every Yes/No is 49–53%;
  - 0 repeated questions in 1,500 sittings of each Test and the Module Test.
- **The replay by place** ("The other way: cut down. The left part …") shows both ways without changing what "green" means.

## 7. Rule gaps (proposed builder sentences)

1. **Narrowing sizes re-checks the taught path's answers.** *(Source: MG6 Area & Perimeter U3 Choose the cut, round 3. Scope: all labs, all grades.)*
   > When a fix narrows a generator to a short list of sizes, re-check the answer spread on the path the unit teaches (for example, the cut after 5), not only on the default draw. A size list where one row count is 3 of 7 sizes can push one answer over 40%.
2. **Watch numbers avoid Check answers wherever a Look here stops.** *(Source: MG6 Area & Perimeter U4 Check Q2/Q3, round 3. Scope: all labs.)* This only sharpens the existing checklist line:
   > Check every label printed on a Look-here stop frame, not only its caption: no label may equal the answer of a Check step that points there, whatever role the label plays.

## 8. What I could not check

- Real iPad touch and real speech. Headless Edge ran with the sound banner up, so spoken lines were checked from the code and the text log.
- 1180×820 shots were not taken this round. The stairs shot was also taken at 1366×768, and the fixer's r2f shots cover 1180×820 for the changed screens.
- In the Unit 4 Check run, my script's later typed answers landed while the right-answer replay was playing, so the Q1 step 3 Look here was confirmed from the code (`LOOK.add` stops on "25 + 6 = 31"), not on screen.
- English wording is the English checker's area. I only spot-read it.

### Screenshots (in `screenshots/`, kept)

- `r3c-u3-cut-non5-showme-820`: cut after 3, two misses on green, Show me playing on the student's cut.
- `r3c-u3-cut-after-gotit-miss-820`: after Got it, a miss on the pink step. The picture is present, sides ringed, pink filled.
- `r3c-u3-cut-hint-before-820`: Show hint before the tap. Top ringed, first 5 columns lit. Also shows the two copies of the shape (C3-07).
- `r3c-u3-check-q1-miss2-820`, `r3c-u3-check-q1-lookhere-820`: U3 Check Q1 after two misses, then Look here stops on "Both parts keep all 6 rows". The top of both shots is blank: headless Edge doesn't paint above the scroll point.
- `r3c-u4-cutl-before-820`: the plain L above the tap widget.
- `r3c-u4-cutl-across-green-miss2-820`: Cut across, two misses, the green top part tinted, with its own side.
- `r3c-u4-cutl-across-replay-820`: the name is from the planned run. The filter matched a different L, so the shot shows the across green step after a wrong "42". The replay itself was checked in the text log.
- `r3c-u4-ownside-ask-820`: Its own side, parts tinted.
- `r3c-u4-stairs-step3-miss-820`, `-1366x768`: Stairs step 3 after a miss. Labels in their own columns, teal tinted.
- `r3c-u4-test-q2-green-820`: U4 Test "green part", tinted.
- `r3c-u4-test-q3-ownside-820`: U4 Test pink rows.
- `r3c-u4-test-q7-stairs-820`: the name is from the planned run; it is Q6, the corner number sentence (C3-05).
- `r3c-module-q16-stairs-820`, `r3c-module-q17-ownside-820`, `r3c-module-q25-samefence-820`: Module Test items.
- `r3c-u1-explore-820`, `r3c-u2-practice-k0-miss-820`, `r3c-u5-explore-820`, `r3c-u5-practice-samefence-820`: spot checks of Units 1, 2 and 5. No problems seen.
