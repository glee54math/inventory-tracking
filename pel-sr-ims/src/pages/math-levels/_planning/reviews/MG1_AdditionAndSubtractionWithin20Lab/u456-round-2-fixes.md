# MG1 Units 4–6: cycle "u456", round 2 fixes

- **Lab:** MG1 Addition & Subtraction Within 20, Units 4–6 · **Round:** 2 · **Date:** 2026-11-28 · **Fixer:** math-lab-fixer (run as a general-purpose agent)
- **Work order:** `u456-round-2-merged.md` (17 Fix items). The user was away. No item needed a user decision.

## 1. Summary

**Fixed 17 · Partly fixed 0 · Needs decision 0 · Not fixed 0.**

- **No `shared/` engine changes.** Only the MG1 kit changed (`diagrams/AnimKit.tsx`, `JoinAnimations.tsx`, `EqualSides.tsx`) plus `logic.ts`. Units 1–3 call none of the changed help functions. `takeAwayWay`, `takeAwayHelp`, `extrasWord`, `partMissingSteps`, `TakeAwayHelp`, `CompareLoop`, `TwoSides` and `ThreeNumbersPicture` are used only in Units 4–6. Unit 3 uses `MissingBoxesPlayer`. It got two optional props, `cellSize` and `gap`; Unit 3 sets neither, so their defaults keep it as it was. Units 2–3 Explore was re-screenshotted and is unchanged.
- **Longest Show me hold (follows from C2-01):**
  - Take-away help: 12.0 s (18 − 9, 9 counts).
  - Part missing: 13.3 s (18 − 9).
  - `compareSmallerUnknown`: 13.8 s (10 vs a gap of 9).
  - The longest in Units 4–6 is unchanged: three numbers, 18.3 s (e.g. 6 + 6 + 8). C2-01 does not touch it.
  - The ≤ 12 s aim is met for take-away help only. Engine timing was not changed, as agreed.

## 2. Item table

