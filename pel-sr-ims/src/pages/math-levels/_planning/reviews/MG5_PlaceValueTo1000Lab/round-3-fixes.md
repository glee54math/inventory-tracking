# MG5 Place Value to 1000: round 3 fixes (2026-12-03, final)

## 1. Summary

**Fixed 10 of 10 Fix rows · Partly fixed 0 · Needs decision 0 · Not fixed 0.** Plus 1 small extra fix (a CFU praise printed the next step's answer; see the table). All checks pass. There is no round 4, so this run is the last check.

## 2. Item table

| ID | Status | What changed | file:line |
|---|---|---|---|
| C3-01 | Fixed | The blocks version of zeroTens / zeroOnes no longer ends with the place frame. `blocksProblem` lost its `frame` argument. | `units/HundredsTensOnes.tsx:509-526, :736, :743` |
| C3-02 + E3-40 | Fixed | The no-picture frame problem has **one** frame, on the zero place, then a typed "In 702, what is the 7 worth?". zeroTens asks the hundreds digit; zeroOnes asks the hundreds or tens digit. The two digits are drawn different, so "the 7" points to one digit only. Help for the worth step: a miss or hint shows the place chart with that column ringed; Show me also shows its worth (700). Diagnoses: the digit alone ("The 7 is in the hundreds place. Each hundred is 100.") and the wrong place ("The 7 is not in the tens place. Look at its place."), the same wording as Check Q2. | `units/HundredsTensOnes.tsx:664-729, :733-747` |
| C3-03 | Fixed | `TwoRows` gap 6 → 14 px. Rows of 5 kept. | `units/ComparingNumbers.tsx:36-38` |
| C3-04 | Fixed | The Unit 4 show-it (`compareFrames`) puts big squares in rows of 5. The 6th square wraps under the 1st, as in the still picture, and the second number moves down when the first one wraps. Sticks stay in one row with a gap after 5 (see §6), so the Explore pairs 512/498 and 347/372 look exactly as before. | `diagrams/MovingPictures.tsx:68-82, :514-518` |
| E3-38 | Fixed | "Look here. In 342, the 4 is in the tens place. It is worth 40." / "Look here. In 342, the 3 is in the hundreds place. It is worth 300." | `units/HundredsTensOnes.tsx:30-31` |
| E3-39 | Fixed | In numToExpanded, the number in the parts step is spoken "this number" (`data-tts-say`). Prompt: "Write this number in parts." Show me / explain: "this number = 700 + 30 + 5". The screen still shows the digits. The story keeps "Look at 7, 3, 5." | `units/ReadingWritingNumbers.tsx:434-448` |
| E3-41 | Fixed | Check Q3 praise: "Yes! 490 and 10 more is 500." checkCount Yes/No Show me: by 10s "190 and 10 more is 200. Ben said 1100."; by 1s it is unchanged. | `units/CountingAndSkipCounting.tsx:146, :495` |
| E3-42 | Fixed | The Test explains now read "629 is six hundred twenty-nine." (wordToNum, zeroWordToNum; also used in the Module Test). | `units/ReadingWritingNumbersTest.tsx:42, :86` |
| E3-43 | Fixed | Check Q3: "The 4 is in the hundreds place. Count the sticks." / "In 456, the 6 is in the ones place. Count the sticks." / "In 465, the 5 is in the ones place. Count the sticks." Practice `placeCountStep`: "The {d} is in the {place} place. Count the {pieces}." | `units/ComparingNumbers.tsx:209, :220, :489-491` |
| E3-44 | Fixed | `frameStep` diagnose: "40 is what the tens are worth. How many tens?" Left alone: `countStep` and Check Q1, where the blocks are on screen (the English checker said those are fine). | `units/HundredsTensOnes.tsx:500` |
| (extra) | Fixed | U2 Check Q2 praise "Good! Sam made a mistake. After 199 comes 200." stayed on screen above the follow-up "What comes after 199?" (answer 200). The twin had the same problem with Mia, 299 and 300. Now just "Good! Sam made a mistake." / "Good! Mia made a mistake." I found this with the caller's "nothing printed before it is asked" check, which no earlier review covered for the Check. | `units/CountingAndSkipCounting.tsx:92, :105` |

## 3. Changed files

All files are in this lab. **No shared files** were changed, so no other lab is affected.
- `MG5/PlaceValueTo1000Lab/units/HundredsTensOnes.tsx`
- `MG5/PlaceValueTo1000Lab/units/ComparingNumbers.tsx`
- `MG5/PlaceValueTo1000Lab/units/CountingAndSkipCounting.tsx`
- `MG5/PlaceValueTo1000Lab/units/ReadingWritingNumbers.tsx`
- `MG5/PlaceValueTo1000Lab/units/ReadingWritingNumbersTest.tsx` (also feeds Module Test #11)
- `MG5/PlaceValueTo1000Lab/diagrams/MovingPictures.tsx` (new `blocks5`/`rows5`, used only by `compareFrames`)
- `_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md` (the place-frame row now describes the round-3 Practice)

## 4. New or rewritten student text

- U1 Look here (2nd miss, Check Q2): "Look here. In 342, the 4 is in the tens place. It is worth 40." · "Look here. In 342, the 3 is in the hundreds place. It is worth 300."
- U1 Practice frame problem, step 2 (new):
  - prompt: "In 702, what is the 7 worth?"
  - hint: "Find the 7. It is in the hundreds place."
  - Show me / explain: "7 hundreds are 700." (also "4 tens are 40." for the tens; `isAre` handles 1: "1 hundred is 100.")
  - diagnoses: "The 7 is in the hundreds place. Each hundred is 100." · "The 7 is not in the tens place. Look at its place." (the tens version: "Each ten is 10." · "not in the hundreds place")
- U1 frame diagnose: "40 is what the tens are worth. How many tens?"
- U2: "Yes! 490 and 10 more is 500." · "190 and 10 more is 200. Ben said 1100." · "Good! Sam made a mistake." · "Good! Mia made a mistake."
- U3 (voice only): "Write this number in parts." · "this number = 700 + 30 + 5"
- U3 Test / Module Test explain: "629 is six hundred twenty-nine."
- U4: "The 4 is in the hundreds place. Count the sticks." · "In 456, the 6 is in the ones place. Count the sticks." · "In 465, the 5 is in the ones place. Count the sticks." · "The {d} is in the {hundreds/tens/ones} place. Count the {big squares/sticks/cubes}."

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass, 0 errors |
| `npx eslint` on the lab folder and shell | 0 errors. 36 warnings, all there before (react-refresh, plus the shell's unused eslint-disable at `:214`) |
| `npx vite build` | Pass. Only the usual chunk-size warning |
| Test import check | Unchanged. No Test file imports were touched |
| `node scripts/english-check.cjs --grade 2` (6 changed files) | 233 strings, 0% over 12 words. 9 flags, all the known false alarms: 8 "fixed preposition" on "in the … place" and 1 "passive" on "is expanded form" |
| Brute force (`scratchpad/brute3.tsx`, 10,000 draws per bucket / Test question) | **Now checks every typed answer, including 0 and 1**, against everything printed before it is asked. 0 errors thrown, 0 out of range, 0 duplicate choices, 0 diagnoses that fire on the right answer, 0 grammar flags. **zeroTens / zeroOnes: 0 early answers** (both versions). New small-answer hits are only coincidences of the same digit in another place, not real giveaways: U1 plain "How many ones?" = 4 after "4 hundreds"; regroup "tens left" = 1 after "1 hundred". The accepted flags from round 2 are unchanged (expandedToNum, the "N hundreds … is N" Test explains, and U4 Test "Which is greater? Type it."). Spoken script: `scratchpad/r3script.txt` |
| Check (CFU) answers printed early | Traced by hand for all 4 units (praise / show-it vs. the next answer). The only hit was U2 Q2, now fixed (extra row) |
| Pictures (Edge headless, static harness) | `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\675385a7-62b0-45a6-a6b3-93ac186f5331\scratchpad\r3pics\r3-pics.png`. I looked at it. It shows: the U4 two-number pictures with 6+ big squares (920/906, 723/388, Now you try 635/628), where each number's 2nd row is clearly apart from the next number; the show-it end frames for 612/389, 285/704 and 785/712, with big squares in rows of 5 and the second number moved down; Explore 512/498, unchanged; and the U1 frame problem's worth step, with the chart ringed and "900" shown |
| Help-ladder walk at iPad size with spoken log | Not done (needs the full engine harness). Traced in code, and the spoken text was logged from the brute force |

## 6. Noticed, not fixed

- **Sticks in the U4 show-it:** sticks are still one row with a gap after 5. The still picture (`Blocks3`) puts 6–9 sticks in rows of 5 (785/712: 8 sticks in one row in the show-it, 5 + 3 in the still picture). C3-04 named only the big squares, and wrapping the sticks would change the approved Explore 512/498 picture (498 has 9 sticks). If Mr. Lee wants the same layout for sticks too, the change goes in `blocks5` (`MovingPictures.tsx:74`).
- **Scratch harness:** the "ringed help" picture for U4 Practice rendered without its ring because of how my harness passed the help flag. This is a harness issue; the code was not changed there.
- The shell's unused eslint-disable at `MG5_PlaceValueTo1000Lab.tsx:214` (warning only, carried over).
