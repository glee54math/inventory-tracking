# MG5 Place Value to 1000: round 2 fixes (2026-12-03)

- **Fixer:** math-lab-fixer. **Input:** `round-2-merged.md` (Fix 20 · Skip 3), with `round-2-curriculum.md` (including the help-ladder table §4b) and `round-2-english.md` for detail.
- Mr. Lee is away. The [away] rows were done as written, with one difference (E2-36, see below).
- No edits under `MG2/`, `shared/*`, LAB_STATUS, the glossary, rule files, or the Even/Odd lab (`MG5/EvenOddAndArraysLab/`, `MG5/MG5_EvenOddAndArraysLab.tsx`). Nothing was committed.

## 1. Summary

- **Fixed: 19 rows** (all 3 Majors: C2-19, E2-27, E2-28 + C2-20).
- **Partly fixed: 1 (E2-36).** The sign buttons now say "is equal to" everywhere: in the Check, in Practice and in the Tests. But "=" inside a number sentence ("506 = 500 + 6") is still read "equals". That comes from the shared voice map, which this lab can't change. This is noted in `vocabulary.md`.
- **Needs decision: 1** (E2-36 follow-up, section 7).
- **Not fixed: 0.**
- **Skip rows left alone:** E2-30, E2-29, E1-03.
- **Extra small fix (found by the brute force):** in the new no-picture place-frame problem, step 1's explain line gave step 2's answer ("840 is 8 hundreds, 4 tens and 0 ones." before "840 = 8 hundreds, 4 tens and ☐ ones."). That explain line now says only its own place ("4 tens.").

## 2. Item table

Paths are relative to `src/pages/math-levels/MG5/PlaceValueTo1000Lab/`.