| ID | Status | What changed | Where |
|---|---|---|---|
| C2-02 + E2-02 + E-out-of-lane | Fixed | `compareSmallerUnknown` now uses the Explore Fewer than model. Show me plays `CompareLoop mode="fewer" run="once"`, with the same rows, names and colors as the story (the named person green, the other orange). `showMeHoldMs = compareMs(rows, "fewer")`. Hint: "Count {d} extra(s). Match up the rest." Show me: "{A} has {n}. {B} has {d} fewer. Count {d} extra(s). Match up the rest. {B} has {r}." Both compare-unknown buckets now use the Explore start state as the 1st-miss / hint picture: the known row plus a dashed "?" row (`CompareRows shown={[base, 0]} unknownRow={1}`). The unknown row is never drawn in full. `compareBiggerUnknown` Show me was already `CompareLoop mode="more"`. The Unit Test smaller-unknown hint is "Count {d} extra(s). Match up the rest." `takeAwayHelp` stays for the non-compare take-aways. Nothing in Unit 4 shows "How many more?" any more. | `PutTogetherCompareWordProblems.tsx` `compareBiggerUnknown` / `compareSmallerUnknown` (≈ :640–710); `PutTogetherCompareWordProblemsTest.tsx:220` |
| C2-01 | Fixed | New rule in `takeAwayWay`, in this order: zero; back (1–3); all; tens (10 or more left); up (b ≥ a − b); down (a > 10, crosses the ten); otherwise up (only 9 − 4 and 10 − 4). The "down" hint is "Take away {a−10} to get to 10. Then take away {rest} more." Its Show me is "{a} − {a−10} = 10. 10 − {rest} = {r}." Its picture is `TakeAwayPlayer`: the ones are crossed out at once with a "10!" badge, then the rest is counted back from 10. The part-missing model (`partMissingSteps`) got the same "down" branch, and so did its Unit 4 line: "Start with 13. Take away 3 to get to 10. Then take away 1 more. The rest are 9." Unit 5 "Use adding" (Practice and Test) now needs `sub ≥ start − sub`. That leaves 20 facts (11 − 6 … 18 − 9). Unit 6 `boxPart` (c + ☐ = T, ☐ + c = T, T − ☐ = c with 4 or more in the box) now picks the shorter way the same way. When counting on is not shorter, it says "T − c." and then the take-away help. | `logic.ts:86–135`; `JoinAnimations.tsx` `partMissingSteps`, `takeAwaySteps`, `TakeAwayPlayer`; `FluencyFactsWithin20.tsx` `factsWithin20Problem`; `FluencyFactsWithin20Test.tsx` `factsWithin20SubNumberQuestion`; `EqualSignAndEquations.tsx` `boxPart`, `findUnknownNonFinalProblem` |
| C2-03 + E2-06 | Fixed | In `TwoSides`, when `hideZero` is set and both sides are one number, there is no join and no small frames. Before: two full frames, "Look at both sides." Action: the "=" pops green with "Same!". After: "9 is the same as 9." (or "… is not the same as …"). This also covers CFU Q1 (6 = 6) and Q4 (8 = 8, twin 7 = 7). The preset line follows the preset: "No adding needed. 9 is the same as 9." or "No adding needed. Both sides have 5 and 2." Under 9 = 9 the picture's read-aloud line is "Look at both sides. Are they the same?" (no "Add up…"). vocabulary.md is updated. | `EqualSides.tsx` `singles` / `sideSteps`; `EqualSignAndEquations.tsx` Explore |
| E2-01 | Fixed | New `extrasWord(n)` in `logic.ts`. "1 extra" / "Count 1 extra: 1" / "Count the extra: 1" / "Then add the extra." now appear in the Explore read-aloud, the `CompareLoop` captions (gap / fewer), the Practice `compareDiff*` hint and Show me, `compareSmallerUnknown`, and the Unit Test hint. | `logic.ts`; `JoinAnimations.tsx` `compareSteps`; U4 `:249–251`, `:602–614` |
| E2-03 | Fixed | Q5 why: 23 → "Not plus. Start at 9. Count on to 14." The 14 and 9 entries are gone, so the nudge plays. Logged: "Not plus. / Start at 9. / Count on to 14." | `FluencyFactsWithin20.tsx` Q5 |
| E2-04 | Fixed | Read-aloud: "3 and 7 make 10. Then add the 5." (it names the number left over). Practice hint: "Add the two that make 10. Then add the other one." | `FluencyFactsWithin20.tsx` Explore three numbers; `threeAddendProblem` |
| E2-05 | Fixed | The `trueFalseTrap` "same" wrap-up is now "12 is the same as 12. It is true." or "15 is not the same as 14. It is false." | `EqualSignAndEquations.tsx` `trueFalseTrapProblem` |
| C2-04 | Fixed | CFU pictures fit on one line at 820×1180 and 1180×820. Unit 4 Q2/Q3: `PartMissingPlayer compact` (cells 13, box 84, gap 6). Unit 5 Q2: `ThreeNumbersPicture` played once uses cells 9/15 and a `tight` gap. Unit 6 Q1–Q4: `TwoSides compact` (frame 15, mini 9, box 120). Explore sizes are unchanged. | `JoinAnimations.tsx` (`PartMissingPlayer compact`, `JoinView tight`, `ThreeNumbersPicture`); `AnimKit.tsx` `MissingBoxesPlayer cellSize/gap`; `EqualSides.tsx compact`; CFU call sites in U4 and U6 |
| C2-05 | Fixed | The `eq-missing` spot now wraps the Two sides picture (the `eq-scale` spot sits inside it) and the box-mode controls. The preset row (`eq-same`) moved below them. The CFU Q5 Look here rings the picture as it plays. | `EqualSignAndEquations.tsx` Explore |
| C2-06 | Fixed | `LOOK.same` says "Look here. Look at both sides." | `EqualSignAndEquations.tsx:87` |
| C2-07 | Fixed | The `MiniEq` frames are `flex: 1 1 0; min-width: 0; max-width: 96px` inside a 100%-wide row. The suggested `min(96px, 28vw)` does not shrink at 375 px, because 28vw is 105 px. No button overflows at 375 or 820 (scrollWidth = clientWidth). The Test copy and the CFU copy are the same. | `EqualSignAndEquations.tsx` `MiniEq`; `EqualSignAndEquationsTest.tsx` `MiniEq` |
| E2-07 | Fixed | Hint: "{a} is 10 and {a−10}. Keep the ten. Take {b} from the {a−10}." At 20: "20 is 10 and 10. Keep one ten. Take {b} from the other." Show me: "Keep the ten. Take {b} from the {a−10}. Count on from 10: …. That is {r}." Unit 4 part missing: "… Keep the ten. Count on from 10: 11, 12." | `logic.ts` `takeAwayHelp`; U4 `partMissingShowMe` |
| E2-08 | Fixed | "Take away all 7. 0 are left. The box is 7." | U6 `findUnknownNonFinalProblem` takeSecond |
| E2-10 | Fixed | Explore: "= means the same as. Both sides must be the same. Try to make them match." Key Idea: "= means the same as. Both sides are the same." | U6 `eq-balance` line; `keyIdea` |
| E2-11 | Fixed | "Look here. Start with the bigger number. Take away the smaller." | U4 `LOOK.diffPick` |
| E2-09 | Fixed | vocabulary.md rows: count back / count on to / **get to 10** / keep the ten / **count on from 10**; new rows **match up the rest** (with 1 extra / extras) and **take away all … / 0 are left**; "How many more?" tag row (where it is used now, and not in Unit 4 compare); "Some need no adding" → **No adding needed** (the line follows the preset); "both sides" row no longer quotes "amount". | `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` |
| Fixer note 6 / E-out-of-lane | Fixed (reported) | Longest holds are listed in §1. No engine timing change. | — |

