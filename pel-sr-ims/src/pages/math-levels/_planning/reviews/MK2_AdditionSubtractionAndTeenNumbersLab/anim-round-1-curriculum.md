# MK2 Addition, Subtraction and Teen Numbers: Explore animations, curriculum review, round 1

- **Lab:** MK2 Addition, Subtraction and Teen Numbers (`MK2/MK2_AdditionSubtractionAndTeenNumbersLab.tsx`, folder `AdditionSubtractionAndTeenNumbersLab`)
- **Round:** 1 (first review of the Step 3 Explore animations, colored words and chunk by 5)
- **Date:** 2026-12-01
- **Grade band assessed:** K–1 (Kindergarten first-timers who can't read, 1st graders who are behind; iPad, audio-first, captions are spoken)
- **Scope:** what the build changed: the Unit 1, 4 and 6 carousels, colored words in Units 1, 4, 6, chunk by 5 (`ObjectGroup`), the shell's "Watch first", and the shared pieces moved for MG1 / MG2. Units 2, 3, 5 were checked only for the color question. Tests were not changed and were only checked to confirm they stay plain.
- **Assumed:** the plan is the MK2 section of `_planning/reviews/AllLabs_ExploreAnimations/investigation-2026-12-01.md`; standards from `_planning/CCSS_K8_STANDARDS_REFERENCE.md`, with the official CA CCSS wording of K.NBT.1 ("ten ones and some further ones") used where noted.
- **Not done:** nothing was run in a browser or heard. Every finding below comes from the code. The one about motion (C1-02) follows from how browsers apply CSS animations; it is labeled that way.
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` passes (exit 0).

## 1. Verdict

**Ready after fixes.** The kit move is clean: MG1 and MG2 behave exactly as before. The new take-away picture is good Kindergarten teaching. Two carousels teach a different picture or a different count than the questions they lead into:
- Unit 6 builds teen numbers from sticks and cubes, but its Check, Practice and Test use ten-frames.
- Unit 4 counts on "6, 7, 8, 9, 10", but its Check asks "how many empty boxes?" and counts them 1, 2, 3.

Also, the Unit 6 "make one ten" slide does not move.

## 2. Top 5 changes

1. **Unit 6: build the teen number on ten-frames, not sticks** (C1-01). Counters fill the first frame 1 … 10, "10!" pops, then the ones fill a second frame 11 … 17. This is the same picture as the student's frames, the Check, Practice and Test. MG1 Unit 2 already introduces sticks on its own. Needs the user's decision, because the plan named sticks.
2. **Unit 4: count the empty boxes, not on to 10** (C1-03). Number the counters that fly in 1, 2, 3, 4, 5, and end with "5 empty boxes. 5 and 5 make 10." That is what the Check's "Look here. Count the empty boxes." promises. Needs the user's decision, because the plan wrote "8, 9, 10".
3. **Unit 4: draw the "More" pile without empty boxes** (C1-04). Right now it is a second ten-frame, so "How many empty boxes?" has two answers on screen.
4. **Unit 6: make the "10 ones make one ten" slide actually move** (C1-02), or retire it along with the sticks (C1-01).
5. **Unit 1: draw the taken dots and fingers in the "taken" color everywhere** (C1-06), and color the lines that start with the taken number (C1-07). The words already color them orange.

## 3. Scorecard (changed parts only)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Put Together / Take Away | Strong | OK | OK: the join counts on, the Check counts all (C1-05) | OK | OK: the taken color doesn't match the words (C1-06); a different ten-frame drawing (C1-12) | Strong | Strong (unchanged) | Not checked |
| 4 Make 10 | Strong | OK | **Weak:** the carousel counts on, the Check counts boxes (C1-03) | **Weak:** "Look here" leads to a different count (C1-03) | **Weak:** two frames with empty boxes (C1-04) | Strong | Strong (unchanged) | Not checked |
| 6 Teen Numbers | OK: K.NBT.1 asks for "ten ones"; the bundle-into-a-stick is 1.NBT.2a | OK | **Weak:** two models (C1-01) | **Weak:** "Look here" points to sticks and a count from 1 (C1-01, C1-10) | **Weak:** the bundle doesn't slide (C1-02) | Strong | Strong (unchanged) | Not checked |
| 2, 3, 5 (color only) | n/a | OK: plain text, two-colored pictures (C1-08) | n/a | n/a | n/a | n/a | n/a | n/a |
| Shared move (MG1, MG2) | n/a | n/a | n/a | n/a | Strong: unchanged | n/a | n/a | n/a |

## 4. Answers to the three questions asked

### (1) Unit 6: sticks and cubes in the carousel, ten-frames in the Check, Practice and Test. **Verdict: breaks approved rules. Change it.**

These rules are broken:
- **"Use the standard model, drawn the standard way, every time"** (`math-lab-builder.md:511-519`): "Tens: each ten is one COMPLETE ten-frame … Never loose stacks or rods that only look like ten." A stick is a rod, and this is the K–1 model MK1 already taught (`MK1/.../TenGroups.tsx`).
- **"Explore moves the same way as the CFU's show-it"** (`math-lab-builder.md:671-677`) and **"Concept and procedure tell one story"** (`:651-656`). Check question 1's "Look here. Start at 10. Count on." (`TeenNumbers.tsx:52`) opens the carousel's 17 (sticks). The question it came from shows two ten-frames (`TeenNumbers.tsx:66`).
- **Layer 1, "a new model needs to be introduced."** The carousel never says what a stick is, and no other screen in MK2 uses one. MG1 Unit 2 teaches sticks itself ("A stick is 1 ten. A cube is 1 one.", `MG1/.../units/TensAndOnes.tsx:29`), so the "continuity" this was meant to buy already exists one lab later.
- **Standard fit.** K.NBT.1 (CA CCSS) is "ten ones and some further ones". The bundle into one stick is the 1st-grade idea of a ten as one unit (1.NBT.2a). A full ten-frame keeps the ten ones visible, which is what K needs.

Details and fix: C1-01.

### (2) Moved / taken parts keep the unit's own colors instead of violet. **Verdict: keep the builder's choice. Narrow the rule.**

- Read literally, the rule ("A part that moves, is added or is taken away … is violet (tone c)", `math-lab-builder.md:331-336`) says Unit 1's taken dots and Unit 4's added counters should be violet. In that literal sense the build breaks it.
- The reason for the rule is in its own sentence and in its source (MG1 anim round 3, C3-03): "so the parts' own colors (tens blue, ones orange) keep one meaning." In place value, orange means *ones*, so a taken ten drawn orange said two things at once.
- In MK2 Units 1 and 4, the two colors don't name units. They name *the two numbers in the problem*: the start, and the part that joins or leaves. The moved part **is** the second number, so orange keeps one meaning in each unit: the CFU (`PuttingTogetherAndTakingApart.tsx:72`, `MakingTen.tsx:46`), Practice (`labHelp.tsx:29,44`) and the carousel all agree.
- In MK2 (as in MG2), violet already means **the total**: the Join "Total" box and its "?" (`shared/anim/Join.tsx` RoleBox `tone="c"`, `EqTerm` total `tone: "c"`), the "10" in "5 + ? = 10" (`PartsPlayers.tsx:156`), and the 17 in "10 + 7 = 17" (`MovingPictures.tsx:97`). If the 2 dots that hop into the Total box turned violet, violet would mean both "moving" and "total" in one picture. That is the same two-meanings problem the rule exists to prevent.
- Unit 6 has no add or take (it composes a number). Its ones correctly stay the ones color.
- **Recommendation (user's decision):** reword the rule's scope (see Rule gaps, R1). One real color problem remains in Unit 1, but it is about *matching*, not violet: the try-it and fingers draw the taken part faded green while the words say it in orange (C1-06).

### (3) Units 2, 3, 5 plain while 1, 4, 6 are colored. **Verdict: "everywhere or nowhere" holds for Units 3 and 5, not quite for Unit 2. The base rule is still owed in all three.**

- **Units 3 and 5:** no colored words anywhere (grep for `QA/QB/QC`, `Toned`, `seqTones`, `var(--q…)` finds none), so "nowhere" holds.
- **Unit 2:** colors the names on the "Who has more?" buttons (`WordProblemsWithin10.tsx:99-100, 111-112, 475, 513`) but not in the story or prompts ("Mia has 5 apples. Theo has 3 apples." is plain, `:94`; Practice `:463-472`). That is *partly* colored. It was there before this build, but it is exactly what "everywhere or nowhere" forbids, and Layer 2 asks for names colored "in text AND buttons".
- **Units 1, 4, 6 hold "everywhere"** except for a few lines (C1-07: lines that start with the taken number, and two Unit 1 Show me lines that were never wrapped).
- The first rule, "Words match the picture's colors", has no opt-out: it applies to "all labs", Explore, CFU and Practice. Units 2, 3 and 5 draw two-colored pictures (`SplitGroup` a/b, `CompareRows` a/b) with plain words. "Nowhere" is therefore a waiting state, not a finished one. For a non-reader the harm is small, but a student who just learned "orange is the part that came" in Unit 1 loses that cue in Unit 2's identical pictures. Details: C1-08. Rule wording: R5.

## 5. All findings

### Unit 6 Teen Numbers

**C1-01 · Major · Layers 1, 3, 5 · Needs the user's decision**
- **Where:** MK2 → Unit 6 → Explore → top carousel "Make" (17 / 11 / 15). `diagrams/MovingPictures.tsx:59-69` (`BaseTenBlocks`), `units/TeenNumbers.tsx:145-156`. Every time, in every example.
- **Problem:** the only moving picture in the unit builds the number from cubes and a **stick**. Everything else in the same Explore and the rest of the unit uses **two ten-frames** (`TenAndOnes`): the "Now you try" frames (`:211-213`), every Check question (`:66, 88, 102, 115`), every Practice problem (`:251, 276, 298, 327`) and every Test question (`TeenNumbersTest.tsx:20, 60, 77, 108, 125`). Check question 1's "Look here" (`u6-count`) sends the student from a ten-frame question to the stick picture.
- **Who it hurts:** the first-timer who can't read. They watch "10 ones make one ten" turn into a stick, then are asked about two frames of dots and never see a stick again. The behind 2nd grader who counts all sees two different pictures of "a ten" and can't tell which to trust.
- **Rules:** `math-lab-builder.md:517-519` (a ten is one complete ten-frame), `:651-656` (one story), `:671-677` (Explore moves like the show-it). Answer (1) above has the full reasoning.
- **Fix (recommended, option A):** rebuild `TeenBuildPlayer` on the shared `Cells` frames (as `FillFramePlayer` does) or on MK2's `TenAndOnes`:
  1. "Let's make 17." Counters hop into an empty first frame, one a second, numbered 1 … 10 (top row first).
  2. "10!" pops (`TenBadge`). Caption "10 ones fill the frame. That is one ten."
  3. 7 counters hop into a second frame in the ones color, numbered 11 … 17.
  4. The digits "1" (ten color) and "7" (ones color), as now.
  5. "10 + 7 = 17", as now.

  Same colors, same pace, same tab lines. Drop the bundle.
- **Option B:** keep ten-frames as in A, then add one last beat where the full frame slides into a stick ("A full frame is one ten, like one stick"). This adds a model in K. Not recommended.
- **Option C:** keep the sticks and add a one-line bridge. This still leaves the "Look here" pointing to a different picture than the question.

**C1-02 · Major · Layer 5 · Verified from code (motion not seen in a browser)**
- **Where:** Unit 6 carousel, step "10 ones make one ten." `MovingPictures.tsx:68` passes `enter={{ tensFrom: 99, ones: true }}`. `shared/anim/BaseTenBlocks.tsx` (cube `<g>` around line 362) puts class `pv120-enter` on every cube *and* moves the cubes with an inline `transform: translate(dx, dy)` while they slide.
- **Problem:** `.pv120-enter` runs `animation: pv120Enter .55s ease-out both`. A CSS animation outranks an inline style, and with `both` its last frame (`translateY(0)`) stays applied after it ends. So the inline slide transform never takes effect. The 10 cubes lose their numbers and ring, sit still for about 1.3 s, then disappear as the stick appears: a jump cut, not before → action → after (`math-lab-builder.md:634-638`). MG1 is not affected (it only uses `tensFrom`; no MG1 picture combines `enter` with `bundle`).
- **Who it hurts:** the first-timer. The key action of the unit ("10 ones make one ten") is the one thing that doesn't move.
- **Fix:** if C1-01 option A is taken, this goes away. Otherwise, in `BaseTenBlocks`, put the enter class on an inner `<g>` (or only on cubes whose index is at least the previous count) and keep the slide transform on the outer `<g>`. Then watch it in a browser.

**C1-10 · Minor · Layers 3, 4**
- **Where:** Check questions 1 and 3, "Look here. Start at 10. Count on." → `u6-count` → carousel "17" (`TeenNumbers.tsx:52, 150`).
- **Problem:** the pointed-to picture starts at "Let's make 17." and counts **1, 2 … 10** (about 11 s with speech) before any counting on. The line says "Start at 10."; the picture starts at 1.
- **Fix:** point `u6-count` at the "Now you try" frames and their "Count on" button (`:211-216`, which count 11 … 17 from a full frame), or start the carousel's Look-here play at the full frame.

**C1-11 · Polish · Layer 2**
- **Where:** `MovingPictures.tsx:83`.
- **Problem:** the last caption "10 + 7 = 17." is plain text, while every other caption in the unit is colored (the equation under it is colored).
- **Fix:** render it with `teenWords`-style coloring (10 in a, 7 in b).

### Unit 4 Make 10

**C1-03 · Major · Layers 3, 4 · Needs the user's decision (the plan wrote "8, 9, 10")**
- **Where:** MK2 → Unit 4 → Explore → carousel "Start at" 5 / 9 / 1. `shared/anim/PartsPlayers.tsx:128-137` numbers each new counter `start + j + 1` and captions "5 … 6, 7, 8".
- **Problem:** K.OA.4 asks for the *partner* (how many more make 10). The carousel counts on to **10**, so the last number said is always 10, never the answer (5). Everywhere else the unit counts the empty boxes from 1:
  - the Check nudge "Count the empty boxes." (`MakingTen.tsx:47`);
  - the "Look here" line "Count the empty boxes." (`:28`), which opens this carousel;
  - the Check show-it `FillAlong`, which numbers the new counters 1, 2, 3 (`:33-37`; `TenFrame` `numberBase` 0);
  - Practice Show me "The empty boxes fill in: 1, 2, 3." (`:243`).

  The old Explore "Watch" also counted 1, 2, 3 (`git show HEAD`, `useWatch(partner, t => String(t))`). The caption "How many empty boxes?" is never answered by a count; the 5 only appears when the "?" pops.
- **Who it hurts:** the guesser and the first-timer. They copy what the picture says last ("10") and get it wrong, then "Look here" sends them back to the same "6, 7, 8, 9, 10".
- **Fix (recommended):** in `fillSteps`, label the new counters `j + 1` and caption them "1, 2, 3 …" (spoken as the new number). Add a step "5 empty boxes." before "10! Every box is full.", and keep "5 and 5 make 10." Counting on can wait for 1st grade (MG2 Making Ten).

**C1-04 · Major · Layer 5**
- **Where:** `PartsPlayers.tsx:162-164`. The "More" box draws `Cells … total={10}`: a full 10-box frame.
- **Problem:** the pile is drawn as a second ten-frame with empty boxes, right beside the frame being filled, while the caption asks "5. How many empty boxes?".
  - Start 9: the More frame shows 1 counter and **9 empty boxes**; the real answer is 1.
  - Start 1: More shows 9 counters and 1 empty box; the answer is 9.
  - As counters leave, the More frame gets more dashed and empty boxes.

  For a non-reader, "empty boxes" now points at two frames.
- **Who it hurts:** the first-timer, on exactly the question the unit teaches.
- **Fix:** draw the pile as loose counters with no frame (e.g. a flex-wrap row of `size` circles in tone b, rows of 5, with no empty cells; leave a dashed spot only where a counter left, or nothing). Only the frame being filled shows empty boxes.

**C1-12 · Minor · Layer 5 (also Unit 1)**
- **Where:** the shared `Cells` frame (`shared/anim/Frames.tsx:64-113`: solid colored squares) in the Unit 4 and Unit 1 take-away carousels, versus MK2's `TenFrame` (round counters inside boxes, `diagrams/TenFrame.tsx:60-71`) and `SplitGroup` dots used by "Now you try", the Check, Practice and the Test.
- **Problem:** two drawings of the same ten-frame on one screen. The rule says "Young students learn to read a picture by seeing the same shape repeatedly" (`math-lab-builder.md:511-513`).
- **Fix:** give `Cells` a round-counter option (a circle inside each box) and use it in the K players. Or accept this as a known difference and note it in LAB_STATUS.

### Unit 1 Put Together and Take Away

**C1-05 · Minor · Layer 3 · Needs the user's decision**
- **Where:** carousel "Put together" (`PuttingTogetherAndTakingApart.tsx:189-201`): "Start at 4." then "4 … 5, 6".
- **Problem:** the carousel counts on. The Check and Practice count all:
  - Check 1 nudge "Count all the dots." and show-it "1, 2, 3, 4, 5." (`:55-56`);
  - Practice hint "Count all the dots, both colors." and Show me "Count them all: 1 … 6." (`:370-371`).

  "Look here. Count both groups." (`:36`) opens a picture that says "Start at 4." Builder rule 5 prefers counting on for all grades, but K.OA.1–2 expect counting all with objects, and this lab's help counts all.
- **Fix options:**
  - (A) keep the count-on carousel and change the "Look here" line to match ("Look here. Start at 4. Count on."). Mild.
  - (B) make the K join count all (number all 6 as they land) and add a K exception to rule 5.

  Recommended: B for K–1 band first-timers, or A if the user wants count-on seeded early.

**C1-06 · Minor · Layers 2, 5**
- **Where:**
  - Explore "Now you try", Take away: `SplitGroup total={total} partA={total} … goneCount={b}` (`:288`). The gone dots are drawn faded in color a (`SplitGroup.tsx:89-95`, the color comes from `inA`).
  - Explore fingers take away: `toneRight="a" gone={b}` (`:311`).
  - Practice fingers take away: `toneRight` a (`:434, 447`); the builder also flagged this.
- **Problem:** the words color the taken number orange ("Take away **2**", "Put **2** down", the "Take away" stepper is tone b, `:281`). The carousel and the Check draw the taken dots orange, but these three pictures draw them faded green. The words don't match the picture next to them (`math-lab-builder.md:311-313`).
- **Fix:** draw the taken part in tone b in all three:
  - Try-it: `SplitGroup total partA={total-b} toneB="b" goneB`, as `takePicture` does.
  - `Fingers`: a `goneTone` prop, so faded fingers use b.

**C1-07 · Minor · Layer 2**
- **Where:**
  - `seqTones` (`shared/components/colorWords.tsx:47-70`) waits for the first value in its list. A line that *starts* with the taken number leaves it plain: Check 2 `why[5]` "2 went away…" (`:76`), Check 3 twin show-it "Look: 3 went away…" (`:108`).
  - Two Practice Show me lines are not wrapped at all: "`${b}` went away. Count the dots left…" (`:402, 524`).
- **Problem:** in a unit colored "everywhere", these lines show the taken number plain.
- **Fix:** for lines that don't mention the start, call `seqTones(text, [[take, "b"], [left, "a"]])` or `numTones(text, {[take]: "b"})`. Wrap the two Show me lines with `T(…)`.

**C1-09 · Minor · Layer 5**
- **Where:** `TakeOutPlayer` (`PartsPlayers.tsx:89-97`).
- **Problem:**
  - The Start box keeps its "Start" tag while it ends holding the 7 that are left (its big number turns to 7). Rule 4: "the Start box's tag changes to End" (`math-lab-builder.md:639-641`).
  - The "Take away" box is a whole ten-frame (`roomFor(take)` = 10) with 8 empty boxes around 2 crossed counters, which looks like more to count.
- **Fix:**
  - Change the Start tag to "Left" (or "End") on the last step.
  - Draw the Take-away box as loose crossed counters, as in C1-04.

### Units 2, 3, 5 (colored words)

**C1-08 · Minor · Layer 2**
- **Where:**
  - Unit 2 colors names on buttons only (`WordProblemsWithin10.tsx:99-100, 111-112, 475, 513`), with stories and prompts plain (`:94, 463-472`).
  - Units 3 and 5 color nothing, though their pictures are two-colored (`SplitGroup` a/b).
- **Problem:** see answer (3). Unit 2 is partly colored; all three still owe "Words match the picture's colors".
- **Fix:** next step, low cost. Unit 5 reuses Unit 1's `J` / `T`. Unit 3 colors each bond part a/b. Unit 2 colors each group's name and number in its row's color, in the story, prompts, hints and wrap-ups. Until then, list Units 2, 3, 5 in LAB_STATUS as "colored words: owed".

## 6. Shared move: MG1 and MG2 still behave the same

Checked by diffing against `HEAD`:
- `shared/anim/Join.tsx` is MG2's join code moved as is (whitespace-normalized diff). The only change is the optional carousel mode. MG2 calls `JoinLoop` without `onFinished`, so `i = ran` (`useRun`) exactly as before. The extra `useSteps` runs with `playing=false` and no `loop`: no timers, and `useWatchFirstLoop(false)` registers nothing. `biggerFirst` stays in MG2 (`JoinAnimations.tsx:59`); `EqualSides.tsx` still imports it.
- `shared/anim/Frames.tsx` holds the same lines as the old `AnimKit` / `TenFrame` pieces (only imports and comments are new).
- MG1 `diagrams/timing.ts` now re-exports `countPace.ts` with identical values (`STEP_MS` 1300/1000/800, `LEAD_IN_MS` 1000, `BUNDLE_MS` 2200).
- MG1 `colorWords.tsx`: `pvNums` = `numTones` (same body) and `eq` is the same function.
- MG1 `BaseTenBlocks.tsx` re-exports the shared file. The only change is the optional `enter.ones`, which MG1 never sets (`MG1/.../MovingPictures.tsx:242` uses `{ tensFrom }` only).
- MK2 `ObjectGroup`'s chunk-by-5 change is local. MK1 and MG5 have their own `layoutPositions`. The math fits the 320-wide box: 10 in a line spans exactly 26 → 294, 28.4 px apart, no overlap.
- "Watch first" waits only in units that register a carousel or loop, so Units 2, 3, 5 never wait forever.

Verdict: **no change in behavior for MG1 or MG2.**

## 7. Persona walkthrough highlights

- **First-timer, Unit 4.**
  1. Hears "5. How many empty boxes?" and sees two frames, each with 5 empty boxes.
  2. Hears "6, 7, 8, 9, 10" and types 10 in Check 1 ("6 and how many make 10?"). Wrong.
  3. The nudge says "Count the empty boxes." "Look here" plays the carousel again: "7, 8, 9, 10".
  4. Only the Check's own show-it (1, 2, 3, 4) finally shows the count she needed. (C1-03, C1-04)
- **Behind 2nd grader, Unit 6.**
  1. Watches 10 cubes "make one ten" (they vanish into a stick; no slide, C1-02).
  2. Check 1 shows two ten-frames: "One ten and 4 ones."
  3. Misses, and "Look here. Start at 10." replays the stick picture from "1, 2, 3 …".
  4. He never sees that a full frame is the "one ten" the question means. (C1-01, C1-10)
- **Guesser, Unit 1.** The take-away carousel works well. Counters fly out, "?" sits on the Start box until the count is done, and "9 − 2 = 7" grows term by term. He can't copy an answer, because the Start box shows "?" while he counts.

## 8. What's working well

- `TakeOutPlayer` is a clean Kindergarten take-away:
  - the taken dots fly out and are crossed out;
  - the dots left are counted 1, 2, 3 (the K strategy, not counting back);
  - the Start number turns to "?" until the count is done;
  - the equation grows term by term.
- Carousel numbers avoid every Check number and answer in all three units, so "Look here" never shows a Check answer.
- The kit move was done by moving and re-exporting, not copying, and MG1 / MG2 are unchanged.
- Tests stay plain (no colored words; Test files untouched).
- Unit 6's colored digits ("1" in the ten's color, "7" in the ones' color) and the `teenWords` coloring are thorough and correct across Check and Practice.
- Chunk-by-5 line spacing keeps two compare rows paired one to one.

## 9. Rule gaps (proposed sentences for `math-lab-builder.md`)

- **R1** (from C1 answer 2; source MK2 anim round 1; scope: all labs). Add to "Moved or taken parts are violet":
  > "This applies when the parts' colors name units (tens / ones, place values). When the two colors name the two numbers of a story (start and the part that joins or leaves, as in K–1 join and take-away), the moving part keeps its own color, and violet stays the total."
- **R2** (from C1-01; source MK2 Unit 6; scope: K–5). Add to "Shared animation kit":
  > "A carousel uses the same model as its unit's Check, Practice and Test. A different model (sticks where the unit uses ten-frames) needs the user's approval and a bridge step on screen."
- **R3** (from C1-03 / C1-05; source MK2 Units 1 and 4; scope: K–5). Add to rule 11:
  > "Explore counts the same way the CFU show-it and Practice Show me count (count all, count on, or count the empty boxes), so a 'Look here' line and its picture say the same numbers."
- **R4** (from C1-04 / C1-09; source MK2 Unit 4; scope: K–2). Add to "Use the standard model":
  > "Only the frame being filled or counted is drawn as a ten-frame; a pile, a 'More' box or a 'Take away' box shows loose counters with no empty boxes."
- **R5** (from C1-08; source MK2 colored words; scope: all labs). Add to "Color a unit everywhere or nowhere":
  > "'Nowhere' is a waiting state, not done: list the unit as owing colored words in LAB_STATUS. Colored names on buttons count as coloring, so the story and prompts must color them too."
- **R6** (from C1-02; source MK2 Unit 6; scope: all labs, code note):
  > "Never put a CSS keyframe animation with fill-mode `both` and a moving inline `transform` on the same element; the animation wins and the move doesn't happen."

## 10. What I could not check

- Nothing was run or heard: no screenshots at iPad size, no speech pacing, no hop paths, no check of whether captions wait for the voice.
- The bundle slide (C1-02) comes from how CSS animations work; it was not watched in a browser.
- Real students.

## Counts

Blocker 0 · Major 4 (C1-01, C1-02, C1-03, C1-04) · Minor 7 (C1-05, C1-06, C1-07, C1-08, C1-09, C1-10, C1-12) · Polish 1 (C1-11)