| ID | Status | What changed | Where |
|---|---|---|---|
| C2-19 (Major) | Fixed | The Practice stories in `numToWord`, `numToExpanded` and `zeroPlace` now say the digits one at a time: "Look at 4, 0, 3." (`SayDigits`). In `numToExpanded`, the parts step that comes before "Which words say …?" also says the digits one at a time, in its prompt, Show me and explain.<br>The Tests and Module Test were checked: they have no story, and their prompts already use digit-by-digit.<br>`wordToNum` and `expandedToNum` are unchanged, as the review agreed: the student writes the number first, so knowing it is earned. | `units/ReadingWritingNumbers.tsx:431-455` (`partsSentence(n, quiet)`), `:547-552`, `:556` |
| E2-27 (Major) | Fixed | Check Q4 step 2:<br>• praise "Yes! The open side faces 421."<br>• show-it "2 tens. 1 ten. 421 has more tens. The open side faces 421."<br>Step 3 is unchanged. | `units/ComparingNumbers.tsx:271-273` |
| E2-28 + C2-20 (Major) | Fixed | **Skip counts:** the first question names the count: "Count by tens. What comes after 790?". By 1s it stays "What comes after 199?".<br>**"Is the count right?"** is now:<br>• story "Ben counts by 10s: 180, 190, …"<br>• step 1 (typed, the crossing): "Count by 10s. What comes after 190?". The "1100" diagnose is kept, and Show me plays the crossing.<br>• step 2: "Ben said 1100. Is he right?" (Yes/No). Explain: "No. Ben made a mistake." / "Yes. Ben is right."<br>Nothing prints the typed answer before it is asked (brute force checked). | `units/CountingAndSkipCounting.tsx:351-361` (`nextStep`), `:432-503` (`checkCountProblem`) |
| C2-21 | Fixed | New `moreSpots` on Build 342:<br>• `u1-worth-t` starts at frame 12, "The 4 is worth 40."<br>• `u1-worth-h` starts at frame 11, "The 3 is worth 300."<br>Check Q2 uses `LOOK.worthT`, which says "Look here. The 4 is in the tens place. It is worth 40.". The 7 → 700 follow-up uses `LOOK.worthH`, which says "Look here. The 3 is in the hundreds place. It is worth 300.".<br>The first worth frame is now on screen right away, not after about 18 s, and Q2's Look here no longer starts on its trap line. | `units/HundredsTensOnes.tsx:28-36`, `:146`, `:165`, `:270-274` |
| C2-22 | Fixed | The place frame is now practiced in two ways:<br>• **Blocks problem:** the `zeroTens` and `zeroOnes` blocks problems end with "607 = 6 hundreds, ☐ tens and 7 ones." (or "☐ ones"). The picture stays on screen.<br>• **New no-picture problem** (half of the zero draws): "Look at 840.", then "840 = 8 hundreds, ☐ tens and 0 ones.", then "… 4 tens and ☐ ones." The blocks only appear after a miss or the hint, with that place ringed. Show me counts the place.<br>Diagnoses: "40 is what they are worth. How many tens?" and "8 is in the hundreds place. Look at the tens place.". | `units/HundredsTensOnes.tsx:473-507` (`frameStep`), `:509-520`, `:663-695` (`frameProblem`), `:700-708` |
| C2-23 | Fixed | Check Q2 step 1 ("What is the first part?") now points at 403's frame 1 ("4 hundreds. 400.", spot `u3-403-hundreds`). The line is "Look here. 4 hundreds are 400. That is the first part.". The two follow-up steps keep `LOOK.noTens`. | `units/ReadingWritingNumbers.tsx:27-28`, `:141`, `:330` |
| C2-24 | Fixed | **Explore:** U4 Now you try has a new line, "We say six hundred thirty-five. We write 635." It follows the First number's steppers and is marked `u4-words`.<br>**Check:** Q4 step 1 points there with "Look here. The words say the hundreds, then the tens, then the ones.". The line is general because the number on screen depends on the steppers. | `units/ComparingNumbers.tsx:72-73`, `:259`, `:388-393` |
| C2-25 + E2-32 | Fixed | **`equal` Practice:** the first number is now shown in parts and the second in words, so no digits of the typed answer are on screen. Example: "Compare 700 + 30 + 4 and 'seven hundred thirty-four'."<br>• The picture's first row is labeled with the parts, not the digits.<br>• The sign step reads "700 + 30 + 4 ☐ 734".<br>• A number like 500 is never drawn, because its parts would print the answer.<br>**"Is it right?" (compare claim):** the Yes/No explain is now "No. 789 has 7 hundreds. 913 has 9 hundreds." It gives the place counts with no comparison. Show me adds the verdict ("Mia made a mistake."). | `units/ComparingNumbers.tsx:18-35` (`TwoRows aLabel`), `:556-575`, `:640-646` |
| C2-26 | Fixed | U1 Now you try has only 3 lines under the picture now:<br>1. "215 is 2 hundreds, 1 ten and 5 ones."<br>2. "215 = 200 + 10 + 5"<br>3. A worth line for the digit just changed: "The digit 1 is in the tens place. It is worth 10." When that digit is 0: "There are no tens."<br>The block key line ("A big square is 1 hundred …") moved above the steppers. | `units/HundredsTensOnes.tsx:313-333` (`WorthLine`), `:337-385` |
| C2-27 | Fixed | In Build 342's worth frames, the big squares are ringed while "The 3 is worth 300." shows, and the sticks are ringed while "The 4 is worth 40." shows. | `diagrams/MovingPictures.tsx:142-170` |
| C2-28 | Fixed | Check Q1's follow-up ("What comes after 400?") now points at 299 → 300 frame 1, "1 more." (one violet cube comes in; spot `u2-onemore`). The line is "Look here. Watch 1 more cube come in.". | `units/CountingAndSkipCounting.tsx:29-30`, `:71`, `:216` |
| E2-31 | Fixed | No spoken brackets are left:<br>• Check Q2: "Mia says 299 is greater than 301. Count the big squares next to 299. How many hundreds?" Step 2: "Count the big squares next to 301. How many hundreds?"<br>• Check Q3: "… Count the sticks next to 456. How many tens?" Step 2: "Count the sticks next to 465. How many tens?"<br>• Practice `placeCountStep` uses the same pattern.<br>• Nudges and hints are now "A big square is 1 hundred. Count the big squares." and "A stick is 1 ten. Count the sticks.", so they don't repeat the prompt.<br>A grep finds no other spoken "(" asides. | `units/ComparingNumbers.tsx:155-174`, `:200-215`, `:463-482` |
| E2-33 | Fixed | The worth line always names the place ("The digit 3 is in the hundreds place."), so 331's two 3s can be told apart by ear. This is the same line as C2-26. | `units/HundredsTensOnes.tsx:313-333` |
| E2-34 | Fixed | Key Idea: "The place of a digit tells its worth. In 342, the 4 is worth 40." | `units/HundredsTensOnes.tsx` keyIdea |
| E2-35 | Fixed | "Greater means bigger." now comes at the first use of *greater*:<br>• The 512 / 498 sign frame says "512 is greater than 498. Greater means bigger." (new `meaning` option, used only when the sign is >).<br>• The 512 example's line under the picture says it too. | `diagrams/MovingPictures.tsx:494-529`; `units/ComparingNumbers.tsx:319-321` |
| E2-36 | **Partly** | **Done:** the Practice sign step and the U4 Test / Module Test sign questions now use choice text "is greater than / is equal to / is less than", with the sign drawn on the button (`display`). So the voice says "is equal to", as the Check already did. The Test review screen now shows the words for the right answer.<br>**Not done:** "=" in number sentences (U1/U3 lines and Tests) is still read "equals" by the shared mathSpeech. Noted in `vocabulary.md`. | `units/ComparingNumbers.tsx:50-62` (`signChoice`), `:495-509`; `units/ComparingNumbersTest.tsx:38-58` |
| E2-37 | Fixed | 253 example line and Key Idea: "253 = 200 + 50 + 3. 200 + 50 + 3 is expanded form." | `units/ReadingWritingNumbers.tsx:322`, keyIdea |
| E2-30, E2-29, E1-03 | Skip | Left alone. | — |

