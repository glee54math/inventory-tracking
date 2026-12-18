# MG8 Factors, Multiples & Patterns: round 5 fixes (2026-12-17)

Fixer run on `round-5-merged.md` (Mr. Lee away; lead calls kept as written). Grade 4, iPad keyboard, read-aloud on.

## 1. Summary

**22 Fixed, 0 Partly fixed, 0 Needs decision, 0 Not fixed. C5-07 is Skip (Mr. Lee's choice) and was left as it is.**

One place where I did not follow the merged list word for word. It needs no decision, but Mr. Lee may want to know:
- **Which try the stop question asks about.** The redesign paragraph says the "No" version asks about "the try right after the stop line" (typed `n ÷ t`, then "try t+1?"). The C5-04 and C5-09 rows, the curriculum's C5-01/C5-02 and Unit 2's settled `STOP_VERSIONS` all use the other form: type `n ÷ t`, then "Does Ben need to try t?", where a No has t = the stop line. I used that form everywhere (Unit 2 Practice, both Checks, Unit 3 Practice, all Tests), so the lab has one stop question. "Is Ben right?" keeps its own last step ("7 is less than 8. Was 7 already tried?"), as C5-05 allows.
- One side effect: in a "Yes" version where t is not a factor (72 → 5, every prime "Yes"), the student types "72 ÷ 5 = 14 R 2" and is then told "Yes, Maya needs to try 5". The wrong-tap line explains this: "14 is bigger than 5. A pair with 5 would be new, so Maya must try 5." The next review should check that students read it the right way.

## 2. Item table

| ID | Status | What changed | Where |
|---|---|---|---|
| E5-01 | Fixed | Reason 3 changed to "The other number would be {t} too." A script checked every version (Unit 2's 8; Unit 3's 18 No + 57 Yes): the right reason is true, every wrong reason is false. 49 is left out (7 × 7 would make reason 3 true). The Practice reply is now "{n ÷ t}. The other number is q, not t." `stopReasons` now gives "We … have" for the Unit 3 Check. | `listBoard.tsx:852` (`stopReasons`, `isFairVersion`); `fmKit.tsx:469` (`stopSteps`) |
| C5-01 + E5-05 | Fixed | "Which number do you stop at? ☐" is gone. After a prime Yes, three steps: "Ben is checking 53. He tried 1 to 7. Find the other number for 8. 53 ÷ 8 = ☐ R ☐", then "Does Ben need to try 8?" (each wrong tap has its own line), then "Why?". 46–48% Yes over 20,000 draws (two runs). A Yes is a try before the stop line whose other number is bigger. A No is the stop line. t is never 2 or 3. | `PrimeComposite.tsx:340` (`pcProblem`), `listBoard.tsx:874` (`primeStopVersions`) |
| C5-02 + E5-05 | Fixed | The Tests' prime follow-up is now "Find the other number for 8. 53 ÷ 8 = ☐ R ☐". New `primeStopQ`: "Ben is checking if 53 is prime. He tried 1 to 7. So far, the only pair is 1 × 53. Does Ben need to try 8?" + "Why?" (both parts must be right; the Yes versions include 77 and 91 at 7). It takes one pcQ slot in the Unit 3 Test (slot 5) and the 2nd pcQ slot in the Module Test. | `PrimeCompositeTest.tsx:64–108, 162`; `ModuleTest.tsx` |
| C5-03 + E5-05 | Fixed | `listLines` prime starts at Try 1 (`lines[d - 1]` is Try d). The list stops on the first factor besides 1 (d > 1). Explore lists start "Try 1, 2, 3 and so on, in order.". 37's last line reads "5 was already tried. We found no factor besides 1." The end frame reads "1 × 37 is the only factor pair. 37 is prime." A new Watch frame (15 of 15): "Do you already know 37 is prime? Then you can stop after Try 1. Tap the hand button ✋." Key Idea and Look-here lines reworded. | `fmLogic.ts:91`; `fmScenes.tsx:444–590`; `PrimeComposite.tsx:30–40, 55, 529` |
| C5-04 + E5-05 | Fixed | Check Q2 (29): the picture starts at Try 1. The parts are "We tried 1, 2, 3, 4 and 5. Find the other number for 6. 29 ÷ 6 = ☐ R ☐", then "Do we need to try 6?" (No), then "Why?" (the same reasons, worded with "We"). Each part keeps its Look here and its show-it. | `PrimeComposite.tsx:126–240` |
| C5-08 | Fixed | The note and the ✋ glow use `>= stop`. The tip only shows when the other number is less than the try, so it never shows on a square's 7 × 7. Checked for every n from 10 to 99: the note is on the stop line, or the board ends there (a turned pair or a square). 80 → note on Try 9. 79 (prime) → note and glow on Try 9 in the browser. | `listBoard.tsx:270, 512` |
| E5-02 | Fixed | A stop line's text is now only the math. Its reason is in the note, said once. | `fmScenes.tsx:462` |
| E5-03 + E5-06 | Fixed | New Unit 3 board directions: "Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. Is 1 × 43 the only pair? When you are sure, tap the hand button: I found them all." Hint: "Try 1, 2, 3 and so on. A factor besides 1 and 43 means composite. Only 1 × 43 means prime." | `PrimeComposite.tsx:349`; `listBoard.tsx:766` |
| E5-04 | Fixed | On Tests, "Leave extra boxes blank." shows from the start (no glow). Seen in the Unit 2 Test. | `listBoard.tsx:698` |
| C5-07 | Skip | Not changed (Mr. Lee 2026-12-17). | — |
| E5-06 | Fixed | "tap the hand button: I found them all" is now used in the Test prompt, Unit 2 Check Q2, Unit 2 Practice, Unit 3 Practice and `vocabulary.md`. | `listBoard.tsx` `wholeListPrompt`; `FactorPairs.tsx:188, 360` |
| E5-07 | Fixed | Unit 2 Check Q2 and Practice now say "Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number." | `FactorPairs.tsx:188, 360` |
| E5-08 | Fixed | "97 has ☐ factor pair." The noun matches the answer. | `listBoard.tsx` count row |
| E5-09 | Fixed | "Show me: first the check ✓ tries, from the top line down. Then their other numbers, from the bottom line up. …" | `listBoard.tsx` `checkAll` |
| E5-10 | Fixed | New story: "Maya is listing the factor pairs of 36. She tried 1, 2 and 3. Her pairs so far:" + the list (+ "Does Maya need to try 4?" on Tests). The Practice title is now "Does Maya need to try more?". | `fmKit.tsx:409` (`mayaStopPrompt`); `FactorPairs.tsx:376`; `FactorPairsTest.tsx` |
| E5-11 | Fixed | `vocabulary.md`: row 56 now has the new lines; new rows for turned around, try (noun), the hand button, "We found no factor besides 1.", "1 × n is the only pair", the know-it-is-prime frame, the stop question and the Maya story. `plan.md`: 9A, the stop section, the Unit 3 Check / Practice / Test, the Module Test and the choices list. | `_planning/Grade-4/FactorsMultiplesAndPatternsLab/` |
| C5-05 | Fixed | Ben's picture starts at Try 1 (`li = at.lines[d - 1]`). Step 3 now reads "59 ÷ 8 = 7 R 3. 7 is less than 8. Was 7 already tried?". The explain is "1 × 59 is the only factor pair. 59 is prime.". "No factor before the stop" is gone. | `PrimeComposite.tsx:395–440` |
| C5-09 | Fixed | Unit 2 Practice's stop draws start with a typed "Find the other number for 5. 24 ÷ 5 = ☐ R ☐" (shared `stopSteps`, with a line for each slip). | `FactorPairs.tsx:376`; `fmKit.tsx:437` (`divStep`) |
| C5-10 | Fixed | "n = f × ☐" now has its own wrong-answer lines. Typing f gives "f is the factor you were given. The box is the number of groups of f.". Typing n ± f gives "96 is 99 − 3. …". Any other wrong number gives "f × v = …. That is more/less than n.". Also on Ben's composite step. | `PrimeComposite.tsx` `otherFactorWhy` |
| C5-11 | Fixed | The caption is now "Try 1, 2, 3 and so on, in order.", which fits (screenshot). | `fmScenes.tsx` |
| C5-12 | Fixed | Unit 2 Check Q3: "Find the other number for 7. 40 ÷ 7 = ☐ R ☐", then "Does Maya need to try 7?" (No), then "Why?". The Look here points at the 72 Watch "When to stop". | `FactorPairs.tsx:90–93, 205–255` |
| C5-06 | Fixed | Check Q3's "Try 1, 2, 3 in order.", the Sort hint and the Sort follow-up hint now start at 1. | `PrimeComposite.tsx` |
| E5 Polish (E5-12–E5-17) | Fixed | "a bigger number" (not "a bigger try"). "You can stop. The other number is less than the number you tried." "8 is less than 9. You already tried 8." (no colon). "We found no factor besides 1." The 1st-miss "Not yet" after Try 1 drops "Keep going: try 2." (Show me keeps it). "Each ten makes 5 pairs." "Way 2: use the pattern odd, even, odd, even." | `listBoard.tsx`; `fmScenes.tsx`; `NumberShapePatterns.tsx:630, 649` |

## 3. Changed files

No shared files changed (nothing under `shared/**` and no change to `lab-base.css`). No other lab is affected.
- `src/pages/math-levels/MG8/FactorsMultiplesAndPatternsLab/lib/fmLogic.ts`
- `…/diagrams/fmScenes.tsx`
- `…/listBoard.tsx`
- `…/fmKit.tsx` (now imports `listBoard.tsx`; there is no cycle)
- `…/units/FactorPairs.tsx`, `…/units/FactorPairsTest.tsx`
- `…/units/PrimeComposite.tsx`, `…/units/PrimeCompositeTest.tsx`, `…/units/ModuleTest.tsx`
- `…/units/NumberShapePatterns.tsx` (E5-16 only)
- `src/pages/math-levels/_planning/Grade-4/FactorsMultiplesAndPatternsLab/plan.md`, `vocabulary.md`
- `src/pages/admin-glossary/glossaryData.ts` ("Factor list" entry)

## 4. New or rewritten student text

- **Board:**
  - "8 is less than 9. You already tried 8."
  - "You can stop. The other number is less than the number you tried."
  - "Not yet. 1 × 88 is one pair. A bigger number could still be a factor." / "Show me: … Keep going: try 2."
  - "Not yet. 77 ÷ 5 = 15 R 2. 15 is bigger than 5, so a bigger number could still be a factor."
  - "81 has ☐ factor pairs." / "97 has ☐ factor pair."
  - All factors Show me: "Show me: first the check ✓ tries, from the top line down. Then their other numbers, from the bottom line up. 1, 3, 9, 27, 81."
  - Test tip "Leave extra boxes blank." (from the start)
  - Test prompt "… When you have every pair, tap the hand button: I found them all. Then tap Done."
- **Unit 2:**
  - Check Q2: "Find every factor pair of 20. Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. When you have every pair, tap the hand button: I found them all."
  - Check Q3 Yes/No: "Find the other number for 7. 40 ÷ 7 = ☐ R ☐"; "Does Maya need to try 7?"
    - nudge "40 ÷ 7 = 5 R 5. Is 5 bigger than 7, or one Maya already tried?"
    - why "5 is less than 7. Maya already tried 5."
    - show "Watch: 40 ÷ 7 = 5 R 5. 5 is less than 7. Maya already tried 5."
    - praise "Right! Maya does not need to try 7."
  - Check Q3 Why? (the 4 reasons):
    - why lines "40 ÷ 7 = 5 R 5. Is 5 bigger than 7?" / "Maya can stop once the other number is less than the number tried." / "40 ÷ 7 = 5 R 5. The other number is 5, not 7."
    - show "Watch: 5 is less than 7. Every pair from here is one Maya already has, turned around."
    - praise "Yes! The other number would be less than 7. Maya already has every pair."
    - Q3 show-it: "Watch: 3 is not a factor. 6 is not a factor. 40 ÷ 7 = 5 R 5, and 5 was already tried. Maya has every pair."
  - Practice "Factor pairs" prompt: the same as Check Q2.
  - Practice "Does Maya need to try more?" (title):
    - story "Maya is listing the factor pairs of {n}. She tried {1 to k}. Her pairs so far:"
    - steps "Find the other number for {t}. {n} ÷ {t} = ☐ R ☐" → "Does Maya need to try {t}?" → "Why?"
- **Shared stop steps (fmKit `stopSteps`, `divStep`):**
  - Typed-step slips:
    - "{d} × {x} = …. That is more than {n}."
    - "{d} × {x} = …. One more group of {d} still fits."
    - "{d} × {q} = …. Count on from … to {n}."
    - "The remainder must be less than {d}. One more group of {d} still fits."
    - "Switch them. The remainder goes after R."
  - Yes/No:
    - hint "{q} is the other number. Is it bigger than {t}, or one {who} already tried?"
    - wrong taps "{q} is less than {t}. {who} already tried {q}." / "{q} is bigger than {t}. A pair with {t} would be new, so {who} must try {t}."
  - Why?:
    - reason 3 "The other number would be {t} too."
    - wrong-reason lines "{who} can stop once the other number is less than the number tried." / "{n ÷ t}. The other number is {q}, not {t}."
    - prime No explain "{q} is less than {t}. {who} already tried {q}. 1 × {n} is the only pair."
  - The Unit 3 story: "Ben is checking {n}. He tried {…}." / Tests: "Ben is checking if {n} is prime. He tried {…}. So far, the only pair is 1 × {n}. Does Ben need to try {t}?"
- **Unit 3:**
  - Look here: "Look here. Try 1, 2, 3 and so on, in order. Find the other number each time." / "Look here. 37 ÷ 7 = 5 R 2. 5 was already tried. We found no factor besides 1."
  - Key Idea: "To check a number, try 1, 2, 3 and so on, as for factor pairs. Find the other number each time. A factor besides 1 and the number means composite. When 1 × the number is the only pair, it is prime."
  - Watch:
    - "Is 37 prime? Try 1, 2, 3 and so on. Look for a factor besides 1 and 37."
    - "Try 1. 1 × 37 = 37."
    - "Try 7. 37 ÷ 7 = 5 R 2. 5 was already tried. We found no factor besides 1."
    - "1 × 37 is the only factor pair. 37 is prime."
    - "Do you already know 37 is prime? Then you can stop after Try 1. Tap the hand button ✋." (said as: "… Tap the hand button: I found them all.")
    - decide frame "We found no factor besides 1. {n} is prime."
  - Check Q2:
    - why "Try 1, 2, 3 and so on. Is any of them a factor of 29, besides 1?"
    - show "Watch: 1 × 29 = 29. 2, 3, 4 and 5 are not factors. 29 ÷ 6 = 4 R 5, and 4 was already tried. 29 is prime."
    - "We tried 1, 2, 3, 4 and 5. Find the other number for 6. 29 ÷ 6 = ☐ R ☐"
    - "Do we need to try 6?"
      - nudge "29 ÷ 6 = 4 R 5. Is 4 bigger than 6, or one we already tried?"
      - why "4 is less than 6. We already tried 4."
      - praise "Right! We do not need to try 6."
    - "Why?"
      - reasons "… We already have every pair." / "We must try every number up to 29." / "The other number would be 6 too."
      - why lines "29 ÷ 6 = 4 R 5. Is 4 bigger than 6?" / "We can stop once the other number is less than the number tried." / "29 ÷ 6 = 4 R 5. The other number is 4, not 6."
      - show "Watch: 4 is less than 6. We already tried 4. 1 × 29 is the only factor pair. 29 is prime."
      - praise "Yes! The other number would be less than 6. 1 × 29 is the only pair. 29 is prime."
  - Check Q3 why: "Try 1, 2, 3 in order. For 3, start with 10 groups of 3. Is anything left over?"
  - Practice Yes/No:
    - hint "Try 1, 2, 3 and so on. Find the other number each time. A factor besides 1 and {n} means composite."
    - explain "Yes! {n} is prime."
    - wrap-ups "{n} is prime. Ben needs to try {t} to show it." / "{n} is prime. 1 × {n} is the only factor pair."
  - "n = f × ☐" lines (C5-10) as in the table.
  - Ben:
    - "{n} ÷ {e} = {q} R {r}. {q} is less than {e}. Was {q} already tried?"
    - "Yes! {q} was already tried. Ben can stop."
    - "Look at the list: Try 1, Try 2, and on to Try {a}. Is {q} there?"
    - hint "Did we find a factor besides 1 and {n}?"
    - explain "Yes! 1 × {n} is the only factor pair. {n} is prime."
    - why "We found no factor besides 1 and {n}. 1 × {n} is the only factor pair."
  - Sort:
    - hint "2 is the only even prime. For an odd number, try 1, 2, 3 and so on. A factor besides 1 and the number means composite. 1 is not prime and not composite."
    - follow-up hint "Try 1, 2, 3 and so on. Which one besides 1 has nothing left over?"
- **Unit 4:** "There are 0 ones. Each ten makes 5 pairs."; "Way 2: use the pattern odd, even, odd, even."

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass. At first the only errors were in the two MG8 labs being rebuilt at the same time. On the last run there were 0 errors in total. |
| `npx eslint` on the lab folder + shell + glossary | Pass: 0 errors (75 warnings, all the known `react-refresh/only-export-components`, most in `*Old.tsx`) |
| `npx vite build` | Not run as a separate step. It would load the other two MG8 labs while they are being rebuilt. The Vite SSR loads in the scripts below did load every changed Factors module. |
| Test / unit import check | Pass. `PrimeCompositeTest` and `FactorPairsTest` import only `fmKit`, `listBoard` and `lib`, never a unit file. `fmKit` → `listBoard` has no cycle. |
| `node scripts/check-tab-stars.mjs` | Pass: "Every unit with kinds can show tab stars." (no bucket changed) |
| Stop-question versions (script) | Pass. All 8 Unit 2 versions, plus 18 No / 57 Yes Unit 3 versions (traps 77@7, 91@7): the right reason is true, every wrong reason is false, `found` = the real pairs before t, t ≥ 4. Every Practice prime > 10 has a No version. |
| Prime lists (script) | Pass. For every n from 3 to 99, `lines[d − 1]` is Try d. A prime ends at its stop; a composite ends at its first factor besides 1. |
| C5-08 note (script) | Pass. For every n from 10 to 99 (pairs), the note is on the stop line, or the board ends there. 80 → Try 9; 40 → Try 7; 31 (prime) → Try 6; 49 → its square line. |
| Practice brute force (20,000 Unit 3 + 6,000 Unit 2 draws) | Pass. Unit 3 stop Yes/No: 46–48% Yes. No R 0. Ben always has 4 steps. The Unit 2 stop draw is about 1 in 3 and always 3 steps. |
| Tests, 20,000 sittings each (Unit 2, Unit 3, Module) | Pass. 0 word repeats (leaving out the two Sort questions, which share their words and are keyed by their numbers). 0 old stop questions. Every Yes/No slot is 50% Yes (Module slot 9 is 57%: Unit 2 `stopQ`, unchanged). |
| `english-check.cjs --grade 4` on the changed files | Pass: 0% of sentences over 18 words, in every kind. Only the known flags remain ("left over", "1 points" false positives). |
| Headless Edge (port 9343), right and wrong answers | See below. Screenshots are in `screenshots/round-5-fixes/`. |

**Browser walks (dev server, guest progress)**
- **Unit 3 Watch "Is 51 prime? Is 37 prime?":** checked at 1180×820, 820×1180, 1366×1024 and 768×1024.
  - 15 frames, read one by one. Both lists start at Try 1. 37 ends "5 was already tried. We found no factor besides 1.", then "1 × 37 is the only factor pair.", then the know-it frame.
  - At first the know-it frame was clipped on one row. I made it wrap and gave the picture more room; it now shows on 2 rows (`u3-watch-37-tip-*`).
- **Unit 3 Check Q2 (29), wrong then right on every part:**
  - No → show-it.
  - "9 R 1" → "3 × 9 = 27. 29 − 27 is more than 1."
  - "5 R 1" → "6 × 5 = 30. That is more than 29."
  - "4 R 3" → "6 × 4 = 24. Count on from 24 to 29." + Look here.
  - "Do we need to try 6?" Yes → show-it "Watch: 29 ÷ 6 = 4 R 5. 4 is less than 6. We already tried 4."
  - Why: "too" → "…The other number is 4, not 6."; "bigger" → "Is 4 bigger than 6?" + Look here!; right → praise.
  - Then Q3 opens (`u3-check-q2-*`).
- **Unit 2 Check:** Q2's new prompt (`u2-check-q2-start`). Q3: "Does Maya need to try 7?" Yes → show-it; Why "too" → "40 ÷ 7 = 5 R 5. The other number is 5, not 7."; "every number" → "Maya can stop once …"; right → praise; then "40 has 8 factors" (`u2-check-q3-*`).
- **Unit 3 Practice Yes/No draws:**
  - 97 (try 4), 71 (try 6): the step-1 wrong tap gives the new hint. Typed slips get their own lines; the 2nd miss gives Show me, then Got it. The Yes/No wrong tap and the Why wrong taps each have their own lines. End: "Solved, with help." with "Try one like it" (`u3-pc-yn-*`).
  - Composites 35 and 99: typed f, then n − f, get the new C5-10 lines, then Show me.
- **Boards (820×1180):**
  - 79 prime: no note on Try 8; the note and glow are on Try 9, the stop line (`u3-board-79-stopline-820`).
  - 81: the square ends on 9 × 9; count +1 gives its line; "only the tries" gives its line; the 2nd miss gives the new Show me wording (`u2-board-81-*`).
  - 31: ✋ after Try 1 gives "You found them all!".
  - 88: ✋ after Try 1 gives "Not yet. 1 × 88 is one pair. A bigger number could still be a factor." (no "Keep going"); the 2nd ✋ gives the Show me with "Keep going: try 2." (`u3-board-88-hand-2miss`).
- **Unit 3 Test:** the prime follow-up "Find the other number for 9. 67 ÷ 9 = ☐ R ☐" (`u3test-q7`); `primeStopQ` with Why? (`u3test-q8`, `-q9`).
- **Unit 2 Test:** the board shows "Leave extra boxes blank." the moment ✋ opens All factors (`u2test-board-tip`).

Not done: a real iPad voice (read-aloud was logged through a `speechSynthesis` stub in one run); a full Module Test sitting in the browser (it was brute-forced in Node); a "Try one like it" walk on the board draws.

## 6. Noticed, not fixed

- `.claude/reference/english-for-math/grade-4.md` ("Factor lists") still has the old stop lines ("… 8 was already tried. Stop.") and "The prime check uses the same list from 2". That file is outside this lab, so I did not edit it; update it at Stage 6.
- The typed division steps show the equation twice: in the prompt ("… 67 ÷ 9 = ☐ R ☐") and in the answer frame ("67 ÷ 9 = [ ] R [ ]"). This is the lab's existing pattern (`rPair` in "Is it a factor?", the Check's "29 ÷ 3 = ☐ R ☐"). It could be dropped from the prompt everywhere in one change.
- The Test's prime follow-up "Find the other number for 9." doesn't say why 9 (it is the stop line). It is fair as a division, but the next round could judge it.
- In the Unit 3 Watch, the 37 stop note wraps with "1." alone on its 2nd row at every size. It is not clipped.
- The sort's hint now has 4 sentences (C5-06 wording). Each is short.
