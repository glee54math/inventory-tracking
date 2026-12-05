# MG6 Place Value and Fluency to 1000 — round 1, English check

- **Lab:** MG6 Place Value and Fluency to 1000 (`MG6/PlaceValueAndFluencyTo1000Lab/` + shell `MG6/MG6_PlaceValueAndFluencyTo1000Lab.tsx`)
- **Round:** 1 (full review) · **Date:** 2026-12-05 · **Checker:** math-lab-english-checker (run by a general-purpose agent following the agent file)
- **Grade assessed:** 3 (`grade-3.md`; 15-word sentences, 1 new math word per screen). **Read-alone text** held to grade 2 (`grade-2.md`, 12 words).
- **Approved calls used (decisions-2026-12-05.md, Mr. Lee away):** "make a new ten / break a ten / a hundred", never carry/borrow/regroup; Unit 4 "Multiplying by Tens", never "multiple"; read-aloud on; Tests words-only.
- **Method:** `node scripts/english-check.cjs --grade 3 <shell> <lab> --all` (381 strings, 20 flags, **0 sentences over 15 words**); every unit file, Test file and diagram read line by line; a scratch harness ran every Practice bucket and every Test generator 60 times (4000 for the Unit 4 split question) and printed each prompt / hint / Show me / explain / wrap-up / wrong-answer reason, plus what `speakableText()` (the read-aloud tokenizer in `shared/tts/mathSpeech.ts`) actually says. No screenshots were taken (the problems found are all text and voice).
- **No source file was edited.**

## 1. Verdict

**Not ready: 0 Blockers, 7 Majors.** The English is short and plain (no sentence over 15 words, no carry/borrow/regroup/multiple anywhere, the approved MG5 words are used throughout). The Majors are mostly *generated* text and *voice*: the read-aloud says "question mark" for `= ? tens` and does not turn × into "times"; the midpoint Practice explain says "85 is closer to 90"; about a dozen wrong-answer reasons state the answer; and some generated counts read "1 hundreds", "There are 1 ten", "There are only 0 tens".

## 2. Scorecard

| Part | Length (% over 15) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | OK ("Fluency" in the title) | — | Strong | Strong |
| Unit 1 Rounding to the Nearest Ten | Strong (0%) | OK | OK ("a ten" for a tens number; closer/closest) | Strong (Jay claim, 4 short sentences) | Strong | Strong |
| Unit 2 Rounding to the Nearest Hundred | Strong (0%) | OK | OK ("Round once, from the number itself") | Strong | Strong | Strong |
| Unit 3 Adding and Subtracting Within 1000 | Strong (0%) | Weak ("There are 1 ten", "Are there 1 or more?", "only 0 tens") | OK (title "Subtracting" vs. "take away") | OK (Ana not introduced in the Check) | Weak (`= ? tens` → "question mark tens") | Strong |
| Unit 4 Multiplying by Tens | Strong (0%) | OK | Weak ("times fact" never taught; decision 2) | — | Weak (× not spoken "times"; "? hundreds" → "question mark") | OK |
| Unit Tests | Strong (0%) | Weak (U4 split: "1 hundreds", "1 tens") | OK | OK | Weak (U4 split "?") | Strong |
| Module Test | Strong (0%) | Weak (inherits U4/U3 generators) | OK | OK | Weak (× on 5 items) | Strong |

## 3. Findings

### All units / shared

