# MG4 Shapes and Fractions Intro: curriculum review, round 2 (re-review)

- **Lab:** MG4 Shapes and Fractions Intro (`MG4/MG4_ShapesAndFractionsIntroLab.tsx`, `MG4/ShapesAndFractionsIntroLab/`)
- **Round:** 2, re-review of the round 1 fixes (`round-1-merged.md`, `round-1-fixes.md`)
- **Date:** 2026-12-03
- **Grade band assessed:** K–1. The students are K and 1st graders seeing this for the first time, plus 2nd graders who are behind. They use an iPad, most can't read, and they depend on the voice.
- **Assumed / context:**
  - Mr. Lee's decisions at the top of `round-1-merged.md` are final: the build step in Practice, the "2 ways" kind, the rectangular prism, and leaving C2-40 for now.
  - MG5 was ignored.
  - I did not read the round 2 English report.
- **How I checked:**
  - I read every changed file: the 3 unit files, the 3 Test files, CompositeShape, MovingPictures, SolidIcon, the shell's path line, and the shared `mathSpeech.ts` change.
  - I re-ran the round 1 scripts (`scratchpad/mg4r1/sim.tsx`, `sim2.tsx`). `sim3.tsx` now stops at Practice step 1 because that step is a build, so I re-wrote it to skip build steps.
  - I added a new script, `scratchpad/mg4r2/r2.tsx` (20,000 runs). It covers:
    - wrong choices that are true when a square counts as a rectangle;
    - a table of every shape pair the build step accepts, for every target;
    - which "Same parts" problems get the build;
    - the "2 ways" answer split;
    - typed answers that show up early in every Practice kind;
    - repeated questions in one Unit 2 Test sitting;
    - the new speech rule for the letter "A".
  - I checked the house and tall-house outlines against the loose pieces in the round 1 render (`scratchpad/mg4r1/render.png`, bottom row).
  - No live browser pass (see §8).

---

## 0. Status of last round's fixes

