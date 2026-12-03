# MG5 Place Value to 1000: Round 2 English check (2026-12-03)

- **Lab:** MG5 Place Value to 1000 (`MG5/MG5_PlaceValueTo1000Lab.tsx` + `MG5/PlaceValueTo1000Lab/`)
- **Round:** 2 (re-review of the round-1 fixes, plus a skim of the whole lab)
- **Grade assessed:** 2 (`grade-2.md`). Read-alone text held to the **grade-1** limits, because the audience includes students who are behind and English learners. Read-aloud is on.
- **Inputs:** `round-1-english.md`, `round-1-merged.md` ([away] rows treated as approved), `round-1-fixes.md`, the new `_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md`.
- **Script:** `node scripts/english-check.cjs --grade 2 … --all`: 286 strings, 0% over the 12-word limit in tasks and feedback. 4 flags, none real: the home block is joined into one 14-word "sentence", 2 "fixed preposition" flags on "in the tens place", and 1 CSS string.
- **Voice:** checked in code (`mathSpeech.ts`, `reading.ts`, `KCheck.tsx`). `data-tts-say` is read in place of the element's text, so `SayDigits`, `BySkip`, the picker wrapper, `WordsColored` and "this sign" all work as intended. Parentheses are silent (`mathSpeech.ts` sends "(" and ")" as empty tokens). KCheck **auto-reads each step's praise**, and an answered step's praise **stays on screen** above the next step (`KCheck.tsx:515–525`, `:474`).
- Paths are relative to `src/pages/math-levels/MG5/PlaceValueTo1000Lab/` unless they say otherwise.

## 0. Status of last round's English fixes

| ID | Sev | Status | Note |
|---|---|---|---|
| E1-01 | Major | **Fixed** (local) | Every count-by word is spoken as a word: `BySkip`, the picker wrapper ("Count by ones, twos, fives, tens or hundreds."), shell `GOAL_SAY`, the Test span, "two nines". The tab labels are now words. The shared mathSpeech map is still on the "move to shared later" list. |
| E1-02 | Major | **Fixed** | `WordsColored` is wrapped in `data-tts-say={numberWords(n)}` (`MovingPictures.tsx:366–368`). "forty-two" is read in one piece. |
| E1-03 | Minor | **Not fixed** (deferred by the merged list to shared `KCheck`) | Check choices are still not read with the question. This matters most in U3 Check Q3 ("seven hundred six / seven hundred sixty") and U4 Check Q4 step 3 ("greater than / less than"): a weak reader has to read these alone. |
| E1-04 | Major | **Fixed** | Build 342 ends "The 3 is worth 300." / "The 4 is worth 40.", and the Check's Look here points there. Now you try adds the worth line. One new problem when digits repeat (E2-33). |
| E1-05 | Major | **Fixed** | "made the hundred / the hundreds" everywhere. The singular and plural are right at H = 1 and 2. |
| E1-06 | Major | **Fixed** | Every Test string uses `hundredsW/tensW/onesW` + `isAre` ("1 hundred, 0 tens and 1 one"). "N hundreds, N tens and N ones is 342" keeps *is*: a list read as one amount is fine English. No change. |
| E1-07 | Minor | **Fixed** | "1 ten is 10." / "1 hundred is 100." |
| E1-08 | Major | **Fixed, but caused a small new problem** | The voice says "Which words say 7, 0, 6?" in all 7 places. In zero items, the spoken "zero" now sounds like the trap choice (E2-29, Polish, no change needed now). |
| E1-09 | Major | **Fixed** as written | The sign is silent in the U4 Test "Read it" prompt and the Check Q4 picture. **But** in the same Check, the step before it still speaks the answer (E2-27, Major). I missed that in round 1. |
| E1-10 | Minor | **Fixed** | L = 0: "10 tens make 1 hundred. 20 tens make 2 hundreds." |
| E1-11 | Minor | **Fixed** | All four echo questions now start with the question word. |
| E1-12 | Minor | **Fixed** | "This count starts at 23, not 0. Add 5 to 33." |
| E1-13 | Minor | **Fixed** | "Good! Sam made a mistake. After 199 comes 200." (U2 and U4) |
| E1-14 | Minor | **Fixed** | "{name} should count 198, 199, 200. Not 1100." |
| E1-15 | Minor | **Fixed** | Explore by 100s: "One more big square."; Practice at 1000: "10 hundreds make 1000." |
| E1-16 | Polish | **Fixed** | Goal lists 2s and is spoken as words. |
| E1-17 | Polish | **Fixed** | "Counting and Skip-Counting". |
| E1-18 | Minor | **Fixed** | "Write the hundreds part, then the ones part. No tens, so no tens part." |
| E1-19 | Polish | **Fixed** | "Yes! 0 tens. The 0 shows there are no tens." |
| E1-20 | Minor | **Fixed** | Goal "Which number is greater? Show it with a sign." The Show me no longer says the comparison twice. |
| E1-21 | Minor | **Fixed** as agreed | "Greater means bigger." is in the Signs tab and the Key Idea. It comes after the first use of *greater* (E2-35, Polish). |
| E1-22 | Minor | **Fixed** | "389 has an 8 and a 9, but only 3 hundreds." / "The nines are tens and ones." |
| E1-23 | Major | **Fixed** | "215 has 3 digits: 2, 1 and 5. Each digit has a place." (colored, follows the steppers) and in the Key Idea. The U3 Test hint is "What are the tens worth?". |
| E1-24 | Minor | **Fixed** | "Then tap a sign to put between them." |
| E1-25 | Polish | **Fixed** | *are* with a plural, *is* with 1, every time. |
| E1-26 | Polish | **Fixed** | `vocabulary.md` written in MG1's format. It is accurate except for the E2-31 wording, if that changes. |

