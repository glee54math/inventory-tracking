# MG1 Units 4–6 — cycle "u456", round 2 — merged fix list

- **Lab:** MG1 Addition & Subtraction Within 20, Units 4–6.
- **Round:** 2 · **Date:** 2026-11-26 · **Inputs:** `u456-round-2-curriculum.md` (0 B / 1 M / 2 Mi / 4 P; round-1 status 25 Fixed, 2 Fixed-with-new-problem, 0 Not fixed), `u456-round-2-english.md` (0 B / 0 M / 5 Mi / 6 P; 13 Fixed, 1 Fixed-with-new-problem).
- **Merged:** 17 items → **Fix 17**, Skip 0. 1 Major (C2-02 + E2-02).
- **User away:** no item needs a user decision (both checkers agree; C2-01 applies the approved "efficient strategy / make a ten" rule). Noted for the user: help in Units 4–6 gains the phrase "get to 10" for take-aways (Unit 2 already uses it for adding).
- No round-1 item is Not fixed, so nothing escalates to Ask user.

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C2-02 + E2-02 + E-out-of-lane | Major | `PutTogetherCompareWordProblems.tsx:670–696` (`compareSmallerUnknown`), bigger-unknown 1st-miss picture, Test `PutTogetherCompareWordProblemsTest.tsx:220` | Practice more/fewer stories use a different picture (purple take-away frame, "How many more?" box) from Explore's More than / Fewer than rows; colors change; the 1st-miss picture draws the unknown row in full (countable answer) | Fix | `compareSmallerUnknown`: Show me = `CompareLoop mode="fewer" run="once"` (same rows, names, colors as the story), `showMeHoldMs` from its length; Show me line "{A} has {base}. {B} has {diff} fewer. Count {diff} extras. Match up the rest. {B} has {r}."; hint "Count {diff} extras. Match up the rest." Both compare-unknown buckets: 1st-miss/hint picture = Explore start state (known row + dashed "?" row, never the unknown row drawn in full). `compareBiggerUnknown` Show me = `CompareLoop mode="more" run="once"`. Unit Test smaller-unknown hint "Count the extras. Match up the rest." (with numbers if the item gives them). Keep `takeAwayHelp` for non-compare take-aways. Singular "extra" per E2-01. |
| C2-01 | Minor | `logic.ts` `takeAwayWay` / `takeAwayHelp`; `FluencyFactsWithin20.tsx:554–560`; `FluencyFactsWithin20Test.tsx:90–96` | Count-on help runs 6–9 counts when the part taken away is small (12 − 4 counts on 8) | Fix | Pick the shorter count: "back" for b 1–3; "up" only when b ≥ a − b; otherwise, for a > 10 and b > a − 10, a new "down to ten" way — hint "Take away {a − 10} to get to 10. Then take away {b − (a − 10)} more."; Show me "{a} − {a−10} = 10. 10 − {rest} = {r}."; picture crosses out the ones first, "10!" pop, then counts back the rest. Keep "tens" as is. Within 10, (9, 4) and (10, 4) may stay "up". U5 `factsWithin20` "Use adding" generator (Practice + Test): require `sub >= start - sub`. Recheck by brute force that no help line counts more numbers than another taught way. |
| C2-03 + E2-06 | Minor | `EqualSides.tsx` `TwoSides` (`hideZero`); `EqualSignAndEquations.tsx:461–463`; CFU Q4 show-it | "No adding needed" (9 = 9, 8 = 8 / 7 = 7) still plays the join; line "Some need no adding…" has no noun and doesn't change with the preset | Fix | When both sides are a single number: one frame per side, no small frames, no join; before = two frames, action = "=" turns green "Same!", after = "9 is the same as 9". Same picture for CFU Q4 show-it. Line switches with the preset: "No adding needed. 9 is the same as 9." / "No adding needed. Both sides have 5 and 2." vocabulary.md row updated. |
| E2-01 | Minor | `PutTogetherCompareWordProblems.tsx:251`, `:253`; `JoinAnimations.tsx:855`, `:868`, `:887`; Practice `compareDiffMore/Fewer` | "1 extras" (one spoken) | Fix | Singular helper: "1 extra", "Count 1 extra: 1", "Then add the extra." everywhere a count of extras is said or shown. |
| E2-03 | Minor | `FluencyFactsWithin20.tsx:195` (U5 CFU Q5 why) | "Don't add." right before "Count on" | Fix | 23 → "Not plus. Start at 9. Count on to 14."; delete the 14 and 9 entries so the nudge "Start at 9. Count on to 14." plays. |
| E2-04 | Minor | `FluencyFactsWithin20.tsx:355`; Practice hint `:644` | "Then add the last one" when the leftover is in the middle | Fix | Read-aloud "3 and 7 make 10. Then add the 5." (no result); Practice hint "Add the two that make 10. Then add the other one." |
| E2-05 | Minor | `EqualSignAndEquations.tsx:715` | "12 = 13 is false." spoken "12 equals 13 is false" | Fix | False "12 is not the same as 13. It is false."; true "12 is the same as 12. It is true." |
| C2-04 | Polish | U4 Q3, U5 Q2 CFU pictures (and any CFU `TwoSides`) | Pictures wrap to two lines in the ~520 px CFU card | Fix | Use compact sizes / `boxWidth` ≈ 90 in the CFU so the boxes fit in 500 px; if not possible, stack on purpose (Total under the "="). Check at 820×1180 and 1180×820. |
| C2-05 | Polish | `EqualSignAndEquations.tsx` `eq-missing` spot | Look here rings the buttons, not the picture that plays | Fix | Wrap the Two sides picture + box-mode controls in `eq-missing`; move the preset row below the box-mode controls (or its own spot). |
| C2-06 | Polish | `EqualSignAndEquations.tsx:86` `LOOK.same` | Look-here line names the Yes answer | Fix | `say: "Look here. Look at both sides."` |
| C2-07 | Polish | `MiniEq` (Test Q1, CFU Q1) | Overflow at 375 px | Fix | `width: min(96px, 28vw)` (or stack under 480 px). Check 375 and 820. |
| E2-07 | Polish | `logic.ts:116–117`; `PutTogetherCompareWordProblems.tsx:450` | "Take away 4" from what; two tens at 20; "Count on" vs "Count on from 10" | Fix | Hint `${a} is 10 and ${a-10}. Keep the ten. Take ${b} from the ${a-10}.`; at a = 20 "20 is 10 and 10. Keep one ten. Take ${b} from the other."; U4 line "… Keep the ten. Count on from 10: 11, 12." |
| E2-08 | Polish | `EqualSignAndEquations.tsx:895` | "0 are left. That is 7." | Fix | "Take away all 7. 0 are left. The box is 7." |
| E2-10 | Polish | `EqualSignAndEquations.tsx:361`; Key Idea `:989` | "amount" not on K–1 lists | Fix | "= means the same as. Both sides must be the same. Try to make them match."; Key Idea "= means the same as. Both sides are the same." |
| E2-11 | Polish | `PutTogetherCompareWordProblems.tsx:48` `LOOK.diffPick` | "the bigger" vs lab's "the bigger number" | Fix | "Look here. Start with the bigger number. Take away the smaller." |
| E2-09 | Polish | vocabulary.md | New uses not listed | Fix | Update "How many more?" row (where it's still used after C2-02), add "match up the rest", "take away all … / 0 are left", "count on from 10", "get to 10" (take-away), "No adding needed". |
| Fixer note 6 / E-out-of-lane | Polish | Show me holds up to ~18 s | Long listening for K–1 | Fix (follows from C2-01) | After C2-01, report the longest Show me hold; aim ≤ ~12 s. Don't change engine timing. |

## Still open for the user (from round 1, unchanged)

- Moving show-it pictures for Units 2–3 CFUs; Unit 3 Look-here plays once; Unit 3 change-missing caption numbering.

## Proposed rule / guideline changes (wait for Stage 6)

From curriculum:
1. Builder item 5 (K–2) — **Pick the shorter count** (replaces round-1 proposal 1): for a − b, count back when b is 1–3, count up from b only when b is at least half of a, otherwise go down to 10 first. No help line counts more numbers than another taught way.
2. Builder item 7 (all grades) — **A bucket whose story has its own Explore mode uses that mode's picture** for its stuck picture and Show me (same rows, names, colors and "?"), not a generic helper.

From English:
3. `scripts/english-check.cjs` — plural check also scans JSX text nodes (`{n} extras`).
4. grade-1.md "Watch for" (K–2) — don't make a whole equation the subject of a sentence ("12 = 13 is false.").
5. checklist.md §3 "Text vs. picture" (K–2) — in a "fewer" story, no tag, caption or line says "more" about the smaller amount.

(Round-1 proposals 2–6 still stand; round-1 proposal 1 is superseded by #1 above.)
