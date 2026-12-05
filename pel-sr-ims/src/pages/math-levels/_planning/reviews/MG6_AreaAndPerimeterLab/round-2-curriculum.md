# MG6 Area & Perimeter Lab: Round 2 Curriculum + Design Check

- **Lab:** MG6 Area & Perimeter (3.MD.5, 3.MD.6, 3.MD.7a–d, 3.MD.8)
- **Round:** 2 (re-review after `round-1-merged.md` and `round-1-fixes.md`)
- **Date:** 2026-12-05
- **Grade band:** 2nd–3rd (iPad, read-aloud on, no EarlyLearnerProvider, no on-screen number pad)
- **Checker:** math-lab-curriculum-design-checker (read-only on lab code)
- **Assumptions:**
  - The lead's calls in `decisions-2026-12-05.md` and `round-1-merged.md` count as approved and are not re-flagged. That includes long ≥ wide with long drawn across, "A corner is missing", "the side with the question mark", rows first, no ÷, and perimeter only in Unit 5.
  - Paths are relative to `src/pages/math-levels/MG6/AreaAndPerimeterLab/` unless shown in full.
- **How I checked:**
  - I read every file the fixer changed.
  - I walked the app in headless Edge at 820×1180 (vite on port 9964, a temporary harness page, now deleted).
  - I ran a brute-force script over all 25 Practice problem types (3,000 draws each) and every Unit Test and the Module Test (1,500 sittings each). The script is a scratchpad file, not kept in the repo.

## 0. Status of last round's fixes

| Merged item | Findings | Status | Notes |
|---|---|---|---|
| M1 | C1-01, 06, 11, 16, 21 (Look-here lines give the answer) | **Fixed** | All Look-here lines now say how to look. One small left-over number match is logged as C2-07. |
| M2 | C1-07, 08, 22 (unit word given before the unit pick) | **Fixed** | U2 Check Q4, U2 story, U5 Check Q1 and U5 areaOrPerim hold back the unit. The `bare` pictures are correct. |
| M3 | C1-12, 13, 17 (a printed number equals the answer) | **Fixed** | Check numbers changed; generators redraw on a match. My script agrees. |
| M4 | C1-09, 23 (no words-only Practice for words-only Test kinds) | **Fixed** | Half of U2 story and U5 areaOrPerim draws now open words-first. |
| M5 | C1-14 (U3: the student never chooses the cut) | **Fixed, but caused new problems** | See C2-01 (no picture after Show me), C2-03 (empty Look-here box) and C2-08 (a correct cut is marked wrong). |
| M6 | C1-18 + C1-16 (U4: every L comes pre-cut) | **Fixed, but caused a new problem** | The pick works and the across cut is right. The new across-cut pictures make C2-02 easy to see (no green/pink until the answer). Minor follow-up: C2-09. |
| M7 | C1-03, 15 (two-button wrong tap) | **Fixed** | `playOnMiss` keeps the question and plays the show-it, as the rule asks. |
| M8 | C1-04, 10 (no picture for "one more row") | **Fixed** | Seen on screen: the new row is violet and the hint "16 and 8 more" is right. |
| M9 | E1-02 ("the side marked ?") | **Fixed** | No "marked" or bare "?" left in student text. |
| M10 | E1-03 (long and wide) | **Fixed** | `size()` keeps long > wide, and the rug Watch teaches it. |
| M11 | E1-04 ("by", "cut off") | **Fixed** | |
| M12 | E1-05 to E1-08 | **Fixed** | Wording is the English checker's area. Spot-checked only. |
| M13 | E1-09 (Show me caption always says "Leo") | **Fixed** | `splitFrames` takes the drawn name. |
| M14 | U4 Check Q2 box color | **Fixed** | The box is orange and the found top is orange too. |
| Minors | C1-02, 05, 19, 24, 28–36 | **Fixed** | Spot-checked. Stairs (C1-19) is in, but its picture has a new problem (C2-04). |
| C1-25 | 820 Walk-around pair picture | **Not fixed** | The fixer left it. It is a shared StepCarousel change. Still Minor. |
| C1-27 | "Turn on sound" banner | **Not fixed (shared)** | Still covers the bottom of every screen at 820 until it is closed. |

