# MG8 Factors, Multiples & Patterns: round 7 fixes (2026-12-17, final round of this sitting)

Fixer run from `round-7-merged.md` (with `round-7-curriculum.md`, `round-7-english.md`). Mr. Lee away; C7-01 (option A) and C7-05 are **[lead call]** items and easy to undo. No reviewer re-checks this round, so the fixer verified it (section 5).

## 1. Summary

**10 Fix rows: 10 Fixed, 0 Partly, 0 Needs decision, 0 Not fixed.** Two wording changes differ slightly from the merged list (C7-01 line 484 and C7-04, both explained in the table).

What changed for the student:
- **The stop question no longer means "is it a factor?"** In Unit 3, "Does Ben need to try 3?" can be Yes when 3 is not a factor (35, 85, 77 at 5 …), as long as the other number is still bigger. The Yes reason is now "The other number for 3 is bigger than 3. Ben is not done yet." (both units). Primes stay No-only, so a student who spots a prime is never marked wrong.
- **Guessing from the try is gone (mostly):** Unit 3 draws are weighted. The try alone predicts the answer 62.8% in Practice and 64.2% on the Unit 3 Test, its parity 58.9% / 58.6% (was 88%). Unit 2 uses the checked swap set: 62.8% in Practice, parity 50%.
- **Wrong taps get one short line that names the slip**, and the 💡 hint asks the question ("No means Ben already has every pair. Check the other number for 3 first." + "Find 35 ÷ 3. Is the other number bigger than 3, or one Ben already tried?").
- **The Checks' help no longer shows the "Check it" answer early**: show-its give the reason by size ("6 × 6 = 36. That is more than 29. …") and the pictures stop at the try before.
- **Spotting a prime is invited:** the prime board ends "If you know 41 is prime, you can tap it after Try 1."; the prime follow-up says "2 to 7 are not factors of 53. Find the other number for 8." (never "You tried").

## 2. Items