Vocabulary: `_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md` is updated for:
- the digit / worth line and the Key Idea
- the place frame in Practice
- "Count by 10s. What comes after 190?" and "Sam said 1100. Is he right?"
- "200 + 50 + 3 is expanded form."
- "Greater means bigger." at first use
- "is equal to", and that "=" in a number sentence is still read "equals"
- "We say … We write …"
- the bracket-free counting questions, plus a new row under "Words this lab avoids"

## 3. Changed files

No shared files changed. No other lab is affected.

- `MG5/PlaceValueTo1000Lab/diagrams/MovingPictures.tsx`
- `MG5/PlaceValueTo1000Lab/units/HundredsTensOnes.tsx`
- `MG5/PlaceValueTo1000Lab/units/CountingAndSkipCounting.tsx`
- `MG5/PlaceValueTo1000Lab/units/ReadingWritingNumbers.tsx`
- `MG5/PlaceValueTo1000Lab/units/ComparingNumbers.tsx`
- `MG5/PlaceValueTo1000Lab/units/ComparingNumbersTest.tsx` (also used by the Module Test)
- `_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md`

The shell, `logic.ts` and the other Test files are unchanged. The Test files still import only `logic.ts`, `Blocks3` and the shared engine.

## 4. New or rewritten student text

**Unit 1**
- Look here:
  - "Look here. The 4 is in the tens place. It is worth 40."
  - "Look here. The 3 is in the hundreds place. It is worth 300."
- Now you try:
  - "The digit {1} is in the {tens} place. It is worth {10}."
  - "The digit 0 is in the tens place. There are no tens."