**Totals:** 14 merged items. 12 Fixed. 2 Fixed but caused new problems (M5, M6). C1-25 and C1-27 are still open as before.

## 1. Verdict

**Ready after fixes.** Round 1's leaks are gone, and both cut-picking steps now exist. Two problems remain:
- After Show me on the U3 "Choose the cut" step, the student finishes the problem with **no picture at all**.
- In every Unit 4 question that names "the green part" or "the pink part", the picture shows **no green or pink** until the step is answered. That includes the Unit 4 Test, where no help ever colors it.

**Counts: 0 Blocker, 4 Major, 6 Minor, 1 Polish, 3 Rule ideas.**

## 2. Top 5 changes

1. **C2-01:** In "Choose the cut", set the cut when Show me is used, so the rest of the problem has its picture.
2. **C2-02:** Color the parts in the Unit 4 pictures (Check, Practice and Test) before asking about "the green part" or "the pink part".
3. **C2-04:** Move the Stairs labels so no label sits behind the next step. A hidden "2" reads like "?".
4. **C2-03:** While the cut is being picked, draw a plain rectangle (and on a miss, a hint picture) in the top picture box, instead of an empty box with "Look here".
5. **C2-05 / C2-06:** Spread out the answers. "How many rows does the pink part have?" is 2 about half the time; Stairs "the part on the right" is 6 in 59% of draws.

## 3. Scorecard (changed parts weighted; S = Strong, OK, W = Weak)

| Unit | Standards | Audience | Learning arc | Getting unstuck | Pictures | Math | Mastery | Device |
|---|---|---|---|---|---|---|---|---|
| U1 Cover with squares | S | S | S | S | S | S | S | OK (C1-27) |
| U2 Rows × in a row | S | S | S | S | S | S | S | OK |
| U3 Split a rectangle | S | OK | OK | **W** (C2-01, C2-03) | OK | S | OK (C2-08) | OK |
| U4 Shapes of rectangles | S | OK | OK | OK | **W** (C2-02, C2-04) | S | OK (C2-05, C2-06) | OK |
| U5 Perimeter | S | S | S | S | OK (C1-25) | S | S | OK |
| Tests / Module Test | S | OK | S | n/a | **W** (C2-02, C2-04 in the U4 Test and the Module Test) | S | OK (C2-05) | OK |

## 4. Findings

### Unit 3: Split a Rectangle to Find Area

**C2-01 · Major · Getting unstuck: after Show me on "Choose the cut", the rest of the problem has no picture**
- **Where:** `units/AreaDistributiveProperty.tsx:620–643` and `:728–731`.
  - `cut` is set only inside `onPick` when the tap is right.
  - Show me's "Got it" button in the shared engine moves to the next step without calling `onDone` (`shared/engine/StepProblem.tsx:619`).
  - So `cut` stays 0, and `visual` returns `null` for steps 2–4.
- **What the student sees:** two wrong cuts, then Show me (the cut after 5 plays), then Got it. "What is the area of the green part?" now sits under an empty dashed box. There is no rectangle, no green part and no numbers apart from the story line. A miss on step 2 or 3 puts "Look here" on the empty box.
- **Screenshot:** `screenshots/r2c-u3-choosecut-afterShowMe-820.png`.
- **Who it hurts:** the student who needed Show me on the cut, who is the one who most needs the picture next.
- **Fix:** make `visual` fall back to the cut-after-5 pictures once step 0 is past: `if (!cut) return done >= 1 ? vis[5](done, help) : …`. Or set `cut = 5` when `help.showMe && help.step === 0` is seen. `cur()` already falls back to 5, so the steps and the picture will then agree. Re-check with: wrong, wrong, Show me, Got it, then a miss on step 2.