**E1-01 · Major · The voice does not say "times" for ×** (Unit 4 everywhere; Module Test Unit 4 items)
- **Where:** `shared/tts/mathSpeech.ts:138` — the word pattern `[A-Za-zÀ-ɏ]` includes U+00D7 (×) and U+00F7 (÷), so the `SYMBOLS` entries "×": "times" (`:52`) and "÷": "divided by" (`:53`) are never reached; "×" is passed raw to the speech engine.
- **Text / spoken (harness, `speakableText`):** "6 × 70. 70 is 7 tens. How many tens in all?" → spoken text "6 × 70. 70 is 7 tens. …"; "So 4 × 20 = ?" → "So 4 × 20 equals what number"; wrap-up "8 × 10 = 8 × 1 ten = 8 tens = 80." Every Unit 4 prompt, hint, Show me, Watch caption, Check and Test item.
- **Why it matters here:** Unit 4 is where this lab teaches "× means groups of" (decision 2) to students who have not had MG7 yet. If the device reads "×" as "multiplied by", "multiplication sign", "by", or nothing, the spoken link "times" ↔ × is lost (and the hint "Times, not plus." refers to a word they never hear). Only the hand-written `speak` line in `diagrams/groups.tsx:142` says "times".
- **Breaks:** traps §8 (symbols the voice must say); checklist §3 "How it sounds".
- **Rewrite (shared fix, the lead's call — this lab edits no shared files):** exclude × and ÷ from the word class, e.g. `[A-Za-zÀ-ÖØ-öø-ɏ]` in `mathSpeech.ts:138` (and `:171–172` if the same range is used there). Expected: "6 times 70. 70 is 7 tens." Affects every lab with × or ÷ (MG7+), so it should go through `MG6_COORDINATION.md`.

**E1-02 · Major · A bare "?" before a word is read "question mark"** (Unit 3 Practice, Unit 4 Practice, Unit 4 Test)
- **Where / text → spoken:**
  - `units/AddingAndSubtractingWithin1000.tsx:488` (Practice tens step, every add problem): "Tens: 2 + 4 + 1 = ? tens" → "Tens: 2 plus 4 plus 1 equals **question mark** tens".
  - `units/MultiplyingByMultiplesOfTen.tsx:309` (Practice split step): "81 tens = ? hundreds and 1 ten" → "81 tens equals **question mark** hundreds and 1 ten"; "28 tens = 2 hundreds and ? tens" → "… and **question mark** tens".
  - `units/MultiplyingByMultiplesOfTenTest.tsx:52–53` (Test split question, no picture): same.
  - (The builder kept the Test one as "by design" in round-0 item 4; the tokenizer rule at `mathSpeech.ts:250` makes it "question mark", not "what number".)
- **Breaks:** traps §8 ("?" in the middle of a sentence).
- **Rewrite:** use ☐ (spoken "blank"), as the Checks already do: "Tens: 2 + 4 + 1 = ☐ tens"; "81 tens = ☐ hundreds and 1 ten"; "28 tens = 2 hundreds and ☐ tens". (The `?` at the very end of "So 367 + 258 = ?" is fine: it is read "what number".)

**E1-03 · Major · Wrong-answer reasons and Look lines that state the answer** (pattern, 16 places)
- **Rule:** a wrong-answer reason must not state the box's answer (checklist §3 "Giveaways"; memory "Self-learning hints": point strongly, don't give it away on the first miss; Show me is the 2nd-miss step).
- **Locations (current text):**
  - `RoundingToNearestTen.tsx:64` Check Q1, typed 4: "4 tens is 40. Type 40."
  - `RoundingToNearestTen.tsx:124` Check Q3, typed 2100: "After 290 comes 300. …"; `:135` (then-step, 2100): "After 290 comes 300."
  - `RoundingToNearestHundred.tsx:65` Check Q1, typed 7: "7 hundreds is 700. Type 700."; `:121` Check Q3, typed 10: "10 hundreds is 1000. Type 1000."
  - `roundPractice.tsx:39` (Practice "between" step, typed 60 and 61): "Count by tens. 60, then 70."
  - `MultiplyingByMultiplesOfTen.tsx:74` Check Q1 step 2, typed 20: "Type how many tens: 2."; `:85` typed 3200: "32 tens is 320, not 3200."; `:117` pick 3000: "30 tens is 3 hundreds, not 3 thousands."; `:145` typed 6300: "63 tens is 630, not 6300."; `:173` typed 80: "Type the tens in each group: 8."; `:184` typed 800: "8 tens is 80, not 800."
  - `MultiplyingByMultiplesOfTen.tsx:329` (Practice product step): "`21 tens` is 210, not 2100."; `:415` (Practice missing number): "3 tens is 30, not 3." / "3 tens is 30, not 300."
- **Rewrite (examples):**
  - "4 tens is 40. Type 40." → "You typed the tens. Type the whole number."
  - "After 290 comes 300." (typed 2100) → "Count by tens: 290, then the next ten. It has 3 digits."
  - "Count by tens. 60, then 70." → "Count by tens from 60. What ten comes next?"
  - "32 tens is 320, not 3200." → "32 tens has one 0 at the end, not two. Try again."
  - "Type how many tens: 2." → "Type only how many tens are left."
  - "Type the tens in each group: 8." → "Type how many tens, not the number."
  - "30 tens is 3 hundreds, not 3 thousands." → "30 tens. 10 tens make 1 hundred. Try again."
  - Practice product step: "${f} tens is not ${f*100}. 10 tens make 1 hundred." (no answer); missing number: "${m} tens is not ${m}. What number is ${m} tens?" (the `v === m` branch already says this in the Check; keep that form).