| ID | Sev | Status | Evidence |
|---|---|---|---|
| C1-01 + E1-01 | Blocker | **Fixed** | `sortPieces(target, true)` for Q7 (`DefiningAttributesTest.tsx:247–262, :293`). Re-run sim: the named kind is missing in 0.0% of 20,000 sittings, including the Module Test. |
| C1-02 | Major | **Fixed** | Claims and step-1 explains have no count (`DefiningAttributes.tsx:478–494`); the count moved to the wrap-up. Sim: 0.0% leak. The new leak sweep over all 12 Practice kinds found 0. |
| C1-03 | Major | **Fixed** | `countSides` on ShapeTile and OddShape, with lit sides, numbers, a bent-side mark, a gap ring and a circle "0". Used in CFU Q1 show (`:178`), "What makes it?" Show me (`:451`), and "Is that right?" on the first wrong tap (`:508`). |
| C1-04 | Minor | **Fixed** | Step 2 is "What shape did you build?", with the buttons shuffled. "A rectangle" is never a wrong button for a square. A miss counts the sticks along. |
| C1-05 | Minor | **Fixed** | Shell `:115`. |
| C1-06 | Major | **Partly fixed, and caused a new problem** | "Different parts" and Towers always build; "Same parts" builds 49.5% of the time (the 2-part shapes). The always-2 count is acceptable (see C1-06 below). **New:** the build marks some true builds wrong and accepts one false build (C2-01). |
| C1-07 | Major | **Fixed** | New kind "2 ways" (`ComposingShapes.tsx:675–740`), required. A miss lays a ghost outline over the second shape. A typed count of the parts follows. Its answer split is uneven (C2-03). |
| C1-08 | Major | **Fixed** (choice lists) | Sim: 0 true-but-wrong choices in Test Q1, Test Q3 and Practice "Same parts" (old flow). Test Q4 no longer uses square + rectangle. **But** the new build step breaks the same rule (C2-01). |
| C1-09 | Minor | **Fixed** | Half circles step 11 rings the top half. In Practice, a miss rings the top half, and Show me numbers its 2 parts 1, 2 (`ComposingShapes.tsx:586–630`). |
| C1-10 | Minor | **Fixed as decided** | Look here now goes to the "2 ways" outside count (`:215`). A small leftover is noted as C2-05. |
| C1-11 | Minor | **Fixed** | Sim: the answer was the only "2 different shapes" button in 0.0% of Test Q3 runs. Practice "Different parts" no longer has a choice step: it is now a build. |
| C1-12 | Minor | **Fixed** | `lastTower` (`ComposingShapesTest.tsx:260–295`). |
| C1-13 | Polish→Fix | **Fixed** (Practice, Tests, sandbox) | The prism is among the tower solids. The Explore tower tab was not changed, which Mr. Lee allowed ("if cheap"). As a result the new word is never introduced with voice and picture (C2-02). |
| C1-14 | Minor | **Fixed** | `LOOK.four` on "More parts", step 3 ("Cut this one into 4.") (`PartitioningShapes.tsx:234`). |
| C1-15 | Minor | **Fixed** | Step 1 is now "Which one has equal parts? A or B?", with A and B placed at random. The first wrong tap rings the big part. A retry no longer has the same first answer. |
| C1-16 + E1-15 | Minor | **Fixed** | `twoSquaresProblem` appears in 1/3 of fourths problems, and the Test prompt matches it. One gap in its help (C2-04). |
| C1-17 | Minor | **Fixed** | `countAlong` on CompositeShape and ShapePartition, with `showMeHoldMs`. "Make the whole" numbers the halves or fourths. |
| C1-18 | Minor | **Fixed** | "Can they make it?": dashed inside lines and light numbers on a miss. "Equal parts" step 3: "1 of 2" / "1 of 4" with a ring. |
| E1-02 … E1-14 | Major/Minor | **Fixed** | Spot-checked in code: E1-02 (`DefiningAttributes.tsx:268–269`, Test `:21`), E1-03 (sort Show me rings the shapes as they are said), E1-04, E1-05, E1-06, E1-07, E1-08 ("Turn it" `:353`; "Move the cut" ◀ ▶), E1-10, E1-11, E1-12, E1-13, E1-14. |
| E1-09 | Minor | **Fixed** (iPad listening still open) | Shared `mathSpeech.ts` (see "Shared code" below). |
| E1-16 … E1-24 | Polish | **Fixed** | Spot-checked: E1-16, E1-17, E1-18, E1-19 (`MovingPictures.tsx:198`), E1-20, E1-21, E1-22, E1-23. vocabulary.md was updated. |

**Counts:**
- Fixed: 41 rows' worth of items (everything except C1-06).
- Partly fixed: 1 (C1-06).
- Fixed, but caused a new problem: C1-06 / C1-08 → C2-01.
- Not fixed: 0.

**Shared code:**
- `mathSpeech.ts` now says a lone capital "A" as "ay" before punctuation, at the end, or before *to / is / and / or / has*.
- Script results:
  - "Shape A is a circle." → "Shape ay is…"
  - "A or B?" → "ay or B"
  - "A, C, D." → "ay, C, D"
  - "A square." is unchanged.
  - "A 3 by 4 rectangle." is unchanged.
- I searched every other lab for `A is/to/and/or/has`. Each hit is a letter label, so the change helps there:
  - MG9 "A is 1 space past 600";
  - MG9 "A is at … and B is at …";
  - MG11 "A and B share y = 3".
- Nothing broke. The engine and KCheck were not changed.

---

## 1. Verdict

**Ready after one fix.** Every round 1 item landed, and the Blocker is gone. The one remaining Major is in the new build step:
- it says "Not yet. These 2 do not fit." to true builds that the unit itself teaches (2 triangles make a rectangle; a square is a rectangle);
- it accepts a square body for the tall house, then quietly redraws the picture as the short house.

## 2. Top 5 changes

