# MG2 Unit 7 "Adding Ones to a Number": fixes, round 2

- **Lab:** MG2 `AdditionAndSubtractionWithin20Lab` (shown as "Add, Take Away, and Make 10"), Unit 7, plus one Unit 1 Test generator (C2-04) and the shell's home line.
- **Round:** 2 · **Date:** 2026-11-29 · **Grade:** 1 (K–1 early-learner band) · **Input:** `u7-round-2-merged.md` (13 Fix rows, 1 of them answered by the user).
- **Not committed.**

## 1. Summary

**All 13 Fix rows are Fixed.** Needs decision: none. Not fixed: none. Two small choices the merged list didn't settle are in section 6.

The main change is for land-on-a-ten problems solved the Fill-the-ten way (36 + 4). The total (40) no longer shows anywhere before "So 36 + 4 = ?". That covers the done line, the strip and the caption. Step 2 now asks "How many of the 4 are left?". A new simulation check covers every bucket in both ways. It found 0 problems that show the total before the last step.

## 2. Item table

| ID | Status | What changed | Where |
|---|---|---|---|
| C2-01 + E2-01 + E2-02 | Fixed | Step 1 prompt unchanged in every bucket. When the ones land on a ten (rest 0): the step 1 done line is "36 needs 4 more."; the `filled` scene has no strip and its caption is "10!", and strip 1 ("36 + 4 = 40") appears only at `end`; step 2 is "How many of the 4 are left?" (answer 0), hint "36 needs 4. Do all 4 go in?", Show me "The 4 fill the ten. 0 are left.", done line "0 are left.", named message for typing 4 = the hint. New simulation check (section 5). | `units/AddingTwoDigitOneDigit.tsx:423, :434–456`; `diagrams/BaseTenBlocks.tsx:499` |
| E2-04 | Fixed | No new ten, Fill the ten: the step 1 done line is "86 needs 4 more. 2 is not enough." Typing the next ten (90) on the total step gets "The ten is not full. The tens stay the same." | `AddingTwoDigitOneDigit.tsx:423, :405` |
| C2-03 | Fixed | Challenge picture: the +10 is now 10 stacked orange cubes. At stage 2 the top orange cube fades (a 1 s fade during Show me) and gets the ✕, and a small orange "9" sits under the rest of the stick. The green 45 is not touched. Step 2's first-miss ring is on that top cube (`pointAt "top"`). Step 2 hint: "Take 1 cube off the new ten." | `BaseTenBlocks.tsx:948–1020`; `AddingTwoDigitOneDigit.tsx:643, :660` |
| C2-04 | Fixed (closest change) | `countOnSmallFirstNumberQuestion` uses a teen 10–15 and a small number from 5 to **min(9, 20 − big)**. For example: "6 + 13". | `units/CountingOnAndBackTest.tsx:77–92` |
| C2-05 + E2-05 | Fixed | Ones first, landing on a ten: the Show me and the Explore end caption are now "4 tens and 0 ones is 40." | `AddingTwoDigitOneDigit.tsx:531`; `BaseTenBlocks.tsx:524` |
| E2-06 | Fixed | Caption "2 from the 5 fill the ten." → "2 of the 5 fill the ten." | `BaseTenBlocks.tsx:490` |
| E2-07 | Fixed | CFU Q5 show-it: "Watch: start with 58. 2 of the 4 fill the ten. 60. 2 more is 62." | `AddingTwoDigitOneDigit.tsx:146` |
| E2-08 | Fixed | CFU Q2: "24 has 4 ones. Count the empty boxes." Practice: "`${big}` has `${N ones}`. Count the empty boxes." ("31 has 1 one.") | `AddingTwoDigitOneDigit.tsx:102, :427` |
| E2-09 | Fixed | "That is 60. Add the rest too." / "You added all 9 to 60. Add just the rest." | `AddingTwoDigitOneDigit.tsx:408–409` |
| E2-10 | Fixed | Smaller first, Fill the ten, done line: "Keep 65 whole. It is bigger." Ones first keeps "Start with 65. It is bigger." | `AddingTwoDigitOneDigit.tsx:579` |
| E2-11 | Fixed | Home line: "Count on, make 10, solve stories, and learn what = means. Then add ones to a number like 38." | `MG2_AdditionAndSubtractionWithin20Lab.tsx:89` |
| E2-12 | Fixed | Unit 7 vocabulary rows updated: the Key Idea, the "36 needs 4 more." done line, "of" not "from", a new row for "How many of the 4 are left? / 0 are left.", a new row for "86 needs 4 more. 2 is not enough. / The ten is not full. The tens stay the same.", "4 tens and 0 ones is 40.", and the Challenge hint and picture. | `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` (Unit 7) |
| C2-02 + E2-03 (user) | Fixed | Key Idea line 1 and the Explore line under Fill the ten: "Keep the bigger number whole. Fill its ten if you can. Then add the rest." Line 2 is unchanged. | `AddingTwoDigitOneDigit.tsx:272, :679` |

