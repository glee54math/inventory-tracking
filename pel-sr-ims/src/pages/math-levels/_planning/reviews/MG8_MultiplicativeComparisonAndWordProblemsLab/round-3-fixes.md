# MG8 Multiplicative Comparison & Word Problems: round 3 fixes (final, 2026-12-12)

Source: `round-3-merged.md` (C3-01 to C3-04, the English note on the green block, E3-52 to E3-56). Every item was a Fix.
Paths are relative to `src/pages/math-levels/MG8/MultiplicativeComparisonAndWordProblemsLab/` unless they start with `src/` or `_planning`.

## Summary
- **Fixed:** all 10 items (4 curriculum, 1 English note, 5 English).
- **Changed on purpose (two):**
  - **C3-01 mix.** The reviewer proposed 35% "added" and 65% "one group off" for wrong claims. That measured 67% on the shortcut "a multiple of the one amount → Yes", which is over the 40–60% target. I used **15% / 85%**. The shortcut now works 57%.
  - **C3-04 mix.** The short-length claims' 20% was split **15% difference / 85% k ± 1**, not evenly. At 20% difference, "a 1-digit claim is right" worked 60.5%; at 15% it works 57%. A k ± 1 claim that happens to equal the short length (s = 4, k = 3, claim 4) is also drawn again, so 0 short-length wrong claims are left. Before that, 5% of claims still equalled the short length.
- **C3-01 option chosen:** 9 is allowed again as a right claim. A right "9 times as many" claim asks "8 times as many as 7 is ☐" next. Its Show me takes one block away with the red take-away slash, and the caption says "8 times as many: take away one block of 7. 63 − 7 = 56." No claim ever asks "10 times as many".
- **No shared files edited.**
- **Not committed.** The old unlinked units and `units/ModuleTestOld.tsx` are kept.
- **Needs decision:** none.

## Item table

