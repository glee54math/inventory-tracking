# MG8 Factors, Multiples & Patterns: round 6 fixes (2026-12-17)

Fixer run from `round-6-merged.md` (with `round-6-curriculum.md`, `round-6-english.md`). Mr. Lee away; the stop-question section was a **[lead call]** (option B of C6-01) and is easy to undo.

## 1. Summary

**14 Fix rows: 14 Fixed, 0 Partly, 0 Needs decision, 0 Not fixed.** Skip items (C6-07, C6-08, E6-13) left as they are. The `grade-4.md` part of E6-12 is Stage 6 (lead), not done here.

The stop question now works the same way everywhere:
1. **"Does Maya / Ben need to try t?"** first (Yes / No),
2. then **"Why?"** (4 reasons, now with "is": "The other number for 6 is bigger than 6. It makes a new pair."),
3. then the typed division as a check: **"Check it: 72 ÷ 6 = ☐"**. Tests stop after "Why?" (a Test question holds two parts).

A **Yes** is only asked where t really makes a new pair (t is a factor, n ÷ t > t, nothing skipped). Unit 2: 72@5 became 72@6. Unit 3: Yes = an odd composite at its first factor (57@3, 35@5, 91@7…); a prime only gets **No**, at its stop line. So the answer is true for a student who already knows the number is prime too.

## 2. Items

