# MG2 Unit 7 "Adding Ones to a Number": fixes, round 3 (final)

- **Lab:** MG2 `AdditionAndSubtractionWithin20Lab` (shown as "Add, Take Away, and Make 10"), Unit 7, plus one Unit 1 Test generator (C3-03).
- **Round:** 3 (final) · **Date:** 2026-11-29 · **Grade:** 1 (K–1 early-learner band) · **Input:** `u7-round-3-merged.md` (6 Fix rows covering 7 decisions).
- **Not committed.**

## 1. Summary

**All 6 Fix rows are Fixed.** Not fixed: none. Needs decision: 1. It is outside this list: other same-pair overlaps in the Unit 1 Test and the Module Test (section 6).

The land-on-a-ten step 2 now says the move before the question: "The 4 go in the ten. How many are left?". The silent caption now says "All 4 go in. 0 are left." The Ones-first path has its own message for a typed next ten. The smaller-first Show me on the Fill-the-ten path says "keep whole". The Unit 1 count-on item can no longer draw the typed small-first item's pair. The simulation still finds 0 problems that show the total early.

## 2. Item table

| ID | Status | What changed | Where |
|---|---|---|---|
| C3-01 + E3-01 | Fixed | Land on a ten, Fill the ten, step 2 prompt: "The 4 go in the ten. How many are left?" (adding 1: "The 1 goes in the ten. How many are left?"). Hint and named message for typing 4: "36 needs 4. Do all 4 go in?" (kept). Adding 1: "39 needs 1. Look at the empty box." Show me and done line unchanged. | `units/AddingTwoDigitOneDigit.tsx:435, :451` |
| C3-02 + E3-02 | Fixed | The `split` caption when nothing is left over: "All 4 go in. 0 are left." (adding 1: "The 1 goes in. 0 are left."). Captions with some left over keep "5 is 2 and 3." The Break apart box keeps "4 = 4 + 0". The same caption shows in the Explore 36 + 4 tab and in CFU Q4's show-it ("All 7 go in. 0 are left."). | `diagrams/BaseTenBlocks.tsx:496–498` |
| E3-03 | Fixed | No new ten, typed the next ten. Ones first: "No new ten this time. The tens stay the same." Fill the ten keeps "The ten is not full. The tens stay the same." | `units/AddingTwoDigitOneDigit.tsx:405` |
| E3-04 | Fixed (plus the caption) | Smaller first, Show me on the Fill-the-ten path: "Keep the bigger number whole: 65." Ones first keeps "Start with the bigger number: 65." The silent swap caption that plays during this Show me follows the same rule, since `way` is at hand (the English report allowed this). The Explore line under the 5 + 38 tab is unchanged; see section 6. | `units/AddingTwoDigitOneDigit.tsx:580`; `diagrams/BaseTenBlocks.tsx:483` |
| C3-03 | Fixed | `countOnLargerNumberQuestion` redraws when the first number is 10–15 and the second is 5 or more. That is the typed small-first item's pool, so "13 + 6" and "6 + 13" can't both come up. The item still draws 5–17 + 1–9 otherwise (for example 8 + 5, 13 + 4, 16 + 3), all totals ≤ 20. | `units/CountingOnAndBackTest.tsx:20–30` |
| E2-11 + E2-12 + E3-05 | Fixed | Vocabulary list: the shell line now reads "make 10" (`:89`). Updated rows for the step 2 prompt, hints and caption (C3-01/E3-01, C3-02/E3-02), the Ones-first message (E3-03), and the Fill-the-ten "Keep the bigger number whole: 65." (E3-04). | `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` rows 148, 149, 161, shell paragraph 170 |

**Following the changes through:**
- **Tests:** the Unit 7 Test and the Module Test ask only for totals, plus the gap item. No Test item uses the changed step 2, caption or message wording. The Unit 1 change also runs in the Module Test, which uses the same generator.
- **CFU:** no CFU text changed. CFU Q4's show-it caption is now "All 7 go in. 0 are left.", which matches its spoken line. The Look here pointers are unchanged.
- **Other labs:** no shared code changed.

## 3. Changed files

- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/units/AddingTwoDigitOneDigit.tsx`
- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/diagrams/BaseTenBlocks.tsx` (`fillTenScenes`; MG2 only)
- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/units/CountingOnAndBackTest.tsx` (**Unit 1 Test**, one generator; it is also in the Module Test)
- `src/pages/math-levels/_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`

No shared engine, diagram, TTS or component files changed.

## 4. New or rewritten student text

**Practice, Fill the ten, land on a ten, step 2:**
- Prompt: "The 4 go in the ten. How many are left?" / adding 1: "The 1 goes in the ten. How many are left?"
- Hint and named message, adding 1: "39 needs 1. Look at the empty box." (2–9 keep "36 needs 4. Do all 4 go in?")

**Practice, total step, no new ten, typed the next ten (Ones first only):**
- "No new ten this time. The tens stay the same."

**Practice, smaller first, Fill the ten, Show me (spoken):**
- "Keep the bigger number whole: 65."

**Picture captions (silent):**
- `split`, nothing left over: "All 4 go in. 0 are left." / adding 1: "The 1 goes in. 0 are left."
- Swap, Fill the ten: "Keep the bigger number whole: 65."

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass |
| `npx eslint` on the 3 changed .tsx files | **0 errors.** 6 warnings, all `react-refresh/only-export-components` from before this round. |
| `npx vite build` | Pass (48 s). Only the usual chunk-size note; no missing-export warnings. |
| Test/unit import check | Unchanged; pass. |
| `node scripts/english-check.cjs --grade 1` on the 3 changed .tsx files | 136 strings. **0% over the limit** in every kind. 13 flags, all known: 8 × *whole* ("keep … whole", user-approved; 2 are the new E3-04 lines), 4 × "times"/"numbers"/"them" in lines this round didn't touch, and "→" in the silent strip. The round-2 flag "How many of the 1 are left?" is gone. |
| Scratch simulation on the **real** files, bundled with esbuild in the scratchpad (not the repo). Only `fillTenScenes`, `sliceScenes` and `stripFor` were exposed. The way was picked through the real `WayPick` `onPick`. | **All targets met.** Details below. |
| Browser checks | **Not done.** Headless screenshots show a blank page for this app, so **no visual check was made.** The new captions, the "10!" hold and the Challenge stick still need a real browser or iPad pass. |

**Practice: 25,000 problems per bucket per way, 200,000 in all.**
- **0-leak check: 0 of 200,000** show the total before the last step. It checks every bucket × way. For each step before the last, it covers:
  - the prompt, hint, Show me, done line and answer
  - every named message for every value 0–999
  - the last prompt without its "= ?"
  - every scene caption and strip up to the stop shown at the last step, including the earlier Show me slices
  - the `solved`/`end` flags

  The agreed "make 40" in the step 1 prompt and the gap caption is excluded, as before.
- **Step counts:** the same for both ways in every bucket (no new ten 3, new ten 4, land on a ten 4, smaller first 5).
- The last answer is always the total (0 exceptions). No named message fires on a right answer (0).
- **Real text checked:**
  - 36 + 4, 39 + 1 and 53 + 7 (Fill the ten): the full step text and the caption list.
  - 86 + 2 / 64 + 3 / 36 + 2: typed the next ten on both ways.
  - 9 + 65 both ways: the swap caption and the Show me.

**Tests: 100,000 sittings each.**

| Test | Identical prompts | Count-on × typed small-first, same pair (C3-03) |
|---|---|---|
| Unit 7 Test | 0 | n/a. Any shared pair in either order: **0** |
| Unit 1 Test | 0 | **0** (was 1.14%) |
| Module Test | 0 | **0** |

The scratch files are deleted.

## 6. Needs decision / noticed, not fixed

1. **Needs decision: other same-pair overlaps (proposed rule 9, waiting for Stage 6).**
   - The merged fix (C3-03) covers only the count-on × typed small-first pair, and that pair is now at 0.
   - A wider scan counts any two questions in one sitting that show the same "a + b" or "a − b", in either order. It still finds overlaps the review didn't list. All of them were there before this round.
   - **Unit 1 Test:**
     - The count-back typed item and the count-back sequence choice show the same "12 − 3" in **9.96%** of sittings.
     - Start-from-known "15 + 5" × "What is 5 + 15?": 1.69%.
     - Start-from-known × small-first choice (reversed): 1.55%.
     - Count-on × order-rule ("13 + 3" / "3 + 13"): 1.54%.
     - Count-back simple × how-many-times (same order): 1.53%.
     - Count-on × small-first choice (reversed): 1.51%.
     - Start-from-known × order-rule (reversed): 1.41%.
     - Count-on × start-from-known (same order): 1.11%.
   - **Module Test:** about 50% of sittings share a single-digit pair across units. Examples: make-ten near ten × wrong-addend choice, about 4.4% each way; Unit 1 × Unit 5 facts, about 1–3% per item pair. The scan is a rough text match. It also counts pairs inside three-number sums and equations ("7 = 3 + 4"), so some of these aren't the same question.
   - **Options:**
     - (a) Leave as is. The builder rule counts identical prompts, and those are 0.
     - (b) If rule 9 is approved, give each Unit 1 item its own number pool, and add a per-sitting "no shared pair" redraw to the Module Test. That changes several generators in Units 1–6, so it is a new round.
2. **Explore 5 + 38 tab:** the read-aloud line under the picture still says "Start with the bigger number: 38." on both ways. On the Fill-the-ten tab the swap caption now says "Keep the bigger number whole: 38." and the key line below says "Keep the bigger number whole. …". I left it, as the English report allowed. Changing it would repeat the key line, and the CFU "Look here" pointer (`u7-swap`, "Start with the bigger number.") targets it.
3. **Kept hint:** for 2–9, the step 2 hint "36 needs 4. Do all 4 go in?" now partly repeats the prompt ("The 4 go in the ten."). The merged list kept it, so I did too.
4. Still open from earlier rounds:
   - "You've mastered" in the MK1, MG3 and MG4 shells
   - the silent "Pick a way" re-prompt when sound is off
   - unused old `BaseTenBlocks`/`countAlongMs` code
   - the `VISUAL_COMPONENT_TODO.txt` / style guide entries
   - a real-screen pass for Unit 7
