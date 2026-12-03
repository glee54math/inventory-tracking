# MG5 Place Value to 1000: round 1 fixes (2026-12-03)

- **Fixer:** math-lab-fixer. **Input:** `round-1-merged.md` (Fix 41 · Skip 5), with `round-1-curriculum.md` and `round-1-english.md` for detail.
- Mr. Lee is away. The [away] rows were done as written in the merged list. Two wording changes were needed to meet the grade-2 rules. Both are noted below.
- No edits under `MG2/`, `shared/*`, LAB_STATUS, the glossary, rule files or the Even/Odd lab. Nothing was committed.

## 1. Summary

- **Fixed: 40 rows** (every Fix row).
- **Partly fixed: 1 (E1-01).** Shared strings can't take a spoken override, so the Explore tab labels were reworded to words.
- **Needs decision: 2.** Both are small (see section 7).
- **Not fixed: 0.**
- **Skip rows left alone:** C1-17, C1-18, the 3-digit KCheck box, the U4 Test hint.
- **Extra small fix:** in the "Words or parts" Compare type, a hundred such as 500 written in parts printed its own answer ("Write 500 as a number."). That number is now always shown in words. The brute-force run found this. See section 6.

## 2. Item table

Paths are relative to `src/pages/math-levels/MG5/` (`PV/` = `PlaceValueTo1000Lab/`).

