# MG5 Extending Addition & Subtraction: Round 3 English check (2026-12-03)

- **Lab:** MG5 Extending Addition & Subtraction, "Adding and Subtracting to 1000" (`MG5/MG5_ExtendingAdditionAndSubtractionLab.tsx` + `MG5/ExtendingAdditionAndSubtractionLab/`)
- **Round:** 3, the last round. Re-review after `round-2-fixes.md`.
- **Scope:** Units 2–5, the shell's student text and the Module Test's 20 questions from Units 2–5. **Out of scope / waiting on Mr. Lee:** the Unit 1 files, the Module Test's Unit 1 questions (E1-28), and *subtract* in the lab and unit titles (E1-01).
- **Grade assessed:** 2 (`grade-2.md`). Text a student might read alone was held to the grade-1 limits. Read-aloud lab.
- **Inputs read:** `round-2-english.md`, `round-2-merged.md`, `round-2-fixes.md`, `_planning/Grade-2/ExtendingAdditionAndSubtractionLab/vocabulary.md`, the english-for-math files (`grade-2.md`, checklist, traps).
- **Script:** `node scripts/english-check.cjs --grade 2` on the shell, the 9 Unit 2–5 / Module Test files, `diagrams/` and `logic.ts`: 430 strings, **0% over the 12-word limit** in task and after-answer text (median longest sentence 5 and 4 words). 4 flags, all known and fine: two "Not enough?" lines (Key Idea, Test hint), the Home page read as one block, and a CSS string.
- **Real values:** I re-ran round 2's esbuild harness against the current code. It draws every Practice maker (all buckets), every Unit 2–5 Test question, `whatWrongQuestion` and the Module Test's Unit 2–5 questions 300 times each, and prints every title, story, prompt, hint, Show me, explain, wrap-up and choice list, plus every `diagnose` message for typed answers 0–1199. That gave 950,910 lines and 686 sentence shapes once the numbers are masked. Findings E3-01 and E3-02 come from reading whole generated problems, step by step.
- **Voice:** I ran the new lines through `speakableText` (`shared/tts/mathSpeech.ts`). "☐" is read "blank", "+" "plus", "=" "equals". "What went wrong?", "Yes, a ten", "Same amount?" and "Too big? Too small?" read cleanly.
- Paths are relative to `src/pages/math-levels/MG5/ExtendingAdditionAndSubtractionLab/` unless they say otherwise.

## 0. Status of round 2's English fixes

