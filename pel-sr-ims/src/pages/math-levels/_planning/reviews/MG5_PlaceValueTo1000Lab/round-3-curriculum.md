# MG5 Place Value to 1000: curriculum review, round 3 (final re-review)

- **Lab:** MG5 Place Value to 1000 (`MG5/MG5_PlaceValueTo1000Lab.tsx`, `MG5/PlaceValueTo1000Lab/`)
- **Round:** 3 (re-review, final), 2026-12-03
- **Reviewer:** math-lab-curriculum-design-checker
- **Grade band assessed:** 2nd–3rd (Grade-2 plan, 2.NBT.1–4). The students are 2nd graders seeing this for the first time and older students who are behind. They work alone on an iPad with read-aloud.
- **Inputs:** `round-2-merged.md` (Fix rows; [away] rows treated as approved), `round-2-fixes.md`, `round-2-curriculum.md`, the code as it stands, the fixer's screenshot `scratchpad/r2pics/pvr2-pics.png` (I looked at it), and the brute-force output `scratchpad/brute2-final.out`.
- **Method:** I read all 4 changed unit files, `ComparingNumbersTest.tsx`, `MovingPictures.tsx`, `Blocks3.tsx`, `pvColors.tsx`, `logic.ts` (`placeFrame`), the U1 Test's frame questions, and the shared `ExploreCarousel` (`moreSpots`), `lookHere` and `StepProblem` (auto-read order and `display` choices). I re-traced the help ladder for every changed Check step (section 4b). No shared files changed, so no cross-lab check was needed. I did not run the lab in a browser.
- **Assumed:** E2-36 option (a) is accepted, as recorded in the [away] list. The Even/Odd lab was not reviewed.

---

## 0. Status of round 2's Fix items

17 Fix rows: **Fixed 15 · Partly fixed (accepted) 1 · Fixed but caused a new problem 1 · Not fixed 0.**

| ID(s) | Status | Evidence / note |
|---|---|---|
| C2-19 (Major) | **Fixed** | The `numToWord`, `numToExpanded` and `zeroPlace` stories now use `SayDigits` (`ReadingWritingNumbers.tsx:548, :550, :560`). The `numToExpanded` parts step also says the digits one at a time (`partsSentence(n, true)`, `:438-456`). Auto-read speaks only the story, the prompt and the choices (`StepProblem.tsx:468`). The sentence's "403 = " text is not auto-read, so nothing says the number name before "Which words say …?". The U3 Test also uses `digitByDigit` (`ReadingWritingNumbersTest.tsx:14`). `expandedToNum` is left as agreed. |
| E2-27 (Major) | **Fixed** | Check Q4 step 2 now praises "Yes! The open side faces 421." and its show-it ends the same way (`ComparingNumbers.tsx:272-273`). Nothing says "greater than" before "Read it". |
| E2-28 + C2-20 (Major) | **Fixed** | Skip counts name their step: "Count by 10s. What comes after 790?" (`CountingAndSkipCounting.tsx:351-363`). In "Is the count right?", the story stops at "180, 190, …". The crossing is typed first (with the 1100 diagnose and the crossing Show me), and the Yes/No judgement comes second (`:439-503`). A guesser can no longer get a clean solve by luck. |
| C2-21 | **Fixed** | `moreSpots` on Build 342 start at frame 12 ("The 4 is worth 40.") and frame 11 ("The 3 is worth 300."). I counted the frame indexes in `buildFrames`: they are correct. The lines name the place (`HundredsTensOnes.tsx:29-36, :277-280, :153, :172`). |
| C2-22 | **Fixed, but caused a new problem** | The frame is now practiced. The no-picture `frameProblem` (half of the zero draws) is good. But in the blocks version, the frame step at the end can be copied from the line just above it and repeats step 1 → **C3-01**. In the no-picture version, step 2's answer is printed in step 1's frame → **C3-02** (Polish). |
| C2-23 | **Fixed** | `u3-403-hundreds` starts at 403's frame 1 ("4 hundreds. 400."), with the line "4 hundreds are 400. That is the first part." (`ReadingWritingNumbers.tsx:28, :143, :330`). |
| C2-24 | **Fixed** | Now you try has a new line, "We say six hundred thirty-five. We write 635.", with the place-colored words (`ComparingNumbers.tsx:388-393`). Q4 step 1 points there (`:258`). The default 635 is not the Check's 421. |
| C2-25 + E2-32 | **Fixed** | In `equal`, the first number is shown in parts and the second in words, and the second row is hidden until it is typed (`:555-606`). A hundred like 500 is never drawn. The claim explain gives the place counts only (`:644-646`). |
| C2-26 | **Fixed** | 3 lines under the picture, with the block key above the steppers (`HundredsTensOnes.tsx:350-382`). The screenshot confirms it. |
| C2-27 | **Fixed** | The flats are ringed on "The 3 is worth 300." and the sticks on "The 4 is worth 40." (`MovingPictures.tsx:143-168`). Screenshot frames 11 and 12. |
| C2-28 | **Fixed** | Q1's follow-up points at `u2-onemore` (299 → 300, frame 1, "1 more.", one violet cube) (`CountingAndSkipCounting.tsx:30, :73, :213`). The animation then goes on into the crossing. That is fine, because the step being asked is shown first. |
| E2-31 | **Fixed** | No spoken brackets. "Count the big squares next to 299. How many hundreds?" (`ComparingNumbers.tsx:155, :168, :201, :214, :479`). |
| E2-33 | **Fixed** | `WorthLine` always names the place (`HundredsTensOnes.tsx:314-330`). |
| E2-34 | **Fixed** | Key Idea (`:723`). |
| E2-35 | **Fixed** | `compareFrames(..., meaning)` and the 512 caption (`MovingPictures.tsx:528`; `ComparingNumbers.tsx:320-321`). |
| E2-36 | **Partly (accepted [away], option a)** | The sign buttons say "is greater than / is equal to / is less than" in Practice and the Tests. The sign is drawn on the button with `display`, which the engine supports (`StepProblem.tsx:789-800`). "=" inside a number sentence is still read "equals" (shared voice). |
| E2-37 | **Fixed** | `ReadingWritingNumbers.tsx:320, :574`. |