**Totals: 24 Fixed · 1 Fixed but caused a new problem (E1-08) · 1 Not fixed (E1-03, deferred to shared by the merged list).**

## 1. Verdict

**Not ready yet, but close. 2 Majors, both one-line fixes.** Every round-1 Major is fixed, and the new text (the place frames, the worth and digit lines, "Greater means bigger.", "We call this expanded form.", the silent signs, the digit-by-digit voice) reads well and is spoken correctly. The two Majors:
- In the U4 Check, the voice says "421 is greater than 412." just before it asks the student to read that sign.
- In "Is the count right?" by 10s, the prompt "What comes after 200?" has two right answers in plain English (201 and 210).

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Hundreds, Tens, Ones | Strong (0%) | OK (E2-30, E2-34) | Strong (*digit*, *worth* now taught) | n/a | OK (E2-33) | OK (Now you try has 5 lines) |
| Unit 2 Counting | Strong (0%) | Weak (E2-28) | Strong | Strong | Strong | Strong |
| Unit 3 Three ways | Strong (0%) | Strong | Strong (E2-37) | n/a | OK (E1-03 deferred, E2-29) | Strong |
| Unit 4 Comparing | Strong (0%) | OK (E2-32) | OK (E2-35, E2-36) | Strong | Weak (E2-27, E2-31) | OK |
| Module Test | Strong (0%) | Strong | Strong | n/a | Strong | Strong |

## 3. New findings

Counts: **Blocker 0 · Major 2 · Minor 5 · Polish 4** (E2-27 to E2-37).

---

### Unit 4: Comparing Three-Digit Numbers

**E2-27 · Major · The step before "Read it" speaks the answer (U4 Check Q4)**
- **Where:** `units/ComparingNumbers.tsx:255–256`, Check Q4 step 2 (the sign for 421 ☐ 412):
  - praise "Yes! 421 > 412." is auto-read as "Yes! 421 is greater than 412."
  - showText "2 tens. 1 ten. 421 is greater than 412."