| ID | Status | Change | Where |
|---|---|---|---|
| C3-01 | Fixed (mix changed on purpose) | Right and wrong claims use the same k (3–9) in Practice, the Unit 1 Test and the Module Test. A right k = 9 claim asks for 8 times as many, with a new `minusOne` frame (red slash on the last block, bracket 56). Wrong claims are "added" 15% and one group off 85%. | `mcLogic.ts:49`; `units/TimesAsMany.tsx:346-405`; `units/TimesAsManyTest.tsx:72-90`; `diagrams/mcScenes.tsx:336-358, 377, 395-399, 482-494` |
| English note (green block) | Fixed | The "one more block" in the Unit 1 Show me is orange and dashed (the one amount's color), not green. | `diagrams/mcScenes.tsx:393` |
| C3-02 | Fixed | The Equation step is asked on `at.packs` (k blocks of e, with no total and no running labels). After a miss, the hint frame is `at.change`: the green added piece or the red slash. Show me plays from packs to the equation. This covers Check Q1, Check Q6's follow-up and Practice "One equation" (groups kind). | `units/MultistepStories.tsx:97, 176, 272-274` |
| C3-03 | Fixed | The Unit 2 Test claim has fixed buttons, `["Yes", "No"]`, so Yes is always first. This covers Unit 2 Test Q8 and Module Test Q10. | `units/TimesOrMoreTest.tsx:144-145` |
| C3-04 | Fixed (mix changed on purpose) | The short-length kind is dropped. A wrong claim is the difference 15% of the time and k ± 1 85% of the time. A claim equal to s is drawn again. | `units/TimesOrMoreTest.tsx:106-119` |
| E3-52 | Fixed | The "Which question?" Show me for the needed kind now reads "The pencils left over need a cup too. 24 full cups + 1 more = 25 cups. Pick the question about cups we need." It is right at 1: "1 full cup". | `units/RemaindersInStories.tsx:389-390` |
| E3-53 | Fixed | The line now reads "Do not multiply them. How many caps cost as much as the coat?" or "… How many sticks fit along the pole?" | `units/TimesOrMore.tsx:347` |
| E3-54 | Fixed | The money story asks "Is $107 about right?" in Practice and on the Test. `aboutStory` gets an `amt` field. | `msStories.tsx:145-157`; `units/MultistepStories.tsx:433`; `units/MultistepStoriesTest.tsx:72` |
| E3-55 | Fixed | "First, estimate." is removed from the Test estimate item. | `units/MultistepStoriesTest.tsx:71` |
| E3-56 | Fixed | Both stale lines now quote the lab's current text. A Round 3 section is added. | `_planning/Grade-4/MultiplicativeComparisonAndWordProblemsLab/vocabulary.md` |

## Changed files
- **Lab:**
  - `mcLogic.ts`
  - `msStories.tsx`
  - `diagrams/mcScenes.tsx`
  - `units/TimesAsMany.tsx`
  - `units/TimesAsManyTest.tsx`
  - `units/TimesOrMore.tsx`
  - `units/TimesOrMoreTest.tsx`
  - `units/MultistepStories.tsx`
  - `units/MultistepStoriesTest.tsx`
  - `units/RemaindersInStories.tsx`
- **Module Test:** inherits the changes through the generators. `ModuleTest.tsx` itself is unchanged.
- **Shared:** none. No other lab is affected.
- **Planning:**
  - `plan.md`: Unit 1 claims, Unit 2 Test claims, Unit 3 Check Q1 and Test estimate.
  - `vocabulary.md`: Round 3 section and the two E3-56 lines.

## New or rewritten student text
- **Unit 1, right claim with 9:**
  - Prompt: "8 times as many as 7 is ☐."
  - Hint: "9 blocks of 7 make 63. Take away one block of 7."
  - Explain: "63 − 7 = 56. 8 × 7 = 56."
  - Diagnoses: "That is 9 times as many. This asks 8 times as many." / "Take away one block of 7, not 1." / "Times as many. Do not add."
  - Show me caption: "8 times as many: take away one block of 7. 63 − 7 = 56."
- **Unit 1 Test, right claim with 9:** "8 times as many as 7 is ☐."
- **Unit 2 (E3-53):** "Do not multiply them. How many caps cost as much as the coat?" / "… How many sticks fit along the pole?"
- **Unit 3 (E3-54):** "Is $107 about right?" (money story only).
- **Unit 3 Test (E3-55):** "… Pat says the total is $181. Round 32 and 21 to the nearest ten. Do not round the 5. What is your estimate?"
- **Unit 4 (E3-52):** "The pencils left over need a cup too. 24 full cups + 1 more = 25 cups. Pick the question about cups we need." At 1: "The 1 egg left over needs a carton too. 9 full cartons + 1 more = 10 cartons. …"

## Verification
- **tsc:** `npx tsc --noEmit -p tsconfig.app.json` is clean.
- **eslint:** 0 errors on the 10 changed files. There are 12 warnings, all the existing `react-refresh/only-export-components` kind.
- **vite build:** clean, with no per-import warnings.
- **Test/unit imports:** no Test file imports from its unit file. Unchanged.
- **english-check --grade 4:**
  - 0 sentences over 18 words, out of 421 strings.
  - 35 flags, all of kinds kept in earlier rounds: "left over" 28, fixed-noun `partAsk` 3, "1 are" 1, "them" 1, if-first 1, relative clause 1.
  - None of the flags is on new text.
- **Brute force** (the reviewer's round-3 scripts, re-run, plus a focused script): 3,000 draws per Practice kind, 20,000 Unit 1 claims, 5,000 sittings per Unit Test and 10,000 Module Test sittings.
  - **Claim shortcuts:**
    - "A multiple → Yes" is right 57.1% in Practice, 57.1% in the Unit 1 Test and 57.6% in the Module Test (was 74%).
    - "A 1-digit claim is right" is right 57.1% in the Unit 2 Test and 57.0% in the Module Test.
    - "About 100 away → No" is 73.3%. Round 2 judged this not a finding.
  - **Claims by k (9-times right claims occur):**
    - Yes is 47–53% for every k from 3 to 9 in Practice, the Unit 1 Test and the Module Test.
    - Right k = 9 claims: 1,966 of 20,000 Practice draws, 846 in the Unit 1 Test and 765 in the Module Test.
    - Each one asks "8 times as many", and none asks "10 times as many".
  - **Yes first:** 0 Yes/No steps with No first, in all Practice kinds and every Test slot (including the Unit 2 claim and the Unit 3 follow-ups).
  - **Unit 2 wrong claims equal to the short length:** 0 (was 15%).
  - **Ask pictures and lines:**
    - Asked number on an ask or hint picture: 0 in all 21 Practice kinds.
    - Hint pictures with no visible piece: 0 in every kind.
    - packs ask and hint frames: 0 empty out of 6,000.
  - **Copies and printed computation:**
    - Right-claim copies: 0 (Practice 0/1,463 and 0/1,504; Tests 0/5,000 and 0/15,059).
    - Printed computation: 0 (Practice about-right 0/4,000; Unit 3 Test sittings 0%).
  - **"$":** money about-right questions carry the "$" 374 of 374 times, and the Tests have 0 mismatches. "First, estimate." appears 0 times.
  - **Show me:** 0 bad ranges, 0 one-frame, 0 later answers shown.
  - **Tests:** exact repeats 0 in all 5 Tests. "R 0": 0. Grammar at 0 and 1: 0 hits.
- **Browser** (temporary harness of the real shell, 820×1180, touch on; the harness is deleted). Screenshots, all looked at, are in `screenshots/round-3-fixes/`:
  - `u3-check-q1-ask.png`: the 5 blocks of 14, no total, no sign.
  - `u3-check-q1-miss1.png`: the ringed picture adds the green 9, with "Look here" and "Equal groups: multiply."
  - `u3-one-equation-groups-ask.png` and `u3-one-equation-groups-miss1.png`: 8 blocks of 22 plus the green 19, ringed. Hint: "8 bags of 22: 8 × 22. Then add 19."
  - `u1-claim-right-k9-miss2.png` and `u1-claim-right-k9-showme.png`: the ninth block is slashed red, the bracket shows 56, and the caption says "take away one block of 7".
  - `u1-claim-right-k6-miss2.png` and `u1-claim-right-k6-showme.png`: the seventh block is orange and dashed, with "one more block of 3. 18 + 3 = 21."
  - `u3-about-money-question.png`: "Is $48 about right?"
  - No page errors.

## Noticed, not fixed
- **Unit 2 "path / road" pair.** The pair reads a little oddly in the new reply: "How many paths fit along the road?" The same words already appear in that kind's hint and captions, so I matched them. A possible word-pool change for a later pass.
- **Unit 3 Check Q3 and Q5 still say "First, estimate."** The merged list's E3-55 named only the Test, and in the Check the line is shorter and has a picture.
- **Large wrong claims.** A wrong "9 times" claim of "one group off" upward can print a claim over 225 (for example "9 times as many as 25 is 250"). This was already possible before this round. It is only a wrong claim, never a number the student computes.