- Key Idea: "The place of a digit tells its worth. In 342, the 4 is worth 40."
- Practice:
  - "Look at {840}."
  - "{840} = {8 hundreds}, ☐ tens and {0 ones}."
  - Hint "Look at the {tens} place."
  - Show me "The {tens} place has a {4}. {4 tens}."
  - Explain "{4 tens}."
  - Diagnoses:
    - "{40} is what they are worth. How many {tens}?"
    - "{8} is in the hundreds place. Look at the {tens} place." (and the same pattern for the tens and ones places)

**Unit 2**
- Look here: "Look here. Watch 1 more cube come in."
- Practice:
  - "Count by {tens}. What comes after {790}?"
  - "{Ben} counts by {10s}: {180}, {190}, …"
  - "{Ben} said {1100}. Is {he} right?"
  - Hint "You found {200}. Did {Ben} say {200}?"
  - Show me "After {190} comes {200}. {Ben} said {1100}."
  - Explain "Yes. {Ben} is right." / "No. {Ben} made a mistake."
  - Hint for the typed step "{190} and {10} more. 10 tens make a new hundred."
  - Diagnose "Count up, not down." (new on this step)

**Unit 3**
- Look here: "Look here. 4 hundreds are 400. That is the first part."
- Explore and Key Idea: "200 + 50 + 3 is expanded form."
- Voice only: "Look at 4, 0, 3." / "Write 4, 0, 3 in parts."

**Unit 4**
- Look here: "Look here. The words say the hundreds, then the tens, then the ones."
- Now you try: "We say {six hundred thirty-five}. We write {635}."
- Explore: "… 512 is greater than 498. Greater means bigger. 498 has two nines. It is still less."
- Check:
  - "Mia says 299 is greater than 301. Count the big squares next to 299. How many hundreds?"
  - "Count the big squares next to 301. How many hundreds?"
  - "Compare 456 and 465. The hundreds are the same. Count the sticks next to 456. How many tens?"
  - "Count the sticks next to 465. How many tens?"
  - "A big square is 1 hundred. Count the big squares."
  - "A stick is 1 ten. Count the sticks."
  - "Yes! The open side faces 421."
  - "2 tens. 1 ten. 421 has more tens. The open side faces 421."
- Practice:
  - "{The hundreds are the same.} Count the {sticks} next to {456}. How many {tens}?"
  - Hint "{A stick is 1 ten.} Count the {sticks}."
  - "Compare {700 + 30 + 4} and "{seven hundred thirty-four}"."
  - "{700 + 30 + 4} ☐ {734}"
  - Claim explain "{No}. {789} has {7 hundreds}. {913} has {9 hundreds}."
  - Claim Show me "… {Mia} made a mistake." / "… {Mia} is right."
- Voice only: sign buttons in Practice and Tests say "is equal to" (and "is greater than" / "is less than").

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (0 errors; this includes the Even/Odd files as they stand). |
| `npx eslint` on all lab files | 0 errors. The warnings are react-refresh "only-export-components" (already there before), plus 1 unused eslint-disable in the shell `MG5_PlaceValueTo1000Lab.tsx:214`. The shell is not touched this round, and that warning was there before. |
| `npx vite build` | Pass. Only the usual chunk-size warning. |
| Test import check | Pass (no Test file imports a unit file or `pvColors`). |
| `node scripts/english-check.cjs --grade 2` | 281 strings, 0% over 12 words. 7 flags, none real:<br>• 6 are "fixed preposition" on "in the tens place".<br>• 1 is "passive" on "200 + 50 + 3 is expanded form", where the checker sees only JSX gaps. |
| Brute force (`scratchpad/brute2.tsx`, 10,000 draws per bucket / Test question) | See below. |
| Pictures (Edge headless) | `pvr2-pics.png` and `pvr2-top.png` (paths below). I looked at both. |
| Help-ladder walk on iPad with spoken log | **Not done.** It needs a full harness with the engine shell and KCheck timing. The ladder was traced in code for every changed step, and the spoken text of Practice/Test was logged from the brute force. |