## 3. Changed files

All files are under `src/pages/math-levels/`. **No `shared/` files changed.** No other lab is affected: the MG1 kit is used only by MG1.

- `MG1/AdditionAndSubtractionWithin20Lab/logic.ts`: `extrasWord`; `takeAwayWay` / `takeAwayHelp` (new "down" way, new order, E2-07 wording). Used by Units 4–6 only.
- `…/diagrams/AnimKit.tsx`: `MissingBoxesPlayer` gets optional `cellSize` (default 20) and `gap` (default 12). Unit 3 is unchanged.
- `…/diagrams/JoinAnimations.tsx`: `partMissingSteps` "down"; `PartMissingPlayer compact`; `takeAwaySteps` "down" + `TenBadge`; `JoinView` / `JoinLoop` `tight`; `ThreeNumbersPicture` played-once sizes; `compareSteps` singular. Units 4–6 only.
- `…/diagrams/EqualSides.tsx`: single-number sides (no join); `compact`; `twoSidesMs` takes `hideZero`. Unit 6 only.
- `…/units/PutTogetherCompareWordProblems.tsx`, `…Test.tsx`
- `…/units/FluencyFactsWithin20.tsx`, `…Test.tsx`
- `…/units/EqualSignAndEquations.tsx`, `…Test.tsx`
- `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`

## 4. New or rewritten student text

**Shared take-away help (`logic.ts`)**
- Down: "Take away {a−10} to get to 10. Then take away {rest} more." / "{a} − {a−10} = 10. 10 − {rest} = {r}."
- Tens: "{a} is 10 and {a−10}. Keep the ten. Take {b} from the {a−10}." / "Keep the ten. Take {b} from the {a−10}. Count on from 10: …. That is {r}." (r = 10: "… That is 10.")
- Tens at 20: "20 is 10 and 10. Keep one ten. Take {b} from the other." / "Keep one ten. Take {b} from the other. …"
- *(caption)* "Take away {ones}. 10!", "10 … 9, 8".

**Unit 4**
- Explore: "… Then add the extra." (gap 1); "… Count 1 extra. Match up the rest."
- Look here (Q6): "Look here. Start with the bigger number. Take away the smaller."
- Part missing Show me: "Start with {T}. Take away {T−10} to get to 10. Then take away {rest} more. The rest are {r}." and "… Keep the ten. Count on from 10: 11, 12."
- compareSmallerUnknown hint: "Count {d} extra(s). Match up the rest." Show me: "{A} has {n}. {B} has {d} fewer. Count {d} extra(s). Match up the rest. {B} has {r}."
- compareDiff hint / Show me: "Match them up. Count the extra(s)." / "… Count the extra: 1."
- Test hint: "Count {d} extra(s). Match up the rest."
- *(captions)* "Count 1 extra: 1", "1 extra. {B} has {m}.", "1 extra. The gap is 1.", "Count the extra: 1".

**Unit 5**
- Q5 why (23): "Not plus. Start at 9. Count on to 14."
- Explore: "{x} and {y} make 10. Then add the {z}."
- Practice hint: "Add the two that make 10. Then add the other one."

