# MG5 Place Value to 1000 — Round 0 build (2026-12-03)

Builder: math-lab-builder (Stage 1 of build-math-lab). Spec: `mockup/index.html` + `_planning/Grade-2/PlaceValueTo1000Lab/plan.md` + `look-2026-12-03.md`.
Mr. Lee was away; decisions beyond the plan/mockup are marked **needs Mr. Lee's OK**.
Nothing committed. No shared files, no `MG2/`, no Even/Odd files touched.

## Files

| File | What changed |
|---|---|
| `MG5/MG5_PlaceValueTo1000Lab.tsx` | Rewritten from the MG4 shell: EarlyLearnerProvider (number pad), **no `lab-early`**, Watch first per student (`watchFirst="MG5PV:<student>:<unit>"`), Try one like it (lastMakeRef / retrySame / drawRef / owesRetry / useRetryDebts), CFU gate + `cfuJustPassed` latch, grade-2 shell text ("Finish the Check above. Then you can practice."). Export names kept (`PlaceValueTo1000Lab`). |
| `MG5/MG5_PlaceValueTo1000Lab_styles.css` | Green hundreds tone: `--qh / --qh-soft / --qh-text` (light + dark), `.qh-text`, `input.answer.qh`, `.tone-h` stepper. Old `select.answer` rules removed. |
| `diagrams/pvColors.tsx` (new) | GREEN/BLUE/ORANGE/VIOLET, `TONE_H`, `QH`, `T3`, `pv()` part-color text, `pvN`, `Digits` (digits in place colors), `BySkip` (voice says "fives"), `hundredsW/tensW/onesW`. |
| `diagrams/Blocks3.tsx` (new) | Still base-ten blocks to 999 (flats new), rows of 5, `ring`, `count` (count-along), `worth`, `plain` (Tests), `size`, `violetTens`, `rowValue`, dashed spot for a 0 part. |
| `diagrams/FramePlayer.tsx` (new) | Frame-list animation player (useRun, StepSay captions, CSS slides). |
| `diagrams/MovingPictures.tsx` (new) | All Explore players: Build, TenTens, CrossOne, CrossTens, Hundreds, Hop, ThreeWays, Compare, Signs; `MiniChart`, `WordsColored`, `PartsColored`. |
| `diagrams/SkipLine.tsx` (new) | Number line for Unit 2 CFU/Practice/Test ("?" boxes, hop arc, landmarks, `plain`). |
| `diagrams/PlaceValueChart.tsx` | Rewritten: place colors, `ringPlace`, `showValues`, `plain`. |
| `diagrams/BaseTenBlocks.tsx`, `diagrams/CountingTrack.tsx` | **Deleted** (no longer used). |
| `units/*.tsx`, `units/*Test.tsx`, `units/ModuleTest.tsx` | All 4 units rebuilt (below). No `<select>` anywhere. |

## Explore (all units)

Each unit: `ExploreCarousel layout="pair"` (two examples side by side, own Play/Stop, spoken captions) + an extra tab, Look-here spots on each example, then **Now you try** (steppers / sandbox), then the Check.

| Unit | Pair | Extra tab(s) | Now you try (default) |
|---|---|---|---|
| 1 Hundreds, Tens, Ones | Build 342 \| Build 304 ("No tens. Write 0.") | 10 tens make 100 | H/T/O steppers, 215; blocks + chart + "215 is 2 hundreds, 1 ten and 5 ones" + "215 = 200 + 10 + 5" |
| 2 Counting | 299 → 300 \| By 10s 280 → 310 | By 100s to 1000; By 5s from 47 | Count by 1/2/5/10/100 + Start at; default by 2s from 594; start capped so the count stays ≤ 1000 |
| 3 Three ways | 253 three ways \| 403 no tens | 340 no ones | H/T/O steppers, 279; number, parts, words; note for a 0 place |
| 4 Comparing | 512 & 498 ("498 has two 9s. It is still less.") \| 347 & 372 | Which way it points | Two numbers by steppers (635, 628) + tap a sign; checks before praising, rings the deciding place on a wrong tap |

Colors: hundreds green, tens blue, ones orange, violet only for moving/bundling pieces and signs. Color words in Explore/CFU/Practice; none in Tests.

## Check for Understanding — exact text (KCheck, one question at a time)

Help ladder on every question: 1st miss = reason + ring on the picture; 2nd = "Look here" to the Explore spot; 3rd = show it (animation/count-along).