1. **Make the build step accept every true pair, reject the tall house's square, and keep the target's outline after the build** (C2-01, Major).
2. **Introduce "rectangular prism" by voice and picture in Explore** before Practice and the Tests ask for it (C2-02).
3. **"2 ways": make Yes and No equally likely** (C2-03).
4. **The first wrong tap on "same size" two-button steps should change the picture** when the answer is Yes (C2-04).
5. **CFU Q1 still asks about the exact house the tour counts aloud just before.** Optionally swap in a different made shape (C2-05).

## 3. Scorecard (changed parts)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 What Makes a Shape | OK (C2-40 open) | OK | Strong | Strong (count-along everywhere) | Strong | Strong | Strong | Unverified |
| 2 Build Shapes | Strong (compose is now practiced in 2D and 3D) | OK | OK (prism not introduced) | OK | **Weak** (after a build, the outline can switch to another shape) | **Weak** (the build judges true pairs wrong; C2-01) | OK | Unverified |
| 3 Halves and Fourths | Strong | Strong | Strong | OK (C2-04) | Strong | Strong | OK | Unverified |

---

## 4. All findings

### Unit 2: Build Shapes

**C2-01 · Major · Layers 6/4 · The new build step marks true builds wrong and accepts a false one, which breaks the lab's own square-is-a-rectangle rule (C1-08) and its Key Idea.**
- *Who it hurts:*
  - **The student who learned the Key Idea** "2 triangles make the same rectangle" (`ComposingShapes.tsx:928`). They try 2 triangles on the long rectangle and are told the pair doesn't fit.
  - **The careful 2nd grader** who knows a square is a rectangle. They pick 2 rectangles for the rectangle made of squares and are told "Not yet."
  - **The guesser.** They build the tall house with a square, hear "You made it!", and then the picture changes to a different house.
- *Evidence:* the `BUILD_FITS` / `buildMatch` table (`ComposingShapes.tsx:429–441`), from the script table in `mg4r2/r2.tsx`.
  - The 2:1 rectangle (`rect-from-squares`, `rect-from-triangles`) accepts only 2 squares or 2 triangles.
    - **2 rectangles is rejected.** Two long, thin rectangles fill it. It is also true under the lab's rule that a square is a rectangle, which is exactly the C1-08 case.
  - The 4:1 rectangle (`rect-from-rectangles`) accepts only 2 rectangles.
    - **2 triangles is rejected**, though any rectangle cut corner to corner makes 2 triangles. Unit 2's "2 ways" Watch and Key Idea teach exactly that.
  - The 3:1 rectangle in "Different parts" is fine. Every pair of 2 *different* shapes from the tray, other than a square and a rectangle, really can't make it.
  - **The tall house accepts a square and a triangle** (mapped to `house-square-triangle`).
    - Its body is a narrow rectangle (`CompositeShape.tsx:215–218`, bodyW = 0.6 × bodyH; see the round 1 render, bottom row). A square can't fill it.
    - After the build, the picture draws `built ?? kind` (`:562`, `:647`). So the tall house the student was asked to make becomes the short house, and step 2 then asks "How many outside sides does the tall house have?" under a short house.
  - The house accepting a rectangle and a triangle is true (a square is a rectangle). But it also redraws: the picture switches to the tall house.
  - **How often:** "Same parts" builds the 2:1 or 4:1 rectangle in about 30% of its problems. The tall house is 1/3 of "Different parts".
  - **Where to see it:** Unit 2 → Practice → "Same parts" → "Make this rectangle." Use the long, thin outline, then tap a triangle, a box, a triangle, a box.
- *Fix:*
  1. Accept every pair that can really make the outline, under the lab's rule:
     - **any rectangle or square outline:** 2 triangles, and 2 rectangles;
     - **the 2:1 outline:** 2 squares, and also a square + a rectangle (true when the rectangle is a square; keep it consistent with C1-08);
     - **the 3:1 and 4:1 outlines:** a square + a rectangle;
     - **a square outline:** never 2 squares.
     - The house takes a square or a rectangle body with the triangle. **The tall house takes only a rectangle body.**
  2. Don't switch the picture to another made shape after the build. Keep drawing the target `kind`.
     - When the student's pair differs from the target's own parts, draw the target outline with the student's pair inside, if a drawing exists (2:1 from squares or triangles; square from triangles or rectangles).
     - Otherwise keep the target's picture and add one line to the explain: "You made it! (pieces) make it too."
  3. Add the table to the generator check: no pair that really makes the outline may be rejected, and no pair that can't may be accepted (target 0).