| ID | Status | What changed | Where |
|---|---|---|---|
| C1-01 | Fixed [away] | New `placeFrame(n, place)` gives "340 = 3 hundreds, 4 tens and ☐ ones.".<br>U1 Test `tensInQuestion` / `onesZeroQuestion` (and the Module Test, through `onesZeroQuestion`) now use it.<br>U3 Check Q2 step 3 is now "506 = 5 hundreds, ☐ tens and 6 ones.".<br>U4 Check Q2/Q3 and Practice `placeCountStep` ask "How many big squares (hundreds) / sticks (tens) are next to 456?".<br>No "How many X are in N?" is left (grep and brute-force both checked).<br>MG1 has the same wording (`MG1/PlaceValueTo120Lab/units/TensAndOnes.tsx:61, :117`), left for Mr. Lee. | `PV/logic.ts:35`; `PV/units/HundredsTensOnesTest.tsx:58, :108`; `PV/units/ReadingWritingNumbers.tsx:159–163`; `PV/units/ComparingNumbers.tsx:139, :152, :185, :198, :440–452` |
| C1-02 | Fixed | In "Is the count right?", the typed step now asks one past the shown numbers ("What comes after 200?" → 201 / 210) in both cases. The number line grows to 4 ticks. Show me for that step hops to the new tick.<br>Diagnose: 1100, 1101 or 1110 → "That is Sam's mistake. Count on from 200." in the wrong case, and "That is not how we write it…" in the right case. | `PV/units/CountingAndSkipCounting.tsx:426–475` |
| C1-03 + C1-10 | Fixed [away] | Claim now goes: count the deciding place in both numbers (typed) → Yes/No → sign. The prompt line prints the number plain, with no colored digits. The picture and story stay colored. | `PV/units/ComparingNumbers.tsx:440–452` (`placeCountStep`), `:604–608` (claim) |
| E1-01 | Partly | Spoken overrides used wherever a count-by word appears:<br>• U2 goal: shell `GOAL_SAY` on the unit page and the home path card.<br>• "Count by" picker: wrapped in `data-tts-say="Count by ones, twos, fives, tens or hundreds."`.<br>• U2/U3 Check reasons: `BySkip`.<br>• U2 Test "counts by 1s": span says "ones".<br>• "two 9s" is now "two nines" in 6 places.<br>• The Look-here label now reads "count by fives from 47".<br>**Partly:** the Explore tab labels are shared `ExploreCarousel` strings, so they now read "By hundreds to 1000" and "By fives from 47". The shared mathSpeech map stays on the "move to shared" list. | `MG5_PlaceValueTo1000Lab.tsx:26–33, :115, :267`; `PV/units/CountingAndSkipCounting.tsx:28, :68, :142, :153, :170, :181, :223, :230, :276–279`; `PV/units/CountingAndSkipCountingTest.tsx:128–133`; `PV/units/ReadingWritingNumbers.tsx:92–98`; `PV/units/ComparingNumbers.tsx:139, :169, :172, :302, :303, :644` |
| E1-02 | Fixed | `WordsColored` is wrapped in `<span data-tts-say={numberWords(n)}>`, so the voice says "forty-two" in one piece. | `PV/diagrams/MovingPictures.tsx:361–368` |
| E1-04 | Fixed | Build 342 / 304 end with "The 3 is worth 300." and "The 4 is worth 40." (colored), which is where Check Q2's Look-here points.<br>Now you try adds "The 2 is worth 200. The 1 is worth 10. The 5 is worth 5." It leaves out a 0 digit.<br>Added to vocabulary.md. | `PV/diagrams/MovingPictures.tsx:141–166`; `PV/units/HundredsTensOnes.tsx:349–362` |
| E1-05 | Fixed | "went into" → "made the hundred / the hundreds" in the Check step 3 prompt and in the Practice regroup prompt, Show me and diagnose. | `PV/units/HundredsTensOnes.tsx:224, :587–593` |
| E1-06 + E1-07 + E1-25 | Fixed | `hundredsW / tensW / onesW` (+ new `isAre`) moved to `logic.ts`. `pvColors` re-exports them.<br>Every U1 Test string uses them ("1 hundred, 0 tens and 1 one").<br>"1 ten is 10" in the Test and in the Practice digitWorth Show me.<br>"6 hundreds are more than…", "5 tens are less than…", "3 hundreds are more than…". | `PV/logic.ts:22–27`; `PV/diagrams/pvColors.tsx:127`; `PV/units/HundredsTensOnesTest.tsx` (all explains); `PV/units/HundredsTensOnes.tsx:520, :535`; `PV/units/ComparingNumbers.tsx:82, :95, :170, :217` |
| E1-08 + E1-03 | Fixed [away] | "Which words say 706?": the screen still shows 706, but the voice says "7, 0, 6". Applies to:<br>• Check Q3 and its twin (`SayDigits`)<br>• Practice `wordsChoice` (4 buckets)<br>• 3 U3 Test items (`whichWords`), which also reach the Module Test<br>E1-03 (read Check choices aloud) stays a shared KCheck item. | `PV/logic.ts:44`; `PV/units/ReadingWritingNumbers.tsx:36–46, :183, :204, :461`; `PV/units/ReadingWritingNumbersTest.tsx:12–17, :34, :78, :112` |
| E1-09 | Fixed | The sign is silent in both "Read it" items (`data-tts-say="this sign"`). The U4 Test prompt is now JSX. | `PV/units/ComparingNumbers.tsx:270`; `PV/units/ComparingNumbersTest.tsx:129–137` |
| E1-23 + E1-22 | Fixed | U1 Now you try: "215 has 3 digits: 2, 1 and 5. Each digit has a place." (colored, updates with the steppers).<br>Key Idea: "342 has 3 digits: 3, 4 and 2."<br>"big digits" → "389 has an 8 and a 9, but only 3 hundreds." / "285 has an 8 and a 5…" / "The nines are tens and ones."<br>U3 Test hint → "What are the tens worth?" | `PV/units/HundredsTensOnes.tsx:346–348, :629`; `PV/units/ComparingNumbers.tsx:80, :93, :146`; `PV/units/ReadingWritingNumbersTest.tsx:49` |
| C1-04 | Fixed | Q4 nudges now read "Start at 33. Count on 5. 34, 35 …" and "Start at 38. Count on 5. 39, 40 …". The full count stays in show-it. | `PV/units/CountingAndSkipCounting.tsx:169, :180` |
| C1-05 | Fixed | Home now says "Solve each kind of problem 2 times with no help. Only Mixed problems give stars." | `MG5_PlaceValueTo1000Lab.tsx:124` |
| C1-06 + E1-16 | Fixed | Goal: "Count to 1000 by 1s. Count by 2s, 5s, 10s and 100s." It is spoken through `GOAL_SAY`. | `PV/units/CountingAndSkipCounting.tsx:487–488` |
| C1-07 | Fixed | offsetStart now also counts by 100 (start 101–599, not a hundred, end ≤ 999).<br>Hint: "Count on 100 from 347. Only the hundreds change." New diagnose: "Count on 100, not 10." | `PV/units/CountingAndSkipCounting.tsx:329–336, :349–360, :368` |
| C1-08 | Fixed | formCompare draws a real pair (hundreds, tens or ones decide). Either number can be the one in words or parts. | `PV/units/ComparingNumbers.tsx:531–535` |
| C1-09 | Fixed [away], reworded | "253 = 200 + 50 + 3. We call this expanded form." in the 253 example line and the Key Idea. Questions keep "parts". Vocabulary updated.<br>**Difference:** the agreed "This way is called expanded form" is passive voice, which is "not yet" in grade-2.md. The active form is used instead. | `PV/units/ReadingWritingNumbers.tsx:318, :561` |
| C1-11 + E1-26 | Fixed | New `_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md` in MG1's format: 4 unit tables, shell, avoided words, findings. | new file |
| C1-12 | Fixed | The first big square says "A big square is 10 tens. 100." | `PV/diagrams/MovingPictures.tsx:128–135` |
| C1-13 | Fixed | At L = 0 (20 tens) the second distractor is 2000. Always 3 choices. | `PV/units/HundredsTensOnesTest.tsx:130–131` |
| C1-14 | Fixed | New `skip100RandomQuestion` (start 300–700, end ≤ 1000) in the Module Test. The U2 Test keeps its by-100s-to-1000 item, which is the lab's only 1000 check (builder departure 9). | `PV/units/CountingAndSkipCountingTest.tsx:70–75`; `PV/units/ModuleTest.tsx:4, :30` |
| C1-15 | Fixed | The "Start at" stepper moves by the count-by amount. Added buttons "Start at 47 / 195 / 290 / 594" (`btn ghost try-btn`, no lab CSS). | `PV/units/CountingAndSkipCounting.tsx:255–257, :280–286` |
| C1-16 | Fixed | `compareFrames` has the "The same. Look at the ones." frames and an equal ending ("Every place is the same." → "456 is equal to 456."). | `PV/diagrams/MovingPictures.tsx:518–522` |
| E1-10 | Fixed | When L = 0: "10 tens make 1 hundred. 20 tens make 2 hundreds." | `PV/units/HundredsTensOnes.tsx:580` |
| E1-11 | Fixed | Question word now comes first:<br>• "What number do 10 tens make?"<br>• "What number is 17 tens?"<br>• "What are 5 hundreds worth?"<br>• "What are 4 tens worth?" | `PV/units/HundredsTensOnes.tsx:202`; `PV/units/HundredsTensOnesTest.tsx:136`; `PV/units/ReadingWritingNumbers.tsx:137, :281` |
| E1-12 | Fixed | "This count starts at 23, not 0. Add 5 to 33." / "… Add 5 to 38." | `PV/units/CountingAndSkipCounting.tsx:170, :181` |
| E1-13 | Fixed | "Good! Sam made a mistake. After 199 comes 200." Same pattern for Mia in U2 and U4. | `PV/units/CountingAndSkipCounting.tsx:90, :103`; `PV/units/ComparingNumbers.tsx:173` |
| E1-14 | Fixed | "{name} should count 198, 199, 200. Not 1100." | `PV/units/CountingAndSkipCounting.tsx:474` |
| E1-15 | Fixed | Now you try by 100s: "You passed a new hundred. One more big square." Practice step to 1000: "Count on 100 from 900. 10 hundreds make 1000." | `PV/units/CountingAndSkipCounting.tsx:304, :349–360` |
| E1-17 | Fixed | Label is now "Counting and Skip-Counting". | `PV/units/CountingAndSkipCounting.tsx:504` |
| E1-18 | Fixed | No tens: "Write the hundreds part, then the ones part. No tens, so no tens part." The no-ones version matches. | `PV/units/ReadingWritingNumbers.tsx:434–439` |
| E1-19 | Fixed | "Yes! 0 tens. The 0 shows there are no tens." | `PV/units/ReadingWritingNumbers.tsx:171` |
| E1-20 | Fixed | Goal: "Which number is greater? Show it with a sign." Also (the related Polish item under the same ID): the sign Show me no longer says the comparison twice. | `PV/units/ComparingNumbers.tsx:638, :477` |
| E1-21 | Fixed | Signs tab first caption: "512 is greater than 498. Greater means bigger." The same line is in the Key Idea. The Check reason is now "456 has more ones, but look at the tens first." | `PV/diagrams/MovingPictures.tsx:538–539`; `PV/units/ComparingNumbers.tsx:218, :644` |
| E1-24 | Fixed | "Now you try. Make two numbers. Then tap a sign to put between them." | `PV/units/ComparingNumbers.tsx:353` |
| Lane: U3 Q3 follow-up pictures | Fixed | While the student types 760 / 850, the picture shows the words only (`WordsPic`), not the blocks. The chart appears on show/done. Q4 uses the same helper. | `PV/units/ReadingWritingNumbers.tsx:48–55, :226, :240, :261` |
| Lane: U2 Q2 twin look | Fixed | The twin's follow-up now has `look: LOOK.crossOne`. | `PV/units/CountingAndSkipCounting.tsx:114` |