**C2-03 · Minor · Pictures: a wrong cut puts "Look here" on an empty box**
- **Where:** `units/AreaDistributiveProperty.tsx:730`. Before the cut is right, `visual` returns `null`, but the engine still draws the Look-here ring on the empty box. The fixer noted the same thing.
- **What the student sees:** a blue "👀 Look here" frame with nothing in it, above the story. The real picture (the cut lines) is lower down, inside the step.
- **Screenshot:** `screenshots/r2c-u3-choosecut-wrong1-820.png`.
- **Fix:** while `!cut`, return a still of the plain rectangle. On a miss (`help.wrong > 0`), use a hint picture that rings the top and lights the first 5 squares of a row, so "Cut so one part has rows of 5" points at something. Apply the same fallback to U4 cutL (`units/CompositeRectilinearAreas.tsx:696`). There the box is an empty dashed frame before the tap (`screenshots/r2c-u4-pickcut-before-820.png`).

**C2-08 · Minor · Learning arc: a correct cut is marked wrong**
- **Where:** `units/AreaDistributiveProperty.tsx:641–645`. Only a cut after 5 or after Cn − 5 is accepted. Any other tap counts as a wrong try: it costs the star and sets "Try one like it".
- **What the student sees:** for 4 rows of 8, a cut after 4 (two rows of 4, an easy double) gets red feedback. The same unit's Watch "Another cut", Check Q3 ("The cut does not change it") and Now you try ("Try another cut. It makes … too") teach that every cut works.
- **Fix (Needs the user's decision):**
  - **A:** also accept the doubles cut (2 × cut = Cn).
  - **B:** keep the rule, but make the wrong-cut line say the cut works and why rows of 5 are easier: "That cut works too. Rows of 3 and 6 are hard to add. Find a cut that makes rows of 5."
  - **C:** make the pick ungraded like U4, with "Make the adding easy" coached only through the hint.

### Unit 4: Area of Shapes Made of Rectangles

**C2-02 · Major · Pictures / color words: "the green part" and "the pink part" are asked over a picture with no green or pink**
- **Where:** every ask picture that uses `lFrames(...).at.cut`. The parts are colored only in the `green` / `pinkSide` frames, which play as the step's show-it.
  - Check Q1 (`units/CompositeRectilinearAreas.tsx:91`).
  - Practice cutL, both kinds (`:636`, `:678`). After the student taps a cut, the new picture drops the green/pink fill the tap widget had just shown.
  - Practice ownSide (`:734`).
  - Practice Stairs step 3 "the part on the right", in teal (`:1015`).
  - Unit 4 Test `greenPartQuestion` and `ownSideQuestion` (`units/CompositeRectilinearAreasTest.tsx:37–58`). The Module Test uses `ownSideQuestion`.
- **What the student sees:** "What is the area of the green part?" over gray squares. After an across cut, the student has to guess whether "green" is the top or the bottom. In the Test there is no help, so the student can't even tell which part is meant. Unit 3's pictures at least color the top numbers green and pink; Unit 4's labels are orange and blue.
- **Screenshots:** `screenshots/r2c-u4-test-q2-greenpart-820.png` (Test), `r2c-u4-pickcut-across-2miss-820.png` (Practice after "Cut across"), `b0-u4-check-820.png` (Check Q1).
- **Breaks:** the checklist rule "a color-named category is drawn in its own color everywhere".
- **Fix:** give `lFrames` (and `stairsFrames`) an ask-ready frame that shows the cut with each part filled in its soft color and outlined in its color, but no running totals. Use it as `ask` for every step and Test question that names a part. In the Test the still keeps its part colors, as the Test file's header already says it should.

**C2-04 · Major · Pictures: Stairs labels hide their own row numbers**
- **Where:** `diagrams/scenes4.tsx:300`. Each step's label "h rows of w" is centered over its rectangle at font size 13 (`yy - 24`). The rectangles are only w × s wide (64–96 px), so the pink and teal labels run into the taller rectangle on their left, which covers their first character.
- **What the student sees:** "4 rows of 3", then "] rows of 3", then "? rows of 3". The hidden digit is the number the step needs, and a cut-off "2" looks like a question mark. This happens in Practice and in the Unit 4 / Module Test Stairs item, where there is no hint.
- **Screenshot:** `screenshots/r2c-u4-stairs-step3-820.png`.
- **Fix:** put each step's height on its own side, the way the L pictures do: a blue number on the step's left or right edge, plus an orange w on top. Or stack the labels above the tallest step with leader lines. Check w = 2 and heights 6/5/4 at 820, 1180×820 and 1366×768.

**C2-05 · Minor · Mastery: "How many rows does the pink part have?" is 2 about half the time**
- **Where:** Practice ownSide step 1 (52.7% of 3,000 draws), the Unit 4 Test slot 3 (51.3%) and Module Test slot 17 (51.2%). Only 4 different answers appear.
- **Cause:** `cleanL` / `randomL` make short pink parts, and the redraws (pw ≠ ph, gw ≠ ph) remove most of the taller ones.
- **What the student sees:** typing 2 without looking passes this step about half the time.
- **Fix:** pick ph first, spread evenly over 2–4 (5 when gh = 6), then draw the other sides around it. Re-run the spread check (≤ 40%).

**C2-06 · Minor · Mastery: Stairs answers bunch up**
- **Where:** `units/CompositeRectilinearAreas.tsx:986–995` (and the matching Test `stairsQuestion`). Step 3 (the part on the right) is 6 in 59.2% of draws. Step 2 is 9 in 44.0%.
- **Cause:** with w ∈ {2, 3} and c ≤ b − 1, the shortest step is almost always 2 × 3 or 3 × 2.
- **Fix:** let w be 2–4 and let the shortest step be 2–4 rows (with a in 5–7), keeping the "no area equals a printed number" redraw. Re-check that no answer is above 40%.

**C2-07 · Minor · Learning arc: Look here for Check Q1's whole (20) stops on "20 + 6 = 26"**
- **Where:** Check Q1 step 3 ("12 + 8 = ☐", answer 20) uses `LOOK.add`. That stops the Watch "Cut the L" (4 wide, 5 tall + 3 × 2) on its sum step, "20 + 6 = 26". The step list above it also shows "Green … = 20" (`units/CompositeRectilinearAreas.tsx:36`, `:138`). Q4's last answer is also 20.
- **What the student sees:** after a 2nd miss, the number 20 sits on the screen they are sent to look at.
- **Breaks:** "A Look-here spot whose numbers equal the question's answer".
- **Fix:** change the Watch L to one whose green part is not 20 (for example gw 4, gh 6 → 24 + 6 = 30), and update the header comment's Watch numbers. Or change Check Q1 to { gw 3, gh 5, pw 4, ph 2 } (15 + 8 = 23), which also changes the Q1 praise and show text.

**C2-09 · Minor · Pictures: after an across cut, "green" changes meaning in the replay**
- **Where:** `units/CompositeRectilinearAreas.tsx:698–701`. When the problem is done, the other cut plays once.
- **What the student sees:** they cut across, and their green part was the top (2 rows of 5 = 10). The replay right after it says "Green: 6 rows of 5 … 30" for the left part, while their own steps below still read "green part = 10".
- **Screenshot:** `screenshots/r2c-u4-pickcut-across-done-820.png`.
- **Fix:** start the replay with a caption such as "The other way: cut down." For the replay only, either give the parts the third color pair (teal for the first part), or speak "the left part" / "the right part".

### Shell / shared

**C1-25 (carried) · Minor:** the 820 Walk-around pair picture is still small. This is a shared StepCarousel change. It has the same status as round 1.

**C1-27 (carried) · Minor (shared):** the "Turn on sound" banner covers the bottom of the screen at 820 until it is closed. It shows in every r2c screenshot. Report it to the shared-shell owner.

### Polish

**C2-10 · Polish:** the cutL pick step's explain "Either cut makes 2 rectangles." stays under the chip "Cut down" / "Cut across" for the whole problem (`units/CompositeRectilinearAreas.tsx:660`). Saying how the parts' sides come from the cut would help an across-cutter more: "Cut across: the top part is gh − ph rows."

## 5. Persona walkthrough highlights

- **The student with a gap (still adds sides):**
  - U3 "Choose the cut": taps after 3, then after 6. Gets "Cut so one part has rows of 5" twice, then opens Show me and watches the cut after 5.
  - After Got it, the picture is gone (C2-01). They have to work "3 rows of 5" from the story line alone, and a miss shows "Look here" on an empty box.
- **The procedure-follower:**
  - U4 cutL: picks "Cut across" because it is first under the finger. The parts it just colored go gray, and the question asks about "the green part".
  - They type the left tall part's area, the one green in every earlier picture: "That uses the other part's side." The diagnose catches it, but the picture never showed which part was green (C2-02).
- **The first-timer at a Test:** U4 Test Q2 asks "What is the area of the green part?" over two gray rectangles. A coin flip between the two parts.

## 6. What's working well

- The round-1 answer leaks are closed: Look-here lines, unit words and printed numbers. My script found 0 repeated questions in every Test sitting (1,500 each, prompt + answer + explain compared). Every Yes/No and unit-word slot is 50–53%.
- The two-button rule (`playOnMiss`) is a clean, reusable fix: the same question stays, ✗ shows, and the show-it plays.
- "One more row" and "1 unit longer" now have their own violet-row picture and a sensible hint ("16 and 8 more").
- The U4 across cut is taught well. The caption works out each part's own sides ("5 − 2 = 3 rows", "4 + 3 = 7 in each row"), and the wrap-up gives both number sentences ("Both ways make N").
- U3 Check Q1's help ladder walked correctly on screen. 1st miss (8): "5 + 3 adds the sides. Add the rows of 5." 2nd miss (5): "That is one row. There are 3 rows." plus Look here!.

## 7. Rule gaps (proposed builder sentences)

1. **A pick that changes later pictures sets the pick on every path.** *(Source: MG6 Area & Perimeter U3 "Choose the cut", round 2. Scope: all labs with a custom pick step.)*
   > When a custom step's choice decides later steps' pictures, read the choice from the engine's step state (or default it when Show me moves past the step). Test this path: wrong, wrong, Show me, Got it, then a miss on the next step.
2. **A named part is colored before it is asked.** *(Source: MG6 Area & Perimeter U4 Check, Practice and Test, round 2. Scope: grades 2–5.)*
   > When a prompt names a part by color ("the green part"), the ask picture (and the Test still) already shows that part in its color. Coloring that only arrives in the show-it doesn't count.
3. **No empty picture box under Look here.** *(Source: MG6 Area & Perimeter U3/U4 cut picks, round 2. Scope: all labs.)*
   > A step whose widget is the picture still returns a `visual`: a still of the plain shape, plus a hint picture after a miss. The Look-here ring never frames an empty box.

## 8. What I could not check

- Real iPad touch and real speech. Headless Edge had no sound, so spoken lines were checked from the code.
- Screenshots are at 820×1180 only this round. The fixer's r1f shots cover 1180×820 and 1366×768 for the new steps.
- I did not sit the whole Module Test on screen. It was checked by script (25 questions, pass 23, no repeats).
- The U2 and U5 changes were checked in code and by script, not walked on screen this round.

### Screenshots (in `screenshots/`)

- r2c-u3-choosecut-wrong1-820: a wrong cut, with the hint and an empty Look-here box.
- r2c-u3-choosecut-afterShowMe-820: the step after Show me, with no picture.
- r2c-u3-check-q1-2miss-820: U3 Check page after two misses. The saved image shows only the top of the Check, not the feedback. The miss lines above come from a text dump of the same run.
- r2c-u4-pickcut-before-820: the U4 pick before the tap, with an empty top box.
- r2c-u4-pickcut-across-2miss-820: after "Cut across". The name is from the planned run; the shot shows the green-part step before any miss, with gray parts.
- r2c-u4-pickcut-across-done-820: the other cut's replay.
- r2c-u4-ownside-miss1-820: ownSide after the 1st miss. The hint picture colors pink.
- r2c-u4-stairs-step3-820: Stairs labels hidden.
- r2c-u4-test-q2-greenpart-820: the U4 Test "green part" with no green.
- r2c-u4-test-q7-stairs-820: the planned run reached Q8 (corner missing), not Q7. Kept as a look at the corner Test picture.
- r2c-u4-explore-check-820: U4 Explore and Check.