**Unit 6**
- Explore: "= means the same as. Both sides must be the same." (Try to make them match.); "Look at both sides. Are they the same?" (under 9 = 9); "No adding needed. 9 is the same as 9." / "No adding needed. Both sides have 5 and 2."
- Key Idea: "= means the same as. Both sides are the same."
- Look here (Q4): "Look here. Look at both sides."
- Wrap-up: "{n} is the same as {m}. It is true." / "{n} is not the same as {m}. It is false."
- Show me: "Take away all {a}. 0 are left. The box is {a}."
- Box steps when counting on is not the shorter count: hint "{T} − {c}. " + take-away hint; Show me "{T} − {c}. " + take-away Show me (e.g. "11 − 2. Start at 11. Count back 2: 10, 9.").
- *(captions, 9 = 9 picture)* "Look at both sides." / "Same!" / "9 is the same as 9."

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (clean) |
| `npx eslint` on every changed file + MG1 diagrams | Pass: 0 errors; 41 warnings, all `react-refresh/only-export-components` (the existing pattern) |
| `npm run build` | Pass. Only the usual chunk-size note; no "does not provide an export" warnings. |
| Test ↔ unit import check | Pass (Test files import only `../diagrams`, `../logic` and shared) |
| `english-check --grade 1` (10 changed files) | 0 real flags. 288 strings; task strings 0/148 over the limit; median longest sentence 5 words. The 5 flags are the known false positives: "Match them up" ×2, "Keep N whole", the CSS keyframes, and "How many in all?". |
| Brute force: `takeAwayHelp` for every a − b within 20 | Ways: zero 21, back 57, all 17, up 95, down 13, tens 28. **0 cases** where the chosen way counts more numbers than another taught way. The count is the agreed rule's: each counter taken or counted is one item, so "down" = b. Back stays for 1–3, and 9 − 4 / 10 − 4 stay up, as agreed. Longest hint sentence 7 words; longest Show me sentence 13 words (a count list). |
| Brute force: Practice, 20,000 per bucket, all U4–U6 buckets | Pass: 0 out-of-range numbers or answers. 0 help lines that count on further than another taught way (every "Count on to" / "Count the rest" has r ≤ b). 0 "Count back" over 3. 0 "1 extras". |
| Brute force: Unit 5 "Use adding" | Practice and Test both give the same 20 facts. 0 facts where counting on is longer than the number taken away. |
| Brute force: Tests, 3,000 sittings each | U4, U5, U6: 0 sittings with a repeated prompt; 0 numbers over 20. |
| Browser, CFU walks at 820×1180 and 1180×820 (speech logged) | Pass. Every changed CFU picture is on one line: U4 Q2/Q3, U5 Q2, U6 Q1/Q2/Q3/Q4. U6 Q4 shows the no-join picture (`cfu-u6-q4-show-*`). The Q4 Look here speaks "Look here. Look at both sides." The Q5 Look here rings the picture and box controls while it plays (`cfu-u6-q5-look-play-820.png`). U5 Q5 23 → "Not plus. Start at 9. Count on to 14." |
| Browser, Practice help ladder (wrong, wrong, Show me, finish, Try one like it), 10 cases | Pass on all 10: compareSmallerUnknown (14/5, gap 1), compareBiggerUnknown, part missing 13 − 4 (down), U5 13 − 8, U6 true/false 13 − 4 (down), 20 − 4 (tens at 20), 2 + ☐ = 11 (count back), 7 − ☐ = 0, "same" kind. In each: the stuck picture is right (dashed "?" row, nothing countable as the answer); "Got it" is gray at 1.6 s and live after the hold; the result is "Solved, with help." with no ⭐; "Try one like it" gives the same bucket. |
| Changed pictures | `pic-take13_4-*`, `pic-take17_8-*`, `pic-take11_5-*`, `pic-take20_4-*`, `pic-part13_4-*`, `pic-part16_9-*`, `pic-same9-*`, `ex-u6-same-*`, `ex-u6-swap`, `ex-u6-layout`. All looked at. |
| MiniEq | `test-u6-q1-375.png`, `-820`, `-1180`, `cfu-u6-q1-375/820.png`: no overflow (scrollWidth = clientWidth on every button) |
| Units 2–3 unchanged | Pass. The reduced-motion Explore screenshots and the 5 s frames before and after match. The only difference is the toolbar: the harness turned sound on for the after set, so the sound banner is gone. `u23-before-*` vs `u23-after-*`. |
| Not done | Dark mode; 1366×768 Test screens; the shell (unchanged) |

Screenshots and scripts: `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\1cdd81ad-e70f-4cd9-93ad-f04a77285df2\scratchpad\u456-fix-r2\` (`brute.txt` holds the brute-force output). The harness folder `__u456_fix2_harness/` was deleted and the dev server on port 5280 was stopped.

## 6. Noticed, not fixed

1. **How to count "down to 10" (for the rule proposal).** The agreed C2-01 rule counts the ones crossed out as items (down = b). The picture now crosses the ones out *at once* ("10!"), so a child counts only the rest. Measured that way, "down" is shorter than "up" for 24 facts the rule sends to "up", e.g. 16 − 8 (up counts 8; down crosses 6 at once, then counts 2), 18 − 9 and 19 − 10. This is the 1.OA.6 "make a ten" way. If the next round prefers it, the switch is one line in `takeAwayWay` (down when rest < a − b). The Unit 5 "Use adding" facts would then need their own rule, since they are meant to count on.
2. `fewerAddChallenge` (optional challenge bucket, not in stars or Tests): its 1st-miss picture still draws the unknown (bigger) row in full, as compareBiggerUnknown did before C2-02.
3. Show me holds over 12 s remain in compare stories with big gaps (up to 13.8 s), part missing 18 − 9 (13.3 s), and three numbers (18.3 s, unchanged).
4. Unit 6 box Show me lines in the "T − c." form end on the counted number ("… Count back 2: 10, 9.") without "The box is 9.". The explain line that follows states it.
5. Rule proposals in the merged list are still pending (Stage 6).