## 3. Changed files

No shared files changed.

- `MG5/MG5_PlaceValueTo1000Lab.tsx` (shell: `GOAL_SAY`, star line)
- `MG5/PlaceValueTo1000Lab/logic.ts`
- `MG5/PlaceValueTo1000Lab/diagrams/pvColors.tsx`
- `MG5/PlaceValueTo1000Lab/diagrams/MovingPictures.tsx`
- `MG5/PlaceValueTo1000Lab/units/HundredsTensOnes.tsx`
- `MG5/PlaceValueTo1000Lab/units/HundredsTensOnesTest.tsx`
- `MG5/PlaceValueTo1000Lab/units/CountingAndSkipCounting.tsx`
- `MG5/PlaceValueTo1000Lab/units/CountingAndSkipCountingTest.tsx`
- `MG5/PlaceValueTo1000Lab/units/ReadingWritingNumbers.tsx`
- `MG5/PlaceValueTo1000Lab/units/ReadingWritingNumbersTest.tsx`
- `MG5/PlaceValueTo1000Lab/units/ComparingNumbers.tsx`
- `MG5/PlaceValueTo1000Lab/units/ComparingNumbersTest.tsx`
- `MG5/PlaceValueTo1000Lab/units/ModuleTest.tsx`
- New: `_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md`