**E1-04 · Major · "There are 1 ten", "Are there 1 or more?", "There are only 0 tens"** (Unit 3 generated text)
- **Where / real output (harness):**
  - `AddingAndSubtractingWithin1000.tsx:595` (Practice "break a hundred?" hint): "There are 1 ten. Can you take away 7?"; also "There are 0 tens." when no tens are left.
  - `AddingAndSubtractingWithin1000.tsx:572` (Practice first take-away step hint): "Count the ones in 538. Are there 1 or more?"
  - `diagrams/blocks.tsx:357` (Watch / Practice picture caption, a hundred is broken because the tens are short, e.g. 708 − 152, or after a ten was broken from 1 ten): "Take away 5 tens. There are only 0 tens. Not enough. Break a hundred."
- **Breaks:** checklist §3 "Generated plurals"; strand precedent MG5 Extending E2-03 ("Now there is 1 hundred. / Now there are no tens." — "never 'there are 1' / 'there are 0'", `Grade-2/ExtendingAdditionAndSubtractionLab/vocabulary.md:61`).
- **Rewrite:** "There is 1 ten. Can you take away 7 tens?" / "There are no tens. Can you take away 7 tens?"; "Count the ones in 538. Is there at least 1?" — or better, for 1: "Count the ones in 538. Can you take away 1 one?"; caption: "Take away 5 tens. There are no tens. Not enough. Break a hundred." (use `There is only 1 ten` / `There are no tens` branches as `:338` already does for ones).

### Units 1–2 (rounding)

**E1-05 · Major · Midpoint Practice explain says "85 is closer to 90"** (Units 1–2 Practice, midpoint bucket and any middle number)
- **Where:** `units/roundPractice.tsx:83` (`roundStep` explain, used for every rounding step, including `p.side === "middle"`).
- **Real output:** "675 is closer to 680. 675 rounds to 680." / "550 is closer to 600. …" — false; the Watch and Check teach "Same distance. In the middle, we round up." A student who reads this after a correct answer learns the opposite of Check Q2 ("Is 75 closer to 70 or to 80?" → Same distance).
- **Breaks:** checklist §3 "Text vs. picture" (the line contradicts the picture and the Watch).
- **Rewrite:** for the middle case: "675 is right in the middle. In the middle, we round up. 675 rounds to 680." (keep "N is closer to R." for before/past).

**E1-06 · Minor · "a ten" used for a tens number** (Units 1–2 Check reasons)
- **Where / text:** `RoundingToNearestTen.tsx:124` "299 is not a ten. Count by tens."; `:75` "35 is the middle, not a ten."; `:163` "465 is the middle, not a ten."; `RoundingToNearestHundred.tsx:65` "640 is a ten. Count by hundreds."; `:121` "970 is a ten. Count by hundreds."; `:76` "650 is the middle, not a hundred."
- **Why:** in this lab and in MG5, "a ten" means one stick (10): "Break a ten", "1 ten is 10 ones". "640 is a ten" reads as false. Unit 4 already has the right word: "a tens number like 70".
- **Breaks:** grade-2.md "Don't explain a word with a word that has a math meaning"; english-learners.md (one word per idea).
- **Rewrite:** "640 ends in a ten, not a hundred. Count by hundreds." → better "Count by hundreds: 600, then the next hundred." (the nudge already says this); "299 is not a tens number. Count by tens."; "35 is the middle. Round to a tens number."

**E1-07 · Minor · "closer" and "closest" for the same question**
- **Where:** Watch intro `diagrams/roundLine.tsx:162` "Which ten is closest to 67?"; Practice reason `roundPractice.tsx:91` "Which ten is it closest to?"; every Watch title, Look line and Check says "closer" ("Which ten is closer?", "Is 75 closer to 70 or to 80?").
- **Breaks:** README idea 5 / english-learners.md (one word per idea); with two choices "closer" is the right form (L.3.1g).
- **Rewrite:** "Round 67 to the nearest ten. Which ten is closer to 67?"; "Which ten is it closer to?"