- **Why:** an answered step's praise stays on screen and is spoken (`KCheck.tsx:474, :515–525`). Step 3 then asks "Read it: 421 is ___ 412." with "greater than / less than". The student has just heard the answer. E1-09 made the sign silent in the step 3 picture, but this line says it anyway.
- **Breaks:** checklist §3 Giveaways ("A finished step's explain line stays on screen, so it must not state the next step's answer", from MG2 U5).
- **Rewrite:**
  - praise: "Yes! The open side faces 421."
  - showText: "2 tens. 1 ten. 421 has more tens. The open side faces 421."
  - Step 3's own praise and showText ("421 is greater than 412.") stay as they are, because nothing comes after them.

**E2-31 · Minor · "(hundreds)" in brackets is heard as "big squares hundreds"**
- **Where:**
  - Check Q2 "299 has two nines. How many big squares (hundreds) are next to 299?" (`:139`) and "How many big squares (hundreds) are next to 301?" (`:152`)
  - Check Q3 "How many sticks (tens) are next to 456?" (`:185`) and the same for 465 (`:198`)
  - Practice `placeCountStep` (`:453`), used in diffHundreds/Tens/Ones and the claim problem
- **Why:** the voice drops brackets without a pause, so it says "How many big squares hundreds are next to 299". A bracket aside is also extra text for a grade-2 reader. Q2's prompt is 3 sentences plus the aside.
- **Breaks:** traps §8 (what the voice says); grade-2.md Limits (2nd: a couple of short sentences before acting); script flag `paren-aside`.
- **Rewrite:** two short sentences, the place word as its own question:
  - Q2: "Mia says 299 is greater than 301. Count the big squares next to 299. How many hundreds?" (The "two nines" trap stays in the show-it and Explore.)
  - Q2 step 2: "Count the big squares next to 301. How many hundreds?"
  - Q3: "Compare 456 and 465. The hundreds are the same. Count the sticks next to 456. How many tens?"
  - `placeCountStep`: `${sameNote ?? ""} Count the ${piece} next to ${n}. How many ${word}?`
  - The hint "Count the sticks next to 456." is then repeated in the prompt. Change the hint to "A stick is 1 ten. Count the sticks." (pattern from Unit 1). Update the vocabulary row.

