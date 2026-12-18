# MG8 Angles & Protractor — Round 3 fixes (final round)

Fixer run 2026-12-17. Source: `round-3-merged.md` (with `round-3-curriculum.md`, `round-3-english.md`).
All files are in `src/pages/math-levels/MG8/` unless a path says otherwise. Nothing committed. No shared code changed.

## Summary

- **Fixed:** all 11 Fix rows (C3-01 … C3-07, E3-48 … E3-51).
- **Skipped:** C3-08 (per the merge).
- **Not touched:** the "Carried, not fixed here" shared items (E2-40, em-dash fill-in line / generic fallback, PictureBox 520 px, empty dashed box, E2-47).
- **Needs decision:** none. One part of C3-01 can't be tested headless: the real iPad keyboard (see C3-01 row).

## Items

| ID | Status | Change | Where |
|---|---|---|---|
| C3-01 (lead call) | Fixed (keyboard part checked by code only) | Removed round 2's landscape pin (CSS) and the shell's `data-kb-open` watcher. New lab-local `useKeepWorkInView` on the Practice panel: when a step starts, a miss shows its reason, the hint / Show me button / Show me opens, or the problem is finished, it scrolls so the picture's top and the whole active step are on screen when they fit; if not, as much of the picture as fits with the whole step; if the step itself is too tall, from its reason (or Show me) down to its buttons. A ResizeObserver on the picture keeps Got it on screen while a Show me step list grows. It measures the visible part of the page with `visualViewport` (so the iPad keyboard counts, and it re-runs on its resize) and stays under the pinned unit list on narrow screens. | MG8_AnglesAndProtractorLab.tsx:43–184, :391–392, :458; MG8_AnglesAndProtractorLab_styles.css:435–437 |
| C3-02 | Fixed | Unit 3 "90° by eye" Watch steps: right angles are big wedges (r 50) numbered 1, 2 (1–4), blue / orange in turn, popping in one by one about 1 s apart. Captions count them: "Count the right angles: 1, 2. Side by side, they make one straight line, a straight angle." / "Count the right angles: 1, 2, 3, 4. They go all the way around, a full turn." No total said (the Check asks "How many 90° angles make a full turn?", so the merge's "Four right angles make a full turn" was left out; the count is the teaching). LOOK.full now says "Look here. Count the right angles that go all the way around." Watch reserve unchanged: 0 px movement below the Watch at 1180×820 and 820×1180 across all steps. | diagrams/u3Scenes.tsx:70–96; diagrams/AngleNode.tsx (`NWedge.delay`); units/DrawAnAngle.tsx:35 |
| E3-48 | Fixed | "How many right angles make this angle?" hint → "A right angle is 90°. How many 90s make 180?"; "How many straight angles make a full turn?" hint → "A straight angle is 180°. How many 180s make 360?". Brute force: 0 hints of the form "… + … = ?". | units/DrawAnAngle.tsx:344, :394 |
| C3-03 | Fixed | Named reasons, lab-local: U1 Turns 90 on a turn of 2+ quarters → "That is one quarter turn. This turn is more. Count all the quarter turns."; clock story minutes (15 × quarters) → "That is 30 minutes. How many degrees did the hand turn?"; U2 Between the marks: the angle typed → "That is the angle. How far is it from 90°?", ±10 → "Close. Check the tens."; U2 Place it yourself (other numbers) ±10 → "Count the tens again."; U3 Pick the dot (both follow-ups) ±10 → "Count the tens again."; U4 Add the parts ±10 → "Add the tens again."; U1 In between (how many more to a right angle, "It turns k° past", how far from a right angle) and U3 Right and straight (to a straight angle, how far from 90°, degrees to a full turn) ±10 → "Close. Check the tens.". Brute force: none of these spots gives the generic line for ±10 any more; no reason prints this or a later box's answer. | units/AnglesAreTurns.tsx:403–418, :562, :567, :597; units/MeasureWithAProtractor.tsx:334, :368; units/DrawAnAngle.tsx:335, :365, :378–400, :469, :496; units/AddAndFindAngles.tsx:260 |
| C3-04 | Fixed | U1 "In between", picture way below 180°: half the draws ask "Is this angle acute or obtuse?" FIRST (no number in it, decided from the picture; its Show me counts the quarter turn); the other half ask no kind. The kind is never asked after the range. 10,000 draws: kind first 1,610 of 4,942 picture draws (acute 791 / obtuse 819), 0 asked after the range, 0 kind lines printing a later answer. | units/AnglesAreTurns.tsx:536–580 |
| C3-05 | Fixed | Every by-eye follow-up in U3 "Right and straight" (15° / 30° / 45° / 60° fill, "angles like this" to 180 / 270 / 360, right angles in 180) has a Show me picture (`countFrames`): the angle made, then the small angles side by side from the black ray, numbered, popping in about 0.8 s apart ("Put 60° angles side by side to fill a straight angle. Count them: 1, 2, 3."), ending "That is 3.". "How many more degrees would make a full turn?" shows the dashed orange rest of the turn, then "360 − 90 = 270". Got it waits for it (`showMeHoldMs`). | diagrams/u3Scenes.tsx:100–130; units/DrawAnAngle.tsx:375–405 |
| E3-49 | Fixed | U3 Check Q2 reason for 145 → "That is how far it is from a straight angle, 180°. A right angle is 90°." (the lab's usual line for this slip). | units/DrawAnAngle.tsx:136 |
| E3-50 | Fixed | All 15 "That adds." / "That subtracts." / "That adds them." / "That adds the whole and the part." reasons now start "You added." / "You subtracted." / "You added them." / "You added the whole and the part.". 0 left (grep). | units/AddAndFindAngles.tsx (10 lines); units/AnglesAreTurns.tsx:632; units/DrawAnAngle.tsx:136, :421, :426; units/MeasureWithAProtractor.tsx:432 |
| E3-51 | Fixed | "Take the smaller number from the bigger one." → "…away from the bigger one." U2 Between the marks: "That is the reading on the other numbers. Compare with 90." → "That is how far it is from a straight angle, 180°. Compare with 90°." | units/AnglesAreTurns.tsx:595; units/MeasureWithAProtractor.tsx:334 |
| C3-06 | Fixed | `partsPic` takes `found`; the third part stays orange (filled, no dashes) once n is found (Show me end / done picture). | diagrams/u4Scenes.tsx:17–25, :139 |
| C3-07 | Fixed | At ≤ 860 px the unit list shows short names (Turns, Measure, Draw, Add); wider screens keep the full titles. At 820 the list is 2 rows (units on one, Module Test on the next, about 97 px). | MG8_AnglesAndProtractorLab.tsx:42, :572–577; MG8_AnglesAndProtractorLab_styles.css:439–452 |
| C3-08 | Skip | Per the merge. | — |

## Changed files

- `MG8/MG8_AnglesAndProtractorLab.tsx` (shell: `useKeepWorkInView`, keyboard watcher removed, short rail names)
- `MG8/MG8_AnglesAndProtractorLab_styles.css` (pin removed; short-name rules)
- `MG8/AnglesAndProtractorLab/diagrams/`: `AngleNode.tsx` (`NWedge.delay`), `u3Scenes.tsx` (`benchFrames` counted wedges, new `countFrames`), `u4Scenes.tsx` (`found`)
- `MG8/AnglesAndProtractorLab/units/`: `AnglesAreTurns.tsx`, `MeasureWithAProtractor.tsx`, `DrawAnAngle.tsx`, `AddAndFindAngles.tsx`
- `_planning/Grade-4/AnglesAndProtractorLab/plan.md` (Round 3 changes; the round-2 pin line marked removed). `vocabulary.md` unchanged (no new taught word; "minutes" is from MG7 Time).
- `src/pages/admin-glossary/glossaryData.ts` ("iPad protractor (move, turn, draw)": round 3 sentence on the removed pin and the new scroll)
- No shared files. No Test or Module Test file changed (no Test question shows a changed idea).

## New or rewritten student text

- U3 Watch (90° by eye): "Count the right angles: 1, 2. Side by side, they make one straight line, a straight angle." / "Count the right angles: 1, 2, 3, 4. They go all the way around, a full turn." Look here: "Look here. Count the right angles that go all the way around."
- U3 Show me (by-eye follow-ups): "This angle is 90°." / "This angle is 180°." / "Put right angles side by side to fill a full turn. Count them: 1, 2, 3, 4." / "Put 15° angles side by side to fill a right angle. Count them: 1, 2, 3, 4, 5, 6." (also 30° / 45° / 60° to a straight angle, right angles to 180 / 270) / "That is N." / "The dashed orange turn goes on to the black ray. It finishes the full turn." / "360 − 90 = 270. It needs 270° more."
- U3 hints: "A right angle is 90°. How many 90s make 180?" / "A straight angle is 180°. How many 180s make 360?"
- U3 Check Q2 (145): "That is how far it is from a straight angle, 180°. A right angle is 90°."
- U1 Turns: "That is one quarter turn. This turn is more. Count all the quarter turns." / "That is {15, 30, 45} minutes. How many degrees did the hand turn?"
- U1 In between (kind first): "Is this angle acute or obtuse?" / hint "Compare it with a right angle, a square corner." / "Yes! It is less than a right angle." / "Right! It is more than a right angle." / "An obtuse angle is more than a right angle. This one is less." / "An acute angle is less than a right angle. This one is more."
- U1 kind hint: "A right angle is 90°. Take the smaller number away from the bigger one."
- U2 Between the marks: "That is how far it is from a straight angle, 180°. Compare with 90°." / "That is the angle. How far is it from 90°?" / "Close. Check the tens."
- ±10 lines (several spots): "Close. Check the tens." / "Count the tens again." / "Add the tens again."
- "You added. …" / "You subtracted. …" / "You added them. …" / "You added the whole and the part. …" (15 reasons, rest of each line unchanged).

## Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (0 errors) |
| eslint lab folder + shell + glossaryData.ts | Pass (0 errors; 89 warnings, all react-refresh/only-export-components) |
| `npx vite build` (scratch outDir) | Pass, no import warnings |
| Test/unit import check | No Test file touched; no new unit ↔ Test import |
| `node scripts/check-tab-stars.mjs` | Pass ("Every unit with kinds can show tab stars") |
| english-check grade 4 (changed files) | 0 of 650 strings over 18 words; 20 flags, all the accepted round-2 ones (passive "is cut / split / slanted", N placeholders, "whose") |
| Brute force, 10,000 draws per Practice kind + 1,000 sittings of every Unit Test and the Module Test (Vite SSR) | 0 errors. Wrong-answer walk (±10, ±1, 90, 180, 360, 15, 30, 45 on every typed step): no reason prints this or a later answer except the by-design echo of a typed other-color reading ("45 is on the orange numbers", pre-existing). Every C3-03 spot now has its own line for ±10. C3-04 spread above. C3-05: every by-eye follow-up has a Show me picture and a hold; follow-up spread 6–9% each of the kind's draws. 0 "… + … = ?" hints. |
| C3-01 elementFromPoint check (every input, button, feedback, hint, Show me text in the active step), headless Edge port 9354, touch on, sound on (stub) | 0 covered and 0 off screen in every state walked: U2 Between the marks and U3 Draw it at 1180×820, 1366×1024 and 820×1180 (step start, 1st miss, 2nd miss, Show me open, Got it enabled, next step); U4 Add the parts at 1180×820; U1 Turns / In between and U4 Three parts at 820×1180. Show me step lists grow to about 780 px; Got it stayed on screen as they grew. |
| Keyboard | Not testable headless (no on-screen keyboard). By code: the visible area is `visualViewport`, and the check re-runs on its resize. |
| Right / wrong walks | U2 step 2: 105 typed → "That is the angle. How far is it from 90°?"; 25 → "Close. Check the tens."; 75 → "That is how far it is from a straight angle, 180°. Compare with 90°."; right → "Solved, with help." + Try one like it. U1 clock "from 6 to 12": 90 → quarter-turn line; 30 → "That is 30 minutes. …". U1 In between kind first: a wrong "acute" → "An acute angle is less than a right angle. This one is more." + hint, Look here counts the quarter. U3 by-eye 180, "How many 60° angles fill this angle?": two misses → Show me draws 1, 2, 3 and ends "That is 3."; Got it on screen. U4 Three parts, one missing: Show me end shows n (34°) orange. |
| Watch movement (C3-02) | U3 Explore, every step of every example: the Check button's page position did not move (2028 px at 1180×820, 2142 px at 820×1180). |

Screenshots: `screenshots/round-3-fixes/` — `r3f-u2-between-{1180,1366,820}-{miss1,showme,gotit}.png`, `r3f-u2-between-1180-step2.png`, `r3f-u3-draw-{1180,1366,820}-{miss1,showme,gotit}.png`, `r3f-u3-draw-1180-step2.png` (C3-01); `r3f-c302-two-1180.png`, `r3f-c302-full-1180.png` (C3-02); `r3f-c305-showme-count-820.png`, `r3f-c305-showme-end-820.png` (C3-05); `r3f-c306-three-showme-end-820.png` (C3-06); `r3f-c304-kindfirst-820.png` (C3-04, and the 2-row unit list for C3-07); `r3f-c303-clock-820.png` (C3-03); `r3f-u4-add-1180-step2.png`.

## Shared needs (logged, not edited)

- Keeping the work on screen in Practice (`useKeepWorkInView`) is lab-local. StepProblem already does a smaller version for boards (`problem.board` scrollIntoView). A shared version in StepProblem would help any lab with a tall one-column picture (Stage 6 candidate, with the proposed "pinned pictures never cover the work" rule).
- The carried items in the merge are unchanged.

## Noticed, not fixed

- Common ±10 slips still get the generic line where the merge didn't list them: U1 In between story "How many degrees is the angle?" and its "How many more degrees make a full turn?"; U1 Turns 180 / 270 / 360 boxes; U1 Fill a turn; U3 Right and straight words "How many more degrees make a full turn?"; U4 Three parts "The two parts you know make ☐°"; U2 Compare ways Way 1.
- Show me in U3 Draw it holds Got it about 45–50 s at Slow speed (6 frames); it was the same before this round.
- Hint coincidences where the hint's numbers equal the answer (e.g. "90 − 45" for 45, "Count up from 45 to 90") are the C3-08 kind (Skip).
- In the by-eye Show me with the black ray pointing left (base 180), the small angles fill the lower half (as the lab's by-eye pictures always do), leaving empty grid above.
- From the English checker's out-of-lane list (not in the merge): U3 Check Q4 says "You counted from the 0 on the other side" when Check is tapped before the protractor is placed.
