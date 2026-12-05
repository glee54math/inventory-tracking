# MG6 Place Value and Fluency to 1000: round 2, English check

- **Lab:** MG6 Place Value and Fluency to 1000 (`MG6/PlaceValueAndFluencyTo1000Lab/` + shell `MG6/MG6_PlaceValueAndFluencyTo1000Lab.tsx`)
- **Round:** 2 (re-review) · **Date:** 2026-12-05 · **Checker:** math-lab-english-checker (run by a general-purpose agent following the agent file)
- **Grade assessed:** 3 (`grade-3.md`, 15 words a sentence). **Read-alone text** held to grade 2 (`grade-2.md`, 12 words).
- **Inputs:** `round-1-merged.md` (lead calls approved: "a tens number", "closer" only, Unit 3 title kept), `round-1-english.md`, `round-1-fixes.md`, `decisions-2026-12-05.md`, the plan and `vocabulary.md`.
- **Method:** `node scripts/english-check.cjs --grade 3 <shell> <lab> --all` (394 strings, 20 flags, all the same by-design kinds as round 1, **0 sentences over 15 words**). Every unit, Test and diagram file read again. A scratch harness (scratchpad `r2e/gen.tsx`) ran every Practice bucket and every Test generator 80 times, tried each step's wrong-answer reasons at likely slips (answer × 10, × 100, ÷ 10, ± 10, ± 100), printed every Watch frame caption, and passed every line through the real `speakableText()`. A second script (`r2e/freq.ts`) measured how often each new problem appears. No screenshots (every finding is text or voice).
- **No lab file was edited.**

## 0. Status of round 1's English fixes

| ID | Was | Status | Note |
|---|---|---|---|
| E1-01 | × not spoken "times" | **Fixed** (lead, shared) | "6 times 70 means 6 groups of 70." 0 raw × in any spoken line. |
| E1-02 | "= ? tens" read "question mark" | **Fixed** | ☐ is read "blank" ("Tens: 2 plus 5 plus 1 equals blank tens"). 0 "question mark" in any spoken line. |
| E1-03 | 16 miss lines said the answer | **Fixed** | All 16 now say how to find it. (Two hints still say the answer: see E2-31, E2-32.) |
| E1-04 | "There are 1 ten", "only 0 tens" | **Fixed** | Helpers in `logic.ts:25-37`. One new slip: E2-35. |
| E1-05 | "675 is closer to 680" | **Fixed** | "675 is in the middle. In the middle, we round up. 675 rounds to 680." |
| E1-06 | "a ten" for 640 | **Fixed** | "640 is a tens number." (lead call). See Polish E2-39 for "a hundred". |
| E1-07 | closer / closest | **Fixed** | 0 "closest". |
| E1-08 | Key Ideas | **Fixed** | |
| E1-09 | Test prompt starts with "it" | **Fixed** | |
| E1-10 | two "to"s | **Fixed** | |
| E1-11 | "Right! Jay is not right." | **Fixed** | |
| E1-12 | "11 ones make a new ten and 1 one" | **Fixed** | Same pattern left one step later: E2-37. |
| E1-13 | Ana with no story | **Fixed** | |
| E1-14 | zero cases | **Fixed, but caused a new problem** | "9 + 0 = 9. Adding 0 keeps the same number." states the answer (E2-31); "1 ten stay." (E2-35). |
| E1-15 | "Smaller from bigger…? No." | **Fixed, but caused a new problem** | The new line always says "Not enough ones? Break a ten first.", wrong for problems where the ones are enough (E2-30). |
| E1-16 | Test break question | **Fixed** | |
| E1-17 | "Type all the tens: more than 10." | **Fixed** | |
| E1-18 | Unit 3 title | **Kept (lead call)** | Open item for Mr. Lee; not re-reported. |
| E1-19 | Look line gave the Check answer | **Fixed** | Q2 is now 8 × 50; Look line says no answer. |
| E1-20 | "1 hundreds", "1 tens", below 10 tens | **Fixed** | One related rule still broken: E2-29. |
| E1-21 | "times fact" never taught | **Fixed, but caused a new problem** | Taught in the Watch, but spoken it is "6 times 7 equals 42 is a times fact." (E2-34). |
| E1-22 | "Two zeros." fragment | **Fixed, but caused a new problem** | Same equation-as-subject problem: "5 times 6 equals 30 already ends in 0." (E2-34). |
| E1-23 | split hint repeats | **Fixed** | |
| E1-24 | "shaded … hard ones" | **Fixed** | |
| E1-25 | "Changing to 0 only works…" | **Fixed** | |
| E1-26 | "left" in an add hint | **Fixed** | Same word is back in an add explain line: Polish E2-42. |
| E1-27 | lab title "Fluency" | **Not fixed (needs Mr. Lee)** | Not re-reported. |
| E1-28 | vocabulary list | **Fixed** | `vocabulary.md` matches the lab. |