The Test files import only `logic.ts` (no colors) and nothing from their own unit file. The import rule still holds.

## 4. New or rewritten student text

**Unit 1**
- Build player:
  - "A big square is 10 tens. 100."
  - "The 3 is worth 300." / "The 4 is worth 40." (and "The 3 is worth 300." for 304)
- Now you try:
  - "{n} has 3 digits: {h}, {t} and {o}. Each digit has a place."
  - "The {h} is worth {h00}. The {t} is worth {t0}. The {o} is worth {o}." (a 0 digit is left out)
- Key Idea: "342 has 3 digits: 3, 4 and 2."
- Check:
  - "What number do 10 tens make?"
  - "10 tens made the hundred. How many tens are left?"
- Practice:
  - "{20} tens made the hundreds. How many tens are left?"
  - "{17} tens. {10} made the hundred. {7} tens are left."
  - "{10} of the tens made the hundred. Count the rest."
  - "10 tens make 1 hundred. 20 tens make 2 hundreds."
  - "1 ten is 10." / "1 hundred is 100."
- Test:
  - "{n} = {h} hundreds, ☐ tens and {o} ones."
  - "{n} = {h} hundreds, {t} tens and ☐ ones."
  - "What number is {T} tens?"
  - All explains now use 1 hundred / 1 ten / 1 one and is/are.

**Unit 2**
- Goal: "Count to 1000 by 1s. Count by 2s, 5s, 10s and 100s." (spoken "by ones … twos, fives, tens and hundreds")
- Tabs: "By hundreds to 1000", "By fives from 47". Picker voice: "Count by ones, twos, fives, tens or hundreds."
- Now you try:
  - Buttons "Start at 47 / 195 / 290 / 594"
  - "You passed a new hundred. One more big square."