### Unit 1 (LOOK: Build 342 / Build 304 / 10 tens make 100)
1. Picture 4 flats, 6 sticks, 1 cube. "How many hundreds?" → **4** (typed) → "How many tens?" **6** → "How many ones?" **1** → "What number is it?" **461**.
2. "In 735, what is the 3 worth?" pick 3 / 30 / 300 → **30**; then "What is the 7 worth?" **700** (typed).
3. Picture 6 flats, 0 sticks, 7 cubes. "How many tens?" **0** → "What number is it?" **607**.
4. Picture 14 sticks (row of 10 + 4). "10 tens make how many?" **100** → "14 tens. How many hundreds can you make?" **1** → "10 tens went into the hundred. How many tens are left?" **4** → "What number is it?" **140**.

Typed vs pick: 4/4 questions have typed steps; steps 11 typed, 1 pick.

### Unit 2 (LOOK: 299 to 300 / count by 10s past 300 / by 5s from 47)
1. Picture 399 blocks. "Count by 1s: 397, 398, 399, ☐" **400** → "What comes after 400?" **401**. Show: CrossOne 399 → 400.
2. "Sam counts 198, 199, 1100. Is he right?" Yes/No → **No**; twin "Mia counts 298, 299, 2100. Is she right?" (**No**). Then "What comes after 199?" **200** (twin: "What comes after 299?" **300**).
3. "Count by 10s: 470, 480, 490, ☐" **500** → "Count by 10s: 470, 480, 490, 500, ☐" **510**. Show: CrossTens.
4. "Count by 5s: 23, 28, 33, ☐" **38** → "…, 38, ☐" **43**. Number line with grey 5s marks; show: hops. Wrong 35 → "35 is a number we say by 5s from 0. This count starts at 23. Add 5 to 33."

Typed vs pick: 4/4 with typed; steps 7 typed, 1 pick (+ twin).

### Unit 3 (LOOK: 253 three ways / 403 no tens / 340 no ones)
1. Blocks 1 flat, 6 sticks, 8 cubes. "The blocks show a number. What are the hundreds worth?" **100** → "What are the tens worth?" **60** → "What are the ones worth?" **8** → "100 + 60 + 8 = ☐" **168**.
2. "Write 506 in parts. What is the first part?" **500** → "506 = 500 + ☐" **6** → "How many tens are in 506?" **0**.
3. "Which words say 706?" seven hundred six / seven hundred sixty → **seven hundred six**; twin "Which words say 805?" (eight hundred fifty / **eight hundred five**). Then 'Write "seven hundred sixty" as a number.' **760** (twin: "eight hundred fifty" **850**).
4. 'Write "five hundred forty-two" as a number.' **542** → "542 = 500 + ☐ + 2" **40**.

Typed vs pick: 4/4 with typed; steps 10 typed, 1 pick (+ twin).

### Unit 4 (LOOK: 512 and 498 / 347 and 372 / which way it points)
1. Two rows of blocks. "Which number has more hundreds?" 612 / 389 → **612**; twin 285 / 704 → **704**. Then "612 ☐ 389" (tap > = <) **>** (twin: "285 ☐ 704" **<**).
2. "Mia says 299 is greater than 301. 299 has two 9s. How many hundreds are in 299?" **2** → "How many hundreds are in 301?" **3** → "Is Mia right?" **No** (show: compare + "299 has two 9s. It is still less.").
3. "Compare 456 and 465. The hundreds are the same. How many tens are in 456?" **5** → "How many tens are in 465?" **6** → "456 ☐ 465" **<**.
4. 'Write "four hundred twenty-one" as a number.' **421** → "421 ☐ 412" **>** → "Read it: 421 is ___ 412." greater than / less than → **greater than**.

Typed vs pick: 3/4 questions start typed (Q1 is pick-only); steps 5 typed, 6 picks.

**Lab total: 15 of 16 questions have typed answers** (rule ≥ 40%: met).

## Practice

| Unit | Buckets | Notes |
|---|---|---|
| 1 | plain, zeroTens, zeroOnes, multipleOf100, **digitWorth (new)**, regroup | Count steps then "What number is it?"; ring on miss, count-along Show me; named mistakes (67 for 607, swapped digits, sum of digits). digitWorth = tap worth of one digit, type the other. Regroup 11–29 tens: rows of 10 + "100" beside each. |
| 2 | count1, skip2, skip5, skip10, skip100, offsetStart, **checkCount (new)** | 3 next numbers on a SkipLine; crossing Show me plays CrossOne/CrossTens; "1100" mistake named. checkCount Yes/No balanced (48–50% Yes), then typed. `reintroEverySolved: 20` kept. |
| 3 | numToWord, wordToNum, numToExpanded, expandedToNum, zeroPlace | Parts sentences use number blanks only (no selects). Chart hidden while the student writes the number. A third of expandedToNum mixes the order (2 + 300 + 40). |
| 4 | diffHundreds, diffTens, diffOnes, equal, formCompare, **claim (new)** | Typed place counts, then tap sign. Trap pairs (fewer hundreds gets the big tens/ones). claim Yes/No balanced. |