Skip rows (E2-30, E2-29, E1-03) were left alone, and none of them got worse.

---

## 1. Verdict

**Ready for students.** All 3 round-2 Majors are fixed cleanly. The words pick can no longer be answered by ear, the Check Q4 praise no longer gives away "Read it", and "Is the count right?" now makes the student type the crossing before judging. **0 Blocker, 0 Major.** One Minor and three Polish items are left. They are about small leftovers from the new place-frame practice and the layout of the two-number picture, and none of them leaves a student stuck or lets them fake mastery of a required idea.

## 2. Top changes (ranked; none blocks release)

1. **C3-01 (Minor):** Remove the place-frame step from the blocks version of `zeroTens` / `zeroOnes`. The no-picture frame problem already practices the frame, and in the blocks version the answer is printed on the line just above it.
2. **C3-02 (Polish):** In the no-picture frame problem, don't let step 1's frame print step 2's answer.
3. **C3-03 (Polish):** In the two-number picture, put a little more space between the two numbers, so a 6th big square that wraps to a second row clearly belongs to its own number.
4. **C3-04 (Polish):** In Unit 4 show-it, draw the big squares in rows of 5, the same way as the still picture before it.

## 3. Scorecard (after round-2 fixes)

| Unit | 1 Standards | 2 Audience | 3 Learning arc | 4 Getting unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Hundreds, Tens, Ones | Strong | Strong | Strong (the frame is now practiced) | Strong | Strong | Strong | OK (C3-01: the blocks version's last step is a free copy) | Strong |
| 2 Counting | Strong | Strong | Strong | Strong | Strong | Strong | Strong | OK |
| 3 Three ways | Strong | Strong | Strong | Strong | Strong | Strong | Strong | Not run |
| 4 Comparing | Strong | Strong | Strong | Strong | OK (C3-03/04: layout) | Strong | Strong | Not run |
| Shell | — | Strong | Strong | Strong | — | — | Strong | — |

---

## 4. All findings (new this round; numbered from C3-01)

### Unit 1: Hundreds, Tens, and Ones

**C3-01: Minor (new problem from C2-22). In the blocks version of `zeroTens` / `zeroOnes`, the final place-frame step can be copied from the line above it, and it repeats step 1.**
- **Who it hurts:** The procedure-follower in Practice.
  - Steps 1–3 are "How many tens?" (0), "How many ones?" (7) and "What number is it?".
  - After step 3, its explain line stays on screen: "607 is 6 hundreds, 0 tens and 7 ones." (`numberStep` explain, `HundredsTensOnes.tsx:456-460`).
  - Then step 4 asks "607 = 6 hundreds, ☐ tens and 7 ones." The answer is right above it, and it is the same question as step 1.
  - The fixer's brute force only flags printed answers of 10 or more, so this 0 was not caught.
- **Harm:** Small. The no-picture `frameProblem`, drawn half the time, practices the frame properly, and so does the U1 Test. But half of the zero-bucket solves add a step that teaches nothing.
- **Evidence:** `HundredsTensOnes.tsx:508-515` (`blocksProblem(..., frame)`), `:700-707`.
- **Fix:** Call `blocksProblem(bucket, h, 0, o, ["t", "o"])` (and the same for zeroOnes) with no `frame`, so the frame lives only in `frameProblem`. If the user wants the frame in both versions, the alternative is to make `numberStep`'s explain just "607." whenever a frame step follows. That still leaves the repeat of step 1.
- **Layer:** 7.

**C3-02: Polish. In the no-picture frame problem, step 2's answer is printed in step 1's frame.**
- **Who:** The guesser.
  - Step 1 is "840 = 8 hundreds, ☐ tens and 0 ones."
  - Step 2 is "840 = 8 hundreds, 4 tens and ☐ ones."
  - The "0 ones" from step 1 is still on screen, so step 2 can be copied without reading the ones place in 840.
  - Step 1 is the real work, so this is Polish.
- **Evidence:** `HundredsTensOnes.tsx:666-692` (`steps: asks.map((p) => frameStep(n, p))`).
- **Fix (pick one):**
  - (a) Keep one frame step. Make step 2 "What is the 4 worth?" (typed, 40). This joins the frame to *worth* and is not printed anywhere.
  - (b) Leave it. A two-step frame is a gentle on-ramp to the Test.
  - Recommended: (a).
- **Layer:** 7.

### Unit 4: Comparing Three-Digit Numbers

**C3-03: Polish (the fixer's note, judged). In the two-number picture, 6 or more big squares wrap onto a second row.**
- **Judgment:** This is **not a learning problem**. It follows the user's chunk-by-5 rule (6+ items in rows of 5; `Blocks3.tsx:67-70`), and Units 1–3 and the Tests draw blocks the same way. In `pvr2-pics.png` (635 / 628), each 6th square sits under its own number's first square, inside that number's row. The help ring (`ring="h"`) boxes both rows of that number. "Count the big squares next to 612" still works.
- **The one risk:** The rows are only 6 px apart (`TwoRows` `gap: 6`, `ComparingNumbers.tsx:37`). With 6+ squares on both numbers, the first number's second row sits close to the second number's squares.
- **Fix:** Raise the `TwoRows` column gap to about 14 px. A thin divider line between the two numbers is optional. Keep rows of 5.
- **Layer:** 5/8.

**C3-04: Polish. The show-it picture lays out the big squares differently from the still picture before it.**
- **Who:** A student who misses Check Q1 (612 / 389, twin 285 / 704) sees 6 or 7 squares in two rows of 5. On show-it, `ComparePlayer` redraws them as one long row with no gap after 5 (`MovingPictures.tsx:48`, `flatX`).
- **Harm:** Mild. The count is right, only the layout jumps.
- **Fix:** In `compareFrames`, add a small gap after the 5th flat (as `stickX` does for sticks). Or wrap to a second row of 5, like `Blocks3`.
- **Layer:** 5.

---

## 4b. Help ladder for the changed Check steps (traced in code)

| Unit · Q · step | Nudge (1st miss) | "Look here" (2nd miss) | Show-it (3rd miss) | OK? |
|---|---|---|---|---|
| U1 Q2 735's 3 (pick) | reason per wrong pick + tens ringed on the chart | Build 342 at frame 12: "The 4 is worth 40." (sticks ringed), within about 1 s; line "The 4 is in the tens place. It is worth 40." | chart + 3 sticks counted | Yes |
| U1 Q2 follow-up 7 → 700 | "It is in the hundreds place." | frame 11: "The 3 is worth 300." (flats ringed), then frame 12 | ring + value | Yes |
| U2 Q1 follow-up → 401 | "Count 1 more." | 299 → 300 frame 1: "1 more." (one violet cube) | cube added, counted | Yes |
| U3 Q2 step 1 (506's first part) | "What are 5 hundreds worth?" | 403 frame 1: "4 hundreds. 400." with "That is the first part." | chart value | Yes |
| U4 Q2 / Q3 (new wording) | "A big square is 1 hundred. Count the big squares." / sticks | 512 / 498; 347 / 372 frame 2 | ring + count / ComparePlayer | Yes |
| U4 Q4 step 1 (write 421) | place words | Now you try: "We say six hundred thirty-five. We write 635." (colors match the places) | TwoRows | Yes |
| U4 Q4 step 2 (sign) | "The hundreds are the same. Look at the tens." | 347 / 372 | ComparePlayer; text ends "The open side faces 421." | Yes. The praise no longer gives away step 3. |
| U4 Q4 step 3 ("Read it") | "Read from left to right …" | Signs tab | SignsPlayer | Yes (unchanged) |

Practice, traced for the new or changed types:
- **`frameProblem`:** there is no picture before help. A miss or the hint brings in the blocks with the asked place ringed (a 0 place shows a dashed spot). Show me counts that place. The diagnoses name the wrong place.
- **`checkCount`:** step 1 hint is "190 and 10 more. 10 tens make a new hundred.", and Show me plays CrossOne / CrossTens. Step 2's hint points back to the typed answer.
- **`equal`:** the hint is "Are they the same number?", and Show me reads the comparison.

Every rung does what it promises.

---

## 5. Persona walkthrough highlights

1. **First-timer, U3 Practice, "Which words say …?":** She now hears "Look at 7, 0, 4. Which words say 7, 0, 4?" and then the three choices. She has to match the zero place to the words herself. The round-2 by-ear shortcut is gone.
2. **Guesser, U2 Practice, "Is the count right?":** He can't tap Yes/No first any more. He has to type what comes after 190 by 10s. If he types 1100, he hears "That is not how we write it. 10 tens make a new hundred." and Show me plays the sticks pushing together. Only after that does he judge Ben.
3. **Procedure-follower, U1 Practice, zero buckets:** In the no-picture version, she meets the Test's place frame with help one tap away (the blocks with the tens ringed). In the blocks version, she copies "0 tens" from the line above (C3-01). That costs her nothing, but it also teaches her nothing.

## 6. What's working well (keep)

- **The digit-by-digit voice** is used consistently in every place where a number's words are the answer. It works through the story, the parts step and the prompt.
- **The worth Look-here spots** land on the right frame within about a second, and the right blocks are ringed.
- **The no-picture place-frame problem**, with the picture as help, is a model for bringing a Test format into Practice.
- **The `equal` redesign** (parts against words, second row hidden) removes the copy route but keeps the Test's matching item.
- **"Count by 10s. What comes after 190?"**, the crossing typed before the judgement: this is the best "is it right?" pattern in the lab.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; source MG5 Place Value, round 3)

1. **From C3-01 / C3-02** (scope: all grades). *"No step's answer may be printed in an earlier step's prompt or explain on the same problem. This includes small answers like 0 or 1, and the other places of a place frame. A brute-force check must test every answer, not only answers of 10 or more."* Is this grade-specific? No. I propose all labs.
2. **From C3-04** (scope: labs with moving pictures, K–5). *"A show-it or Show me animation lays out pieces the same way as the still picture it replaces (same chunking by 5, same rows)."*

## 8. What I could not check

- The live screens at iPad size, with the spoken log. I traced them in code, and the fixer's static screenshot covers only the new frames and lines.
- Whether the `choice-pic` styling of the sign buttons (`display`) matches the Check's sign buttons in size on an iPad.
- Real iPad voice for "☐" in the place frame, and for the digit-by-digit `data-tts-say`.
- Real students.
