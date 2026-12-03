# MG5 Even/Odd & Arrays: English check, round 3 (final) (2026-12-03)

- **Lab:** MG5 Even/Odd & Arrays (`MG5/MG5_EvenOddAndArraysLab.tsx` + `MG5/EvenOddAndArraysLab/`). The Place Value lab in the same folder was not looked at.
- **Round:** 3 (re-review, last round). Inputs: `round-2-english.md`, `round-2-merged.md` ([away] items treated as approved), `round-2-fixes.md`, round-1 files, `look-2026-12-03.md`.
- **Grade assessed:** 2nd (`grade-2.md`). Text a student reads alone was also checked against 1st (`grade-1.md`).
- **Audience:** 2nd graders seeing this for the first time, plus older students who are behind. They work alone on an iPad with read-aloud on.
- **Script:** `node scripts/english-check.cjs --grade 2 <shell> <lab folder> --all` found 357 strings and flagged 99. Over the 12-word limit: task 0 of 146, after-answer 0 of 20, screen 0 of 25, other 1 of 166 (the same CSS string as before, not student text). No later-grade words. The flags are taught words (*pair*, *left over*, *in all*) and the 2 old "are mixed up" lines (adjective use, accepted in round 1).
- **Generated text:** I read each new template at its smallest and largest values and for every `pictureB` case (turned, different, same). I didn't run the generators. The fixer's brute-force run (round-2-fixes §5) found no "1 pairs/rows" slips and no Yes/No question without a picture.
- **New this round:** I also checked every Practice step's **explain line against the next step's question** (checklist §3 Giveaways: "A finished step's explain line stays on screen, so it must not state the next step's answer"). I had not done this in rounds 1–2. It found 3 Minor giveaways, 2 of them older than this round.

## 0. Status of the round-2 English fixes

13 English items marked Fix (E2-39 to E2-51; E2-40 was merged with C2-03). E1-01 remainder was Skip.

**Totals:** Fixed 12 · Fixed, but caused a new problem 1 · **Not fixed 0**.

| ID | Status | What I checked |
|---|---|---|
| E2-39 "13 in pairs and 1 left over" | Fixed | `DeterminingOddAndEvenTest.tsx:116`: "Sam put 13 counters in pairs. 1 was left over. He mixed them up. Is 13 odd or even now?" Even form "None were left over." Module Test uses the same generator. |
| E2-40 "Do they look the same?" with no picture | **Fixed, but caused a new problem** | Test `RectangularArraysFindingTotalTest.tsx:109–126` and Practice "Turn it" now show the two grey arrays, and picture B varies (turned / different / same). New: the Practice step 2 explain says "The same total." right above the "same total?" question (E3-52), and the Practice title still says "Turn it" when B was not turned (E3-56). |
| E2-41 "the two totals you found" | Fixed | `RectangularArraysFindingTotal.tsx:240–241` "Look at both totals." / "Look again at both totals." |
| E2-42 "How many in all 4 rows?" | Fixed | Check 2 `:165`, Practice `:461`: "Add all 4 rows. How many in all?" |
| E2-43 equation run into the verb | Fixed | `Frames.tsx:711`, `ArraysAsEqualAddendEquations.tsx:332`: "This is an equation. 3 + 3 + 3 + 3 = 12. It is a number sentence." |
| E2-44 question before "That is how many addends" | Fixed | `ArraysAsEqualAddendEquations.tsx:470`: "Each row gives one addend. How many rows?" |
| E2-45 "That is the pairs/rows" | Fixed | No "That is the …" left anywhere in the lab (grep). |
| E2-46 "So is 16 even?" | Fixed | `EvenNumbersAsEqualAddends.tsx:105` "Is 16 even?" |
| E2-47 "Now you." | Fixed | `:510` "Lee is right. Now you try. Here are 10 counters. …" |
| E2-48 "Pair up 15." over pairs | Fixed | `:602` "Look at the pairs. How many are left over?" (but see E3-53: the step before it already says "1 is left over.", which is an older problem.) |
| E2-49 "Pick a number." vs "Counters" | Fixed | `DeterminingOddAndEven.tsx:343`. The same line in Unit 2 was missed in round 2 (E3-57). |
| E2-50 "does not change that" | Fixed | `DeterminingOddAndEven.tsx:454` "Mixing them up does not change the number." |
| E2-51 Skip count vs Add 4 | Fixed | `RectangularArraysFindingTotal.tsx:333`: "This is an array. 3 rows. 4 in each row. Add 4 for each row. Skip count by 4s: 4, 8, 12. 12 in all." (4s spoken "fours"). |
| E1-01 remainder (tab "Skip count by 2s" through Read all) | Skip | Not touched, as decided (needs the shared `mathSpeech.ts` map). |