- Check:
  - "Good! Sam made a mistake. After 199 comes 200." / "Good! Mia made a mistake. After 299 comes 300."
  - "Start at 33. Count on 5. 34, 35 …" / "Start at 38. Count on 5. 39, 40 …"
  - "This count starts at 23, not 0. Add 5 to 33." / "… Add 5 to 38."
- Practice:
  - "Count on 100 from {347}. Only the hundreds change."
  - "Count on 100 from 900. 10 hundreds make 1000."
  - "Count on 100, not 10."
  - "What comes after {200}?" / "Count on {1} from {200}." / "{200} and {1} more is {201}."
  - "That is {Sam}'s mistake. Count on from {200}."
  - "{Sam} should count {198, 199, 200}. Not {1100}."
  - Label "Counting and Skip-Counting"

**Unit 3**
- Explore and Key Idea: "We call this expanded form."
- Check:
  - "What are 5 hundreds worth?" / "What are 4 tens worth?"
  - "506 = 5 hundreds, ☐ tens and 6 ones."
  - "Yes! 0 tens. The 0 shows there are no tens."
  - "Cubes are ones. Count them by 1s." (spoken "ones")
- Practice:
  - "Write the hundreds part, then the ones part. No tens, so no tens part."
  - "Write the hundreds part, then the tens part. No ones, so no ones part."
- Test hint: "What are the tens worth?"
- Voice only: "Which words say 7, 0, 6?"

**Unit 4**
- Goal: "Which number is greater? Show it with a sign."
- Explore:
  - "512 is greater than 498. Greater means bigger." (Signs caption and Key Idea)
  - "Now you try. Make two numbers. Then tap a sign to put between them."
  - Compare frames: "The same. Look at the ones." / "{6 ones}. {3 ones}." / "… Every place is the same."
- Check:
  - "299 has two nines. How many big squares (hundreds) are next to 299?"
  - "How many big squares (hundreds) are next to 301?"
  - "How many sticks (tens) are next to 456?" / "… 465?"
  - "The nines are tens and ones. Count the big squares."
  - "389 has an 8 and a 9, but only 3 hundreds. Count the big squares." / "285 has an 8 and a 5, but only 2 hundreds…"
  - "6 hundreds are more than 3 hundreds." / "7 hundreds are more than 2 hundreds." / "3 hundreds are more than 2 hundreds." / "5 tens are less than 6 tens…"
  - "456 has more ones, but look at the tens first."
  - "Good! Mia made a mistake. 299 is less than 301."
  - "299 has two nines. It is still less." / "498 has two nines. It is still less."
- Practice:
  - "How many {sticks} ({tens}) are next to {456}?"
  - Sign Show me "{a} is greater than {b}."
- Voice only: "{a}, this sign, {b}. Read it…"

**Shell**
- "Solve each kind of problem 2 times with no help. Only Mixed problems give stars."

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (0 errors; this includes the Even/Odd files as they stand now) |
| `npx eslint` on all changed files | 0 errors. The only warnings are react-refresh "only-export-components", which were there before. |
| `npx vite build` | Pass. Only the usual chunk-size warning. |
| Test import check | Pass. The Tests import only `logic.ts`, `Blocks3`/`SkipLine` (plain) and shared engine files. |
| `node scripts/english-check.cjs --grade 2` | 283 strings, 0% over the limit in tasks/feedback. 3 flags, all harmless: the home JSX block is joined into one 14-word "sentence", and there are 2 "fixed preposition" flags on "in the tens place". |
| Brute force (`scratchpad/brute.tsx`) | See below. |
| Edge headless screenshots | See below. |
| Help-ladder walk on iPad with spoken log | **Not done** (needs a full harness with the engine shell). It is listed for round 2. |

**Brute force.** It ran 10,000 draws of every Practice bucket (24 buckets), every U1–U4 Test question and every Module Test question. For each draw it:
- rendered every prompt, hint, Show me, explain, choice and wrap-up,
- checked for "1 hundreds/tens/ones", "1 ten are", "How many X are in", "went into", and digit plurals in the spoken text,
- checked that every answer is in range, there are no duplicate choices, and diagnose never fires on the right answer.

