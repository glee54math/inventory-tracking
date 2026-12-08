# MG7 Time, Measurement & Data: round 7 fixes (elapsed-time redesign)

- **Date:** 2026-12-07 · **Fixer** · Input: `round-7-merged.md` (15 rows, all Fix). Nothing committed.
- **Grade:** 3 (held to `grade-3.md`; read-alone lines also to `grade-2.md`).

## 1. Summary

**15 of 15 rows Fixed** (1 Major, 7 Minor, 7 Polish): every finding in both round-7 reports plus the lead's Key Idea item (L7-01). 0 Partly fixed, 0 Needs decision, 0 Not fixed. Every reporter wording was used as written. No shared file was changed; the only CSS added is a lab-local, non-button box style.

## 2. Items

Paths are under `MG7/TimeMeasurementAndDataLab/units/` unless they start with `MG7/`. Line numbers are the files as they are now.

| ID | Status | What changed | Where |
|---|---|---|---|
| E7-01 (lead: always-true reply) | Fixed | The "Tens, then ones" cue fact is now about the length: "Same hour. 24 is 20 and 4. So adding tens, then ones worked well." (or "… is quick here too."). True in 30,000 of 30,000 lines. | `waysLogic.ts:255` `cueLine` |
| C7-01 | Fixed | `drawFor` redraws when a jump of the cue's way equals a jump of its pair (not 60). 0 of 100,000 draws now; way mix unchanged. | `waysLogic.ts:163-168` |
| C7-02 (lead: target 0%) | Fixed | `distinctTest` also tracks "how many minutes" answers (number steps whose prompt says "minutes", step or follow-up) and every "N minutes" printed in a prompt. A question is drawn again if its minutes answer is printed anywhere earlier or in its own prompt, or if it prints an earlier minutes answer. Only "N minutes" is tracked, so the other units never redraw. 0% in U2, U3 and Module Tests. | `testKit.ts:17-21, 38-52, 68-105` |
| C7-03 | Fixed | `samePair` never draws a length equal to the start minutes (end = 2 × start). 0 of 100,000. | `common.tsx:75-76` |
| C7-04 (lead: hold the space) | Fixed | A quiet dashed box "Watch both ways to compare." (210 px, the Compare box's measured height before a pick) sits where the Compare box opens; the box replaces it in place. Measured: Check button − box top = 226 px before and after it opens, so nothing below moves. | `MoreThanOneWay.tsx:213` (`COMPARE_H`), `:668-679`; `MG7/MG7_TimeMeasurementAndDataLab_styles.css:333` (`.tmd-compare-wait`) |
| E7-02 | Fixed | Two ways why step: "Why did you like it here?" (same as the Compare box). | `MoreThanOneWay.tsx:968` |
| E7-03 | Fixed | When does it end? step 2: "55 minutes is a little less than 1 hour. How many minutes back from 11:10?" Hint kept ("55 + ☐ = 60."). | `MoreThanOneWay.tsx:1259` |
| E7-04 | Fixed | Mia's claim: "She took the second jump away from the first." (Practice, U3 Test, Module Test share `miaWords`). No reply repeated the old claim. P(Yes | claim) still 0.50 / 0.50. | `waysLogic.ts` `miaWords`, comment `:294` |
| E7-05 | Fixed | Check q1: "Omar reads from 4:38 to 5:30. Find how long, two ways." then a new line "Way 1: Jump past, come back. Jump 1 hour from 4:38. What time is it?" | `MoreThanOneWay.tsx:383-385` |
| E7-06 | Fixed | q1 way-1 total, 68: "That adds the back jump. Take it away: 60 − 8."; q3 total, 32: "That adds the back jump. Take it away: 30 − 2." | `MoreThanOneWay.tsx:430`, `:342` |
| E7-07 | Fixed | q3 total, 72: "4:44 is before 5:00. Use only the minutes." | `MoreThanOneWay.tsx:342` |
| E7-08 | Fixed | Any way hint ends "… Add the two jumps: 30 + 4." (forward cases). | `MoreThanOneWay.tsx:1090` |
| E7-09 | Fixed | "Yes! 60 + 29. No new ten." | `waysLogic.ts` `reasonsFor` |
| E7-10 (lead: rename Mia) | Fixed | "Yes! She jumped forward twice, so she must add."; `landStep` "The minutes are right. Check the hour: 1 hour after 3:55." (or "30 minutes after 9:23"); Mia forward step-2 hint "How many minutes past 5:10 is 5:20?"; q3 tens, 20: "20 is the first jump. Now jump from 4:36 to 4:39."; Unit 2 names "Mia" → "Noor" in the Test **and** Practice name lists (so Unit 2 never uses Unit 3's checker). | `MoreThanOneWay.tsx:1121, 736, 1158, 264`; `ElapsedTimeAndIntervalsTest.tsx:19-20`; `ElapsedTimeAndIntervals.tsx:367-368` |
| L7-01 (lead: Key Idea same-hour line) | Fixed | Key Idea: "Look at the minutes first. Same hour? Use only the minutes. Add tens, then ones. Or jump past to an easy number, then come back. Either way works. End minutes more than start minutes? …" The cue words ("Same hour", "more than", "a little less", "a lot less") are unchanged on every screen. | `MoreThanOneWay.tsx:1315` |

## 3. Changed files

Lab files only (no shared file changed; no other lab affected):
- `MG7/TimeMeasurementAndDataLab/units/MoreThanOneWay.tsx`
- `MG7/TimeMeasurementAndDataLab/units/waysLogic.ts`
- `MG7/TimeMeasurementAndDataLab/units/testKit.ts` (lab-local; used by all 7 MG7 unit Tests and the Module Test, all re-checked)
- `MG7/TimeMeasurementAndDataLab/units/common.tsx` (`samePair`, used by Unit 2 Practice "How long?" and the end/start kinds)
- `MG7/TimeMeasurementAndDataLab/units/ElapsedTimeAndIntervals.tsx` (names only)
- `MG7/TimeMeasurementAndDataLab/units/ElapsedTimeAndIntervalsTest.tsx` (names only)
- `MG7/MG7_TimeMeasurementAndDataLab_styles.css` (new `.tmd-compare-wait`; not a button)

Vocabulary: no taught word added or removed ("an easy number" was already on the list).

## 4. New or rewritten student text

- `waysLogic.ts` `cueLine`: "Same hour. {d} is {tens} and {ones}. So adding tens, then ones worked well." / "… is quick here too."
- `waysLogic.ts` `reasonsFor`: "Yes! {a} + {b}. No new ten."
- `waysLogic.ts` `miaWords`: "She took the second jump away from the first."
- `MoreThanOneWay.tsx` Check q1: "Omar reads from 4:38 to 5:30. Find how long, two ways." / (new line) "Way 1: Jump past, come back. Jump 1 hour from 4:38. What time is it?"
- Check q1 way-1 total (68): "That adds the back jump. Take it away: 60 − 8."
- Check q3 total (32): "That adds the back jump. Take it away: 30 − 2."; (72): "4:44 is before 5:00. Use only the minutes."
- Check q3 tens step 2 (20): "20 is the first jump. Now jump from 4:36 to 4:39."
- `landStep`: "The minutes are right. Check the hour: 1 hour after {from}." / "… {n} minutes after {from}."
- Two ways why step: "Why did you like it here?"
- Any way hint (forward): "… Add the two jumps: {a} + {b}."
- Mia: "Yes! She jumped forward twice, so she must add."; step-2 hint (forward): "How many minutes past {mid} is {end}?"
- When does it end? step 2: "{len} minutes is a little less than 1 hour. How many minutes back from {mid}?"
- Compare placeholder: "Watch both ways to compare."
- Key Idea: "Add tens, then ones. Or jump past to an easy number, then come back. Either way works."
- Unit 2 name pool: "Noor" replaces "Mia".

## 5. Verification

1. `npx tsc --noEmit -p tsconfig.app.json`: **pass** (0 errors).
2. `npx eslint` on the 6 changed TS/TSX files: **0 errors** (14 old react-refresh warnings).
3. `npx vite build`: **pass** (only the old large-chunk warning).
4. Test/unit import check: unchanged (Tests still import `waysLogic` / `common` / `testKit`, never a unit file).
5. Brute force (esbuild bundle of the real files; scratch, deleted):
   - **C7-01** shared jump (not 60) between the cue's way and its pair: **0 / 100,000** (20,000 per way); equal jumps 0; back jump = total 0; `drawFor` never ran out of tries; the cue picks the drawn way 100%.
   - **C7-02** minutes answer printed in another question (or its own): **U3 0 / 30,000, U2 0 / 30,000, Module 0 / 10,000 (time slots 0 / 10,000)**. Time answers printed elsewhere 0; repeated questions 0; repeated trips 0.
   - **C7-03** samePair end = 2 × start: **0 / 100,000**.
   - **E7-01** "Tens, then ones" reply true: **30,000 / 30,000 (100%)**.
   - Reasons offered 136,361, false 0; old "makes no new ten" replies 0.
   - **Way balance** (U3 Test "how many minutes" questions, by cue): Tens, then ones 21.4%, Jump past (same hour) 21.4%, Jump past 19.1%, Jump 1 hour first 19.1%, Get to the hour 18.9% (round 6: 21.5 / 21.3 / 19.1 / 19.0 / 19.1).
   - **Mia:** P(Yes | "added") 0.500, P(Yes | "took … away") 0.500; step-2 answer printed in her words 0 / 20,000.
   - **No early answers / new wording rendered** (react-dom/server): Two ways why prompt "Why did you like it here?" 3,000 / 3,000; end-past step 2 new form 3,000 / 3,000 (no "come back"); Any way hint ending in a bare sum 0 / 5,000; Mia old "X to Y." hint 0 / 5,000.
6. `node scripts/english-check.cjs --grade 3` (5 files, 256 strings): **0 over 15 words**; 5 flags, all the old accepted "whole time / whole trip" lines.
7. Browser (headless Edge, 820×1180, touch; harness `pel-sr-ims/wfh-time-f7/` on Vite 9985, now deleted and stopped; fake clock to play the Watch pair). Screenshots in `screenshots/`:
   - `f7_u3_compare_wait.png`: the dashed "Watch both ways to compare." box at load.
   - `f7_u3_compare_open.png`: the Compare box after both sides played (opened at 83 s of fake clock). Check button − box top = 226 px before and after: no jump.
   - `f7_u3_cfu_q1.png`: q1 story line, then "Way 1: Jump past, come back. …" on its own line.
   - `f7_u3_cfu_q1_total_miss68.png`: 5:38 → 8 → 68 shows "That adds the back jump. Take it away: 60 − 8."
   - `f7_u3_end_step2.png`: "52 minutes is a little less than 1 hour. How many minutes back from 11:47?" with the hint "52 + ☐ = 60." after a miss.
   - `f7_u3_any_hint.png`: "Look at the minutes first. Same hour: 14 to 48. Use only the minutes. Add the two jumps: 30 + 4."
   - `f7_u3_key_idea.png`: the new Key Idea.
   The help ladder itself was not changed this round, so it was not walked again.

## 6. Noticed, not fixed

- **The Watch pair grows while it plays** (each played step adds a caption row, ~330 px over the pair), so a Check opened during the first play still moves down. This is the shared carousel's step list, not the Compare box; C7-04's box itself now moves nothing. Seen at `f7_u3_compare_wait.png` vs `f7_u3_compare_open.png`.
- **Unit 5 also uses "Mia"** (`WordProblemsWithMassAndVolumeTest.tsx:89, :119`, `sameUnitsQuestion` is a Module Test Yes/No slot: "Mia has … Can she add …?"). It can share a Module Test sitting with "Is Mia right?" (Mia's way). Out of this round's scope.
- English §5 note 2: "an easy number" is introduced in the Watch, but the reason "it ends in 0" comes only in a why reply.
- When does it end? step 2 now starts "{len} minutes is a little less than 1 hour." right after step 1's "{len} minutes is close to 1 hour." Two near-same openers in a row; the English checker may want one.

## 7. Proposed rules (from the reports; not edited into any rule file)

- (Grades 2–5, Compare ways; C7-01) In a "do it both ways" problem, no jump of the second way equals a jump of the first (apart from a whole hour); redraw.
- (All grades, Tests; C7-02) The no-answer-printed check covers number answers too: a typed number answer never equals a quantity of the same unit printed in another question of the sitting.
- (Grades 2–5; E7-01) A cue or reason that names a digit pattern must be checked at values that cross a ten; prefer a fact about the answer's own tens and ones.
- (All grades; E7-02) Don't quote an action name inside a question; say "it" or "this way".
- (Grades 2–5; E7-03 / E7-06) When a step is about a move on a picture, say the move did it, not the story's person.
- (All grades, device; C7-04) A box that opens later in Explore holds its space from the start (a quiet placeholder of the same height), so nothing under it moves.
