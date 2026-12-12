# MG8 Dividing Bigger Numbers: round 4 curriculum review (re-review of Mr. Lee's round-4 changes)

- **Lab:** MG8 Dividing Bigger Numbers (`MG8_OneDigitDivisionLab`), 5 units + Module Test
- **Round:** 4 (re-review), 2026-12-12
- **Grade band assessed:** 4th and up. The student is at grade-4 level, any age, and alone on an iPad with read-aloud on and the iPad keyboard.
- **Inputs:** `round-4-merged.md` (Mr. Lee's answers), `round-4-fixes.md`, `summary.md`. I skipped `units/Divide.tsx` and did not read the English review.
- **Things he said not to worry about** (not re-checked): "10 + 0 = 10 ones", the 0.5–3.6% same-number pictures, the read-aloud bar.
- **How I checked:**
  - **Code.** I read the new shared ladder (`shared/diagrams/DivisionLadder.tsx`: `ladderBoxes`, `LadderBoard`, the `board` switch), `ddKit.tsx` (`ladderStages`, `LadderBracket`), `units/ShortWay.tsx`, `ddTest.tsx` (`bracketQ`, `answerQ`, `storyQ`), the Unit 4 "Lee picks" code, and the `printedNums` change in `mbKit.tsx`.
  - **Brute force.** I bundled the real lab files into a throwaway script:
    - every Practice kind of every unit, 2,000 draws each;
    - 5,000 sittings of each Unit Test and of the Module Test;
    - `ladderBoxes` for every n from 10 to 9,999 and every d from 2 to 9;
    - 4,000 draws of each Unit 5 kind, checking each box against what is on screen before it;
    - 3,000 sittings of each MG7 Multiplying Bigger Numbers Test and its Module Test.
  - **Browser.** I used a temporary harness page against the dev server (real `StepProblem`, `BoardCheck`, `UnitTestView`, lab CSS), at 820×1180 with touch on, plus 744×1133, 1133×744, 1024×1366, 1180×820 and 1366×1024. I also used 820×780 and 1180×500 to stand in for the iPad keyboard being open. I answered wrong on purpose and opened Show me. I opened the full MG9 and MG11 shells as well.
  - **Screenshots** are in `screenshots/round-4/`. The harness is deleted.

## 0. Status of round 4's rows

All 4 change rows are **Fixed**, and every Keep row is unchanged. The new ladder works as Mr. Lee asked. There are 6 new Minor findings and 1 Polish, all small (below).

| ID | Status | Evidence |
|---|---|---|
| Q1 | **Fixed** | Every place uses the same wording: "136 ÷ 4. Lee picks 4 × 30 = 120. Does 120 fit in 136?" That covers the Check (`GroupsYouKnow.tsx:111`), Practice "Does it fit?" (`:372`) and the Unit 4 Test (`GroupsYouKnowTest.tsx:42`). The Watch captions say "Pick 4 × 30 = 120." / "Next, pick …" (`ddScenes.tsx:647`). "Pick some groups of 4." stays (`ddKit.tsx:812`). |
| Q2, Q3 | Kept | "the biggest tens number that fits" is unchanged. Story answers are in words. R appears only in bare equations. |
| Q4 + S-1 + lists #4 | **Fixed** | Unit 5 now uses the shared ladder's board form, with one engine box per number. See the ladder check below. |
| Q5 | **Fixed** | The layout is classic. 182 ÷ 6 has no top box over the 1, and the first product sits under "18" (`u5-stageA-182div6-classic.png`). `ladderBoxes` never puts a quotient box over a leading digit that doesn't share: 0 cases in all 79,920 (n, d) pairs. |
| S-1 | **Fixed** | The Unit 5 Test and Module Test bracket questions show only the top boxes, plus R when the remainder isn't 0 (`u5-test-144div6-classic-no-R.png`, `u5-test-541div8-R-box.png`, `u5-test-4digit.png`). Grading works: "67 R 5" scores 1/1, and "67 R 0" scores 0 and shows "Correct answer: 67 R 5" (`u5-test-graded-wrong-R.png`). |
| L7 + lists (never R 0) | **Fixed** | Regex for "R 0", "with 0 left over" and "= 0 left over", run over every title, story, prompt, hint, explain, Show me, answer label and wrap-up: **0 hits** in 2,000 draws of every Practice kind. 0 in 5,000 sittings of each Unit Test and the Module Test. 0 in the bracket Watch captions and voice (n 10–2,999 in steps of 7, every d). An R box or a remainder box with answer 0: **0**, in Practice and Tests. The per-place share lines "2 tens with 0 tens left over" are still there, as allowed. Wrap-ups read "720 ÷ 9 = 80." |
| L1–L3, L4, L8, L11, L12, E-R, E-B, lists 1–3 | Kept | No change seen. |

### The new ladder, point by point

| Check | Result |
|---|---|
| **Right/wrong on each box at Check** | Yes. Each stage is one engine cell. A wrong box turns red, with the feedback and hint under it (`u5-stageA-q-miss1-bare-picture.png`, `u5-stageB-miss-names-back.png`). |
| **A miss counts (no clean guessed solve)** | Yes. 720 ÷ 9 with one wrong top box reports `clean: false`; the same problem with no miss reports `clean: true`. Two wrong boxes on different steps end in "Solved, with help." and **Try one like it** (`u5-stageA-done-with-help-try-one-like-it.png`). The old "guess until it sticks" is gone. |
| **Help ladder** | 1st miss: a specific message ("8 × 7 = 56. That is more than 48.", "Bring down the 9 too."), the hint, and the Look-here picture. 2nd miss: Show me, which fills only the asked box and leaves later boxes empty. Got it waits until the picture has played. The Check works the same way and keeps skip-then-miss: a miss before the Watch greys the Check and plays the 156 ÷ 4 step (`u5-check-skip-then-miss-lock.png`). |
| **Stage A names / Stage B** | In Stage A, each row's name shows beside the row as it is reached, with ✓ when done. Stage B starts with "Fill in the next blank." and no names. After a miss the names come back for the rest of the problem (`u5-stageB-miss-names-back.png`). |
| **Classic layout, box widths** | A product box is as wide as the number being shared. A result box is one column wider, for the brought-down digit. Each top box takes 1 digit. Widths come from numbers already on the board, never from the answer. No answer is longer than its box (0 in 79,920 pairs). `ladderBoxes` matches long division for every pair (0 mismatches). |
| **No answer leaks** | The ask and hint pictures never show the asked box's number. The one leak is in the Show me *words* of a top box (C4-01). |
| **iPad keyboard / focus** | Practice: typing and pressing Enter moves the cursor to the next box all the way through (6 of 6). The Check doesn't move it (C4-04). With the keyboard open in landscape, a top box and the Check button are not on screen together (C4-05). Nothing is wider than the screen at any of the 6 sizes, even with the names showing. |
| **No R 0 anywhere** | 0 hits (see L7). |
| **Test answer boxes only** | Yes (see S-1). |
| **Shared code is opt-in** | `ManualDivisionLadder` only draws the board when the `board` prop is passed. Otherwise it renders the old ladder, now named `SelfCheckLadder`; the diff only renames it. **MG9 Two-Digit Division:** the Explore ladder self-checks as before, with the 5 accepted on top and a red box on a wrong product (`mg9-selfcheck-ladder-unchanged.png`). **MG11 Decimal Operations → Divide:** the Explore draws with no page errors (`mg11-divide-explore-unchanged.png`). Neither file passes `board`. |
| **MG7 `printedNums` change** | MG7 Multiplying Bigger Numbers: 3,000 sittings of each of its 5 Unit Tests and its Module Test gave 0 errors, 0 repeated questions, and full length (10 / 12) every time. The new pattern only joins comma-grouped numbers ("2,419"). |

## 1. Verdict

**Ready for students.** Mr. Lee's round-4 changes are all in and working. On the shared ladder, every product and subtraction is typed, each box is graded on Check, and a guessed box makes the solve not clean. Tests ask only for the answer, and no "R 0" appears anywhere. MG9, MG11 and MG7 are unaffected.

The new findings are all Minor or Polish and don't block. The biggest: after a Show me on a top box, its words say the product the very next box asks for (C4-01). Also, the Check makes the student tap every box again because the cursor doesn't move on (C4-04).

## 2. Top 5 changes

1. **The top box's Show me names the fact without its product** (C4-01): "8 × 6 fits in 48. 8 × 7 is too many. Write 6 on top."
2. **The Check moves the cursor to the next box, as Practice does** (C4-04; one shared fix).
3. **The last subtraction's miss message points at the subtraction, not "the number on top"** (C4-02).
4. **The hint for a 0 digit says "less than d, so 0"** instead of "which times fact comes closest to 0" (C4-03).
5. **Keep the help picture where the student can see it** on board problems, and give the first top box a hint picture that points at something (C4-06).

## 3. Scorecard (round 4: changed parts only)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 4 Groups You Know (Q1 wording) | Strong | Strong | Strong | Strong | Strong | Strong | Strong | OK |
| 5 The Short Way (ladder, Tests) | Strong | OK | Strong | OK (C4-01, C4-02, C4-03) | OK (C4-06) | Strong | Strong (per-box misses count) | OK (C4-04, C4-05) |
| Units 1–3, Module (no-R-0 sweep) | Strong | Strong | Strong | Strong | Strong | Strong | Strong | — |

## 4. All findings (new this round)

### Unit 5: The Short Way

**C4-01 · Minor · Layer 4/5: a top box's Show me says the next box's answer**
- **Who it hurts:** The procedure-follower, after a Show me on a top box, in Practice and in the Check.
- **Where:** Short Way → Practice (both stages) or the Check. Miss a top box twice, then tap Show me.
- **Evidence:**
  - The Show me says "8 × 6 = 48 fits. Write 6 on top." (`ddKit.tsx:521`; the Check adds "Watch: … Now type it.").
  - The next box then asks "Multiply: 8 × 6. Write it under 48." Its answer, 48, was just shown and spoken (`u5-stageA-q-showme-says-product.png`, `u5-check-showme.png`).
  - This happens on every top box that isn't 0. Counting only products of 10 or more, the brute force found it on 37–87% of product boxes, depending on the kind.
  - The solve is already "with help", so no star is lost. But the multiply box becomes a copy instead of practice right after the help.
- **Fix:** In `ladderStages` (and in the unused `bracketStages`, if it is ever used again), set the q `show` to `${d} × ${c.q} fits in ${c.cur}. ${d} × ${c.q + 1} is too many. Write ${c.q} on top.`. Leave it unchanged when `c.q === 0`.

**C4-02 · Minor · Layer 4: the last subtraction's miss message points at the wrong box**
- **Who it hurts:** The student with a gap who forgets the last subtraction.
- **Where:** Short Way → Practice, the last "Left" box. For 489 ÷ 8, type 9 instead of 1.
- **Evidence:**
  - The message is "9 is not less than 8. Check the number on top." (`ddKit.tsx:545`; `u5-stageA-last-subtract-check-number-on-top.png`).
  - With per-box checking, the number on top was already graded right. The student is sent to a correct box.
- **Fix:** For `c.last`:
  - If `v === c.cur`, say `Subtract what you used: ${c.cur} − ${c.prod}.`
  - Otherwise, if `v >= d`, say `${v} is not less than ${d}. Subtract again.`

**C4-03 · Minor · Layer 4: the hint for a 0 digit doesn't name the 0 idea**
- **Who it hurts:** The first-timer, on the unit's main trap (a 0 on top), in Practice.
- **Where:** Short Way → Steps named, "A 0 on top" kind. For 720 ÷ 9, the ones box.
- **Evidence:**
  - The hint reads "9 groups. Which times fact for 9 comes closest to 0 without going over?" (`ddKit.tsx:520`; `u5-stageA-zero-digit-hint.png`).
  - Only the Show me says "… is less than 9. Write 0 on top."
  - The Check's Look here does point at 412 ÷ 4, but Practice has no such line.
- **Fix:** When `c.cur < d`, set the hint to `${placeW(c.k, c.cur)} for ${d} groups. Can every group get 1?` (the same idea as `LOOK.zero`).

**C4-04 · Minor · Layer 8 (shared): the Check doesn't move the cursor to the next box**
- **Who it hurts:** Everyone, on the iPad keyboard.
- **Where:** Short Way → Explore → Check, questions 1, 2 and 4 (also the board Checks in Units 1–3, MG7 Multiplying Bigger Numbers and MG8 Multiplicative Comparison).
- **Evidence:**
  - After each right box in `BoardCheck`, focus drops to the page body: 6 of 6 boxes on 84 ÷ 3. On an iPad that closes the keyboard, so the student taps every box again (Q4, 2,347 ÷ 4, has 13 boxes).
  - Practice (`StepProblem.tsx:477`) moves the cursor to the next box, 6 of 6.
  - `shared/components/StepLines.tsx` `BoardCheck` has no focus code.
- **Fix:** In `BoardCheck`, add an effect on `at`. When it changes and the Check is not finished, focus the first `input.board-input` inside the wrapper (with `preventScroll`). It's the same rule as StepProblem. This is a shared fix; check one Check in each lab that uses `BoardCheck`.

**C4-05 · Minor · Layer 8: in landscape with the keyboard open, a top box and Check aren't on screen together**
- **Who it hurts:** An iPad held sideways.
- **Where:** Short Way → Practice. Every top box and the first rows of a long ladder.
- **Evidence:**
  - The Check card sits under the whole ladder (`LadderBracket` `below: <BoardSlot />`), 300–400 px below the top row.
  - At 1180×500 (landscape, keyboard open), the box being filled is off screen at the top on 6 of 10 steps of a 4-digit Stage B problem and 4 of 7 steps of a 3-digit one (`u5-1180x500-keyboard-check-far.png`).
  - At 820×780 (portrait, keyboard open) both are visible on every step.
  - Enter submits, which softens this. But after a miss, the red box is off screen while the message is on screen.
- **Fix:** Pick one:
  - (a) Make `.ladder-board-wrap .board-slot` sticky at the bottom of the screen while the board is taller than the screen.
  - (b) Recommended: draw the Check card in the `aside` column of the row being filled, so the button sits beside the box.

**C4-06 · Minor · Layer 5/8: the help picture lands above the board, pushes it down, and in landscape is never seen; the first top box's picture shows nothing to look at**
- **Who it hurts:** The first-timer who needs the Look here.
- **Where:** Short Way → Practice, any first miss.
- **Evidence:**
  - Before a miss the picture is empty (height 0). On the first miss a 330 px picture opens above the story, and the ladder moves down 135 px at 820×1180 and 366 px at 1180×820.
  - At 1180×820 the engine scrolls to the step card, so the picture and its Look here are above the screen (`u5-1180x820-miss-picture-offscreen.png`).
  - For the first top box, the hint frame is the bare bracket ("8 ⟌ 489"). Its ring targets `q0`, which isn't drawn yet, so nothing is outlined (`u5-stageA-q-miss1-bare-picture.png`).
  - This is likely how board problems behaved before too (engine layout). Round 4 made it matter more, because every row is now asked.
- **Fix:**
  - (a) In `bracketPlans`, give each q step a `hint` frame. It should ring the digits being shared ("48") with the caption `${placeW(k, cur)} ÷ ${d} = ?`.
  - (b) For problems with a `board`, reserve the picture's height from the start, or show the help picture inside the step card under the hint. The second is an engine change; needs the user's decision if it should apply to every board lab.

**C4-07 · Polish · code comment says "R 0"**
- `ddKit.tsx:137`: the doc comment for `shareLines` still gives "72 ÷ 3 = 24 R 0" and "0 left over" as examples. Students never see it, but a later builder could copy it. **Fix:** change the examples to "72 ÷ 3 = 24".

### Units 1–4 and the Module Test (open question 10A vs S-1, report only)

What the Tests show now (from the code and the harness):

| Test | Questions with work lines (every box graded) | Answer-only questions |
|---|---|---|
| Unit 1 Left Over | 3 of 10. The 4 lines are Biggest fact, What is left, Answer, Check by multiplying, with 9 boxes (`linesNoneQ`, `linesLeftQ`, `linesWordsQ`; `u1-test-lines.png`). At R 0 the Answer line has one box. | 7 |
| Unit 2 Share Tens and Ones | 5 of 10. Break apart, then Step 1–4, with 12 boxes (`u2-test-lines.png`). The per-place lines keep "with ☐ ones left over", and that box can be 0. | 5 |
| Unit 3 Share Bigger Numbers | 6 of 10. The "Are there enough hundreds?" Yes/No, then the share lines as its follow-up. | 4 |
| Unit 4 Groups You Know | 4 of 10. Five box lines: pick, what is left, pick the rest, add, answer; 11 boxes (`u4-test-box-lines.png`). | 6 |
| Unit 5 The Short Way | 0. The bracket shows answer boxes only (S-1). | 10 |
| Module Test | 5 of 12: Unit 1 lines, Unit 2 lines, Unit 3 lines ×2, Unit 4 box lines. | 7 |

If Mr. Lee wants S-1 everywhere, the change is in `ddTest.tsx`: `factLinesQ`, `shareLinesQ` and `boxQ` would become `answerQ`-style questions. Units 2–4 would then no longer test the in-between steps (tens left over, ones to share, the biggest tens number) unless their separate one-box questions (`breakQ`, `biggestTenQ`) stay. Needs the user's decision.

### Decided trade-offs (not findings; for the record)

- **Classic top boxes (Q5).** In Stage B and on the Test, where the boxes sit tells the student how many digits the answer has and whether the first digit shares. For example, 144 ÷ 6 has no box over the 1, which is the "not enough hundreds" decision. The decision is still tested elsewhere: Unit 3's Yes/No, and Unit 5's "What digit goes on top first?" (4-digit, no board).
- **R box only when R ≠ 0 (L7).** Its presence tells the student there is a remainder. Mr. Lee accepted this.
- **Tests with no work space (S-1).** A 4-digit bracket question has nowhere on screen to work. The student needs paper or works in their head.

## 5. Persona walkthrough highlights

- **The procedure-follower, Stage A, 489 ÷ 8.** Types 7 on top and gets "8 × 7 = 56. That is more than 48." plus the hint. Types 8 and gets the same kind of message, and Show me opens. The Show me says "8 × 6 = 48 fits. Write 6 on top." The next box asks "Multiply: 8 × 6. Write it under 48." The student copies 48 (C4-01). The solve ends "Solved, with help." with Try one like it, so the copy costs no star. But the multiply practice is lost.
- **The student with a gap, last subtraction.** Writes 9 (forgot to subtract) and is told "Check the number on top." Looks at the 1, which is already right, and is stuck until the second miss gives Show me (C4-02).
- **The first-timer, Check question 1 on an iPad.** Types 2 and taps Check; it's right. The keyboard closes. They tap the next box and type 6; right; the keyboard closes again. That's six taps for 84 ÷ 3 and thirteen for 2,347 ÷ 4 (C4-04). In Practice the cursor moves on its own.

## 6. What's working well

- The shared ladder board is clean. It is built from the same cycles as the drawn ladder (no drift possible), it's opt-in, and the old ladder is untouched.
- Each box gets its own targeted message: "Bring down the 9 too.", "Write what is left first …", "That is the number you had. Multiply …", "There is room for another group of 8. Try a bigger fact."
- Stage B's names coming back after a miss is a good fading pattern. They mark ✓ as each row is done.
- "Never R 0" is complete. Every no-remainder answer reads naturally: "720 ÷ 9 = 80.", "Nothing is left over."
- The Tests are clean: 0 repeated questions in 5,000 sittings of each Unit Test and the Module Test.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

- **A board Check moves the cursor like Practice (C4-04; all labs with board Checks):** "After a right box in a board Check, the cursor goes to the next box (the same as Practice), so the iPad keyboard stays open."
- **A digit's Show me doesn't say the next box's product (C4-01; grades 3–5 long division and written methods):** "When the next box asks a product, the Show me for picking a digit names the fact that fits and the one that is too many (`8 × 6 fits in 48; 8 × 7 is too many`), never `8 × 6 = 48`."
- **Board help is seen (C4-06; all board labs; needs the user's decision on the engine part):** "On a board problem, the first-miss picture is on screen next to the box (measure at 1180×820), and the first box's hint frame rings something that is drawn."

## 8. What I could not check

- A real iPad: real keyboard height, whether Safari keeps the keyboard open when the cursor moves after Enter, and real touch.
- Speech. Read-aloud was off in the harness, so no spoken lines were logged; the Show me and caption wording was read from code.
- Real students.

## Counts

- **Round-4 rows:** 4 change rows Fixed (Q1; Q4 + S-1 + lists #4 with Q5; S-1; L7 + lists). 0 Not fixed, 0 caused a new problem. The Keep rows are unchanged.
- **New findings:** 0 Blocker · 0 Major · 6 Minor (C4-01 … C4-06) · 1 Polish (C4-07).