**Totals:** 22 Fixed · 4 Fixed, but caused a new problem (E1-14, E1-15, E1-21, E1-22; all Minor) · 0 Not fixed · 2 kept or deferred by lead call (E1-18, E1-27).

## 1. Verdict

**Ready on the English side: 0 Blockers, 0 Majors.** Every round-1 Major is fixed: the voice now says "times" and "blank", no wrong-answer line says the answer, the generated counts agree ("There is 1 ten", "No tens left"), and the middle-number line no longer says "closer". The new Unit 3 "Take away and check" tab and the Ana check read cleanly. What's left is 10 Minors, mostly generated lines that are wrong for some draws: a fixed "Not enough ones?" line on problems where the tens are short, "☐ hundreds" when the answer is 1, two hints that state the answer, and an equation used as the subject of a sentence in the voice.

## 2. Scorecard

| Part | Length (% over 15) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | OK ("Fluency", deferred) | — | Strong | Strong |
| Unit 1 Rounding to the Nearest Ten | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 2 Rounding to the Nearest Hundred | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 3 Adding and Subtracting Within 1000 | Strong (0%) | OK ("1 ten stay", "☐ tens" = 1) | Strong | OK (Watch check has no conclusion) | Strong | Strong |
| Unit 4 Multiplying by Tens | Strong (0%) | OK ("☐ hundreds" = 1) | OK ("3 times" in a show-it) | — | OK ("6 times 7 equals 42 is a times fact") | Strong |
| Unit Tests | Strong (0%) | OK (U4 split "☐ hundreds" = 1) | Strong | Strong | Strong | Strong |
| Module Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |

## 3. Findings (new this round; IDs continue after E1-28)

### Unit 3: Adding and Subtracting Within 1000

**E2-30 · Minor · "Not enough ones? Break a ten first." on problems where the ones are enough** (E1-15 rewrite)
- **Where:** `units/AddingAndSubtractingWithin1000.tsx:630` (Practice Take away, last step) and `:692` (Practice Is Ana right?, step 1). Shown when the student types the "smaller digit from the bigger one" number.
- **Click path:** Unit 3 → Practice → Take away (or Is Ana right?) → last step → type the flip, e.g. 501 − 51 → 550.
- **Text:** "Do not take the smaller digit from the bigger one. Not enough ones? Break a ten first."
- **Problem:** in a quarter of the draws where this line can show (the "break a hundred" kind: 501 − 51, 524 − 251), the ones are enough and the **tens** are short. The line points the student at the wrong place. (Measured: 25% of flip cases in Take away; 25% of Ana draws.)
- **Breaks:** checklist §3 "Text vs. picture" (a line must be true at the values used).
- **Rewrite:** pick the place that is short:
  - ones short (`p.breakTen`): "Do not take the smaller digit from the bigger one. Not enough ones? Break a ten first."
  - tens short only: "Do not take the smaller digit from the bigger one. Not enough tens? Break a hundred first."
  - (In `anaProblem` use `takePlan(d.a, d.b)` the same way.)