Typed share of Practice steps (brute force, 400 per bucket): U1 94%, U2 95%, U3 60%, U4 53%.

## Tests (10 each, pass 9) and Module Test (20, pass 19)

No colors, grey blocks/line (`plain`), hints only point where to look.
- U1: blocks→number, tens in n, blocks no tens→number, ones in x x0 (0), hundreds-only blocks, tens worth (tap), hundreds worth (tap), tens make 100 (10), N tens is what number (tap), "h hundreds, 0 tens and o ones" (typed). 7 typed.
- U2: by 1s / 2s / 5s / 10s across a hundred (typed), by 100s to 1000, by 5s from an off start (typed), by 10s tap with "1100" choice, by 100s tap, by 10s off start tap, Yes/No count check. 6 typed.
- U3: words tap, words→number, missing part, parts→number, zero words tap, zero words→number, parts with 0 tens tap, mixed-order parts, teen words tap, h00 + o tap. 5 typed.
- U4: sign taps (hundreds/tens/ones/equal/words), which greater tap, which less typed, which greater typed, claim Yes/No, read the sign. 2 typed.
- Module: 5 per unit, 10 typed / 10 tap.

## Decisions — needs Mr. Lee's OK

1. **Green is a lab-local 4th tone** (`TONE_H = "h"` cast + CSS vars in the MG5 stylesheet), because shared tones are a/b/c only.
2. U1 Q2 follow-up asks "What is the 7 worth?" (700) instead of "735 = 700 + ☐ + 5" (that would repeat the 30 just tapped).
3. U3 Q1 uses **168** (not 268) so the Look-here example (253 = 200 + …) doesn't show its first answer.
4. U3 Q1 split into 4 typed steps; U3 Q2 adds "How many tens are in 506?" (0).
5. U4 signs varied across questions (>, <, <, >) so "always >" doesn't pass; U4 Q4 adds a "Read it: 421 is ___ 412" pick.
6. New Practice buckets **digitWorth** (U1), **checkCount** (U2), **claim** (U4) — each from a CFU question idea; they are in `requiredBuckets`, so stars need them.
7. U2 Practice: count1/skip buckets start 2–4 steps before a hundred so the crossing is always one of the 3 asked numbers; skip100 starts at 100–600 (ends ≤ 1000).
8. U3 Practice: no "zero" words in the expanded-form trap (e.g. "400 + 0 + 3" is true, so not used as a wrong answer).
9. Tests keep 1000 only in Unit 2 (by 100s to 1000).
10. Unit test typed share is low in U4 (2/10) — comparing is mostly a sign tap. Could add typed "which is greater" items if wanted.
11. Watch-first key `MG5PV:<student>:<unit>` (Even/Odd uses `MG5:`), so the two MG5 labs don't share it.

## To move to shared later
- 4th tone (green hundreds): `pvColors.tsx` TONE_H/QH/T3 + the `--qh` CSS vars → `shared/components/colorWords` + `controls` + `lab-base.css`.
- `FramePlayer.tsx` (generic frame-list animation).
- `Blocks3.tsx` (base-ten blocks with hundreds flats) → next to `shared/anim/BaseTenBlocks`.
- `SkipLine.tsx` (counting number line).
- `BySkip` (voice "fives" for "5s") → `shared/tts/mathSpeech` DECADES should handle "2s/5s/100s".

## Verification
- `npx tsc --noEmit -p tsconfig.app.json`: **passed** for all MG5 Place Value files. (At the very end it showed 4 errors in `MG5/EvenOddAndArraysLab/units/ArraysAsEqualAddendEquations.tsx` — the other builder's in-progress file; not touched. An earlier full run passed with 0 errors.)
- `npx eslint` on all touched files: 0 errors (only the usual react-refresh warnings).
- `npx vite build`: **passed** (built in ~25 s).
- `node scripts/english-check.cjs --grade 2`: 7 flags → fixed 5 (echo questions, long hint, passive, if-first); 2 left ("The 3 is in the tens place." — fine).
- Brute force (throwaway script, vite SSR): 400 problems per bucket, every step state + help + Show me picture rendered: no crashes, no duplicate choices, no diagnose firing on a right answer, Yes/No buckets balanced, each test = 10 questions, module = 20. Fixed 2 bugs found: "0100" diagnose for 100; duplicate choices in the off-start by-10s test item.
- Server render of every unit's Explore + Check + key idea: OK.
- Edge headless screenshots (temp harness, 1024 wide) of Explore + Check 1 for Units 1 and 4: layout, colors, pair pictures, number pad look right. **Not checked**: the shell inside the real student portal (needs login), the 5 screen sizes for number-pad placement, animations frame by frame, read-aloud voice, wrong-answer/Look-here flows on screen.