**Brute force.** This is round 1's script plus new checks:
- **Printed early:** any typed answer of 10 or more that is printed in the story or in an earlier step's prompt or explain.
- **Said early:** any words answer whose number is said as a number name (not digit by digit) before the pick.
- **Sign given early:** any sign answer whose comparison is said in the step just before it.

It also writes the spoken script (story, prompts, hints, Show me, explains, wrap-ups) for 2 draws per bucket and 1 per Test question: `scratchpad/r2script.txt`.

Results:
- 0 errors thrown.
- 0 answers out of range.
- 0 duplicate choices.
- 0 diagnoses that fire on the right answer.
- 0 "1 hundreds / tens / ones".
- 0 digit plurals in the voice.
- 0 printed-early answers.
- 0 sign answers said in the step before. The claim and Check Q4 issues are gone.
- `equal` and `checkCount` are clean.

Only expected flags remain:
- `expandedToNum` step 1: the number is said before "Which words say …?". The student has just typed that number, which the review agreed to leave (C2-19).
- "N hundreds, N tens and N ones is N." This is the approved sentence.
- U4 Test "Which number is less/greater … Type it." These print their answer by design.

The first run found the frame-step explain giveaway (section 1), which is now fixed. A final run after that fix is in `scratchpad/brute2-final.out`.

**Screenshots:** in `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\675385a7-62b0-45a6-a6b3-93ac186f5331\scratchpad\r2pics\`:
- `pvr2-top.png`:
  - Build 342 frames 11 and 12 (big squares ringed, then sticks ringed)
  - 403 frame 1 "4 hundreds. 400."
  - 299 → 300 frame 1 "1 more." (one violet cube)
  - 512 / 498 sign frame "512 is greater than 498. Greater means bigger."
  - the U1 no-picture frame problem after a miss (blocks in, empty tens spot ringed)
- `pvr2-pics.png`: the same, plus:
  - U1 Now you try (key line above the steppers; 3 lines under the picture, ending "The digit 1 is in the tens place. It is worth 10.")
  - U4 Now you try with "We say six hundred thirty-five. We write 635."

The temporary harness is static server-rendered HTML. It is in the scratchpad only; nothing was added to the repo.

## 6. Noticed, not fixed

- **U4 picture at 820 px:** in U4 Now you try (and every `TwoRows`), 6 or more big squares wrap onto a second row at the `sm` size (`pvr2-pics.png`: 635 and 628 show 5 squares, then 1 below). This was there before round 2. It may confuse counting "big squares next to 635".
- **U1 blocks problems repeat a question:** in the `zeroTens` blocks problem, "How many tens?" (0) is asked at step 1 and again as the place frame at the end, as the review asked. The no-picture problem, used half the time, avoids the repeat.
- The shell's unused eslint-disable at `MG5_PlaceValueTo1000Lab.tsx:214` (warning only).
- **Wording to watch:** the Practice "Is the count right?" Show me for the Yes/No step reads "After 190 comes 200. Ben said 1100." It is fine, but the English checker may prefer a verdict at the end.

## 7. Needs decision (for Mr. Lee)

1. **E2-36: "=" in number sentences.** The sign buttons now say "is equal to" everywhere. Number sentences such as "506 = 500 + 6" are still read "equals" by the shared voice (`shared/tts/mathSpeech.ts`).
   - Options:
     - (a) Accept: *is equal to* is the sign's name when comparing, and *equals* is read inside a number sentence (as in MG1). This is noted in `vocabulary.md`.
     - (b) Wrap every "=" in this lab in a spoken override (about 30 places, including Test strings).
     - (c) Change the shared voice map for all labs.
   - Recommended: (a).

Carried from round 1 (still open): C1-09 wording (now "200 + 50 + 3 is expanded form."), the E1-01 tab names, and MG1's "How many tens are in 36?".