**E2-32 · Minor · Practice "Is it right?": the Yes/No explain gives the sign step's answer**
- **Where:** `claimProblem` Yes/No explain (`:614`): "No. 398 is less than 412." The very next step is "398 ☐ 412", with buttons spoken "is greater than / is equal to / is less than".
- **Breaks:** checklist §3 Giveaways (a finished step's explain line).
- **Rewrite:** `right ? \`Yes. ${name} is right.\` : \`No. ${name} made a mistake.\``. The sign step's own explain ("Look at the hundreds first. 398 is less than 412.") still says the comparison afterward.

**E2-35 · Polish · "Greater means bigger." comes after *greater* is first used**
- **Where:** tab 1 (512 and 498) says "512 is greater than 498." (`units/ComparingNumbers.tsx:302`, `compareFrames` end). The bridge line is in tab 3, the Signs tab (`diagrams/MovingPictures.tsx:539`).
- **Rewrite:** add it to tab 1's last line: "… 512 is greater than 498. Greater means bigger. 498 has two nines. It is still less." Or give the `compareFrames` sign frame the caption "512 is greater than 498. Greater means bigger." when `a`/`b` is 512/498.

**E2-36 · Polish · "is equal to" and "equals" both name =**
- **Where:**
  - The Check/Practice/Explore sign buttons and the compare ending say "is equal to" (`ComparingNumbers.tsx:43, :47`; `MovingPictures.tsx:490`).
  - The Test's "=" button goes through mathSpeech and says "equals" (`ComparingNumbersTest.tsx:156`). So does every "506 = 500 + 6" line.
  - The MG1 list teaches "equals".
- **Breaks:** english-learners.md (one word per idea).
- **Rewrite:** keep "is equal to" as the sign's name (it matches "is greater than"). Give the Test choices the same spoken label, or accept the difference and note it in `vocabulary.md`.

---

### Unit 2: Counting and Skip-Counting to 1000

**E2-28 · Major · "What comes after 200?" has two right answers in a by-10s count**
- **Where:**
  - **New (C1-02):** Practice "Is the count right?" step 2 `prompt: \`What comes after ${seq[2]}?\`` (`units/CountingAndSkipCounting.tsx:458`). When `step` is 10 (half the problems), the story is "Ben counts by 10s: 180, 190, 200." and the answer is 210.
  - **Missed in round 1:** `nextStep` first prompt `What comes after ${prev}?` (`:348`) in every by-2s/5s/10s/100s Practice count (answer prev + step).
- **Why:** in plain English "What comes after 200?" means 201. A student who knows the math can answer 201 truthfully, gets "Count on 10, not 1." and loses the no-help star. The count-by word is in the story, two lines up, not in the question.
- **Breaks:** checklist Blocker/Major definition (the wording lets a correct-math student be marked wrong); traps §1 (an everyday phrase with a fixed meaning).
- **Rewrite:** put the count-by word in the question whenever step > 1:
  - `:458`: `<>Count by <BySkip n={step} />. What comes after {seq[2]}?</>` (by 1s keeps "What comes after 200?")
  - `:348`: `k === 2 ? (step === 1 ? <>What comes after {prev}?</> : <>Count by <BySkip n={step} />. What comes after {prev}?</>) : <>Then what comes next?</>`
  - The hint "Count on 10 from 200." can stay.

---

### Unit 1: Hundreds, Tens, and Ones

**E2-30 · Minor · Place frame "☐ tens" when the answer is 1**
- **Where:** `logic.ts:37–39` (`placeFrame`), used in the U1 Test `tensInQuestion`. t can be 1, which gives "571 = 5 hundreds, ☐ tens and 1 one." with the answer 1.
- **Breaks:** checklist §3 Generated plurals ("Grammar wins over hiding a hint … '☐ ten' when the answer is 1", user decision 2026-11-18).
- **Rewrite:** `const T = blank === "t" ? \`☐ ${t === 1 ? "ten" : "tens"}\` : tensW(t);` The same applies to the hundreds and ones blanks. (The ones blank is only ever 0 today, and the hundreds blank isn't used.)

**E2-33 · Minor · Now you try: repeated digits sound like a contradiction**
- **Where:** `units/HundredsTensOnes.tsx:346–363`. The steppers allow any digits. At 331 the voice says "331 has 3 digits: 3, 3 and 1. … The 3 is worth 300. The 3 is worth 30." On screen the colors tell the two 3s apart. By ear they can't be told apart.
- **Breaks:** checklist §2 ("check Explore lines at every control value"); §3 Text vs. picture.
- **Rewrite:** when a digit repeats, name the place: "The 3 in the hundreds place is worth 300. The 3 in the tens place is worth 30." (9 words each). Otherwise keep the short form.

**E2-34 · Minor · Key Idea: "A digit's place tells what it is worth."**
- **Where:** `units/HundredsTensOnes.tsx:632`.
- **Why:** a possessive, a hidden question ("tells what it is worth"), and an unclear *it* (the place or the digit?). Everywhere else the lab uses the plain pattern "The 4 is in the tens place."
- **Breaks:** grade-2.md Grammar "not yet" (clauses); english-learners.md (same pattern every time).
- **Rewrite:** "10 tens make 1 hundred. In 342, the 4 is in the tens place. It is worth 40."

---

### Unit 3: Reading and Writing Numbers Three Ways

**E2-29 · Polish · No change now, watch it in the pilot · The digit-by-digit voice says "zero", like the trap choice**
- **Where:** the zero items that read their choices aloud: Practice `wordsChoice` in the zeroPlace bucket (`units/ReadingWritingNumbers.tsx:453–479`), U3 Test `zeroPlaceholderWordQuestion` (`ReadingWritingNumbersTest.tsx:68–81`), and the Module Test.
- **Why:** the student hears "Which words say 4, 0, 3? Four hundred three. Four hundred zero three. Four hundred thirty." Only the trap repeats a word from the question. A student who knows the math still picks right, and the trap is the mistake the item exists to catch. Still, an English learner matching sounds is pulled toward it.
- **If the pilot shows it:** for the zero items only, say `data-tts-say="this number"` (round-1 option b).

**E2-37 · Polish · "We call this expanded form." doesn't say what *this* is**
- **Where:** 253 example line and Key Idea (`units/ReadingWritingNumbers.tsx:318, :561`). The line before it is an equation, and the unit calls these "parts".
- **Rewrite:** "200 + 50 + 3 are the parts. We call this expanded form." (active voice, which keeps the fixer's grade-2 change).

## 4. What's working well

- **The place frame is easy to hear:** "506 equals 5 hundreds, blank tens and 6 ones." It uses the same shape as the Explore line, with *hundred/ten/one* agreeing at 1.
- **"worth" and "digit" are now taught with a picture before they are asked,** and the Check's Look here points straight at the worth frames.
- **The spoken overrides are right everywhere they're used:** "Count by fives", "two nines", "forty-two" in one piece, "this sign", "7, 0, 6". The goal on the unit page and the path card both use `GOAL_SAY`.
- **New sentences stay short:** "Good! Sam made a mistake.", "Only the hundreds change.", "One more big square.", "No tens, so no tens part." The longest new sentence is 9 words.
- **Active voice was kept** ("We call this expanded form.") where the agreed text was passive.
- **The vocabulary list is accurate** and records the avoided words with reasons.

## 5. Out of my lane (for the curriculum checker)

- U3 Check Q2 step 3 ("506 = 5 hundreds, ☐ tens and 6 ones.") comes right after "506 = 500 + 6" and the nudge "No tens…". The two steps before it answer it.
- The U4 Check Q2/Q3 typed counts ask for the number of blocks, so they test counting more than place value (it follows the agreed C1-01 wording).
- Ringed cubes overlap in the `compareFrames` ones branch (the fixer noted it).

## 6. Guideline gaps (proposed text; not edited)

- **`checklist.md` §3 Giveaways, add:** "**Spoken praise counts too.** KCheck reads each step's praise aloud and keeps it on screen above the next step, so praise must not say the next step's answer ('Yes! 421 > 412.' is heard as '421 is greater than 412' right before 'Read it: 421 is ___ 412'). (from MG5 Place Value U4 Check, 2026-12-03; K–5 read-aloud labs)"
- **`math-language-traps.md` §8, add:** "**Brackets are silent.** 'big squares (hundreds)' is heard as 'big squares hundreds'. In a read-aloud prompt, make the bracketed word its own sentence ('Count the big squares. How many hundreds?'). (from MG5 Place Value, 2026-12-03; K–5 read-aloud labs)"
- **`math-language-traps.md` §1, add:** "**'What comes after N?' means N + 1.** In a skip count, put the count in the question: 'Count by 10s. What comes after 200?' (from MG5 Place Value U2, 2026-12-03; K–3)"

## 7. What I could not check

- Real iOS speech for "7, 0, 6" (zero vs. "oh"), "1100" and "this sign". These are from reading the code.
- I didn't run the generators. I traced the changed templates by hand at their edge values (t = 1 in the place frame, step 10 in checkCount, repeated digits in Now you try, L = 0/1 in regroup, H = 1/2). The fixer's 10,000-draw brute force (`scratchpad/brute.out`) covers plurals and "How many X are in".
- Screen sizes and the number pad.
- Real students.
