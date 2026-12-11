# MG7 Multiplying Bigger Numbers: round 2 English check

- **Lab:** MG7 Multiplying Bigger Numbers (`MG7_MultiplyByOneDigitLab`), review round 2 (re-review)
- **Date:** 2026-12-11
- **Grade assessed:** 3 (`grade-3.md`). Text a student reads alone was checked against `grade-2.md`. The lab reads aloud, on an iPad.
- **Inputs:** `round-1-english.md`, `round-1-merged.md`, `round-1-fixes.md`, the code as it is now, and `screenshots/round-1/`. I did not read the round-2 curriculum report.
- **Scripts:**
  - `node scripts/english-check.cjs --grade 3 <shell> <lab folder> StepLines.tsx boardSlot.tsx --all`: 337 strings, **0% over the 15-word limit**, 5 flags. All 5 are fine on purpose ("in all" is taught; the two echo questions are reasons after a wrong number).
  - A generator harness (esbuild bundle of the real lab code, in the session scratchpad `r2/check.cjs`, `r2/check2.cjs`). It ran:
    - `writtenLines` for every n from 11 to 999 and a sample of 1001–2499 (no 0 in the ones), every m from 2 to 9, plain and joined: **143,400 lines**. Labels, the filled line, the note, the hint and the reasons were all checked.
    - Every Practice builder (box, place mat, stack Stage A and B with and without side facts, in your head with and without side facts) at every n × m.
    - Every picture caption (blocks, rectangle, box, place mat, stack, parts, head) at every n × m.
    - Every unit's Practice types (400–600 draws per bucket), the Compare ways types, and 300 sittings of each unit Test and the Module Test.
  - **About 3.3 million strings** were checked in all.
  - **Grammar result (Mr. Lee's rule):** there are **0** cases of "1 ones / 1 tens / 1 hundreds / 1 thousands" and **0** cases of a number other than 1 with a singular place word. This holds in labels, filled lines, blanks, hints, Show me, captions, reasons, Test lines and follow-ups. Blank templates agree with their answer, for example:
    - 47 × 3: "☐ ones = ☐ tens + ☐ one", filled as "21 ones = 2 tens + 1 one".
    - 101 × 9: "101 = ☐ hundred + ☐ tens + ☐ one".
    - 1527 × 4: "☐ tens = ☐ hundred + ☐ tens" and "21 hundreds = 2 thousands + 1 hundred".
  - The only agreement slip left is a place word used as "the tens" right after "1 ten" (E2-26).

## 0. Status of last round's English fixes

| ID | Status | What I checked (file:line) |
|---|---|---|
| E1-01 "The tens are the carry." after 1 ten (mat) | **Fixed** | `mbLogic.ts:27` `carryNote`; mat caption `mbScenes.tsx:339`. Generator: 0 slips. |
| E1-02 "from 1 tens" | **Fixed** | `mbKit.tsx:138` uses `placeW`: "…from 1 ten? What is left?" |
| E1-03 "100 is 1 hundreds" | **Fixed** | `checks.tsx:20-22`: "100 is 1 hundred. Find 1 × 4. The answer is that many hundreds." |
| E1-04 step name vs hint digit names | **Fixed** | `checks.tsx:287-289` (stack) and `:433-436` (head) both use "one digit / the last digit / the rest". No "ones digit here" is left. |
| E1-05 true reason marked false | **Fixed** | `StackIt.tsx:149` and `BreakApartThreeDigit.tsx:112`: "I never have to multiply." Every `ok: true` reason is true for every Compare draw (the draws always carry and always have 2 or 3 parts). |
| E1-06 "the tens you carried" | **Fixed** | `mbKit.tsx:112, :123`: "…and the carry." |
| E1-07 "true for stack it" | **Fixed** | `mbKit.tsx:511, :534` use `phrase`: "the stack way", "the box way". |
| E1-08 "whole parts" | **Fixed** | `BreakApartThreeDigit.tsx:111`: "I add 3 parts: 400, 80 and 24." |
| E1-09 passive voice | **Fixed** | `StackIt.tsx:69-71`, `BreakApartTwoDigit.tsx:273-274`, `InYourHead.tsx:63, :195`, `StackIt.tsx:171`. All are active now. |
| E1-10 checker names from the story pool | **Fixed** | `mbKit.tsx:379-382`: `NAMES` has no Ali, Sam or Ben. Ali, Sam and Ben each keep one role in the Module Test. |
| E1-11 "found … in their head" | **Fixed** | `BreakApartTwoDigit.tsx:310` "Ali worked out…"; `InYourHead.tsx:221` "Sam did 63 × 5 in one line, with no steps." |
| E1-12 "head cloud" untaught | **Fixed** | `mbScenes.tsx:483` "This cloud is your head. Keep the carry here."; `InYourHead.tsx:43` "Type what you keep in the cloud." |
| E1-13 "in one" with no noun; rows called groups | **Fixed** | `stories.ts` `one`; `StoriesAboutRight.tsx:183, :185`; `mbScenes.tsx:540` "6 rows of 45." |
| E1-14 Yes/No question, then a number | **Fixed** | `StoriesAboutRight.tsx:68`: "Ben says 52 × 7 = 664. Check it by rounding. Round 52 to the nearest ten: ☐" |
| E1-15 "Carry each time." | **Fixed** | `BreakApartThreeDigit.tsx:175, :180`. |
| E1-16 lock note names unseen kinds | **Fixed** | `MG7_MultiplyByOneDigitLab.tsx:367`. |
| E1-17 Q3 printed its answer; "again" | **Fixed** | `BreakApartTwoDigit.tsx:98, :126`. |
| E1-18 "the place before" | **Fixed** | `checks.tsx:234, :312, :379`: "the place on its right". |
| E1-19 equation ends a sentence | **Fixed** | `StackIt.tsx:69`. |
| E1-20 "how many of its place" | **Fixed** | `mbKit.tsx:82-86`: "Each digit tells how many hundreds, tens or ones." |
| E1-21 line note vs mat caption with no carry | **Fixed, but caused a new problem** | Both now say "No carry." That note is printed on every Rewrite line from the start, on Tests too, and it is read aloud with the line. "No carry." now tells the student the carry box is 0 (see **E2-25**). |
| E1-22 "Stack it." over a stacked problem | **Fixed** | `mbTest.tsx:50`. |
| E1-23 sentence fragment | **Fixed** | `mbScenes.tsx:446`. The stack picture with the carry circled is only drawn for 35 × 4, so "They are the same 2 tens" is always plural. |
| E1-24 "got 168 for" | **Fixed** | `StoriesAboutRight.tsx:251`, `StoriesAboutRightTest.tsx:42`. |

**Totals:** 23 Fixed, 0 Not fixed, 1 Fixed but caused a new problem.

## 1. Verdict

Round 1's English fixes all landed. Generated grammar is now right everywhere: every place word agrees with its number, at every n × m, in every kind of text.

There is **1 Major** finding left, E2-25. The carry note next to each Rewrite line ("No carry." / "The ten is the carry.") is on screen and spoken before the student fills the line, and it is on the Tests too. So it gives away the carry box. The other new findings are Minor or Polish:
- one "1 ten … Keep the tens" agreement slip;
- Show me lines that run into "Now type it." with no period, or repeat the same line three times;
- "estimate" in a spoken Look here.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell (home, lock note) | Strong (0%) | Strong | Strong | n/a | Strong | OK |
| Unit 1 Break Apart Tens and Ones | Strong (0%) | OK (E2-26 reason, E2-30, E2-31) | Strong | n/a | OK (E2-27, E2-28) | OK (E2-25) |
| Unit 2 Break Apart Bigger Numbers (incl. Compare ways) | Strong (0%) | Strong | Strong | n/a | OK (E2-27, E2-28) | OK (E2-25) |
| Unit 3 Stack It (incl. Compare ways) | Strong (0%) | OK (E2-32, E2-33) | Strong | n/a | OK (E2-28) | Strong |
| Unit 4 In Your Head | Strong (0%) | OK (E2-26) | Strong | n/a | OK (E2-28) | Strong |
| Unit 5 Stories and Is It About Right? | Strong (0%) | Strong | OK (E2-29) | Strong (equal groups and rows, 3 sentences at most, question last, no printed computation) | Strong | Strong |
| Unit Tests + Module Test | Strong (0%) | Strong | Strong | Strong | Strong | Weak (E2-25: the carry note shows on Test lines) |

## 3. All findings

### Shared: written steps

**E2-25 · Major · The carry note gives away the carry box, on screen and in the voice, on Practice, Checks and Tests**
- **Where:**
  - The note is set at `MG7/MultiplyByOneDigitLab/mbKit.tsx:133` (`note: carryNote(...)`).
  - `shared/components/StepLines.tsx:74` draws it on **every** row, including faded later rows (`now` past it) and Test boards (`now` undefined, `mbKit.tsx:204`).
  - The current row is read aloud with the step name (`StepLines.tsx:236`, `alsoRead={[lineRef]}` reads `.board-now`), so the voice says the note before the student types.
- **Text:** on a Rewrite line the note shows from the start:
  - "☐ ones = ☐ tens + ☐ ones **No carry.**" tells the student the carry box is 0.
  - "☐ ones = ☐ tens + ☐ one … **The ten is the carry.**" tells them it is 1.
  - "No carry." also tells them the next "Add the carry" line's carry box is 0.
  - Before round 1, the 0 case said "The tens are the carry.", which gave nothing away. The E1-21 fix made the 0 case explicit.
  - Screenshot: `screenshots/round-1/u1-check-q1-line2-showme.png` shows Step 2 of 23 × 3, still empty, already reading "ones = tens + ones **No carry.**"
- **How often:**
  - Every Rewrite line: Units 1–2 Practice, all Unit 1–2 Checks and Compare ways.
  - On Tests: 5 of 10 Unit 1 Test questions and 5 of 10 Unit 2 Test questions are written steps. For the no-carry draws (`linesNoCarryQ`, `linesNoCarry3Q`), every Rewrite line says "No carry." The Module Test has 2 written-steps questions.
- **Breaks:**
  - checklist §3 "Giveaways": a finished step's explain line must not state the next step's answer. Here an unfinished step states its own answer.
  - Mr. Lee's "Tests have little/no scaffolding".
  - Mr. Lee accepted "grammar wins" for the word right after a blank ("☐ ten"). He did not accept an extra sentence that states the value.
- **Rewrite:** keep the words. Show the note only once its line is checked:
  - in `LinesBoard`, render `l.note` only when `now !== undefined && i < now`;
  - on a Test, render it only in the results review.
  - The Watch and the place-mat captions can keep it, because there the step is shown, not asked.

**E2-27 · Minor · Show me on a written line runs into "Now type it." with no period**
- **Where:**
  - `shared/components/StepLines.tsx:265` adds "Now type it." after the show text.
  - The show text comes from `MG7/MultiplyByOneDigitLab/checks.tsx:35` and `units/BreakApartTwoDigit.tsx:74` (`<>Watch: {s.showMe}</>`).
  - `showMe` is `lineText(l)` with no end period (`mbKit.tsx:177`).
- **Text:** on screen it reads "Watch: 3 ones × 3 = 9 ones Now type it." (screenshot `u1-check-q1-line2-showme.png`). The voice runs it together: "…equals 9 ones now type it."
- **How often:** every 2nd-miss Show me on a written line in the Unit 1 and Unit 2 Checks and the Explore Compare ways (box and stack Show me lines already end with a period).
- **Breaks:** checklist "Blanks: end '= ☐' with a period before the next sentence" (same idea for a filled line); spoken = on screen.
- **Rewrite:** `show: <>Watch: {s.showMe}.</>`, which gives "Watch: 3 ones × 3 = 9 ones. Now type it." Or put the period in `lineSteps` (`showMe: lineText(l) + "."`).

**E2-28 · Minor · Practice Show me says the same line 2–3 times, and the Stage A stack says "The answer is 2, 4."**
- **Where:**
  - The shared Practice Show me card (`shared/engine/StepProblem.tsx:699-714`) prints and reads "Here's how:", then `showMe`, then `explain`, then "The answer is [answer]."
  - This lab sets all three to the same text:
    - `mbKit.tsx:177-180` (`lineSteps`: showMe = explain = answerLabel = the line);
    - `checks.tsx:118-119, :131-132` (box);
    - `:355-356, :367-368` (stack side fact and Stage A);
    - `:480-481, :492-493` (head).
  - The Stage A stack step has no `answerLabel`, so its answer is the cells joined: "2, 4".
- **Text (spoken):**
  - Written line: "Here's how: 7 ones times 3 equals 21 ones 7 ones times 3 equals 21 ones The answer is 7 ones times 3 equals 21 ones."
  - Stage A stack: "Here's how: 7 × 6 = 42. Write the 2. Carry the 4. 7 × 6 = 42. Write the 2. Carry the 4. The answer is 2, 4."
- **How often:** every Practice Show me in Units 1–4.
- **Breaks:** checklist "Captions and work lines: a word-for-word repeat is silent"; screen load.
- **Rewrite:**
  - Give `explain` only when it adds something (for a Rewrite line, the note: "The ten is the carry."; otherwise `""`), and end `showMe` with a period.
  - Give the Stage A stack step `answerLabel: "Write 2. Carry 4."` (last place: "Write 28.").
  - Give box steps `answerLabel` = the product only, which they already have ("1200"), with `explain: ""`.

**E2-26 · Minor · "15 is 1 ten and 5 ones. Keep the tens."**
- **Where:**
  - `units/InYourHead.tsx:202` (Unit 4 "Is it right?" right-claim follow-up hint) and `:204` ("Keep only the tens.").
  - The same pattern is in `units/BreakApartTwoDigit.tsx:281` ("Rewrite it as tens and ones. Carry only the tens.") when the carry is 1.
- **How often:** 88 of 600 Unit 4 "Is it right?" draws (15%; about 29% of the right-claim ones).
- **Breaks:** Mr. Lee's rule (place words agree with their number everywhere, hints included); checklist "Generated plurals".
- **Rewrite:** use the count: `Keep the ${o.carryOut === 1 ? "ten" : "tens"}.` gives "15 is 1 ten and 5 ones. Keep the ten." Likewise "Keep only the ten." and "Carry only the ten." Or say "Keep the carry." / "Carry only the carry." Better: "Keep only what you carry.", which needs no number.

### Unit 1: Break Apart Tens and Ones

**E2-30 · Polish · "Ali forgot to add the 2 tens he carried."**
- **Where:** `units/BreakApartTwoDigit.tsx:145` (Check Q4 praise).
- **Text:** Ali did not carry; he forgot the carry. The only pronoun in the lab is "he". Practice already says "Ali forgot to add the carry: 2 tens." (`:274`).
- **Rewrite:** "Right! Ali forgot to add the carry: 2 tens."

**E2-31 · Polish · "That is the ones that are left. How many tens?"**
- **Where:** `units/BreakApartTwoDigit.tsx:281` (Practice "Is it right?" carry box, wrong-number reason).
- **Rewrite:** "That is what is left in the ones. How many tens?"

### Unit 3: Stack It

**E2-32 · Polish · "Carry the 0." against the hint's "Carry 0." and the Watch's silence**
- **Where:** `checks.tsx:291` (`writeShow`), in Stage A Show me when a place has no carry (one-carry 3-digit and 0-in-the-middle draws).
- **Text:** "3 × 4 = 12. 12 + 2 = 14. Write the 4. Carry the 1." is fine. "1 × 3 = 3. Write the 3. Carry the 0." The hint says "Nothing to carry? Carry 0." The Watch (`mbScenes.tsx:440`) says only "Write the 3."
- **Rewrite:** `w.carryOut ? `Write the ${w.write}. Carry the ${w.carryOut}.` : `Write the ${w.write}. Carry 0.``, which matches the hint.

**E2-33 · Polish · "Keep the carries in your head." when there is one carry**
- **Where:** `checks.tsx:233, :378, :402` (Stage B and the Unit 3 Compare stack step). Every `bTwoDigit` draw, and so every Unit 3 Compare problem, has exactly one carry. The Compare reason right below says "I keep the carry in my head." (`StackIt.tsx:157`).
- **Rewrite:** use the count: `Keep the ${carryCount(n, m) === 1 ? "carry" : "carries"} in your head.`

**E2-36 · Polish · "0 + 3 = 3 tens."**
- **Where:** `units/StackIt.tsx:81` (Check Q3 follow-up showText).
- **Rewrite:** "Watch: 0 tens × 5 = 0 tens. 0 tens + 3 tens = 3 tens."

**E2-37 · Polish · "The small 4 keeps the tens I carried."**
- **Where:** `units/StackIt.tsx:157` (Explore Compare ways only, 47 × 6).
- **Rewrite:** "The small 4 is the 4 tens I carried."

### Unit 5: Stories and Is It About Right?

**E2-29 · Minor · "estimate" in a spoken Look here**
- **Where:** `units/StoriesAboutRight.tsx:29` (`LOOK.far.say`, spoken on the Check Q2 "Is 664 about right?" Look here).
- **Text:** "Look here. Far from the estimate? It is not about right."
- **Breaks:** checklist §3 "Untaught words". This lab's `vocabulary.md` says "'estimate' is not used in student text; Unit 5 says 'about how much' and 'about right'". This text is new in round 1 (M7).
- **Rewrite:** "Look here. 2142 is far from 280. It is not about right."

**E2-34 · Polish · "Is that about right?" in the new Watch case**
- **Where:** `diagrams/mbScenes.tsx:593`.
- **Text:** "Ben says 36 × 7 = 2142. Is that about right?" Everywhere else (Check, Practice, Tests, the Watch title) says "Is it about right?"
- **Breaks:** checklist "A taught cue keeps its words".
- **Rewrite:** "Ben says 36 × 7 = 2142. Is it about right?"

**E2-35 · Polish · An equation at the end of a reason**
- **Where:** `units/StoriesAboutRight.tsx:57` (Check Q1, reason for 248).
- **Text:** "Carry the 4 tens from 8 × 6 = 48."
- **Rewrite:** "8 × 6 = 48. Carry the 4 tens."

### New text from round 1, checked and fine
- **Compare ways (Units 2–3 Practice):**
  - Story: "126 × 4. Do it both ways. Way 1: the box way. Way 2: the written steps." Unit 3: "…Way 1: the break-apart way. Way 2: the stack way."
  - Pick step: "Compare the two ways." / "Both ways give the same answer. Which way did you like?" / "Why? Pick a reason that is true for the stack way." / "That is not true for the box way. Pick another reason."
  - Wrap-up: "126 × 4 = 504. Both ways give 504."
  - Every reason is a short "I …" or "The box …" sentence, and every false one is false for every draw.
- **Unit 5 Check Q2:**
  - Prompt: "Ben says 52 × 7 = 664. Check it by rounding. Round 52 to the nearest ten: ☐"
  - Follow-ups: "50 × 7 = ☐" / "Is 664 about right?" / "52 × 7 = ☐"
  - Lines: "That is Ben's answer. It is not about right." / "Yes! 364. That is close to 350."
  - One question each, asked last; Ben keeps his one role.
- **"Not about right" Watch case:** "2142 is far from 280. It is not about right. Check the work again." It is short and uses the taught cue (apart from E2-34).
- **Stack It and In Your Head step names and hints:**
  - Step names: "Tens: write one digit. Carry the rest to the hundreds." / "Hundreds: write all of it."
  - Hints: "7 × 5 + the carry. Write the last digit of that number here. Carry the rest. Nothing to carry? Carry 0." / "…Write the last digit. Keep the rest in your head. Nothing to keep? Keep 0."
  - Reasons: "Write only the last digit here. Carry the rest." / "The last digit goes below. The carry goes on top."
  - The step name and the hint now use the same words.
- **Board slot (`boardSlot.tsx`):** no student text. The tools moved into it keep their words: the step name, "Check", "👀 Look here", "🙋 Show me", the hint or reason, "Not yet." on a 2nd miss with no reason, and "Right!".
- **Unit 1 right-claim follow-ups:**
  - "7 ones × 3 = 21 ones. Carry ☐ ten", which is singular when the carry is 1.
  - "4 tens × 3 + the carry = ☐ tens", which is always 3 or more.
- **Test follow-ups:** "How many tens do you carry?" / "What do you keep in your head?" / "Round 48 to the nearest ten. Then multiply by 6. About how much is 48 × 6?"
- **LOOK.zero:** "Look here. 0 tens × 4 = 0 tens. That part is empty."
- **Unit 2 Key Idea:** "Carry to the next place when you can. Then combine."
- **Other rules:**
  - No grade references.
  - No printed computation in any story question (Practice, Unit 5 Test and Module Test stories).
  - Every fill-in line is one row with its blank. "The blank" / ☐ is never called "the box".
  - "Right!" is used for a right No.

## 4. What's working well

- **Grammar in generated text is now exact.** About 3.3 million generated strings have no place-word agreement slip next to a number. Blanks agree with their answer ("☐ one", "☐ hundred"), and filled text agrees too ("21 ones = 2 tens + 1 one").
- **One wording per idea.** "The last digit / the rest", "the carry", "keep", "Is it about right?" and "says …" are used the same way across units, Checks, Practice and Tests.
- **Short sentences everywhere.** The median longest sentence is 4–6 words, and none is over 15.
- **Checker names are clean.** Ali (Unit 1), Sam (Unit 4) and Ben (Unit 5) each have one role, and story names never overlap them.

## 5. Out of my lane (for the curriculum checker)

- `StoriesAboutRight.tsx:112`: the last step of Check Q2 ("52 × 7 = ☐") uses `LOOK.turn` ("7 groups of 36 is 36 × 7"). That points at the story turn-around, not at multiplying.
- About 30% of Unit 5 story and about-right draws are 3-digit (102–499), so they round to the nearest **hundred** ("Round 345 to the nearest hundred."). The Watch only shows rounding to the nearest ten. MG6 taught both, but this lab never models the hundred case.
- `BreakApartThreeDigit.tsx:26`: Look here for **both** Rewrite lines says "10 ones make 1 ten. Carry the tens.", including on the Rewrite-the-tens line.

## 6. Guideline gaps (proposed; not edited)

- **checklist.md → "Giveaways"**, add: "A note printed after a fill-in line ('No carry.', 'The ten is the carry.') states that line's answer. Show it only after the line is checked, never on a faded later line or a Test line, and remember that the voice reads the current line, note included (from MG7 Multiplying Bigger Numbers E2-25, 2026-12-11; grades 3–5 written-steps template)."
- **checklist.md → "Captions and work lines"**, add: "A Practice Show me reads 'Here's how', the show line, the explain line and 'The answer is …'. When a step's showMe, explain and answer are the same text, give only one of them, and give a cells step an answerLabel that reads as words, never 'The answer is 2, 4.' (from MG7 Multiplying Bigger Numbers E2-28, 2026-12-11; all grades)."

## 7. What I could not check

- **The real iOS voice.** Spoken text was checked by reading the strings and the shared ReadAloud wiring (the current line plus its note is read via `alsoRead`). I did not hear how an empty input box inside a line is spoken.
- **A live browser.** I used the round-1 screenshots plus the bundled generator. I did not re-check that the longer Check prompt "6 ones × 4 = 24 ones = 2 tens + 4 ones. Now 2 tens × 4 + 2 tens = ☐ tens" (`BreakApartTwoDigit.tsx:150`) stays on one row at 820 px.
- **Real students.**