| ID | Status | What changed | Where |
|---|---|---|---|
| C7-01 + E7-03 (part 1, wording) | Fixed | Yes/No explain: "Yes! Ben must keep going. He needs to try 3." (the merged text "Ben has not reached a try where … So he must keep going: try 3." went on the **Why?** explain, line 499, where the reason is already chosen; on the Yes/No step it would give away the next step's answer). Wrong-tap lines: see E7-02. No line says "Is 3 a factor?" or "a new pair means … must try". | `fmKit.tsx` `stopSteps` |
| C7-01 (part 2, option A) | Fixed | `primeStopVersions`: Yes = odd composite > 30 at every odd try from 3 up to its first factor, other number bigger (28 versions, 10 of them not a factor: 35@3, 49@3, 49@5, 55@3, 65@3, 77@3, 77@5, 85@3, 91@3, 91@5, 95@3). `isFairVersion` allows a non-factor Yes only on a composite, and only an odd try on an odd number. Reason 1 is now "The other number for t is bigger than t. {who} is/are not done yet." New `drawPrimeStop` weights the try (Yes: 3 ¼, 5 ½, 7 ¼; No: 5 ½, 7 ¼, the rest ¼; factor and not-a-factor take turns inside a try), used by Practice and the Unit 3 / Module Test. Practice wrap-up for a non-factor Yes: "85 ÷ 3 = 28 R 1. 28 is bigger than 3, so Ben must keep going." | `listBoard.tsx` (`stopReasons`, `isFairVersion`, `primeStopVersions`, `drawPrimeStop`); `PrimeComposite.tsx` (`pcStopProblem`); `PrimeCompositeTest.tsx` (`primeStopQ`) |
| C7-02 | Fixed | `STOP_VERSIONS`: Yes 36@4, 60@6, 45@5, 63@7; No 24@5, 48@7, 30@6, 60@8. | `listBoard.tsx` |
| C7-03 | Fixed | Unit 3 Check Q2: "Is 29 prime?" show-it "Watch: 1 × 29 = 29. 2, 3, 4 and 5 are not factors. We can stop at 6. 29 is prime." (picture to Try 5); "Do we need to try 6?" show-it "Watch: 6 × 6 = 36. That is more than 29. So the other number for 6 is less than 6. We already tried that number."; Why? show-it "… We can stop."; both pictures replay Try 5, not Try 6. Unit 2 Check Q3 the same: "Watch: 3 and 6 are not factors. Maya has every pair." (picture to Try 6); "Watch: 7 × 7 = 49. That is more than 40. So the other number for 7 is less than 7. …" (pictures at Try 6). | `PrimeComposite.tsx` Check; `FactorPairs.tsx` Check |
| C7-04 | Fixed | Practice "Is n prime?" wrong tap: prime tapped No → "53 has just one factor pair: 1 × 53. That means prime." (the board's own line); composite tapped Yes → "3 is a factor of 51. So 51 has a pair besides 1 × 51." The merged list asked to "name the factor pair"; the other factor is the follow-up's answer ("51 = 3 × ☐"), so the line names the factor only. | `PrimeComposite.tsx` (`pcProblem`) |
| C7-05 + E7-01 | Fixed | Prime follow-up lead "2 to 7 are not factors of 53. Find the other number for 8." (new `notFactorsText`: "2 and 3 are …", "2, 3 and 4 are …", "2 to k are …") in Practice and `pcQ` (Unit 3 Test, Module Test); Ben's claim keeps "Ben tried 1 to 7." Board step adds "If you know 41 is prime, you can tap it after Try 1." | `fmKit.tsx` (`notFactorsText`); `PrimeComposite.tsx`; `PrimeCompositeTest.tsx` (`lastLine`) |
| E7-02 | Fixed | One line per slip, never the hint's words: Yes/No "No means Ben already has every pair. Check the other number for 3 first." / "Yes means Ben is not done. Check the other number for 7 first."; Why? "Less means Ben is done. Divide to check." / "Bigger means Ben is not done. Divide to check." / "The other number is 7 only when 7 × 7 = 43. Is it?"; "every number" line kept. Same lines in both Checks ("we", "Maya"). "would mean" was flagged by the English script (math word "mean"), so "means". | `fmKit.tsx`; `FactorPairs.tsx`; `PrimeComposite.tsx` |
| C7-06 | Fixed | `withLike(p, make, name)` + `registerLike` (names "u2Stop", "u3Stop"); the shell saves the name with the retry debt (`LikeDebt`, lab-local type, no shared change) and draws that maker when a debt is carried over a reload. | `fmKit.tsx`; `FactorPairs.tsx`; `PrimeComposite.tsx`; `MG8_FactorsMultiplesAndPatternsLab.tsx` |
| E7-04 | Fixed | Practice "Is n prime?" has no story line (the step asks "Is 13 prime?"). | `PrimeComposite.tsx` |
| E7-05 | Fixed | "We tried 1 to 5. Do we need to try 6?" | `PrimeComposite.tsx` Check |
| E7-06 | Fixed | vocabulary row: "The other factor is 6 itself. (a square)"; 3 new rows (not done yet / keep going; "2 to 6 are not factors of 47."; the board's early-✋ sentence); Unit 2 reason updated. | `vocabulary.md` |
| Glossary / plan | Updated | "Factor list" entry: round 7 Yes rule, weighting, versions, reason, board sentence, follow-up lead, reload retry. `plan.md` Unit 3 Practice/Test and the redesign section. | `admin-glossary/glossaryData.ts`; `plan.md` |

## 3. Changed files (no shared files)
- `src/pages/math-levels/MG8/FactorsMultiplesAndPatternsLab/fmKit.tsx`
- `…/listBoard.tsx`
- `…/units/FactorPairs.tsx`
- `…/units/PrimeComposite.tsx`, `…/units/PrimeCompositeTest.tsx`
- `src/pages/math-levels/MG8/MG8_FactorsMultiplesAndPatternsLab.tsx` (retry debt name only)
- `src/pages/admin-glossary/glossaryData.ts` (Factor list entry only)
- `_planning/Grade-4/FactorsMultiplesAndPatternsLab/plan.md`, `vocabulary.md`

## 4. New or rewritten student text
- Stop question (Practice both units; Tests use the reasons): reason "The other number for 3 is bigger than 3. Ben is not done yet." ("We are not done yet." in the Unit 3 Check); Yes explain "Yes! Ben must keep going. He needs to try 3." / "Yes! Maya must keep going. She needs to try 5."; Why? Yes explain "Yes! Ben has not reached a try where the other number is one he already tried. So he must keep going: try 3."; wrong lines as in E7-02.
- Practice wrap-up (non-factor Yes): "85 ÷ 3 = 28 R 1. 28 is bigger than 3, so Ben must keep going."
- Unit 3 Check Q2: "We tried 1 to 5. Do we need to try 6?"; "Yes means we are not done. Check the other number for 6 first."; "Bigger means we are not done. Divide to check."; "The other number is 6 only when 6 × 6 = 29. Is it?"; show-its in C7-03.
- Unit 2 Check Q3: "Yes means Maya is not done. Check the other number for 7 first."; "Bigger means Maya is not done. Divide to check."; "The other number is 7 only when 7 × 7 = 40. Is it?"; show-its in C7-03.
- Unit 3 Practice "Is n prime?": the C7-04 lines; follow-up "2, 3 and 4 are not factors of 19. Find the other number for 5. 19 ÷ 5 = ☐ R ☐" (also Unit 3 / Module Test).
- Prime board step: "… Then tap the hand button: I found them all. If you know 41 is prime, you can tap it after Try 1."

## 5. Verification
| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (0 errors, last run after every edit). |
| `npx eslint` lab folder + shell + glossary | 0 errors (82 warnings, all `react-refresh/only-export-components`; +5 from the new exports in `fmKit.tsx` / `listBoard.tsx`). |
| `node scripts/check-tab-stars.mjs` | Pass ("Every unit with kinds can show tab stars."; no bucket changed). |
| `npx vite build` | Not run (two other MG8 labs were being fixed at the same time); every changed module loads through Vite SSR in the scripts below. |
| Test / unit import check | Pass (Tests import only `fmKit`, `listBoard`, `lib`). |
| `english-check.cjs --grade 4` (changed files) | 0% of sentences over 18 words in every kind. New flag "trap:mean" on "would mean" → reworded to "means" (gone). Only known flags remain ("left over", "1 points", the agreed "The blank is …"). Rendered stop lines (all 56 versions, 538 sentences): longest is Maya's pairs list for 60 ("Her pairs so far: 1 and 60, 2 and 30, …"), shown one pair per line, as before. |
| Reasons script, EVERY version (8 Unit 2 + 28 Unit 3 Yes + 18 Unit 3 No + both Checks = 56) | Pass, 0 fails: every right reason true, every wrong reason false; every answer = "other number bigger than t"; `found` = the real pairs before t; primes No-only (every Practice prime > 10 has a No version); every Yes a composite with no factor between 1 and t; no even try on an odd number; nothing before "Check it" prints its answer. |
| Guessability (Unit 3) | Practice 15,010 stop draws: Yes 50.4%; **t alone 62.8%**, **parity 58.9%** (was 88%); "t is a factor → Yes" 81% (all No tries are non-factors of primes, so this can't drop to 50%; it needs the division). Unit 3 Test slot: t alone 64.2%, parity 58.6%. Module Test (both stop slots): t alone 64.2%, parity 50.2%. |
| Guessability (Unit 2) | Practice: t alone 62.8%, parity 50.0%. **Unit 2 Test slot: t alone 68.8%, parity 61.0%** (was 83.7%): the sitting's no-repeat redraws drop 60@6 and 48@7 more often (their pairs collide with other questions' numbers). See section 6. |
| Practice brute force | Unit 3 "Prime or composite?" 60,000: board 50%, stop 25%, Is-n-prime 25%; every stop problem has a like-maker named "u3Stop" (100%) that draws a stop question; Is-n-prime story always empty; prime leads never "You tried". Unit 2 "Did Maya find them all?" 30,000: stop 1 in 3, Yes 49.9%, named "u2Stop" 100%. |
| Tests, 5,000 sittings each | Unit 2, Unit 3, Module: 0 sittings with a repeated question (the two Sort prompts, same words by design, left out); stop slots 48.7–50.2% Yes; 0 "You tried" follow-ups; Ben's claim keeps "Ben tried 1 to 8.". |
| Headless Edge, port 9343, own profile, 820×1180 and 1180×820, speech stub | Right AND wrong answers, every feedback line and spoken line logged; screenshots in `screenshots/round-7-fixes/` (49). The dev page did not reload mid-walk this time. |

**Browser walks (both sizes unless noted):**
- **Stop question, No** (19@5 at 820, 17@5 at 1180): Yes → "Yes means Ben is not done. Check the other number for 5 first." + 💡 "Find 17 ÷ 5. Is the other number bigger than 5, or one Ben already tried?"; No → "Right! …"; Why "bigger" → "Bigger means Ben is not done. Divide to check."; "5 too" → "The other number is 5 only when 5 × 5 = 17. Is it?"; Show me; typed 4 R 2 → "5 × 4 = 20. That is more than 17."; right → "3 is less than 5. Ben can stop. 1 × 17 is the only pair, so 17 is prime."; Try one like it → another stop question.
- **Stop question, Yes with a factor** (77@7, 91@7): No → "No means Ben already has every pair. Check the other number for 7 first."; Why "less" → "Less means Ben is done. Divide to check."; Show me → "Yes! Ben has not reached a try where the other number is one he already tried. So he must keep going: try 7. …"; wrap-up "91 ÷ 7 = 13. 7 × 13 is a new pair, so 91 is composite."
- **Stop question, Yes, NOT a factor** (85@3 at 820, 49@3 at 1180): same lines; typed 29 R 1 → "3 × 29 = 87. That is more than 85."; wrap-up "85 ÷ 3 = 28 R 1. 28 is bigger than 3, so Ben must keep going."; Try one like it → "Ben is checking if 69 is prime …".
- **"Is n prime?"** prime tapped No (19, 79, 97): "97 has just one factor pair: 1 × 97. That means prime." → Yes → "2 to 9 are not factors of 97. Find the other number for 10. 97 ÷ 10 = ☐ R ☐". Composite tapped Yes (87, 38): "2 is a factor of 38. So 38 has a pair besides 1 × 38." → No → "38 = 2 × ☐". No story line above the step.
- **Prime board directions** (41, 58 at 820; 95 at 1180): the step reads (and the voice says) "… Then tap the hand button: I found them all. If you know 41 is prime, you can tap it after Try 1."; on 41, ✋ after Try 1 → "You found them all!"; on 58 → "Not yet. 1 × 58 is one pair. A bigger number could still be a factor." No clipped text.
- **Unit 3 Check Q2:** "Is 29 prime?" No → "Watch: 1 × 29 = 29. 2, 3, 4 and 5 are not factors. We can stop at 6. 29 is prime."; "We tried 1 to 5. Do we need to try 6?" Yes → "Watch: 6 × 6 = 36. That is more than 29. So the other number for 6 is less than 6. We already tried that number." — the only division on screen after either miss is "29 ÷ 5 = 5 R 4" (Try 5), never 29 ÷ 6; Why "bigger" / "6 too" lines; typed 4 R 3 → "6 × 4 = 24. Count on from 24 to 29."; 4 R 5 → praise.
- **Unit 2 Check Q3:** first No → "Watch: 3 and 6 are not factors. Maya has every pair."; "Does Maya need to try 7?" Yes → "Watch: 7 × 7 = 49. That is more than 40. …" — the picture's last line is "40 ÷ 6 = 6 R 4", never 40 ÷ 7; Why "every number", "bigger" lines; typed 5 R 0 → "7 × 5 = 35, not 40. Something is left over."; 5 R 5 → praise.
- **C7-06, retry after a reload** (820): wrong tap on a stop question (19@5) → the debt in sessionStorage has `like: "u3Stop"`; three page reloads each reopen Unit 3 Practice on a stop question (91@5, 55@5, 17@5), never the same problem.

## 6. Noticed, not fixed
- **Unit 2 Test stop slot is 68.8% guessable from t** (Practice 62.8%). The checked swap set (C7-02) is applied as agreed; the Test's no-repeat redraws (`distinctQ`) drop 60@6 Yes and 48@7 No more often, because Maya's printed pairs collide with other questions' numbers. A fix would weight the Unit 2 Test draw or pick versions whose pairs rarely collide.
- **Unit 3 Check Q2, "Is 29 prime?" show-it picture** plays Try 1 to Try 5, which shows "29 ÷ 3 = 9 R 2", the answer of the next typed step ("Is 3 a factor of 29? 29 ÷ 3 = ☐ R ☐"). Unchanged from before; not in the merged list.
- **"t is a factor → Yes" is still right 81% in Unit 3** (all No versions are primes, whose tries are never factors). It needs the division, so it is not a guess; noted for the record.
- The 49 versions (49@3, 49@5, Yes): true ("the other number is still bigger"), and 49 = 7 × 7 is reached later; fine by the rules, but a square in a "Yes" may surprise a reviewer.
- In the dev build the Checks speak each show-it and miss line twice (React StrictMode), as round 7 noted; probably dev-only.
- Show me on "Why?" still reads "The answer is The other number … yet.." (C6-08, shared, Skip).