| ID | Status | What changed | Where |
|---|---|---|---|
| E6-01 + E6-02 + C6-01 (point 1, order) | Fixed | `stopSteps` returns [Yes/No, Why?, "Check it: n ÷ t = ☐ R ☐"]; nothing before the typed check prints its answer (wrong-tap and why lines say "Find 72 ÷ 6. Is the other number …?"). Unit 2 Check Q3 and Unit 3 Check Q2 use the same order. Tests keep Yes/No + Why. I used "Check it:" (C6-01 option B wording) rather than "Try it:", because in a No version the student was just told Ben need not try t. | `fmKit.tsx:463` (`stopSteps`); `FactorPairs.tsx:212–255`; `PrimeComposite.tsx:200–240` |
| point 2 (true Yes only) | Fixed | `STOP_VERSIONS` 72@5 → 72@6. `primeStopVersions(primes, composites)`: No = prime at its stop line; Yes = odd composite > 30 at its first factor (17 versions: 33@3 … 99@3, 35/55/65/85/95@5, 77@7, 91@7). `isFairVersion` now also requires a Yes t to be a factor and no factor skipped. Reasons say "is" + "for t". | `listBoard.tsx:821–895` |
| point 3 / C6-02 / C6-03 / E6-07 / E6-08 / E6-09 | Fixed | Leads say what was tried: Unit 2 Check "Maya tried 1 to 6. Does Maya need to try 7?"; Unit 3 Practice stop question uses the Test story "Ben is checking if 53 is prime. He tried 1 to 7. So far, the only pair is 1 × 53."; Test and Practice prime follow-up "You tried 1 to 7. Find the other number for 8." ("Ben tried 1 to 7." on Ben's claim). | `FactorPairs.tsx:215`; `PrimeComposite.tsx` (`pcStopProblem`, `pcProblem`); `PrimeCompositeTest.tsx:65` (`lastLine`) |
| point 4 | Fixed | Tests pick Yes or No first (`claimRight`), then a version: Unit 2 `stopQ` and Unit 3 `primeStopQ`. | `FactorPairsTest.tsx:36`; `PrimeCompositeTest.tsx:88` |
| C6-04 + E6-10 (point 5) | Fixed | Wrap-ups: Unit 3 Yes "93 ÷ 3 = 31. 3 × 31 is a new pair, so 93 is composite."; No "8 is less than 9. Ben can stop. 1 × 79 is the only pair, so 79 is prime."; Unit 2 Yes "6 × 12 is a new pair. Maya needs to try 6."; No "4 is less than 5. Maya has every pair of 24." (The merged list's example "7 × 7 is more than 53" was not true, so I did not use it.) | `PrimeComposite.tsx` (`pcStopProblem`); `FactorPairs.tsx` (`stopProblem`) |
| C6-06 (point 6) | Fixed | The stop question has its own maker in Unit 3 (`pcStopProblem`). A lab-local `withLike` / `likeMakerOf` (WeakMap) lets a problem name its "like" maker; the shell's `retrySame` uses it. Unit 2's stop question uses it too. Brute force: 100% of retries after a stop question are a stop question. No bucket or tab change. | `fmKit.tsx` (`withLike`); `MG8_FactorsMultiplesAndPatternsLab.tsx:233` |
| Unit 3 Practice mix | (follow-through) | "Prime or composite?": half the board, a quarter "Is n prime?" (+ the prime's last try or the composite's other factor), a quarter the stop question (50% Yes). | `PrimeComposite.tsx` (`pcProblem`) |
| C6-05 + E6-14 | Fixed | Key Idea: "…the same way as for factor pairs. … You can stop when the other number is less than the number you tried. …" | `PrimeComposite.tsx` (keyIdea) |
| E6-03 | Fixed | "3 is already in the problem. The blank is the number of groups of 3." / "48 is 51 − 3. The blank is …" | `PrimeComposite.tsx:325` (`otherFactorWhy`) |
| E6-04 | Fixed | Watch / Look here prime note: "5 was already tried. We can stop. We found no factor besides 1."; prime board end: "31 ÷ 6 = 5 R 1. 5 was already tried. You can stop. **You found no factor besides 1.**" (English report wording; pairs mode unchanged). | `fmScenes.tsx:448`; `PrimeComposite.tsx:39`; `listBoard.tsx:494–500` |
| E6-05 | Fixed | Story "Is 53 prime? Try 1, 2, 3 and so on, one line at a time."; step "… Is 1 × 53 the only pair? Then tap the hand button: I found them all." | `PrimeComposite.tsx` (`pcProblem`) |
| E6-06 | Fixed | Watch tip: "Sometimes you already know a number is prime. Then you can stop after Try 1. On the board, tap the hand button: I found them all ✋." (3 rows; picture height +26 px; no clipping) | `fmScenes.tsx:578` |
| E5-11 rest (plan) | Fixed | `plan.md` 6A, Unit 2 Check/Practice, Unit 3 Check/Practice/Test and the redesign section updated (old 🛑 rows marked superseded). | `_planning/Grade-4/FactorsMultiplesAndPatternsLab/plan.md` |
| E6-11 | Fixed | Test prompt: "On a check ✓ line, type the other number." | `listBoard.tsx:794` (`wholeListPrompt`) |
| E6-12 | Fixed (vocabulary.md) | Old "… Stop." rows marked history with the current lines; rows 105–108 updated; 2 new rows ("Check it: …", "the blank"). `grade-4.md` left for Stage 6. | `vocabulary.md` |
| Glossary | Updated | "Factor list" entry: round 6 order, true-Yes rule, reasons, new prime directions/end, retry. | `admin-glossary/glossaryData.ts:677` |

## 3. Changed files (no shared files)
- `src/pages/math-levels/MG8/FactorsMultiplesAndPatternsLab/fmKit.tsx`
- `…/listBoard.tsx`
- `…/diagrams/fmScenes.tsx`
- `…/units/FactorPairs.tsx`, `…/units/FactorPairsTest.tsx`
- `…/units/PrimeComposite.tsx`, `…/units/PrimeCompositeTest.tsx`
- `src/pages/math-levels/MG8/MG8_FactorsMultiplesAndPatternsLab.tsx` (`retrySame` only)
- `src/pages/admin-glossary/glossaryData.ts` (Factor list entry only)
- `_planning/Grade-4/FactorsMultiplesAndPatternsLab/plan.md`, `vocabulary.md`

## 4. New or rewritten student text
- Stop question (Practice, both units; t, n, who vary):
  - "Does Maya need to try 6?" · right: "Yes! Maya needs to try 6." / "Right! Maya does not need to try 5."
  - wrong tap (Yes version): "Find 72 ÷ 6. Is 6 a factor? Is the other number bigger than 6?"; (No version): "Find 24 ÷ 5. Is the other number one Maya already tried?"
  - hint: "Find 24 ÷ 5. Is the other number bigger than 5, or one Maya already tried?"
  - Why? reasons: "The other number for 5 is less than 5. Maya already has every pair." / "The other number for 5 is bigger than 5. It makes a new pair." / "Maya must try every number up to 24." / "The other number for 5 is 5 too." (also on Tests)
  - Why wrong lines: "Find 24 ÷ 5. Is the other number 5?" / "… Is the other number bigger than 5?" / "… less than 5?"; hint "Find 24 ÷ 5. Is the other number bigger than 5, or less?"
  - Why right: "Yes! A new pair means Maya must try 6." / "Yes! Every pair from here is one Maya already has, turned around." / "Yes! Ben can stop. 1 × 79 is the only pair."
  - typed: "Check it: 24 ÷ 5 = ☐ R ☐"; hint (no remainder) "How many groups of 6 make 72?"
  - wrap-ups: see C6-04 row.
- Unit 2 Check Q3: "Maya tried 1 to 6. Does Maya need to try 7?"; nudge "Find 40 ÷ 7. Is the other number bigger than 7, or one Maya already tried?"; why "Find 40 ÷ 7. Is the other number one Maya already tried?"; Why? showText "Watch: 40 ÷ 7 = 5 R 5. 5 is less than 7. Every pair from here is one Maya already has, turned around."; praise "Yes! The other number for 7 is less than 7. Maya already has every pair."; "Check it: 40 ÷ 7 = ☐ R ☐" praise "Yes! 40 ÷ 7 = 5 R 5. 5 is less than 7, and Maya already tried 5."
- Unit 3 Check Q2: "We tried 1, 2, 3, 4 and 5. Do we need to try 6?"; nudge/why as above with "we"; Why? showText "Watch: 29 ÷ 6 = 4 R 5. 4 is less than 6. We already tried 4. We can stop."; praise "Yes! The other number for 6 is less than 6. We can stop."; "Check it: 29 ÷ 6 = ☐ R ☐" praise "Yes! 29 ÷ 6 = 4 R 5. 4 is less than 6. 1 × 29 is the only factor pair. 29 is prime."
- Unit 3: prime follow-up "You tried 1 to 7. Find the other number for 8. 53 ÷ 8 = ☐ R ☐" (Practice and Test), "Ben tried 1 to 7. …" (Test, Ben's claim); E6-03, E6-04, E6-05, E6-06, C6-05 texts as in the table; Look here "Look here. 37 ÷ 7 = 5 R 2. 5 was already tried. We can stop. We found no factor besides 1."
- Test prompt (E6-11) as in the table.

## 5. Verification
| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass: 0 errors on the last run (one earlier run showed a `fitGrid` error in the Lines lab, another agent's file mid-edit; gone on re-run). |
| `npx eslint` lab folder + shell + glossary | 0 errors (77 warnings, all `react-refresh/only-export-components`) |
| `node scripts/check-tab-stars.mjs` | Pass ("Every unit with kinds can show tab stars."; no bucket changed) |
| `npx vite build` | Not run (would load the two MG8 labs being rebuilt at the same time); Vite SSR loads in the scripts loaded every changed module. |
| Test / unit import check | Pass (Tests import only `fmKit`, `listBoard`, `lib`). |
| Stop versions script (every version) | Pass. Unit 2: 8 (4 Yes, 4 No) + Check 40@7. Unit 3: 17 Yes, 18 No + Check 29@6. Every right reason true, every wrong reason false; every Yes has t a factor with n ÷ t > t and no factor skipped; every No is at the stop line; `found` = the real pairs before t; every Practice prime > 10 has a No version; no prime has a Yes. |
| Practice brute force | Unit 3 "Prime or composite?" 20,000: board 50%, stop 25% (50.1% Yes), Is-n-prime 25%; every stop problem has 3 steps and a like-maker; retry like OK 100%. Unit 2 "Did Maya find them all?" 6,000: stop 1 in 3, 49% Yes, typed step last, retry like OK 100%. |
| Tests, 5,000 sittings each | Unit 2, Unit 3, Module: 0 word repeats; 0 old "would be" reasons; stop slots 49–50% Yes; every "Find the other number for t" follow-up has a "tried" lead. |
| `english-check.cjs --grade 4` | 0% over 18 words in every kind; only known flags ("left over", "1 points"); "The blank is the number of groups of 3." flagged long-noun-phrase (the agreed E6-03 wording). |
| Headless Edge, port 9343, 820×1180, voice stub | See below. Screenshots in `screenshots/round-6-fixes/`. The dev page reloaded twice mid-walk (other agents' edits); those walks were re-run. |

**Browser walks (right AND wrong; every feedback line logged):**
- Unit 3 Practice stop, Yes (93@3): No → "Find 93 ÷ 3. Is 3 a factor? Is the other number bigger than 3?"; Yes → "Yes! Ben needs to try 3."; Why "less than 3" → "…Is the other number less than 3?"; "every number" → "Ben can stop once …"; Show me; typed 32 → "3 × 32 = 96. That is more than 93."; 31 → wrap-up "93 ÷ 3 = 31. 3 × 31 is a new pair, so 93 is composite."; Try one like it → another stop question (45@3). Picture shows only Try 1–2 while asked (`u3-stop-yes-*`).
- Unit 3 Practice stop, No (79@9): Yes → "Find 79 ÷ 9. Is the other number one Ben already tried?"; No → "Right! Ben does not need to try 9."; Why "every number", "9 too" each have a line; Show me; typed 9 R 7 → "9 × 9 = 81. That is more than 79."; 8 R 7 → wrap-up "8 is less than 9. Ben can stop. 1 × 79 is the only pair, so 79 is prime."; Try one like it → stop question (31@6) (`u3-stop-no-*`).
- Unit 2 Practice stop, Yes (72@6) and No (24@5): same lines with Maya; 11 → "6 × 11 = 66. One more group of 6 still fits."; retry → stop question (`u2-stop-*`).
- Unit 2 Check (Q1, the 20 board, then Q3): "Maya tried 1 to 6. Does Maya need to try 7?" Yes → show-it + Look here on the 72 Watch; No → "Right! …"; Why wrong ×2 each with its line; "Check it: 40 ÷ 7" 6 R 2 → "7 × 6 = 42. That is more than 40."; 5 R 5 → praise (`u2-check-q3-*`).
- Unit 3 Check Q2: "Do we need to try 6?" Yes → show-it; why "6 too"/"bigger" lines; "Check it: 29 ÷ 6" 4 R 3 → "6 × 4 = 24. Count on from 24 to 29."; 4 R 5 → praise (`u3-check-q2-*`).
- Unit 3 Watch tip frame at 820×1180: 3 rows, no clipped text (`u3-watch-37-tip-820`).
- Prime board 31 to Try 6, ✋ → "31 ÷ 6 = 5 R 1. 5 was already tried. You can stop. You found no factor besides 1."; composite → "31 has just one factor pair: 1 × 31. That means prime."; prime → solved (`u3-board-prime-end-820`).
- Unit 3 Practice "Is 47 prime?" → "You tried 1 to 6. Find the other number for 7. 47 ÷ 7 = ☐ R ☐" (`u3-pc-yn-followup-820`).
- Unit 3 Test sitting: "Ben says 43 is prime" → "Ben tried 1 to 6. Find the other number for 7."; "Ben is checking if 89 is prime. He tried 1 to 9. … Does Ben need to try 10?" + Why? with the new reasons (`u3test-*`).

Not done: other screen sizes for the Practice stop question (only 820×1180); a full Module Test sitting in the browser (brute-forced); the "Try one like it" after a page reload (the carried debt uses the bucket, so it may draw any "Prime or composite?" kind).

## 6. Noticed, not fixed
- Unit 3 stop question: Yes versions are at t = 3, 5 or 7 and No versions at t = 4–10, so "t = 3 → Yes" and "even t → No" could be guessed. The Why? step and the typed check still need the idea. Next round could judge.
- The board's prime end voice line was not caught by the speech stub in my run (the text shows); earlier rounds heard it. Worth a look on a real iPad.
- "Is 47 prime?" (Practice Yes/No) wrong tap says only "Not that one. Look again." (no `why` line). Unchanged from before.
- Show me on the "Why?" steps still reads "The answer is The other number … pair.." (C6-08, shared, Skip here).
- A Yes wrong tap on the two Check stop questions plays the show-it "40 ÷ 7 = 5 R 5 …", which gives the later "Check it" answer (the two-button rule). Fine by the rule; noted.
- `grade-4.md` "Factor lists" still has the old "… Stop." lines (E6-12, Stage 6).