Results:
- **Zero** "1 hundreds / 1 tens / 1 ones" and **zero** "How many X are in N?".
- Not counted as findings:
  - "8 hundreds, 3 tens and 5 ones is 835" is flagged by the is/are pattern but is the lab's approved "N hundreds, N tens and N ones is N" sentence.
  - U4 Test "Which number is less: 455 or 470? Type it." prints its answer by design.
- The run found one real giveaway, "Write 500 as a number.", and it is fixed (section 6). Final run is at the end of this file.

**Screenshots** (look at these):
- `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\675385a7-62b0-45a6-a6b3-93ac186f5331\scratchpad\pvr1-build.png`: Build 342 frame 2 "A big square is 10 tens. 100.", the "The 3 is worth 300." / "The 4 is worth 40." end frames, and 304's end frame.
- `…\scratchpad\pvr1-compare.png`: the new compareFrames ones branch (456 / 453), the equal ending (456 = 456), and the Signs caption "Greater means bigger."
- `…\scratchpad\pvr1-u0.png`: U1 Now you try with the digits and worth lines (iPad width 820).
- `…\scratchpad\pvr1-u1.png`: U2 Now you try with the start buttons, picker, and tab names "By hundreds to 1000 / By fives from 47".

All four look right. The start buttons wrap to a second row at 820 px. The temporary harness page was deleted.

## 6. Noticed, not fixed (and one small extra fix)

- **Extra fix (giveaway found by the brute force):** in "Words or parts" Compare (and Equal), a hundred such as 500 in parts showed "Write 500 as a number." It is now always in words when the number is a multiple of 100. `PV/units/ComparingNumbers.tsx:536–537`. This was there before round 1 but was rare. C1-08's real pairs made it more frequent.
- **Ringed cubes overlap.** In the new compareFrames ones branch (`pvr1-compare.png`), each ringed cube's ring overlaps the next at the small Compare size. Nothing uses that branch today (C1-16 is latent).
- The U4 Test sign hints all say "Look at the hundreds first." (lane item, Skip).
- The U4 "Read it" pick still has 2 buttons (C1-17, Skip).
- The shared `UnitPreviewCarousel` shows the U2 goal with "1s / 2s" and can't take the spoken override. It is not read aloud today.
- In the U1 Test, "8 hundreds, 3 tens and 5 ones is 835" uses *is* with a list subject. It matches the Explore sentence, so it was left for the English checker.

## 7. Needs decision (for Mr. Lee)

1. **C1-09 wording.** The agreed text was "This way is called expanded form." It now reads "We call this expanded form." (active voice, per grade-2.md). Keep it?
2. **E1-01 tab names.** The Explore tabs now read "By hundreds to 1000" and "By fives from 47", because the shared carousel labels can't carry a spoken override. Should they go back to "By 100s / By 5s" once the shared mathSpeech map handles 1s/2s/5s/100s/9s?

Also for Mr. Lee (C1-01, decided for MG5 only): MG1 still asks "How many tens are in 36?" (`MG1/PlaceValueTo120Lab/units/TensAndOnes.tsx:61, :117`).

## Final brute-force run
After the 500 fix, 10,000 draws each (24 Practice buckets, 40 Unit Test questions, 20 Module Test questions):

- 0 errors thrown.
- 0 answers out of range.
- 0 duplicate choices.
- 0 diagnoses that fire on the right answer.
- 0 "1 hundreds / 1 tens / 1 ones" or "1 ten are".
- 0 "How many X are in N?".
- 0 "went into".
- 0 digit plurals (1s, 2s, 5s, 9s, 100s) in the spoken text.

Only expected flags remain:
- "N hundreds, N tens and N ones is N." (the lab's approved sentence; see section 6)
- U4 Test "Which number is less/greater: a or b? Type it." (prints its answer by design)

Script and output: `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\675385a7-62b0-45a6-a6b3-93ac186f5331\scratchpad\brute.tsx` and `brute.out` in the same folder.