**New text from the curriculum fixes, checked:**
- **Make a pair strip** (C2-01, `DeterminingOddAndEven.tsx:295–330`): the spoken lines did not change: "6 counters. A pair is 2." → "Pairs: 1." … → "Pairs: 3. None left over. 6 is even." At the lowest values: 2 → "Pairs: 1. None left over. 2 is even."; 3 → "Pairs: 1. 1 is left over. 3 is odd." The aria label "8 counters, 0 pairs made" / "1 pair made" is grammatical. **Clean.**
- **"Make pairs of 2. Pair across the rows too."** (C2-02, `DeterminingOddAndEven.tsx:410`): short, but *across* can be read the wrong way. See E3-55.
- **Unit 3 Yes/No questions with pictures** (C2-03): the Test prompts ("Picture A is 3 rows of 5. Picture B is 5 rows of 3. Do they have the same total?" / "… Do they look the same?") and every Practice explain, Show me and wrap-up read well in all 3 cases. The only problems are the Practice step-2 explain (E3-52) and the title (E3-56).
- **C2-04 / C2-05 / C2-06 / C2-07:** no new student words, except the Show me caption "Pair them up." in `splitShow` (`EvenNumbersAsEqualAddends.tsx:51`), which is fine.

## 1. Verdict

**Ready on English: no Blockers, no Majors.** Every round-2 English fix is in, and the new text (Make a pair, the Yes/No pictures) is short and plain. What's left is **5 Minor and 3 Polish findings**. Three of the Minors are one kind: a Practice step's explain line, which stays on screen, says the answer to the **next** step (Unit 2 "Can it split?", Unit 3 "Turn it", Unit 4 "Is Lee right?"). Each is a one-line text change. They only affect Practice, never a Test.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / Home | Strong (0% over) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Odd or Even | Strong (0% over) | Strong | Strong | Strong | OK (tab label, E1-01 Skip) | Strong |
| Unit 2 Equal Addends | Strong (0% over) | Strong | Strong | OK (E3-53 giveaway) | Strong | Strong |
| Unit 3 Arrays: How Many in All? | Strong (0% over) | Strong | Strong | OK (E3-52, E3-56) | Strong | OK (Check 3 is still 7 short steps) |
| Unit 4 Arrays and Equations | Strong (0% over) | Strong | Strong | OK (E3-54 giveaway) | Strong | Strong |
| Module Test | Strong (0% over) | Strong | Strong | Strong | Strong | Strong |

## 3. All findings (new this round)

Counts: **Blocker 0 · Major 0 · Minor 5 · Polish 3**.

### Unit 1: Odd or Even