**E1-08 · Minor · Key Ideas: reduced relative clause and an abstract rule**
- **Where / text:** `RoundingToNearestTen.tsx:274` "Find the two tens the number is between."; `RoundingToNearestHundred.tsx:268` "Find the two hundreds the number is between."; `:269` "Round once, from the number itself." (also Test hint `RoundingToNearestHundredTest.tsx:65`); Watch `RoundingToNearestHundred.tsx:24` "Round once: 345 is not 350."
- **Breaks:** grade-3.md "Not yet: relative clauses"; traps §6. "345 is not 350" reads as an obvious fact, not "don't round to 350 first".
- **Rewrite:** "Which two tens is the number between? Find the middle."; "Look at the number. Round it only once."; Watch: "345 rounds to 300. Do not round to 350 first."; Test hint: "Look at 632, not 630." (`${n}, not ${t}`).

**E1-09 · Minor · Test prompt starts with "it"**
- **Where:** `RoundingToNearestTenTest.tsx:49` "Which two tens is it between?"; `RoundingToNearestHundredTest.tsx:48` "Which two hundreds is it between?" (the frame "521 is between ☐ and ☐." comes after it, and is read after it).
- **Breaks:** checklist §3 "Also check": a line heard first doesn't start with "it".
- **Rewrite:** "Which two tens is 521 between?" (as Practice `roundPractice.tsx:25` already does).

