# MG5 Place Value to 1000: curriculum review, round 2 (re-review)

- **Lab:** MG5 Place Value to 1000 (`MG5/MG5_PlaceValueTo1000Lab.tsx`, `MG5/PlaceValueTo1000Lab/`)
- **Round:** 2 (re-review), 2026-12-03
- **Reviewer:** math-lab-curriculum-design-checker
- **Grade band assessed:** 2nd–3rd (Grade-2 plan, 2.NBT.1–4). Students are 2nd graders seeing this for the first time and older students who are behind, alone on an iPad with read-aloud. Grade-2 shell (number pad, no `lab-early`), as in round 1.
- **Inputs:** `round-1-merged.md` (Fix rows), `round-1-fixes.md`, `round-1-curriculum.md`, the fixer's screenshots in the scratchpad (`pvr1-build.png`, `pvr1-u0.png`, `pvr1-u1.png`), and the code as it stands. **[away]** decisions are treated as approved.
- **Assumed:** The approved mockup's Check questions stand. The Even/Odd lab was not reviewed. No shared files changed (I confirmed the fixer's list), so no cross-lab check was needed.
- **Method:** I read the shell, all 4 units, 4 Tests, the Module Test, `logic.ts`, `pvColors.tsx`, `MovingPictures.tsx`, `SkipLine.tsx`, and the shared `KCheck.tsx`, `useCfuPointers`, `ExploreCarousel` (lookFrom) and `StepProblem` read-aloud code. **I traced the help ladder for every Check question and every follow-up step in code** (1st miss: nudge + ring; 2nd miss: "Look here" to the Explore spot; 3rd miss: show-it). See section 4b. I did not run the lab in a browser this round.

---

## 0. Status of round 1's Fix items

37 Fix rows (some rows join several IDs). **Fixed 33 · Partly fixed 2 · Fixed but caused a new problem 2 · Not fixed 0.**