**E2-31 · Minor · A zero hint states the answer** (E1-14 rewrite)
- **Where:** `units/AddingAndSubtractingWithin1000.tsx:467` (`onesHint`, used for the ones step and the tens step of every Add problem).
- **Click path:** Unit 3 → Practice → Add → a problem with a 0 digit (e.g. 115 + 81 → tens "1 + 8"; 260 + 9 → ones "0 + 9") → Hint.
- **Text:** step "Ones: 0 + 9 = ?" → hint "9 + 0 = 9. Adding 0 keeps the same number." (also "2 + 0 = 2. … Then add the new ten.")
- **Problem:** the hint is the answer, on the first tap. About 30% of Add problems have a 0 in the ones or tens.
- **Breaks:** memory "Self-learning hints" (point strongly, don't give it away at once); checklist §3 "Giveaways".
- **Rewrite:** "Adding 0 keeps the same number." (and, for the tens with a new ten: "Adding 0 keeps the same number. Then add the new ten.")

**E2-35 · Minor · "1 ten stay." and "No tens to take away. That is enough."**
- **Where:** `units/AddingAndSubtractingWithin1000.tsx:614` (tens step Show me) and `:605` (break-a-hundred step Show me).
- **Click path:** Unit 3 → Practice → Take away → a problem whose second number has 0 tens (e.g. 817 − 801) → Show me on the tens step.
- **Text:** "No tens to take away. 1 ten stay." (`${tensW(n)} stay.` has no singular verb.) / "No tens to take away. That is enough." (there are no tens and none to take: "enough" makes no sense.) Each about 0.6% of break draws; the first also in "No regroup".
- **Breaks:** checklist §3 "Generated plurals" (a count needs a singular form, verb too).
- **Rewrite:** "No tens to take away. 1 ten stays." / "No tens to take away. 6 tens stay." and "No tens to take away. You do not need to break."

**E2-36 · Minor · The Watch check never says what the check shows, and "the start" is new**
- **Where:** Watch tab "Take away and check: 524 − 251", last frame (`diagrams/blocks.tsx:406` `endLead`, shown in the `addFrames` end frame); Check Q3 steps 2–3 (`AddingAndSubtractingWithin1000.tsx:211`, `:215`); Practice "Is Ana right?" step 3 (`:710-711`).
- **Click path:** Unit 3 → Explore → Watch → "Take away and check" → last frame; then Check Q3.
- **Text:** Watch ends "Add back the part you took away. So 273 + 251 = 524." Check Q3 then asks "Adding back gives 810. The start was 702. Is Ana right?" and the nudge says "Adding back must give the start number again."
- **Problem:** the Watch stops at the sum. It never says the words the Check then uses ("we are back at the start number, so it is right"), so "Adding back gives…", "the start" and "must give the start number again" are first heard in the Check. "The start was 702" uses *start* as a noun for a number.
- **Breaks:** checklist §5 (new math idea and new English on the same screen); english-learners.md (one phrase per idea, taught before it is asked).
- **Rewrite:** Watch last frame: "So 273 + 251 = 524. That is the start number again. So 273 is right." Check / Practice: "Adding back gives 810. Ana started with 702. Is Ana right?"; nudge "Adding back must give 702 again. Did it?" (already the Practice form).

**E2-37 · Minor · "16 tens make a new hundred and 6 tens." (same form as E1-12)**
- **Where:** `units/AddingAndSubtractingWithin1000.tsx:109` (Check Q1, step 3 nudge).
- **Text:** "16 tens make a new hundred and 6 tens. 4 + 1 + 1 hundreds."
- **Problem:** "make" reads as all 16 tens becoming the hundred (why MG5 Extending E2-13 and this lab's E1-12 changed "make" to "is"). "4 + 1 + 1 hundreds" is a bare list.
- **Rewrite:** "16 tens is 1 hundred and 6 tens. Hundreds: 4 + 1 + 1."

### Unit 4: Multiplying by Tens

**E2-29 · Minor · "☐ hundreds" / "☐ tens" when the answer is 1** (Units 3–4 Practice, Unit 4 Test)
- **Where:** `units/MultiplyingByMultiplesOfTen.tsx:312` (Practice split step); `units/MultiplyingByMultiplesOfTenTest.tsx:58` (Test split question); `units/AddingAndSubtractingWithin1000.tsx:497` (Practice tens step, "= ☐ tens").
- **Click path:** Unit 4 → Practice → Multiply by tens → e.g. 6 × 30 → step 2.
- **Text:** "18 tens = ☐ hundreds and 8 tens" (answer 1); "21 tens = 2 hundreds and ☐ tens" (answer 1); "Tens: 1 + 0 = ☐ tens" (answer 1).
- **How often:** 13% of Unit 4 split steps; same share on the Test split question; about 1% of Unit 3 Add problems.
- **Breaks:** checklist §3 "Generated plurals": "Grammar wins over hiding a hint (user decision 2026-11-18): '☐ ten' when the answer is 1."
- **Rewrite:** use the answer's form after the blank: `${f} tens = ☐ ${H === 1 ? "hundred" : "hundreds"} and ${tensW(T)}`; `… and ☐ ${T === 1 ? "ten" : "tens"}`; Unit 3: `= ☐ ${p.tensSum === 1 ? "ten" : "tens"}`.

**E2-32 · Minor · Missing-number hint states the answer when there are fewer than 10 tens**
- **Where:** `units/MultiplyingByMultiplesOfTen.tsx:390` (Practice Missing number, step 1 hint).
- **Click path:** Unit 4 → Practice → Missing number → e.g. 2 × ☐ = 60 → Hint.
- **Text:** step "How many tens make 60?" → hint "1 hundred is 10 tens. 60 has 6 tens." (answer 6). 16% of draws (totals 40–90). For bigger totals the hint is fine ("240 has 2 hundreds and 4 tens.").
- **Breaks:** memory "Self-learning hints"; checklist §3 "Giveaways".
- **Rewrite:** when the total is under 100: "Count by tens to 60. How many tens did you count?"

**E2-33 · Minor · "10 tens make 1 hundred, 3 times." in the multiplication unit**
- **Where:** `units/MultiplyingByMultiplesOfTen.tsx:76` (Check Q1 step 2, show-it after a miss).
- **Text:** "Watch: 10 tens make 1 hundred, 3 times. 2 tens are left."
- **Problem:** the unit just taught "times" as ×. Here "3 times" means "on 3 occasions".
- **Breaks:** grade-3.md "Watch for: 'Times' also means occasions. That sentence in a multiplication lab is a trap."
- **Rewrite:** "Watch: 30 tens make 3 hundreds. 2 tens are left."

**E2-34 · Minor · An equation as the subject of a sentence, in the voice** (E1-21 / E1-22 rewrites)
- **Where:** Watch 6 × 70 fact step `diagrams/groups.tsx:78`; Watch 5 × 60 zero step `diagrams/groups.tsx:97`; Check Q2 show-it `units/MultiplyingByMultiplesOfTen.tsx:116`; Practice zero-fact Show me `:333`.
- **Spoken:** "6 groups of 7 tens. 6 times 7 equals 42 is a times fact. That is 42 tens." / "5 times 6 equals 30 already ends in 0. 30 tens equals 300. 300 has two zeros."
- **Problem:** heard aloud, "equals 42 is" and "equals 30 already ends" run two verbs together; a listener loses which part is the subject. Every student hears the first one (first Watch example).
- **Breaks:** grade-3.md "What they understand by ear" (short sentences, one idea each); traps §8 (how it sounds).
- **Rewrite:** split the sentence: "6 × 7 = 42. That is a times fact. So 42 tens." and "5 × 6 = 30. 30 already ends in 0. 30 tens = 300. 300 has two zeros."

### All units (shared engine; the lead's call)

**E2-38 · Minor · Wrong-choice message "Reread each choice and test it against the picture."**
- **Where:** `shared/engine/StepProblem.tsx:235`; every Practice Yes/No and three-way pick in this lab (hundreds digit, Jay, new ten / hundred, break, Ana, Before / In / Past the middle).
- **Problem:** "test it against" is an idiom a grade-2/3 reader and English learners won't know; "each choice" is odd for Yes / No; and on a words-first draw there is no picture yet when it shows (the fixer saw this, round-1-fixes §6).
- **Breaks:** english-learners.md (no idioms); checklist §3 "Text vs. picture".
- **Rewrite (shared, all grade 2+ labs):** "Not that one. Look at the picture again." (ChoiceStep has no `diagnose`, so the lab can't override it.) Route through `MG6_COORDINATION.md`.

### Polish

- **E2-39:** `RoundingToNearestHundred.tsx:76` "Round to a hundred: 600 or 700." uses "a hundred" for a hundreds number (the same trap the lead fixed for "a ten"), and names both choices. → "Round to the nearest hundred. Which hundred is closer?"
- **E2-40:** `AddingAndSubtractingWithin1000.tsx:632` "You broke a hundred. There is 1 less hundred now." → "You broke a hundred. Now there is one hundred fewer." or simpler "You broke a hundred. Take 1 from the hundreds."
- **E2-41:** `AddingAndSubtractingWithin1000.tsx:501` "Put the tens together. No tens." and `:614` "No tens to take away. There are no tens." → "There are no tens." / "No tens to take away. No tens are left."
- **E2-42:** `AddingAndSubtractingWithin1000.tsx:488`, `:512` Add explain "Yes. 10 ones make a new ten. 5 ones left." (*left* is a take-away word, traps §1; E1-26 removed it from the add hint) → "Yes. 15 ones is 1 ten and 5 ones." (use `oneMore`).
- **E2-43:** `diagrams/roundLine.tsx:240` "The hundreds digit did not change: 3 and 3." → "The hundreds digit did not change. It is 3 in both." (matches the Practice Show me).
- **E2-44:** `units/MultiplyingByMultiplesOfTen.tsx:300` "6 groups of 7. Not 6 + 7." (byTen: "2 groups of 1. Not 2 + 1.") → "6 groups of 7 tens. Not 6 + 7." (as Check Q1 says).
- **E2-45:** `RoundingToNearestTen.tsx:88` "Is 75 closer to 70 or to 80?" when the answer is "Same distance" (a question whose wording leaves out the right answer; checklist "Loaded questions") → "Which is closer to 75: 70 or 80? Or are they the same distance?"

## 4. What's working well

- **Voice:** 0 "question mark" and 0 raw × in every generated and Watch line ("4 times what number equals 280?", "Tens: 2 plus 5 plus 1 equals blank tens").
- **No sentence over 15 words** in 394 strings; median longest sentence 4–5 words.
- The new "Take away and check" tab reads in short, ordered steps ("Take away 5 tens. There are only 2 tens. Not enough. Break a hundred.").
- Ana now has a story everywhere ("Ana did 702 − 156. She wrote 654."), and her mistake is named the same way in Check, Practice and Test.
- Zero and one cases read naturally almost everywhere: "There is 1 ten.", "No tens left.", "10 ones is 1 ten.", "6 tens and 7 ones. 67."
- "make a new ten / break a hundred" held throughout; no carry, borrow, regroup or multiple.

## 5. Out of my lane (one line each)

- Middle numbers: "Where is 525? The middle is 525." with hint "Is 525 the same as 525?" makes the step a giveaway (kept by lead call C1-03; noting only).
- "Is Ana right?" step 3 prints both numbers to compare ("Adding back gives 810. The start was 702."), so the Yes/No only checks whether two printed numbers match.
- Unit 4 placement (times facts before MG7) is still Mr. Lee's call (decision 2).

## 6. Guideline gaps (rule ideas)

- **E2-R1 (all grades; source: MG6 Place Value, Units 3–4):** add to `checklist.md` §3 "Giveaways": "A hint that restates an easy fact is a giveaway when the fact is the step ('9 + 0 = 9' for 'Ones: 0 + 9'; '60 has 6 tens' for 'How many tens make 60?'). Run each hint at the smallest values."
- **E2-R2 (all grades; source: this lab, Unit 4 Watch):** add to `math-language-traps.md` §8: "Don't make an equation the subject of a sentence ('6 × 7 = 42 is a times fact'). Spoken, it runs two verbs together. Write the equation, then a new sentence: '6 × 7 = 42. That is a times fact.'"
- **E2-R3 (all grades; source: this lab, Unit 3):** add to `checklist.md` §3 "Text vs. picture": "A fixed wrong-answer reason inside a generator must be true for every bucket it can show in. Name the place that is short, not always the ones."

## 7. What I could not check

- Real iPad voices (only `speakableText()` output was checked).
- Timing of captions against the animation; real students.