**C1-06 (kept open) · Minor · Layer 7 · "Same parts": after a build, the typed count is always 2.**
- *Judgment on the fixer's "partly":* **acceptable as is.**
  - The build itself is the produce step, and its pairs can't be guessed easily: a random pair is accepted about 20% of the time.
  - "Different parts" and Towers always build, so 1.G.2 "compose" is now practiced in 2D and 3D in two required buckets.
  - The bucket as a whole still asks 2 / 3 / 4: in the sim, step 2 is 2 in 69% of problems, 3 in 10%, and 4 in 21%. The 3- and 4-part shapes stay in the choose-then-count flow.
  - I agree with the fixer that a 3- or 4-box builder would need a much bigger accept table (3 triangles and 3 rectangles also tile a rectangle).
- *Remaining weakness:* in the build version, "How many parts make it?" asks for the 2 the student just put in 2 boxes. It is a free typed step.
- *Fix (optional; it changes what the typed step asks, so **Mr. Lee's decision**):*
  - (a) Leave it.
  - (b) In the build version only, ask "How many sides does one part have?". The answer comes from the pair the student built: 3 for triangles, 4 for squares or rectangles. The step stays typed, and it ties Unit 2 back to Unit 1's sides.
  - I recommend (a) now and (b) only if the next round has time.

**C2-02 · Minor · Layers 2/3 · "Rectangular prism" is asked in Practice and in both Tests but is never introduced with voice and picture.**
- *Who it hurts:* the first-timer who can't read.
  - "A rectangular prism" first shows up as a button label in Practice "Which solid is on top?" or in Test Q8/Q9 (Module Test Q9 too).
  - The prism is in about 45% of Practice towers, at the bottom or the top.
  - Cube, cone, cylinder and sphere came from MK4; the prism is new. `grep prism` finds no hit in MK1–MK4 or MG1–MG3.
- *Evidence:*
  - Only the sandbox's Top/Bottom text buttons name it (`ComposingShapes.tsx:361–379`).
  - The Watch "A tower" tab (TowerPlayer) still shows only a cone on a cylinder, and the CFU never uses the prism.
  - The Practice Show me does name it ("The top one is a rectangular prism."), so a stuck student can learn it from help. That is why this is Minor.
- *Fix:* the cheap version of Mr. Lee's "Explore tower tab if cheap". Add one closing step to TowerPlayer: a rectangular prism slides in under the cylinder, said as "A rectangular prism. It is like a box." Or start the sandbox on Bottom = rectangular prism.

**C2-03 · Minor · Layer 7 · "2 ways": "Yes" is the answer 2 times in 3.**
- *Evidence:*
  - `Math.random() < 2 / 3` (`ComposingShapes.tsx:681`).
  - Sim: Yes is right in 66.6% of problems.
  - A guesser who always taps Yes passes step 1 two times in three. The second step is a count of visible parts, which is easy to do correctly, so this inflates clean solves for the bucket.
  - Elsewhere the lab keeps Yes at 1/2, or at 1/3 in Unit 3's "Same size?".
- *Fix:* make it 50/50 (`< 0.5`). Keep the ghost outline on a miss.

**C2-05 · Polish · Layer 3 · CFU Q1 asks about the same house the extra-tab tour counts aloud ("5 outside sides") just before the Check.**
- The Look here no longer goes to the house (C1-10 is fixed as decided).
- But a student who listened to the tour can answer Q1 from memory, without counting.
- The fixer flagged this as "noticed, not fixed".
- *Fix (optional):* round 1's option (b). Make Q1 the long square-and-rectangle shape: "How many outside sides?", answer 4, with the inside line as the trap. Keep the house in Practice.

### Unit 3: Halves and Fourths

**C2-04 · Minor · Layer 4 · Two "same size" two-button steps don't change the picture on the first wrong tap when the answer is Yes.**
- *Evidence:*
  - **New, "Do both have fourths?" (`twoSquaresProblem`, `PartitioningShapes.tsx:437–488`):** only the not-equal case rings a part on a miss (`ringBig={pointing(help, 1)}`). When both squares have fourths, tapping "No" leaves both squares unchanged.
  - **Older, the same gap in the main flow:** "Same size?" with equal parts (`same`, `:403–405`) has no help picture on step 2. Round 1 missed this one.
  - Builder rule: "A missed two-button question must teach … Its first wrong tap must change the picture."
- *Fix:* on `pointing(help, 1)` when the parts are equal, number the parts and ring one part in each picture ("1 of 4"), as "Equal parts" step 3 does. For the two squares, ring one plus-cut square part and one X-cut triangle, so the student sees they are the same size.

---

## 5. Persona walkthrough highlights

- **The behind 2nd grader, "Same parts" build, long thin rectangle:**
  - Remembers "2 triangles make the same rectangle" from the Watch, taps triangle → box → triangle → box, and hears "Not yet. These 2 do not fit."
  - Tries again with triangles and gets the same message. Show me then shows 2 rectangles.
  - They come away thinking triangles only make *some* rectangles (C2-01).
- **The guesser, "Different parts", tall house:**
  - Taps a square, then a triangle, and hears "You made it!".
  - The narrow house on screen turns into a wide one, then the count question asks about "the tall house" (C2-01).
- **The first-timer, Practice Towers:**
  - Hears "Which solid is on top? A rectangular prism? A cube? A cone?" over a flat box. They have never heard the word, so they pick by eliminating the other names, or guess (C2-02).

## 6. What's working well

- **Help now works through the picture in every unit.** The sides are counted along in Unit 1's CFU, in "What makes it?" Show me, and on the first wrong tap of "Is that right?". The sort's Show me rings each shape as its letter is said. The numbers in Units 2 and 3 appear one per second.
- **No typed answer appears early in any Practice kind.** The sweep checked the title, story, earlier prompts and explains for all 12 kinds and found 0.
- **Compose is now done, not just recognized.** "Different parts" and Towers always build; Tower taps are checked one at a time, with specific lines.
- **"2 ways" is well built:** the same outline size, a dashed ghost on a miss, and a typed count that varies (2 / 3 / 4).
- **"Equal parts" step 1** changes the answer on every retry and rings the big part on a miss.
- **The C1-08 filter is clean on every choice list.** Test Q4 no longer asks about a square and a rectangle.
- **The shared "A" speech rule helps other labs** (MG9, MG11 letter labels) and breaks nothing.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. **A build that checks against an outline accepts every true build** (from MG4 Unit 2 Practice build; all grades with builders): "When a builder checks pieces against an outline with no inside lines, its accept table lists every pair (or set) that really fills that outline under the lab's category rules, and nothing else. The generator check compares the table to the true geometry (target 0 wrong rejects, 0 wrong accepts). After a build, the picture keeps the target's outline; it never swaps in a different made shape."
2. **A new word tested needs an Explore introduction** (from MG4's rectangular prism; K–2): "A shape or solid name that no earlier lab taught is said with its picture in an Explore Watch step before any Practice choice or Test option uses it."

## 8. What I could not check

- **No live-app pass** (no Playwright, and the lab needs a login). Not seen:
  - the build tray and boxes on a touch iPad (820 × 1180): how big the boxes are to tap, and whether the number pad covers the outline in step 2;
  - the Tower builder's 5 solid buttons wrapping at portrait width.
- **Moving pictures.** I checked count-along timing in code (`useCountAlong`, `showMeHoldMs`), not on screen.
- **Speech on a real iPad:** how "ay" sounds (E1-09), and whether "rectangular prism" is spoken clearly.
- **The open item C2-40** (balls preset on the corners) is unchanged, per Mr. Lee.