| ID(s) | Status | Evidence / note |
|---|---|---|
| C1-01 + builder #4 | **Fixed** | `logic.ts:35` `placeFrame`; U1 Test `tensInQuestion` / `onesZeroQuestion` (`HundredsTensOnesTest.tsx:58,:108`); U3 Q2 step 3 `ReadingWritingNumbers.tsx:160-172`; U4 "How many sticks (tens) are next to 456?" (`ComparingNumbers.tsx:139,152,185,198,444-468`). No "How many X are in N?" left. See C2-22 (the frame is in the Test but never in Practice). |
| C1-02 | **Fixed, but caused a new problem** | The story no longer prints the typed answer (`CountingAndSkipCounting.tsx:427-463`). But the typed step is now "What comes after 200?" (200 + 1), so the crossing idea in this bucket is checked only by the Yes/No coin flip. → **C2-20**. |
| C1-03 + C1-10 | **Fixed** | Claim: count the deciding place in both numbers (typed) → Yes/No → sign (`ComparingNumbers.tsx:606-620`). Prompt number is plain (`:453`). |
| E1-01 | **Partly** (as agreed) | Local overrides in place (`GOAL_SAY`, picker `data-tts-say`, `BySkip`, "two nines"). Tab labels reworded. The shared voice map stays on the "move to shared" list. English checker owns the rest. |
| E1-02 | **Fixed** | `MovingPictures.tsx:366-368`. |
| E1-04 | **Fixed, but caused a new problem** | "The 3 is worth 300. / The 4 is worth 40." frames added (`MovingPictures.tsx:141-166`). But U1 Check Q2's "Look here" plays Build 342 from the start, so the worth lines come about 18–20 s later. The spot's spoken line is about counting, and the first worth line, "The 3 is worth 300", is Q2's own wrong answer. → **C2-21**. |
| E1-05 | **Fixed** | `HundredsTensOnes.tsx:224, :587-593`. |
| E1-06 + E1-07 + E1-25 | **Fixed** | `logic.ts:22-28`; U1 Test explains; "1 ten is 10". |
| E1-08 + E1-03 | **Partly** | Prompts say the digits one at a time (Check Q3, Practice `wordsChoice`, Tests). **But in Practice the story right before it says the number aloud** ("Look at 403." is spoken "four hundred three"), and then the choices are read. The answer is still given by ear in 2–3 required buckets. → **C2-19 (Major)**. |
| E1-09 | **Fixed** | `ComparingNumbers.tsx:270`; `ComparingNumbersTest.tsx:130-137`. |
| E1-23 + E1-22 | **Fixed** | `HundredsTensOnes.tsx:346-348, :629`; "389 has an 8 and a 9" (`ComparingNumbers.tsx:80,93`). |
| C1-04 | **Fixed** | `CountingAndSkipCounting.tsx:169, :180`: the nudge stops at "34, 35 …". |
| C1-05 | **Fixed** | Shell `:124`. |
| C1-06 + E1-16 | **Fixed** | Goal `:488`, spoken via `GOAL_SAY`. |
| C1-07 | **Fixed** | `offsetStart` by 100 (`:330-335`), hint "Only the hundreds change." (`:356`), diagnose "Count on 100, not 10." (`:368`). Range checked: start 101–599 → end ≤ 999. |
| C1-08 | **Fixed** | `ComparingNumbers.tsx:535`. A hundred in parts is forced into words (`:537`, the fixer's extra fix). This is correct. |
| C1-09 | **Fixed** (reworded; Mr. Lee's decision pending) | "We call this expanded form." `ReadingWritingNumbers.tsx:318, :561`. |
| C1-11 + E1-26 | **Fixed** | `_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md` (84 lines; digit, worth, expanded form, greater, open side all listed). |
| C1-12 | **Fixed** | `MovingPictures.tsx:129-135` ("A big square is 10 tens. 100."; screenshot `pvr1-build.png` frame 2). |
| C1-13 | **Fixed** | `HundredsTensOnesTest.tsx:131` (20 tens → 20 / 2000 / 200). |
| C1-14 | **Fixed** | `skip100RandomQuestion` (`CountingAndSkipCountingTest.tsx:71-75`) in the Module Test. |
| C1-15 | **Fixed** | Stepper moves by the count-by amount; presets 47/195/290/594. The control row is busier (see C2-26). |
| C1-16 | **Fixed** (latent) | Ones and equal branches (`MovingPictures.tsx:518-522`). Nothing uses the ones branch yet. The fixer noted that the cube rings overlap at the small size, so fix that before using it. |
| E1-10 | **Fixed** | `HundredsTensOnes.tsx:580`. |
| E1-11 | **Fixed** | `:202`; Test `:136`; U3 `:137, :281`. |
| E1-12, E1-13, E1-14, E1-15, E1-17, E1-18, E1-19, E1-20, E1-21, E1-24 | **Fixed** | Spot-checked at the lines in `round-1-fixes.md`. The sentence-level wording is the English checker's. |
| Lane: U3 Q3 follow-up pictures | **Fixed** | `WordsPic` while typing; chart only on show/done (`ReadingWritingNumbers.tsx:226, :240, :261`). |
| Lane: U2 Q2 twin look | **Fixed** | `CountingAndSkipCounting.tsx:114`. |

Skip rows (C1-17, C1-18, the 3-digit KCheck box, the U4 Test hint) were left alone, and none of them got worse.

---

## 1. Verdict

**Ready after fixes. One Major is left.** Almost every round-1 fix landed cleanly. The "how many tens are in 340?" wording is gone, the claim type now has real typed work, and the Unit 2 Test's by-100s question is now practiced. The one remaining Major is that in Unit 3 Practice, the read-aloud story says the number ("Look at four hundred three") right before the "Which words say …?" choices, so a listener can pick the answer by sound (C2-19). That fix is a one-line change in 3 buckets.

## 2. Top 5 changes (ranked)

1. **C2-19 (Major):** In Unit 3 Practice, stop the story from saying the number before "Which words say …?". Use `SayDigits` in the story (or "Look at the number." with the chart).
2. **C2-20:** Re-order "Is the count right?" so the typed step is the crossing ("What comes after 199?", with the story ending in ☐). Then ask "Sam said 1100. Is he right?"
3. **C2-21:** Point Unit 1 Check Q2's "Look here" at the worth lines (`moreSpots` with `lookFrom`). Use a line that names the tens digit: "The 4 is in the tens place. It is worth 40."
4. **C2-22:** Practice the place frame ("340 = 3 hundreds, 4 tens and ☐ ones") somewhere. Right now it appears in the Unit 1 Test (2 items) and the Module Test (1 item), but never in Practice.
5. **C2-23 / C2-24:** Fix two "Look here" spots that don't teach their step: U3 Check Q2 step 1 (first part = 500) and U4 Check Q4 step 1 (write "four hundred twenty-one").

## 3. Scorecard (after round-1 fixes)

| Unit | 1 Standards | 2 Audience | 3 Learning arc | 4 Getting unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Hundreds, Tens, Ones | Strong | Strong | OK (place frame in the Test, not in Practice: C2-22) | OK (Q2 Look here is slow and off-target: C2-21) | Strong | Strong | Strong | OK (5 text lines under Now you try: C2-26) |
| 2 Counting | Strong | Strong | Strong | Strong | Strong | Strong | OK (checkCount crossing is a coin flip: C2-20) | OK |
| 3 Three ways | Strong | Strong | Strong | OK (C2-23) | Strong | Strong | **Weak**: words choice given by ear in Practice (C2-19) | Not run |
| 4 Comparing | Strong | Strong | Strong | OK (C2-24) | Strong | Strong | OK (equal bucket prints its typed answer: C2-25) | Not run |
| Shell | — | Strong | Strong | Strong | — | — | Strong | — |

---

## 4. All findings (new this round; numbered after C1-18)

### Unit 3: Reading and Writing Numbers Three Ways

**C2-19: Major. In Practice, the story says the number aloud just before "Which words say …?" (E1-08, partly fixed).**
- **Who it hurts:** The first-timer and the guesser in Practice, Mixed mode. With sound on, step 0 auto-reads the story, the prompt and the choices together (`StepProblem.tsx:468`).
  - The story is `Look at <Digits n={n} />.`, and `Digits` carries `data-tts-say="403"` (`pvColors.tsx:102`), which the voice says as "four hundred three".
  - The child hears "Look at four hundred three. Which words say 4, 0, 3? Four hundred three / four hundred zero three / four hundred thirty" and picks the one that sounds the same.
  - This affects the `numToWord` and `zeroPlace` buckets (the words choice is step 0). It also affects `numToExpanded` (the story is read at step 0 and the words choice comes at step 1).
  - All three are required buckets. The zero-place trap ("four hundred zero three"), the lab's key misconception for 2.NBT.3, can be passed without reading.
- **Evidence:**
  - `ReadingWritingNumbers.tsx:535, :537, :547` (stories)
  - `:461` (the prompt already uses `SayDigits`)
  - `StepProblem.tsx:468` (story + prompt + choices read together on step 0)
- **Fix:** In those three stories, use `<SayDigits n={n} />` instead of `<Digits n={n} />`. Or change the story to "Look at the number." (the chart already shows it). Leave `wordToNum` and `expandedToNum` as they are: there the student writes the number themselves first, so knowing it is earned.
- **Layer:** 7 (and 2).

**C2-23: Minor. Check Q2's first step ("Write 506 in parts. What is the first part?") points to a spot that skips the hundreds.**
- **Who:** A student who types 5 twice. "Look here" opens 403 at `lookFrom: 2` ("No tens. Nothing to add."), so the "4 hundreds. 400." frame has already passed. The spoken line, "No tens. We do not say a word for the tens.", is about words, not parts.
- **Evidence:** `ReadingWritingNumbers.tsx:141` (`look={LOOK.noTens}`), `:25`, `:327`. The 403 frames are in `threeWaysFrames` (`MovingPictures.tsx:444-447`).
- **Fix:** Give Q2's first question `look={LOOK.threeWays}` (253 from the start: "2 hundreds. 200." at about 2 s). Keep `LOOK.noTens` on its two follow-up steps.
- **Layer:** 3/4.

### Unit 1: Hundreds, Tens, and Ones

**C2-21: Minor (new problem from E1-04). Check Q2's "Look here" reaches the worth lines about 18–20 s late, and the first one it shows is Q2's own trap answer.**
- **Who:** The guesser who taps 300 for "In 735, what is the 3 worth?"
  - On the 2nd miss, "Look here" plays Build 342 from the very start (no `lookFrom`) with the line "Count the hundreds, then the tens, then the ones."
  - The worth frames are frames 12–13 of 13 (about 22 beats in all), so the student watches about 18 s of counting first.
  - Then the first worth line is "The 3 is worth 300." A student matching "3" sees their wrong answer confirmed. They need the next frame ("The 4 is worth 40") to make the link.
  - The same spot serves the follow-up step ("What is the 7 worth?").
- **Evidence:**
  - `HundredsTensOnes.tsx:26, :146, :165, :267-275`
  - `MovingPictures.tsx:141-166`
  - Fixer screenshot `pvr1-build.png` (frames 12 and 13 of 13)
  - `ExploreCarousel.tsx:46-52` (`lookFrom` / `moreSpots`)
- **Fix:**
  - Add a `moreSpots` entry on the 342 example, `{ spot: "u1-worth", lookFrom: 12 }` (the "The 4 is worth 40." frame, 0-based), and `LOOK.worth = { target: "u1-worth", label: "Explore: what each digit is worth", say: "Look here. The 4 is in the tens place. It is worth 40." }`. Use it for Q2.
  - For the follow-up (7 → 700), use a second spot at `lookFrom: 11` with "Look here. The 3 is in the hundreds place. It is worth 300."
- **Layer:** 3/4.

**C2-22: Minor. The place frame "340 = 3 hundreds, 4 tens and ☐ ones" is tested but never practiced.**
- **Who:** The procedure-follower. Practice only asks "How many tens?" while counting sticks, and "What is the 4 worth?" with a chart. The Test then shows a bare number with a ☐ inside a sentence and no picture.
- **Where it is tested:**
  - U1 Test `tensInQuestion` and `onesZeroQuestion`
  - Module Test `onesZeroQuestion`
  - The frame's only other use is U3 Check Q2 step 3
- This is round 1's own proposed rule: "each Test question's kind must appear in a Practice bucket".
- **Evidence:** `HundredsTensOnesTest.tsx:46-61, :100-111`; `ModuleTest.tsx:23`; U1 Practice `HundredsTensOnes.tsx:457-472` (no frame step).
- **Fix:** In the `zeroTens` and `zeroOnes` buckets, add a last step after "What number is it?": `placeFrame(n, "t")` (for zeroTens) or `placeFrame(n, "o")` (for zeroOnes), with answer 0. Use hint "Look at the tens place." and Show me "The tens place has a 0. 0 tens." Keep the blocks on screen. Or add it as the second step of `digitWorth`.
- **Layer:** 3.

**C2-26: Polish. U1 "Now you try" now has 5 read-aloud lines under the picture.**
- **Evidence:** `HundredsTensOnes.tsx:339-366`; screenshot `pvr1-u0.png`. The lines are "215 is …", "215 = 200 + 10 + 5", "215 has 3 digits …", "The 2 is worth 200 …" and "A big square is 1 hundred …".
- **Fix:** Merge the digits line and the worth line into one ("215 has 3 digits. The 2 is worth 200 …"). Or move the "big square / stick / cube" key line above the steppers. This keeps the screen calm for a slow reader.
- **Layer:** 8.

**C2-27: Polish. In the "The 3 is worth 300." / "The 4 is worth 40." frames, nothing in the picture changes.**
- **Evidence:** `MovingPictures.tsx:142-166` (pieces = `all`, no ring).
- **Fix:** Ring the flats on the hundreds-worth frame and the sticks on the tens-worth frame (`ring: true` on those pieces, as `compareFrames` does). A non-reader then sees which blocks the line is about.
- **Layer:** 5.

### Unit 2: Counting and Skip-Counting to 1000

**C2-20: Minor (new problem from C1-02). In "Is the count right?", the crossing is now only checked by the Yes/No pick.**
- **Who:** The guesser in Mixed mode.
  - Step 1 is Yes/No (50%).
  - Step 2 is now "What comes after 200?" (201 or 210). Any student can do this without understanding the crossing.
  - So a guess earns a clean solve about half the time, and two clean solves (the bucket's requirement) about 1 time in 4. The bucket's point, spotting "1100", is never typed.
- **Evidence:** `CountingAndSkipCounting.tsx:444-472`. The crossing is typed in the `count1` / `skip10` buckets, so this is Minor.
- **Fix:** Put the typed step first and the claim second:
  - Story: "Sam counts by 1s: 198, 199, ☐."
  - Step 1 (typed): "What comes after 199?" (answer 200, with the 1100 diagnose).
  - Step 2 (pick): "Sam said 1100. Is he right?" (or "Sam said 200 …", half the time).
  - The story then never shows Sam's third number before the student has worked it out.
  - Keep the CrossOne / CrossTens Show me on step 1.
- **Layer:** 7.

**C2-28: Polish. In Check Q1, the follow-up "What comes after 400?" points to 299 → 300**, which teaches crossing, not +1 after a hundred.
- **Evidence:** `CountingAndSkipCounting.tsx:71`.
- **Fix:** Drop `look` on this step (show-it then comes on the 2nd miss), or point to `u2-try` (Now you try counts by 1s).
- **Layer:** 4.

### Unit 4: Comparing Three-Digit Numbers

**C2-24: Minor. In Check Q4, the first step ("Write 'four hundred twenty-one' as a number") points to the 347 / 372 compare example**, which says nothing about writing number words.
- **Who:** A student who types 412 twice gets "Look here. The hundreds are the same. Look at the tens." and a compare animation, but no help turning the words into a number.
- **Evidence:** `ComparingNumbers.tsx:242`. Unit 4's Explore has no number words anywhere.
- **Fix:** Under the U4 "Now you try" numbers, add one line, "<WordsColored first number> is <Digits first number>.", marked `lookHereSpot("u4-words")`. Point Q4's first step there with the line "Look here. Six hundred is 6 hundreds. Thirty is 3 tens." Or drop `look` on that step so show-it comes on the 2nd miss.
- **Layer:** 3/4.

**C2-25: Minor (missed in round 1). The `equal` Practice type prints its typed answer.**
- **Who:** The guesser. The story is "Compare 412 and 'four hundred twelve'." The typed step "Write 'four hundred twelve' as a number." has the answer 412, which is printed in the same story (`b = a`). Copy it, then tap "=".
- **Evidence:** `ComparingNumbers.tsx:533-554`.
- **Fix:** In `equal` only, show the first number in parts and the second in words, so no digits of the answer are on screen. For example: "Compare 400 + 10 + 2 and 'four hundred twelve'." Then type the words number, then tap the sign between the parts and the written number. The Test's equal item (`412 ☐ 400 + 10 + 2`) still matches.
- **Layer:** 7.

---

## 4b. Help ladder for every Check question (traced in code)

KCheck with `look`: 1st miss = nudge or a named reason, with the picture ringed. 2nd miss = the big "Look here!" button plus the Explore spot. 3rd miss = show-it. On a two-button pick with a twin, the 1st miss swaps in the twin, the 2nd miss is "Look here", and the 3rd is show-it. A two-button follow-up step locks the tried button, so it can't reach a 2nd miss (allowed, C1-17).

| Unit · Q · step | Nudge (1st) | "Look here" (2nd) | Show-it (3rd) | OK? |
|---|---|---|---|---|
| U1 Q1 hundreds (461) | "Count the big squares." + ring | Build 342 from the start (hundreds at about 2 s) | count-along | Yes |
| U1 Q1 tens / ones / number | count the sticks / cubes; write in order | Build 342 | count-along | Yes (the spot is slow for later steps but has a matching line) |
| U1 Q2 735's 3 (pick ×3) | reason per wrong pick + chart ring | Build 342 from the start; worth lines at about 18 s; first one says "3 is worth 300" | chart + 3 sticks | **Weak: C2-21** |
| U1 Q2 follow-up 7 → 700 | "It is in the hundreds place." | same | ring + value | Weak: C2-21 |
| U1 Q3 607 tens = 0, then 607 | "Look for sticks." | Build 304 from frame 3 ("No tens. Write 0." at about 1.5 s) | "There are no sticks." | Yes |
| U1 Q4 10 tens → 100; 14 tens steps | count by tens to 30 | 10 tens make 100, frame 10 | top row counted | Yes (the spot shows 100, but that is the fact itself) |
| U2 Q1 → 400 | 399 and 1 more … | 299 → 300 | CrossOne(3) | Yes |
| U2 Q1 follow-up → 401 | "Count 1 more." | 299 → 300 (not about +1) | cube added | Polish: C2-28 |
| U2 Q2 Sam 1100 (pick + twin), then "after 199/299" | reason / twin swap | 299 → 300 | CrossOne | Yes |
| U2 Q3 by 10s → 500, 510 | "490 and 1 more ten." | 280 → 310, frame 3 | CrossTens | Yes |
| U2 Q4 by 5s → 38, 43 | "Start at 33. Count on 5. 34, 35 …" (stops early: C1-04 fixed) | by 5s from 47, frame 1 | hops | Yes |
| U3 Q1 168 parts (4 steps) | worth / count by tens | 253 three ways from the start | worth drops under the blocks | Yes |
| U3 Q2 506 first part | "What are 5 hundreds worth?" | 403 from frame 2 (skips "400"; line about words) | chart value | **Weak: C2-23** |
| U3 Q2 506 = 500 + ☐; 506 = 5 hundreds, ☐ tens … | "No tens …" / "Look at the tens place." | 403 frame 2 | chart | Yes |
| U3 Q3 words 706 (pick + twin), then 760 / 850 | reason per wrong pick | 403 → "We say …" at about 8 s; 340 frame 3 for the follow-up | ThreeWays / chart | Yes (words-only picture while typing: lane fix) |
| U3 Q4 542, then 500 + ☐ + 2 | place words | 253 | ThreeWays / chart | Yes |
| U4 Q1 more hundreds (pick + twin), then sign | "389 has an 8 and a 9, but only 3 hundreds." | 512 / 498 from the start; sign → Signs tab | ComparePlayer | Yes |
| U4 Q2 299 / 301 counts, then Yes/No | count the big squares | 512 / 498 | ring / ComparePlayer with trap line | Yes |
| U4 Q3 456 / 465 counts, then sign | count the sticks | 347 / 372, frame 2 | ComparePlayer | Yes |
| U4 Q4 write 421 | place words | 347 / 372 (no number words there) | TwoRows | **Weak: C2-24** |
| U4 Q4 sign, then "Read it" | tens first / read left to right | 347 / 372; Signs tab | ComparePlayer / SignsPlayer | Yes |

---

## 5. Persona walkthrough highlights

1. **First-timer, U3 Practice (Mixed), "Which words say …?":** The voice says "Look at seven hundred four. Which words say 7, 0, 4?" and then reads three choices. She taps the one that sounds like what she just heard and gets a clean solve without ever reading "zero" as a trap (C2-19).
2. **Guesser, U1 Check Q2:** He taps 300 for the 3 in 735, then 3, and gets "Look here". He hears "Count the hundreds, then the tens, then the ones" and watches 18 s of building. The first worth line he sees is "The 3 is worth 300." He taps 300 again and gets the show-it. He is not stuck, but the pointer didn't teach him (C2-21).
3. **Student with a gap, U1 Test:** "340 = 3 hundreds, 4 tens and ☐ ones." The frame is now correct for a student who knows 34 tens = 340, which fixes round 1's worst trap. But she has never filled a ☐ inside a sentence like this in Practice (C2-22).

## 6. What's working well (keep)

- **The C1-01 rewording.** It is consistent everywhere, and `placeFrame` in `logic.ts` means Tests and units can't drift apart.
- **The claim type** now makes the student count the deciding place in both numbers before judging. This is the best "why" check in the lab.
- **The hundreds offset count** ("by 100s from 347", "Only the hundreds change.") is a good 2.NBT.8 set-up.
- **Words-only pictures while typing** in U3 Q3 and Q4: the blocks no longer give the number away.
- **"A big square is 10 tens. 100."** at the first flat: it links MG1's "10 tens" to the new block before it is used.
- **The shell is unchanged and still sound.** The CFU gates everyone, the `cfuJustPassed` latch keeps it open, Try one like it closes the side doors, and stars stay honest.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; tag source MG5 Place Value, round 2)

1. **From C2-19** (scope: read-aloud labs, K–2). *"When a step asks the student to match a numeral to its words, nothing spoken before it on that problem (story, earlier prompt, explain) may say that numeral as a number name; use a digit-by-digit voice override."* Is this grade-specific? Yes. I propose read-aloud labs only (MK1–MG5).
2. **From C2-21 / C2-23** (scope: all labs with Look-here pointers). *"A CFU step's Look-here must start within about 5 s of the frame that teaches THAT step (use `lookFrom` or `moreSpots`), and its spoken line must name that step's idea. Several steps sharing one spot is fine only if the line fits each."*
3. **From C2-20** (scope: all grades). *"In an 'Is this right?' problem, the student types the disputed number before judging the claim. The typed step must be the hard part, not a step past it."* This replaces round 1's rule #1 wording.

## 8. What I could not check

- **The live help ladder on screen**, with the spoken log, at iPad size. I traced it in code only (section 4b), including the timing from `beats`. Look-here landing times are estimates from frame beats × about 1 s.
- `pvr1-u0.png` shows the Build pair's stage empty at "330." mid-play. I think this is a headless capture taken between frames, because `pvr1-build.png` draws the same frames correctly. Unverified.
- Real iPad voice for "☐" inside the place frame, and for the `data-tts-say` digit-by-digit numbers.
- Real students.