| ID | Was | Status | Evidence |
|---|---|---|---|
| E2-01 | "What did Mia forget?" choices differ by one verb | **Fixed** | "What went wrong?" with "She wrote 13 for the ones." / "Her answer is 10 too small." / "She did not add the tens." (`logic.ts:62`, Practice `units/ExplainingStrategies.tsx:681–699`, Test `units/ExplainingStrategiesTest.tsx:163–185`). In every draw only one choice is true: for 513 only "wrote 13 for the ones"; for 53 only "10 too small". "He/His" follow the name. Spoken cleanly. |
| E2-02 | "What do you break first?" when the answer is nothing | **Fixed** | "Take away 8 ones. Do you need to break something first?" with Yes, a ten / Yes, a hundred / No, in Practice (`units/AddSubtractWithin1000.tsx:625–650`) and Check Q3 (`:267–275`). Show me for No: "9 ones. That is enough. No need to break." |
| E2-03 | "Now there are 1 hundred / 0 tens" | **Fixed** | `nowThere` (`logic.ts:32`). The run prints "Now there is 1 ten." / "Now there is 1 hundred." / "Now there are 9 tens.". There is no "there are 1" and no "there are 0". |
| E2-04 | "Break a ten" hint on a no-tens problem | **Fixed** | "Ones first. Not enough? Break a ten. No tens? Break a hundred." (`units/AddSubtractWithin1000Test.tsx:37`; also Module Test q17–q18). |
| E2-05 | "Ben got 887" with no setup; hidden relative clause | **Fixed** | Captions "Ben adds 178 + 409. Ben gets 887. Is 887 close to 600?" (`diagrams/Moves.tsx:647–656`); Look here "Look here. About 600. Is Ben's answer close to 600?" (`units/AddSubtractWithin1000.tsx:41`). One small leftover is in E3-05. |
| E2-06 | "Look for ones that make 10." | **Fixed** | Caption "23 + 15 + 17 + 25. Look at the ones. Find two that make 10." (`units/AddingFourTwoDigitNumbers.tsx:308`); the `say` line no longer repeats it. |
| E2-07 | Test hint "Look at the 13 ones." when 13 is not shown | **Fixed** (the fixer's form) | "Add 38 + 25 yourself. Then look at 513." (`units/ExplainingStrategiesTest.tsx:178`). I agree with decision 7: it fits both mistakes and gives little help, which is right for a Test. |
| E2-08 | "Fill its ten" | **Fixed** | "Keep 9 whole. Make 10 first. Then add the rest." (`logic.ts:43`). |
| E2-09 | "each 10 ones" | **Fixed** | "10 ones make a new ten. Then 10 more ones make another." (`units/AddingFourTwoDigitNumbers.tsx:193, 435`). |
| E2-10 | Zero cases | **Fixed** | No "and 0 ones" in the trade, new-tens or Unit 3 lines; "1 hundred, then no hundreds."; "No tens, then 10 tens.". The only "0" left is the place frame (see §4 and E3-04). |
| E2-11 | "Write it in parts" on a tap question | **Fixed** | "62 = ☐ tens and ☐ ones. Look at the ones." / "283 = ☐ hundreds, ☐ tens and ☐ ones. Look at the ones." (`units/AddSubtractWithin1000Test.tsx:82`). |
| E2-12 | Two tenses for one action | **Fixed** | "gets" in the Unit 2 claim (`units/MentalMathTenHundred.tsx:591`), the Unit 4 estimate Show me (`units/AddSubtractWithin1000.tsx:905`) and the Unit 5 critique (`units/ExplainingStrategies.tsx:660`). |
| E2-13 | "14 ones make a new ten" | **Fixed** | The run has 0 lines of the form "N ones make a new ten" with N over 10. Watch / Key Idea / Check / Practice say "14 ones is 1 ten and 4 ones."; Look here "Look here. 10 of the ones make a new ten." |
| E2-14 | Small wording (5 items) | **Fixed** | All five are in place (`units/AddingFourTwoDigitNumbers.tsx:419`; `units/AddSubtractWithin1000.tsx:294, 313`; `units/ExplainingStrategies.tsx:414, 481`). Two lines elsewhere follow the same old pattern (E3-05). |

**Tally (14 items):** Fixed 14 · Partly 0 · Not fixed 0 · Fixed, but caused a new problem 0.

The two new problems below come from **curriculum** fixes (C2-01 and C2-06), not from the English fixes.

## 1. Verdict

**Not ready as is: 2 Majors, both new text from round 2's curriculum fixes. Both are quick wording fixes.**
- **"How many ones are there now?" after "Yes, there are enough"** (Unit 4 Practice, about half of all take-away problems). Nothing changed, so "now" points the student at the take-away they were just asked about. A student who knows the math can type 5 for 87 − 62 (7 − 2) and be marked wrong (E3-01).
- **"Ana makes a new ten. She gets 5 tens and 8 ones. Did the amount change?"** (Unit 5 Practice, about 1 trade problem in 4). The first sentence says a real trade happened, and the right answer is "Yes, it changed". Then the wrap-up says "Still 48. The same amount." (E3-02).

Everything else holds up at real values: short sentences, one tense, and no banned words.

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%; the 1 hit is the whole page read as one) | Strong | OK (titles' *subtract* waiting) | n/a | Strong | Strong |
| Unit 2 Add or Take Away 10 or 100 | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 3 Adding Two-Digit Numbers | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 4 Within 1000 | Strong (0%) | Strong | Strong | **Weak** (E3-01) | Strong | OK (sub3 is now 6 steps) |
| Unit 5 Why It Works | Strong (0%) | Strong | OK (E3-03) | **Weak** (E3-02) | Strong | OK |
| Module Test (Units 2–5 items) | Strong (0%) | Strong | Strong | Strong | Strong | Strong |

## 3. All findings

Severity counts: **Blocker 0 · Major 2 · Minor 0 · Polish 3** (5 new findings, E3-01 to E3-05).

---

### Unit 4: Adding and Subtracting Within 1000

**E3-01 · Major · "How many ones are there now?" / "How many tens are there now?" when nothing was broken** *(new text from C2-01)*
- **Where:** Unit 4 → Practice → Take away within 100 / 1000:
  - ones step `units/AddSubtractWithin1000.tsx:704–713`;
  - tens step `:738–756`.
- **How often:** every sub2, sub3 and sub3BreakHundred problem asks it. The answer is "nothing changed" in about half (sub2: Yes 51%; sub3 "No" 44%; "enough tens" 52–58%).
- **Text (real draw, 87 − 62):**
  1. "Are there enough ones to take away 2?" → Yes. ("Yes. There are enough ones.")
  2. "**How many ones are there now?**" Answer: **7**.
  3. "Take away the ones: 7 − 2 = ?"
- **Why:**
  - *Now* tells the listener that something just happened. The only action named on the screen is "take away 2", so the natural reading is "after you take away 2", which gives 5.
  - The diagnose only catches 17 ("There are enough ones. No need to break a ten."). 5 gets the generic wrong message, so a student who knows 7 − 2 is marked wrong.
  - On a words-first draw (half of them) there are no cubes on screen to correct the reading.
  - The same happens on the tens step: 559 − 445: "Are there enough tens to take away 4 tens?" Yes → "How many tens are there now?" (5; a student may type 1).
- **Breaks:** checklist §3 Loaded questions (the wording presumes a change); traps §6 (a time word with an unclear referent); builder rule that a step's prompt must have one reading.
- **Rewrite:** say the step that just happened, so *now* has something to point to. The Yes/No step is already answered, so this gives nothing away (the C2-01 leak is the step meter, and the step count stays the same).
  - Ones, no break: `No need to break. How many ones are there?` Ones, break: `Break a ten. How many ones are there now?` (the zero-tens bucket already says "Then break a ten. How many ones are there now?", `:801`).
  - Tens, no break: `No need to break. How many tens are there?` Tens, after a hundred is broken: `Break a hundred. How many tens are there now?` Tens, after only a ten was broken for the ones (670 − 232): `You broke a ten for the ones. How many tens are there now?`
  - Add a diagnose for the take-away reading: `v === p.A.o - p.B.o` → `Do not take away yet. Count the ones.` (tens: `v === tensNow - p.B.t` → `Do not take away yet. Count the sticks.`).
  - Update the vocabulary row "How many ones are there now? / How many tens are there now?" (`vocabulary.md:59`).

---

### Unit 5: Why It Works

**E3-02 · Major · "Ana makes a new ten. She gets 5 tens and 8 ones. Did the amount change?" → Yes, then "Still 48. The same amount."** *(new text from C2-06; please merge with the curriculum checker)*
- **Where:** Unit 5 → Practice → "Same amount?" (trade), 3rd step: `units/ExplainingStrategies.tsx:485–492`. The wrap-up is `:524`.
- **How often:** the "change" form is half the trade draws, and the claim is wrong in half of those, so about 1 trade problem in 4.
- **Text (real draw):** story "3 tens, 18 ones." → "What number is it?" (48) → "10 ones make a new ten. How many tens are there now?" (4) → "**Ana makes a new ten. She gets 5 tens and 8 ones. Did the amount change?**" Right answer **Yes**. Explain: "Yes. It is 58 now, not 48." Wrap-up: "**Still 48. The same amount.**"
- **Why:**
  - The first sentence says, as a fact, that Ana made a new ten. The whole unit teaches that making a new ten keeps the same amount ("13 ones. 10 ones make a new ten. 1 ten and 3 ones. Still 13. The same amount."). A student who believes that sentence and has learned the idea will answer **No**, and is marked wrong.
  - The "Yes" really means "Ana counted wrong", but no sentence says that Ana made a mistake.
  - The wrap-up then says the opposite of the answer just praised: "Yes, it changed" → "Still 48. The same amount."
  - "She gets" also means "her answer is" everywhere else in the unit ("Mia gets 63. Is she right?"), so the student has to switch between two meanings of *gets* in one sentence.
- **Breaks:** checklist §3 Text vs. answer (every line true at every value); checklist §3 Loaded questions (the premise answers the question); traps §6.
- **Rewrite** (the claim is a claim, judged like the critique; it stays 50/50 Yes/No and needs no picture change):
  - Prompt: `${who} ${verb}. ${He} writes ${claimWords}. Is ${pron} right?` For example: "Ana makes a new ten. She writes 5 tens and 8 ones. Is she right?"
  - Hint: `What number is ${claimWords}? Is it still ${n}?` (unchanged).
  - Show me (wrong): `${claimWords} is ${valueOf}, not ${n}. ${who} made a mistake.` (right): `${claimWords} is ${n}. The same amount.`
  - Explain (wrong): `No. ${claimWords} is ${valueOf}, not ${n}.` (right): `Yes. Still ${n}.`
  - Wrap-up (wrong claim only): `${who} made a mistake. A new ten keeps the amount: ${n}.` (break-a-ten / new-hundred kinds: "Breaking a ten keeps the amount" / "A new hundred keeps the amount").
  - **Needs a decision with the curriculum checker:** C2-06 wanted a "Yes" answer to "Did the amount change?". With this rewrite "Did the amount change?" stays only in the Check (always No). The Practice decisions are still 50/50 by wording ("Is she right?" and "Is … the same as N?" each Yes about half the time), so the wording still does not give the answer away. If C2-06 must keep the words "Did the amount change?", use at least: `${who} ${verb}. ${He} writes ${claimWords}. Did ${pron} change the amount?` plus the wrong-claim wrap-up above.

**E3-03 · Polish · "Her answer is 10 too small." is taught only in a Practice Show me, then is a Test answer**
- **Where:** `logic.ts:66` (choice); Practice Show me `units/ExplainingStrategies.tsx:690` "53 is 10 too small."; Test `whatWrongQuestion` (right answer in 49% of sittings; also Module Test via the Unit 5 Test).
- **Why:** "*N* too small" (by how much) is a new compare form. Unit 4 teaches only "It is too small." (not close). A student who gets "What went wrong?" right in Practice never hears the Show me, and so meets "10 too small" only as a choice.
- **Rewrite:** keep the choice. Say the phrase once where everyone hears it. For example, add to the no-new-ten explain (heard after a right answer too): `${name} left out the new ten. ${said} is 10 too small. ${a} + ${b} = ${total}.` (Practice and Test explains).

**E3-04 · Polish · Right-claim step's zero case and its "1" line** *(new text from C2-01)*
- **Where:** `units/ExplainingStrategies.tsx:671–679` (right claim, 4th step).
- **Text:**
  - When the ones make exactly 10 (27 + 63): "Sam made a new ten. **10 ones = 1 ten and ☐ ones.**" The answer is 0, the one zero frame E2-10 removed elsewhere.
  - Diagnose for 1: "**1 is the new ten.** How many ones are left?" A listener hears a number named as a ten.
- **Rewrite:**
  - Draw ones that sum to 11–19 for right claims (as the trade draws do), or for 10 use `${name} made a new ten. How many ones are left?` (answer 0, Show me "No ones left.").
  - Diagnose: `You typed 1. That is the new ten. How many ones are left?`

---

### Units 4–5: two lines in E2-14's old patterns, and one leftover

**E3-05 · Polish · Small wording**
- `units/AddSubtractWithin1000.tsx:882`, Practice estimate diagnose (when the student types the hundred on the wrong side): "Look at the dot. It is closer to **the other end**." This is the "which end?" problem E2-14 fixed in the Check. **Rewrite:** `Look at the dot. Is it near ${c − 100} or ${c}?` (use the two ends' numbers; the student still chooses).
- `units/ExplainingStrategiesTest.tsx:82`, Test `sameAmountQuestion` (also the Module Test) hint: "What is **it** worth?" after "Is 6 tens and 13 ones the same as 83?". *It* stands for a plural phrase, which is the pattern E2-14 removed in Practice. **Rewrite:** `What number is 6 tens and 13 ones?` (template: `What number is ${tens(t)} and ${ones(o)}?`).
- `units/AddSubtractWithin1000.tsx:409`, "Too big? Too small?" `say`: "… Sam gets 287. That is too small." Sam shows up without "adds 178 + 409" (the caption says it, the `say` line does not). **Rewrite:** `… Sam adds 178 + 409. He gets 287. 287 is not close to 600. It is too small.`

## 4. What's working well

- **All 14 of round 2's English fixes hold at real values.** In 950,910 generated lines there are no "1 ones", "there are 1 / 0", "14 ones make a new ten", *flip*, *side by side*, *carry*, *borrow*, *regroup*, *round*, negatives or numbers over 1000.
- **"What went wrong?" is now clean.** In every Practice and Test draw exactly one choice is true, and each choice can be checked against Mia's number. The pronouns follow the name ("He wrote 13 for the ones." / "His answer is 10 too small.").
- **"Do you need to break something first?"** is one wording for all three answers. The Check's praise "Yes! No tens. Break a hundred first." matches its "Yes, a hundred" answer.
- **"Too big? Too small?"** now sets up each claim ("Ben adds 178 + 409. Ben gets 887. Is 887 close to 600?") and its captions read well as a listener.
- **"gets"** is the one verb for every claim in Practice and Test.
- The fixer's note about "60 = 6 tens and 0 ones." (Unit 4 Test explain): I agree to keep it. It is the Place Value frame, and the 0 is the point there.

## 5. Out of my lane (for the curriculum checker)

- E3-02's rewrite changes the question form C2-06 added. Please confirm "Is she right?" still meets C2-06 (no wording that gives the answer).
- Unit 4 sub3 is now 6 steps (decision, ones now, ones, enough tens, tens now, total), and the "now" steps repeat a count in about half. If Mr. Lee takes the shared meter fix ("To move to shared later"), the no-break "now" steps can go, and E3-01 goes with them.
- Unit 4 zero-tens Practice (603 − 445) has no ones take-away step after "Then break a ten. How many ones are there now?" (13); it goes straight to "So 603 − 445 = ?". The other sub3 buckets ask "Take away the ones".

## 6. Guideline gaps (proposed; not added)

1. **checklist §3 Loaded questions** (all grades, from MG5 Extending Unit 4, round 3): "Don't ask 'How many … now?' when nothing has changed. Name the step that just happened ('Break a ten. How many ones are there now?' / 'No need to break. How many ones are there?')."
2. **checklist §3 Text vs. answer** (all grades, from MG5 Extending Unit 5, round 3): "A claim to judge must be worded as a claim ('She writes …', 'She says …'), not as a fact ('She makes a new ten.') followed by a wrong result. The wrap-up must be true for both answers."

## 7. What I could not check

- Real iOS / Safari speech. I used `speakableText` on sample lines, not a browser that captures `speechSynthesis`.
- Whether the words-first draws of E3-01 show any picture before the "now" step (I read the code: `wordFirst` brings the picture in only after help).
- The Module Test's Unit 1 questions and the Unit 1 files (out of scope).
- Real students.

Scratch harness: `eng3/gen.tsx` (esbuild bundle) in the session scratchpad, not in the repo.
