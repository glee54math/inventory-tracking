# MG7 Multiplying Bigger Numbers: round 3 English check (final round)

- **Lab:** MG7 Multiplying Bigger Numbers (`MG7_MultiplyByOneDigitLab`), review round 3 (re-review, final)
- **Date:** 2026-12-11
- **Grade assessed:** 3 (`grade-3.md`). Text a student reads alone was checked against `grade-2.md`. The lab reads aloud, on an iPad.
- **Inputs:** `round-2-english.md`, `round-2-merged.md`, `round-2-fixes.md`, the code as it is now, `screenshots/round-2/`. I did not read the round-3 curriculum report.
- **Scripts:**
  - `node scripts/english-check.cjs --grade 3 <shell> <lab folder> StepLines.tsx boardSlot.tsx --all`: 359 strings, **0% over the 15-word limit** (median longest sentence 5–6 words), 5 flags. They are the same 5 as rounds 1–2, all fine on purpose ("in all" is taught; the two echo lines are reasons after a wrong number).
  - A generator harness: an esbuild bundle of the real lab code, in the session scratchpad `r3/check.mjs`, `r3/neg.mjs` and `r3/watch.mjs`. It ran:
    - `writtenLines` for every n from 11 to 999 (no 0 in the ones) × every m from 2 to 9, plain and joined, and every 3rd n from 1001 to 2499. Labels, the neutral note, the done note, the filled line, the Show me line and the hint were all checked.
    - Every Practice builder (box, place mat, stack Stage A and B, in your head) at every 3rd n × every m.
    - 400 draws of every Practice bucket in every unit. Each draw was checked for story, prompts, hints, explains, Show me, answers, wrap-up, every `diagnose` reason (over a spread of wrong values) and the filled board at every step.
    - 300 sittings of each unit Test and the Module Test, including the follow-ups and the filled boards.
    - The Watch captions of the new Unit 5 place-mat Watch, the about-right Watch and the Unit 1 Check Q3 box.
  - **About 2.1 million strings** were checked in all.
  - **Grammar result (Mr. Lee's rule):** **0** place-word agreement slips. There is no "1 ones / 1 tens / 1 hundreds / 1 thousands", and no number other than 1 with a singular place word. This holds in labels, filled lines, done notes, hints, Show me, explains, reasons, captions, Test boards and follow-ups. There is also **0** "1 ten … the tens", **0** "ten(s)", **0** grade references, and **0** story questions with printed computation.
  - **One new generator problem:** about 1 in 5 wrong "Is it about right?" claims is a **negative number** (E3-38).

## 0. Status of last round's English fixes

| ID | Status | What I checked (file:line) |
|---|---|---|
| E2-25 carry note gave the carry box away | **Fixed** | The note is the neutral `carryWait` ("Any tens you make are the carry.") while the line is asked, on later lines and on every Test line. `mbKit.tsx:135-136`, `mbLogic.ts:32-33`, `StepLines.tsx:82`. The specific note replaces it only once the line is checked right. Harness: 0 Test boards show "No carry." or "The ten is the carry."; the neutral note never has a number. Screenshots `u2-prac-lines-ask-neutral-note.png`, `u1-test-q1.png`. |
| E2-26 "1 ten … Keep the tens." | **Fixed** | `InYourHead.tsx:214, :216` ("15 is 1 ten and 5 ones. Keep the ten." / "Keep only the ten."). `BreakApartTwoDigit.tsx:301` ("Carry only the ten."). Harness: 0 cases. |
| E2-27 "… 9 ones Now type it." | **Fixed** | `mbKit.tsx:190` (`lineShow` ends with a period). Used at `checks.tsx:35` and `BreakApartTwoDigit.tsx:74`. The stack, head and box Show me lines already ended with a period. |
| E2-28 Show me said the same line 2–3 times; "The answer is 2, 4." | **Fixed, but caused a new problem (Polish)** | Lines: `mbKit.tsx:183-185`. Box: `checks.tsx:119, :131-133`. Stack and head: `checks.tsx:295, :374-375, :498-499`. Lines and box now say each thing once. Two small problems are left (see **E3-42**):<br>• The stack and head Stage A card still says the move twice, the second time in a form that is not a sentence: "7 × 6 = 42. Write the 2. Carry the 4. The answer is 2, carry 4."<br>• A Rewrite line's card puts the note before the line it explains. |
| E2-29 "estimate" in a spoken Look here | **Fixed** | `StoriesAboutRight.tsx:30`: "Look here. 2142 is far from 280. It is not about right." Harness: 0 "estimate" in student text. |
| E2-30 "the 2 tens he carried" | **Fixed** | `BreakApartTwoDigit.tsx:148` (Check Q4) and `:287` (Practice): "Right! Ali forgot to add the carry." |
| E2-31 "That is the ones that are left." | **Fixed** | `BreakApartTwoDigit.tsx:301`: "That is what is left in the ones. How many tens?" |
| E2-32 "Carry the 0." | **Fixed** | `checks.tsx:293`: "Write the 3. Carry 0." |
| E2-33 "carries" when there is one | **Fixed** | `checks.tsx:297-299` (`keepCarries`, `stageBHint`). Harness: "carry" for 1, "carries" for 2 or more, in Stage B, the Compare stack step and StackCheck. |
| E2-34 "Is that about right?" | **Fixed** | `mbScenes.tsx:603`: "Ben says 36 × 7 = 2142. Is it about right?" |
| E2-35 equation at the end of a reason | **Fixed** | `StoriesAboutRight.tsx:61`: "8 × 6 = 48. Carry the 4 tens." |
| E2-36 "0 + 3 = 3 tens." | **Fixed** | `StackIt.tsx:82`: "Watch: 0 tens × 5 = 0 tens. 0 tens + 3 tens = 3 tens." |
| E2-37 "The small 4 keeps the tens I carried." | **Fixed** | `StackIt.tsx:159`: "The small 4 is the 4 tens I carried." (uses `tensW`, so 1 gives "1 ten"). |

**Totals:** 12 Fixed, 0 Not fixed, 1 Fixed but caused a new problem (Polish).

## 1. Verdict

The round-2 English fixes all landed. Place-word grammar is exact everywhere, at every n × m. The new neutral carry note reads well and gives nothing away.

There is **one Major** finding, and it is new: **E3-38**. In Unit 5, about 1 in 5 wrong "Is it about right?" claims is a negative number: "Ben says 64 × 9 = -24." Third graders have not learned negative numbers. The voice drops the minus sign ("…equals, 24"), so the voice and the screen don't match. This shows up in Practice (10% of about-right draws), the Unit 5 Test (21% of sittings) and the Module Test (9% of sittings). It started with the round-2 C2-07 change.

The other findings are 2 Minor and 3 Polish.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell (home, lock note) | Strong (0%) | Strong | Strong | n/a | Strong | OK |
| Unit 1 Break Apart Tens and Ones | Strong (0%) | Strong | Strong | n/a | OK (E3-40, E3-41) | OK (E3-40) |
| Unit 2 Break Apart Bigger Numbers (incl. Compare ways) | Strong (0%) | Strong | Strong | n/a | OK (E3-40, E3-41) | OK (E3-40) |
| Unit 3 Stack It (incl. Compare ways) | Strong (0%) | Strong | OK (E3-44) | n/a | OK (E3-42) | Strong |
| Unit 4 In Your Head | Strong (0%) | OK (E3-43) | Strong | n/a | OK (E3-42) | Strong |
| Unit 5 Stories and Is It About Right? | Strong (0%) | OK (E3-39) | **Weak (E3-38: negative numbers)** | Strong (equal groups and rows, 3 sentences at most, question last, no printed computation) | **Weak (E3-38 minus sign dropped; E3-39 "4 too")** | Strong |
| Unit Tests + Module Test | Strong (0%) | Strong | Weak (E3-38) | Strong | Weak (E3-38) | Strong (neutral notes only) |

## 3. All findings

### Unit 5: Stories and Is It About Right? (and its Tests)

**E3-38 · Major · Wrong "about right" claims can be negative numbers**
- **Where:** made in `MG7/MultiplyByOneDigitLab/mbLogic.ts:277-280` (`farClaims`, the "same digits" slips).
  - `c = p + j * big` is kept when `String(c).length === D`. The minus sign counts as a digit, so 333 − 400 = **-67** passes as "3 digits".
- **Shown in:**
  - Unit 5 Practice "Is it about right?": story, Yes/No prompt, hint, explain and Show me (`units/StoriesAboutRight.tsx:231-234, :262`).
  - Unit 5 Test and Module Test `aboutRightQ` (`units/StoriesAboutRightTest.tsx:41`).
- **Text (real draws):**
  - "Ben says 64 × 9 = -24. Is it about right? Round to check."
  - "Is -24 about right?" / "Is -24 close to 540?" / "Right! -24 is far from 540."
  - Module Test: "Ben says 37 × 9 = -67. Is it about right?"
  - **Spoken:** "Ben says 37 times 9 equals, 67. Is it about right?" The voice drops the minus sign, so it says a different number from the one on screen.
- **How often (harness, 50,000 draws):**
  - 10.5% of all about-right draws, which is 21% of the wrong claims.
  - Unit 5 Test: 20.9% of sittings have one (it has 2 about-right questions).
  - Module Test: 9.5% of sittings.
- **Breaks:**
  - `grade-3.md` → Math words: negative numbers are grade 6.
  - checklist §3 "Untaught words" and "How it sounds": spoken must equal on screen.
  - A Test item then rests on a number the student was never taught to read.
- **Rewrite:** keep only whole-number claims. In `farClaims`, require `c > 0 && String(c).length === D` (or `c >= big`, which also keeps the same number of digits). Re-run the C2-07 balance check afterwards: the "below the estimate, same digits" pool gets smaller for small answers, and `drawAbout` already falls back to the "fewer digits" pool.

**E3-39 · Minor · New right-claim step: "Check the ones of Ben's answer: 2 × 8 = ☐" and "256 ends in 6 too."**
- **Where:** `units/StoriesAboutRight.tsx:239` (prompt) and `:241` (explain). This is the 4th step of a right claim, new in round 2 (M2).
- **Text:**
  - "Ben says 32 × 8 = 256. …"
  - Prompt: "Check the ones of Ben's answer: 2 × 8 = ☐"
  - Explain: "2 × 8 = 16. 256 ends in 6 too."
- **Problems:**
  1. "The ones of Ben's answer" are the 6 in 256, but the blank asks 2 × 8 (the ones of **32**), which is 16. A student who follows the words can type 6, and no reason answers that.
  2. "256 ends in 6 too." has "too" right after a number. The voice says "ends in six too", which is heard as "six two".
- **How often:** every right claim in Unit 5 Practice (about 50% of "Is it about right?" problems).
- **Breaks:** checklist §3 "Number words: no 'too' / 'to' right after a number"; "One name per part" (the words name a different number than the blank asks for).
- **Rewrite:**
  - Prompt: "Check the last digit. Multiply the ones: 2 × 8 = ☐"
  - Explain: "2 × 8 = 16. Ben's answer also ends in 6."
  - Optional: a reason for typing the last digit only: `v === (o * m) % 10 ? "Type all of 2 × 8." : null`.

### Shared: written steps (Units 1–2 Practice and Checks)

**E3-40 · Minor · Each line's step name is printed twice and read aloud twice**
- **Where:**
  - The row label: `shared/components/StepLines.tsx:77`.
  - The same text again in the tools under the line: in a Check, `StepLines.tsx:248-249` (`step.name`, then `alsoRead={[lineRef]}`, which reads the whole `.board-now` row, label included). In Practice, the step prompt plus `.board-now` in `shared/engine/StepProblem.tsx:501`.
- **Text:**
  - On screen, two lines apart: "Break apart." (row label) and "Break apart." (tools). Screenshots `u2-prac-lines-ask-neutral-note.png` and `u2-prac-compare-way2-way1-hidden.png`.
  - Voice (from the code): "Step 2. Rewrite the ones. Step 2. Rewrite the ones. blank ones equals blank tens plus blank ones Any tens you make are the carry."
- **How often:** every written line in the Unit 1–2 Checks, Practice and Compare ways (6–9 lines per problem).
- **Breaks:** checklist "Captions and work lines: a word-for-word repeat is silent"; screen load.
- **Rewrite:**
  - Read the label once: have the voice read only the line itself (`.board-now .wl-line`) after the step name, in both `BoardCheck` (`rowRef`) and `StepProblem` `autoRead`.
  - On screen, the tools can keep the name, or show only "Check" under a line that already has its label. Shared code, but only this lab uses boards.
  - I could not hear it on an iPad; this comes from reading the wiring.

**E3-41 · Polish · The note is read with no break after the line**
- **Where:** `shared/components/StepLines.tsx:83`. The note is an inline `<span>` right after the last place word, and the line has no end period.
- **Text (spoken):** "…blank tens plus blank ones Any tens you make are the carry." It sounds like one sentence ("ones any tens").
- **Rewrite:** give the note a sentence break for the voice. Either render it as its own block element, which the reader breaks on (`reading.ts:156`), or put a period before it that the voice reads but the screen hides. The screen can stay as it is.

**E3-42 · Polish · Show me cards: "The answer is 2, carry 4."; a Rewrite card reads the note first** (left over from E2-28)
- **Where:** `checks.tsx:295` (`placeAnswer`), `:374-375` (stack Stage A), `:498-499` (head), and `mbKit.tsx:183-185` (lines).
- **Text:**
  - Stack: "Here's how: 7 × 6 = 42. Write the 2. Carry the 4. The answer is 2, carry 4."
  - Head: "… Write 2. Keep 4. The answer is 2, keep 4."
  - Rewrite line: "Here's how: The ten is the carry. The answer is 21 ones = 2 tens + 1 one."
- **Breaks:** checklist "a show line has one sentence per picture step … answer last"; "2, carry 4" is not a sentence.
- **Rewrite:**
  - Stack and head place steps: `answerLabel: "write 2, carry 4"` ("write 2, keep 4"), which reads "The answer is write 2, carry 4." Or better, set `explain` to the fact only ("7 × 6 = 42.") and `answerLabel` to "Write the 2. Carry the 4". Each move is then said once, answer last.
  - Rewrite lines: set `explain: ""` for the Show me card, and keep the done note for the after-right explain, if the engine allows it. If not, leave it; the student gets there.

### Unit 4: In Your Head

**E3-43 · Polish · "Right! Sam did not keep the carry and add it."**
- **Where:** `units/InYourHead.tsx:203` (Practice "Is it right?", explain after a right No).
- **Problem:**
  - The "not … and …" scope is hard: did Sam do neither, or only one?
  - Unit 4 says "keep the rest" and "what you kept", not "keep the carry".
  - The Check Q4 praise and this problem's own Show me already say it plainly.
- **Rewrite:** "Right! Sam wrote the parts side by side." It has no number, so it gives nothing away for the next box.

### Unit 3: Stack It

**E3-44 · Polish · "No carry boxes now" in the unit that also has "the box" way**
- **Where:** `units/StackIt.tsx:101` (Check Q4 prompt).
- **Text:** "Stack it. 1527 × 4. No carry boxes now: keep the carries in your head."
- **Problem:** Unit 3's Compare ways calls the area model "the box". For grade 3 and up, a fill-in is "the blank", never "the box" (Mr. Lee, MG7 rule page A1).
- **Rewrite:** "Stack it. 1527 × 4. Do not write the carries. Keep them in your head."

### New text from round 2, checked and fine

- **Neutral carry note:** "Any tens you make are the carry." / "Any hundreds you make are the carry." / "Any thousands you make are the carry."
  - It has the same words on every problem, no number and correct agreement ("Any tens … are"), and it is true when the carry is 0.
  - Once the line is checked right, it switches to "No carry." / "The ten is the carry." / "The tens are the carry." (and the hundred, hundreds and thousands versions). All agree with their number.
  - It shows on Tests only in the neutral form.
  - Its one problem is the missing spoken break (E3-41).
- **New right-claim follow-ups:**
  - Unit 1: "Multiply the ones: 7 ones × 6 = ☐ ones" → "42 ones. Carry ☐ tens" ("18 ones. Carry ☐ ten" when it is 1) → "Multiply the tens: 1 ten × 7 = ☐ tens". Explain: "1 ten × 7 = 7 tens. Add the carry: 9 tens. Ali is right." The reason "Just multiply here. The carry comes next." is clear.
  - Unit 4: "Start at the ones: 7 × 5 = ☐" → "Write one digit. Keep ☐ in your head." Hint: "14 is 1 ten and 4 ones. Keep the ten."
  - Unit 5: see E3-39.
- **Unit 1 "Ali forgot to add the carry."** (Check Q4 praise and Practice explain): short, has no number, and does not say the next box.
- **Compare-ways hidden numbers:**
  - Practice: way 1's boxes show "✓" while way 2 is worked. The voice reads only the current line, so the ✓ row is never spoken ("✓" is silent in `mathSpeech`).
  - Explore preview: "Way 1: The box ✓", spoken "Way 1: The box".
  - Both ways come back for "Both ways give the same answer. Which way did you like?"
- **Unit 5 Watch "36 × 7 on a place mat":**
  - "36 × 7." / "Break apart: 36 = 3 tens + 6 ones."
  - "Step 1. Multiply the ones. 6 ones × 7 = 42 ones."
  - "Step 2. Rewrite the ones. 42 ones = 4 tens + 2 ones. The tens are the carry."
  - "Step 3. Multiply the tens. 3 tens × 7 = 21 tens."
  - "Step 4. Add the carry. 21 tens + 4 tens = 25 tens."
  - "Step 5. Combine. 25 tens + 2 ones = 250 + 2 = 252."
  - It uses the same step words as Units 1–2. The Look here is "Look here. Start at the ones. Carry to the next place."
- **Reworded Look here and Show me:**
  - "Look here. The tens part is empty: there are 0 tens."
  - "Look here. 10 tens make 1 hundred. Carry the hundreds."
  - "Watch: 3 ones × 3 = 9 ones. Now type it."
  - Box: "Here's how: 200 × 4 = 800. The answer is 800."
  - Unit 1 Check Q3 box caption: "38 × 5 with the box. 5 on the side. Break 38 apart to fill in the top." Its picture label "30 and ? on top" is an aria-label only, never shown or auto-read.
  - Unit 4 Q4 follow-up Show me: "Watch: 6 × 5 = 30, + 1 = 31. Write 31 in front of the 5: 315."
- **Stage B lock note:** "Carry in your head and Compare ways open later. First solve Carry written problems in Mixed, with no help. Do 2 of each kind: 2 digits, 3 digits, 0 in the middle, 4 digits." Every sentence is 15 words or fewer.
- **Other rules:**
  - No grade references.
  - No printed computation in any story question (Practice, Unit 5 Test, Module Test: 0 in the harness).
  - Every fill-in line is one row, with the word after a blank agreeing with its answer ("☐ hundred", "☐ one").
  - "Right!" is used for a right No.
  - Each checker name keeps one role (Ali, Sam, Ben).

## 4. What's working well

- **Exact grammar at scale.** About 2.1 million generated strings have no place-word slip, including filled lines such as "21 ones = 2 tens + 1 one" and "14 tens = 1 hundred + 4 tens".
- **The neutral note works.** It keeps Mr. Lee's template note on every Rewrite line without giving the carry away, on Practice and Tests alike.
- **Short, steady wording.** No sentence is over 15 words. "The last digit / the rest", "the carry", "keep" and "Is it about right?" mean the same thing in every unit.
- **Stories are clean.** Equal groups and rows, 3 sentences, the question last, the pool's own preposition ("on one shelf", "in one row"), and never the computation.

## 5. Out of my lane (for the curriculum checker)

- **E3-38 is a math bug too.** A negative product is not a believable "mistake". It also skews C2-07's "below the estimate" balance: many "below" wrong claims are negative.
- **Unit 5 right-claim step 4** checks only the ones digit (2 × 8 = 16, "ends in 6"). It is real work, but it does not show that the whole claim is right. Is that the check you want after a "Yes"?

## 6. Guideline gaps (proposed; not edited)

- **checklist.md → "Generated plurals and prepositions"** (or a new "Generated numbers" row), add: "Every generated number a student reads is a whole number they can read at this grade: never negative before grade 6. A 'same number of digits' test must not count a minus sign (from MG7 Multiplying Bigger Numbers E3-38, 2026-12-11; all grades)."
- **checklist.md → "Captions and work lines"**, add: "A board line's step name is read once. When the step name is spoken (or shown) with the tools, the voice reads only the line itself, not its label again. A note after a line gets a spoken sentence break (from MG7 Multiplying Bigger Numbers E3-40/E3-41, 2026-12-11; grades 3–5 written-steps template)."

## 7. What I could not check

- **The real iOS voice.** E3-40 and E3-41 come from reading `reading.ts` and the `autoRead`/`alsoRead` wiring, not from hearing it. The minus sign being dropped (E3-38) comes from `speakableText()` in the bundle.
- **A live browser.** I used the round-2 screenshots. Those show the doubled step name on screen. I did not check that a 4-digit joined line plus its note stays on one row at 768 px.
- **Real students.**