**E3-55 · Minor · "Make pairs of 2. Pair across the rows too." can be read the wrong way**
- **Where:** Practice step 1 hint, rows-of-5 draws (larger buckets, about half the time), `DeterminingOddAndEven.tsx:410`. New in round 2 (C2-02).
- **Why:** The hint is for the student who pairs inside each row of 5 and gets a "left over" in every row. *Across* can mean "from one row to the next" (what's meant) or "along the row". Unit 3 later teaches "A row goes across," which is the other meaning. The student who needs the hint most is the one most likely to read it as "keep pairing along each row". *Too* also points back to an idea that isn't said.
- **Breaks:** traps §1 (an everyday word with two readings); english-learners.md (one meaning per word in a lab: *across* = along a row in Units 3–4).
- **Rewrite:** "Make pairs of 2. The last one in a row can pair with the next row." (Second sentence: 12 words.) Shorter, if preferred: "Make pairs of 2. A pair can use two rows."

### Unit 2: Equal Addends

**E3-53 · Minor · "Can it split?" (words only): step 1's explain gives step 2's answer**
- **Where:** Practice "Can it split?", words-only form (1 time in 3), `EvenNumbersAsEqualAddends.tsx:560` (`ask(0)` explain), followed by step 2 at `:602` / `splitStep`. Older than this round; I missed it in rounds 1–2.
- **Text:** Even: step 1 explain "Yes. 16 = 8 + 8." stays on screen above step 2 "16 = ☐ + ☐." Odd: step 1 explain "No. 15 is odd. 1 is left over." stays above step 2 "Look at the pairs. How many are left over?"
- **Breaks:** checklist §3 Giveaways ("A finished step's explain line stays on screen, so it must not state the next step's answer", from MG2 Unit 5).
- **Rewrite:** only for `ask(0)` (the words-only first step; `ask(2)` in the picture form is the last step and can keep its explain). Even: "Yes. 16 is even." Odd: "No. 15 is odd." The Show me lines stay as they are (help can point strongly).

### Unit 3: Arrays: How Many in All?

**E3-52 · Minor · "Turn it": step 2's explain says "The same total." above the "same total?" question**
- **Where:** Practice "Turn it", step 2 explain, `RectangularArraysFindingTotal.tsx:615`, followed by step 3 "Do picture A and picture B have the same total?". Caused by the round-2 fix (C2-03): before, B was always turned, so step 3 was a Yes every time anyway; now the answer varies, and the explain gives it away both ways (it says "The same total." when it is, and leaves it off when it isn't).
- **Breaks:** checklist §3 Giveaways (explain line vs. the next step).
- **Rewrite:** "Picture B has 15." in every case: `explain: <>Picture B has {V(totalB)}.</>`. Step 3's own explain ("Yes. Both have 12." / "No. 12 and 15 are not the same.") already says it after the student answers.

**E3-56 · Minor · Practice title "Turn it" when picture B was not turned**
- **Where:** `RectangularArraysFindingTotal.tsx:594` (`title`, shown above the problem by `StepProblem.tsx:562`). Since C2-03, B is picture A turned only about half the time; otherwise it is a different array or the same array.
- **Why:** The title tells the student B is A turned. When B is the same array, a student who trusts the title may answer "No" to "Do picture A and picture B look the same?". When B is a different array, the title doesn't match the picture.
- **Breaks:** checklist §3 Text vs. picture; Giveaways (a title must not lead the answer).
- **Rewrite:** title "Picture A and picture B". The bucket label "Turn it" (`:683`) can stay, since it names the skill in the Practice list, not this problem.

### Unit 4: Arrays and Equations

**E3-54 · Minor · "Is Lee right?": step 1's explain gives step 2's answer**
- **Where:** Practice "Is Lee right?", step 1 explain, `ArraysAsEqualAddendEquations.tsx:652`; step 2 asks "How many in each row?" Older than this round; missed in rounds 1–2.
- **Text:** "Yes. Each row gives a 4." / "No. Each row has 4. The rows make 4 + 4 + 4." Both state the step-2 answer (4).
- **Breaks:** checklist §3 Giveaways (explain line vs. the next step).
- **Rewrite:** Yes: "Yes. Each row gives one addend." No: "No. One addend for each row." (Both are true for both kinds of wrong sentence: the wrong addend and the wrong count.) Step 3 already shows the right equation in its prompt.

### Several units

**E3-57 · Polish · Unit 2 Explore "Pick a number." beside a stepper labeled "Counters"**
- **Where:** `EvenNumbersAsEqualAddends.tsx:340`. The same fix as E2-49 in Unit 1; Unit 2 was missed.
- **Rewrite:** "Now you try. Pick how many counters. Tap Play."

**E3-58 · Polish · Optional · "look the same?" vs. the taught words "Same picture / Different picture"**
- **Where:** Check 3 `RectangularArraysFindingTotal.tsx:~245`, Practice "Turn it" step 4, Test and Module Test `RectangularArraysFindingTotalTest.tsx:121`.
- **Why:** A turned array is the same rectangle on its side, so a careful student could say it "looks the same." The lab teaches the answer words "Different picture." / "Same picture." The pictures are now on screen and the idea is taught in Explore, Check and Practice, so students will get there. This is a small match-up, not a confusion.
- **Rewrite (if touched):** "Are picture A and picture B the same picture?" (Test: "Are they the same picture?"). Fine to leave as is in this last round.

**E3-59 · Polish · vocabulary.md details out of date**
- **Where:** `_planning/Grade-2/EvenOddAndArraysLab/vocabulary.md`.
- **What:** Unit 3 *skip count* row still points at the key line `:326` (now `:333`, and it now also says "Add 4 for each row"). Unit 1 has no row for the new hint wording (E3-55). After E3-56, the Unit 3 "Turn it" row should say the Practice title is "Picture A and picture B".

## 4. What's working well

- **Make a pair** still speaks one short line per tap, and the button name matches the instruction. The lowest values (2 and 3 counters) read correctly.
- **The Unit 3 Yes/No questions** now have both pictures on screen, use the same words in Check, Practice and Test, and every explain says *why* in a few words ("No. Picture A has 3 rows. Picture B has 4 rows.").
- **E2-39's two-sentence story** ("Sam put 13 counters in pairs. 1 was left over.") can't be heard as 14 any more.
- **No regressions:** 0% over the length limit for three rounds running, no later-grade words, singular/plural right at every value, and help lines still point at the picture.

## 5. Out of my lane (for the curriculum checker)

- U3 Test `sameTotalQuestion`, "same" case: the words say "Picture A is 3 rows of 4. Picture B is 3 rows of 4.", so "look the same?" can be answered from the words alone. Probably fine (it checks that a student doesn't say No by habit), but it's a curriculum call.
- U1 small Test questions draw rows of 5 while small Practice buckets stay two lined-up rows (fixer's Noticed 1).
- U3 Test `wordsTotalQuestion` hint "Add a row for each row." (`RectangularArraysFindingTotalTest.tsx:82`) still makes no sense; Test hints are never shown (Skip from round 1).

## 6. Guideline gaps (proposed text; I did not edit these files)

- **`checklist.md` §3 Giveaways:** add "A first step that asks Yes/No ('Can 16 split into equal addends?') must not explain with the next step's answer ('Yes. 16 = 8 + 8.'); explain with the reason only ('Yes. 16 is even.'). Check every multi-step Practice problem's explain lines against the step after them, in every form (picture and words-only) (from MG5 Even/Odd, 2026-12-03; all grades)."
- **`checklist.md` §3 Text vs. picture:** add "When a fix makes a problem's picture vary (turned / different / same), check that the problem's title is still true for every case (from MG5 Even/Odd, 2026-12-03; all grades)."
- **`math-language-traps.md` §1:** add *across*: "In an array lab, *across* means along a row. Don't also use it for 'from one row to the next' ('Pair across the rows'). (from MG5 Even/Odd, 2026-12-03; grades 2–3)."
- Round 1's and round 2's proposals are still waiting for Stage 6.

## 7. What I could not check

- **Real iPad speech:** "pair" vs "pear", "Pairs: 3." after a fast tap on Make a pair (does a new tap cut off the line before it?), and whether Read all says the tab "Skip count by 2s" as "two s".
- **The running app** (login is required): that each explain line really stays on screen above the next step (I relied on the checklist rule and the engine code), and how the two arrays fit beside the Yes/No buttons at iPad width.
- **The generators were not run by me.** I read the templates for every `pictureB` case and relied on the fixer's brute-force run for plurals.
- **Real students.**