**Following the changes through:**
- **Tests:** the Unit Test and Module Test ask only for totals, plus the gap item, which is unchanged. No Test item used the old step-2 wording, and no Test wording needed to change.
- **CFU:** Q2 and Q5 were changed. Their Look here pointers, Practice buckets and Test items are unchanged.
- **Other labs:** no shared code changed, so no other lab is affected.
- **Try one like it:** already wired in this shell.

## 3. Changed files

- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/diagrams/BaseTenBlocks.tsx` (`fillTenScenes`, `AddNinePicture`; MG2 only)
- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/units/AddingTwoDigitOneDigit.tsx`
- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/units/CountingOnAndBackTest.tsx` (**Unit 1 Test**, one generator; it is also in the Module Test)
- `src/pages/math-levels/MG2/MG2_AdditionAndSubtractionWithin20Lab.tsx` (home line only)
- `src/pages/math-levels/_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`

No shared engine, diagram, TTS or component files changed this round.

## 4. New or rewritten student text

**Key Idea / Explore (Fill the ten tab):**
- "Keep the bigger number whole. Fill its ten if you can. Then add the rest."

**CFU:**
- Q2 why (4): "24 has 4 ones. Count the empty boxes."
- Q5 show: "Watch: start with 58. 2 of the 4 fill the ten. 60. 2 more is 62."

**Practice, Fill the ten:**
- Step 1, done line:
  - Lands on a ten: "36 needs 4 more."
  - No new ten: "86 needs 4 more. 2 is not enough."
  - New ten with some left over: unchanged, "38 + 2 = 40."
- Step 1, named message: "54 has 4 ones. Count the empty boxes." / "31 has 1 one. Count the empty boxes."
- Step 2 when the ones land on a ten:
  - Prompt: "How many of the 4 are left?"
  - Hint and named message: "36 needs 4. Do all 4 go in?" (adding 1: "39 needs 1. Does the 1 go in?")
  - Show me: "The 4 fill the ten. 0 are left." (unchanged)
  - Done line: "0 are left."
- Total step, named messages:
  - "That is 60. Add the rest too."
  - "You added all 9 to 60. Add just the rest."
  - No new ten, typed the next ten (both ways): "The ten is not full. The tens stay the same."
- Smaller first, done line: "Keep 65 whole. It is bigger."

**Practice, Ones first:**
- Total Show me when the ones land on a ten: "6 tens and 0 ones is 60."

**Picture captions (silent):**
- "2 of the 5 fill the ten." / "1 of the 9 fills the ten."
- Fill the ten, landing on a ten: the "filled" caption is "10!".
- Ones first end, landing on a ten: "4 tens and 0 ones is 40."
- Challenge: an orange "9" label (shown, not spoken).

**Challenge:**
- Step 2 hint: "Take 1 cube off the new ten."

**Shell:**
- "Count on, make 10, solve stories, and learn what = means. Then add ones to a number like 38."

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass |
| `npx eslint` on the 4 changed .tsx files | **0 errors.** 7 warnings, all from before this round: `react-refresh/only-export-components` ×6, and 1 unused-disable warning in the shell at :208. |
| `npx vite build` | Pass (47 s). Only the usual chunk-size note; no missing-export warnings. |
| Test/unit import check | Unchanged; pass. |
| `node scripts/english-check.cjs --grade 1` on the 4 changed .tsx files | 151 strings. Task and after-answer text: **0% over the limit.** 13 flags, all already known: 6 × *whole* ("keep … whole", user-approved); 3 × "times"/"numbers" in Unit 1 Test text this round didn't touch; "10 of them"; "→" in the silent strip; the shell hero's combined block. One new flag: `How many of the N are left?` ("1 are"). With N = 1 it reads "How many of the 1 are left?"; see section 6. |
| Scratch simulation on the **real** files, bundled with esbuild (scratchpad, not the repo; only `fillTenScenes`/`stripFor` were exposed for inspection) | **All targets met.** Details below. |
| Browser checks | **Not done.** Headless screenshots show a blank page for this app, so **no visual check was made.** Not yet seen on screen: the new Challenge stick (stacked cubes, fade, ✕, "9"), the "10!" caption hold, and the new end captions. They need a real browser or iPad pass. |

**Simulation details (5,000 Practice problems per bucket per way, 40,000 in all, with the way picked through the real `WayPick`):**
- **New 0-leak check:**
  - What it checked, for every bucket × way:
    - every prompt, done line and answer chip before the last step
    - the last step's prompt, minus its "= ?"
    - every picture scene up to the stop shown at the last step, including the scenes the earlier Show me's play: the caption, the strip values, and the `solved`/`end` flags
    - the real server-side render of every picture before the last answer (plain, ringed after a wrong try, and Show me), for 300 problems per combination
  - **Result: 0 of 40,000 showed the total** (target 0). It caught the old done line "36 + 4 = 40." when tested on that text.
  - **What it doesn't count:** the agreed target phrase "make 40" in the step 1 prompt and the matching gap caption. This is in 100% of land-on-a-ten / Fill the ten problems, by the curriculum decision.
- **Step counts:** both ways have the same count for every problem (0 differences).
- **Answers and named messages:** the last answer is always the total, and no named message fires on a right answer.
- **Grammar:** every named message was printed for every value 0–999. "1 one", "Keep the 1 ten too.", "1 fills the ten" and "Does the 1 go in?" are all correct.
- **Challenge:** the picture renders at every stage, the "9" shows at stage 2, and step 2 rings the top cube.

**Tests (100,000 sittings each):**
- Unit 7 Test: 0 repeated prompts and 0 same-pair sums.
- **Unit 1 Test: 0.**
- **Module Test: 0 repeats** (was 0.57%). 35 questions.
- The new Unit 1 item draws 20 distinct facts, from "5 + 10" to "9 + 11". All have small 5–9 < big 10–15, totals ≤ 20, and the right answers.

The scratch files are deleted.

## 6. Noticed, not fixed

1. **C2-04 range:** the merged range "small 5 to (20 − big)" would allow "10 + 10" when big = 10. That isn't small-number-first, so I capped small at 9.
2. **Adding 1 when landing on a ten** (39 + 1, about 1 problem in 9 of this bucket on the Fill the ten path): the prompt reads "How many of the 1 are left?". It is grammatical, but it sounds a little odd. I gave the hint a singular form ("39 needs 1. Does the 1 go in?"). The English checker could choose a special prompt for 1.
3. **The Fill the ten "split" caption is silent and still says "4 is 4 and 0."** It shows while step 2's Show me plays, when the ones land on a ten. The "4 = 4 + 0" in the Break apart box is the picture's form. Not in the merged list.
4. **"make 40"** in the step 1 prompt and the gap caption on land-on-a-ten problems: kept by the curriculum decision (same words in every bucket).
5. Still open from round 1: "You've mastered" in the MK1, MG3 and MG4 shells; the silent "Pick a way" re-prompt when sound is off; the old `BaseTenBlocks`/`countAlongMs` code that MG2 no longer uses; the `VISUAL_COMPONENT_TODO.txt` / style guide entries.