**E1-10 · Minor · "632 rounds to 630 to the nearest ten." (two "to"s)**
- **Where:** `RoundingToNearestHundredTest.tsx:64` (Test and Module Test) and explain `:66` "632 rounds to 600 to the nearest hundred."
- **Rewrite:** "To the nearest ten, 632 rounds to 630. Now round 632 to the nearest hundred." / explain "To the nearest hundred, 632 rounds to 600." (matches the Watch's "To the nearest ten: …" lead).

**E1-11 · Minor · "Right! Jay is not right."**
- **Where:** `RoundingToNearestTen.tsx:176` (Check Q4 praise); same in Unit 3 `AddingAndSubtractingWithin1000.tsx:198` "Right! Ana is not right."; Polish: `RoundingToNearestTen.tsx:98` "Right! 75 is right in the middle." (*right* three ways).
- **Breaks:** traps §1 (one word, two meanings, one sentence).
- **Rewrite:** "Yes! Jay made a mistake. 468 rounds to 470."; "Yes! Ana made a mistake. She did 6 − 2." (MG5 Extending's wrap-up uses "Ana made a mistake."); "Yes! 75 is in the middle."

### Unit 3 (add and take away)

**E1-12 · Minor · "11 ones make a new ten and 1 one."**
- **Where:** `AddingAndSubtractingWithin1000.tsx:85` (Check Q1 step 2 prompt).
- **Why:** MG5 Extending changed exactly this form in round 2 (E2-13: "14 ones make a new ten" → "14 ones is 1 ten and 4 ones") because "make" reads as all 11 becoming a ten. This lab's own Watch says "15 ones is 1 ten and 5 ones." then "10 ones make a new ten."
- **Rewrite:** "11 ones is 1 ten and 1 one. Tens: 7 + 8 + 1 = ☐ tens".

**E1-13 · Minor · Ana appears without a story in the Check; "Ana takes away 811 − 559."**
- **Where:** `AddingAndSubtractingWithin1000.tsx:191` Check Q3 "Ana wrote 654. Is she right?" (who is Ana, what did she work out?); Practice story `:712` "Ana takes away: 200 − 118. Find the answer. Then check Ana's answer."; Test `AddingAndSubtractingWithin1000Test.tsx:82` "Ana takes away 811 − 559. Ana gets 252. Is she right?" (*take away* + an equation as its object).
- **Rewrite:** Check: "Ana did 702 − 156. She wrote 654. Is she right?"; Practice: "Ana finds 200 − 118. Find it too. Then check Ana's answer."; Test: "Ana finds 811 − 559. She gets 252. Is she right?"

**E1-14 · Minor · Zero cases in generated hints**
- **Where / real output:** `AddingAndSubtractingWithin1000.tsx:460` "Start at 7. Count on 0." (a ones or tens digit of 0); `:616` / `:516` Show me "0 hundreds, 0 tens and 1 one. 1." / "0 hundreds, 6 tens and 7 ones. 67."; `MultiplyingByMultiplesOfTen.tsx:390` "200 has 2 hundreds and 0 tens." / "40 has 0 hundreds and 4 tens."
- **Rewrite:** a 0 addend: "7 + 0 = 7. Adding 0 keeps the same number."; drop a 0 place from the show line ("6 tens and 7 ones. 67."); "200 has 2 hundreds." / "40 has 4 tens."

**E1-15 · Minor · "Smaller from bigger in each place? No. Break first when there are not enough."**
- **Where:** `AddingAndSubtractingWithin1000.tsx:621` and `:678` (Practice wrong-answer reason).
- **Why:** a question-then-"No" the student didn't ask; "there are not enough" has no subject.
- **Rewrite:** "Do not take the smaller digit from the bigger one. Not enough ones? Break a ten first."

**E1-16 · Minor · Test "Take away the ones first. Do you need to break something first?"; explain is a button label**
- **Where:** `AddingAndSubtractingWithin1000Test.tsx:64` (two "first"s, two different meanings); `:66` explain is just "Yes, a ten" / "No".
- **Rewrite:** "951 − 797. Start with the ones. Do you need to break something first?"; explain: "Yes. Not enough ones. Break a ten." / "Yes. No tens. Break a hundred first." / "No. There are enough ones." (reuse the Practice explains at `AddingAndSubtractingWithin1000.tsx:574`).

**E1-17 · Minor · "Type all the tens: more than 10."**
- **Where:** `AddingAndSubtractingWithin1000.tsx:92` (Check Q1 step 2, typed 6).
- **Rewrite:** "7 + 8 + 1 is more than 10. Type all the tens."

**E1-18 · Minor · Needs Mr. Lee's decision: unit title "Adding and Subtracting Within 1000"**
- **Where:** `AddingAndSubtractingWithin1000.tsx:731`; every student line says "take away", never "subtract".
- **Note:** the same title question is still open in MG5 Extending (`Grade-2/…/vocabulary.md:109`, "waiting for Mr. Lee"). For grade 3, *subtract* is fair; if the title stays, teach it once (Key Idea: "Subtract means take away."). Otherwise "Adding and Taking Away Within 1000".

### Unit 4 (multiplying by tens)

**E1-19 · Major · Look here line gives the Check answer (6 × 50)**
- **Where:** `MultiplyingByMultiplesOfTen.tsx:32` `LOOK.zero.say` "Look here. 30 tens = 300. Two zeros."; used by Check Q2 step 2 ("So 6 × 50 = ?", answer 300, `:120`). The Watch example 5 × 60 and the Check 6 × 50 both make 30 tens = 300, so the first-miss Look line speaks the answer.
- **Breaks:** checklist §3 "Giveaways" (Look-here lines are read with the step they open).
- **Rewrite:** "Look here. The fact already ends in 0. Count the zeros." (and see Out of my lane: the Watch and Check products match).

**E1-20 · Major · Test split question: "1 hundreds", "1 tens", and "0 hundreds"**
- **Where:** `MultiplyingByMultiplesOfTenTest.tsx:52–53` (Unit 4 Test; `${H} hundreds`, `${T} tens` with no singular case).
- **Real output (4000 draws):** 11% read "12 tens = 1 hundreds and ? tens" / "81 tens = ? hundreds and 1 tens"; 7% have fewer than 10 tens: "8 tens = ? hundreds and 8 tens" (answer 0) or "9 tens = 0 hundreds and ? tens".
- **Breaks:** checklist §3 "Generated plurals" ("1 ten", never "1 tens").
- **Rewrite:** use `hundredsW` / `tensW` from `logic.ts` (as Practice `splitStep` does) and ☐ (E1-02): "12 tens = 1 hundred and ☐ tens"; draw only products of 10 or more (see Out of my lane).

**E1-21 · Minor · "Times, not plus." / "times fact" never taught**
- **Where:** "Times, not plus." `MultiplyingByMultiplesOfTen.tsx:63`, `:102`, `:134`, `:298`; "times fact(s)" Key Idea `:450` "Use the times fact to find how many tens.", Check Q3 nudge `:133`, Look `:33` "Find the times fact.", button `:248`; Watch title `:222` "5 × 60: the fact ends in 0".
- **Why:** "groups of", "×", "times" and "times fact" are taught in MG7, after this lab (vocabulary.md; decision 2 still open). The Watch teaches "6 × 70 means 6 groups of 70" but never says what a times fact is, and with E1-01 the student may never hear "times".
- **Rewrite:** add one Watch line on the first fact: "6 × 7 = 42 is a times fact. 6 groups of 7 is 42." Wrong-answer reason: "4 groups of 8 tens. Not 4 + 8." Watch title: "5 × 60: the times fact ends in 0".

**E1-22 · Minor · "Two zeros." (a fragment that needs the picture)**
- **Where:** `MultiplyingByMultiplesOfTen.tsx:118` (Check Q2 show-it), `:340` (Practice Show me), `diagrams/groups.tsx:94` (Watch 5 × 60), Look `:32`.
- **Rewrite:** "5 × 6 = 30 already ends in 0. 30 tens = 300. 300 has two zeros."

**E1-23 · Minor · Practice split hint repeats itself**
- **Where:** `MultiplyingByMultiplesOfTen.tsx:310`. Real output when there is 1 hundred: "10 tens make 1 hundred. 10 tens make 1 hundred."
- **Rewrite:** when `H === 1`, say only "10 tens make 1 hundred."

### Polish

- **E1-24 · Polish:** `diagrams/groups.tsx:180` "Times facts. The shaded facts are the hard ones." → "Times facts. The gray ones are harder." (*shaded* is a new word; "hard ones" can discourage).
- **E1-25 · Polish:** `roundPractice.tsx:166` "Changing to 0 only works before the middle." → "Jay's way only works before the middle."
- **E1-26 · Polish:** `AddingAndSubtractingWithin1000.tsx:515` "Then write the tens and the ones that are left." In an *add* problem, *left* is a take-away word (traps §1). → "Then write the tens and the ones."
- **E1-27 · Polish:** lab title "Place Value and Fluency to 1000" (shell `:98`, `:436`): *fluency* is not a grade-3 word. If titles are open for change: "Round, Add and Multiply to 1000".

### Vocabulary list

- **E1-28 · Minor:** `_planning/Grade-3/PlaceValueAndFluencyTo1000Lab/vocabulary.md` is missing words the lab uses: *share / equal groups / in each group* (Unit 4 Watch `groups.tsx:167`, Check `:172`, Practice `:400`), *ones digit / tens and ones digits* (Jay, `roundPractice.tsx:158`), *Times, not plus*, *two zeros*, *same distance* source (Watch 85 decide frame). Fix the "in all … known from MG4" note: the MG5 Even/Odd list is where *in all* is taught for this strand.

## 4. What's working well

- **No sentence over 15 words** in 381 strings; median longest sentence 4–5 words. Read-alone text mostly meets the grade-2 limit too.
- **The approved words hold everywhere:** "make a new ten / hundred", "break a ten / a hundred", "Not enough ones?"; no carry, borrow, regroup, multiple, landmark or algorithm in any student text.
- Place words agree in number almost everywhere (`hundredsW` / `tensW` / `onesW`, "There is only 1 one" in captions).
- One-question-at-a-time Checks with short prompts; Yes/No and three-way picks are plain ("Before the middle / In the middle / Past the middle").
- Hand-written `speak` lines where symbols need help ("4 times what number equals 280?").
- Counting starts at the known number ("Start at 13. Take away 7.", "Make a ten: 9 + 1 = 10. Then 6 more.").

## 5. Out of my lane (one line each)

- The Unit 4 Test split question can draw fewer than 10 tens ("8 tens = ? hundreds…", answer 0), a kind Practice never asks (`splitStep` runs only when the product is 10 or more).
- Watch 5 × 60 and Check Q2 6 × 50 have the same answer (300): "Watch numbers are never Check numbers" holds for the factors but not the product.
- Unit 4 still needs Mr. Lee's call on placement (decision 2): times facts are stated, not taught, before MG7.
- Unit Tests show a hint button text ("Find the two tens. Find the middle.") — check it against the "little or no scaffolding on Tests" rule.

## 6. Guideline gaps (Rule ideas)

- **E1-R1 · Rule idea (all grades; source: MG6 Place Value & Fluency, Unit 4):** add to `checklist.md` §3 "How it sounds": "Run `speakableText()` on a × and a ÷ sentence. A sign the tokenizer treats as a letter is passed to the device raw (found 2026-12-05: × and ÷ sit inside `À-ɏ`)." Proposed for `checklist.md`, scope all grades.
- **E1-R2 · Rule idea (all grades; source: this lab, Units 3–4):** add to `math-language-traps.md` §8: "A bare `?` with a word after it ('= ? tens') is spoken 'question mark'. Use ☐ for a blank inside a sentence; a `?` only at the end ('= ?')." Proposed scope: all grades.
- **E1-R3 · Rule idea (grades 2–4, place-value strands; source: this lab Units 1–2):** add to `grade-3.md` "Watch for": "'A ten' is one stick (10). Call 640 'a tens number', never 'a ten'." Ask Mr. Lee whether it should also go in `grade-2.md`.

## 7. What I could not check

- How iOS / iPad voices actually say a raw "×" (E1-01) — they may say "times", "multiplied by" or "multiplication sign".
- Screenshots (none taken; no finding depended on layout).
- Real students, real touch timing.
