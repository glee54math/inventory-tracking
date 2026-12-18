# MG8 Factors, Multiples & Patterns: round 5 curriculum review

- **Lab:** MG8 Factors, Multiples & Patterns (4.OA.4, 4.OA.5)
- **Round:** 5 (re-review). Focus: the factor-list stop redesign (`stop-redesign-2026-12-17.md`, Mr. Lee's decisions, taken as settled) and the Unit 3 follow-up (prime board from Try 1).
- **Date:** 2026-12-17
- **Grade band assessed:** 4th grade and up (text-led reasoning, vocabulary and generalization traps expected). Students work alone on an iPad with read-aloud on and the iPad keyboard (no number pad).
- **Assumed:** the uncommitted working-tree versions of `listBoard.tsx` and `PrimeComposite.tsx` are the ones to review (they are what the dev server serves). Units 1 and 4 have not changed since round 4 (files dated 2026-12-15), so they were not re-walked; their round 4 items are marked from the round 4 fix report and the code.
- **Evidence:** headless Edge on the running dev server, 1180×820 and 820×1180. Screenshots are in `screenshots/round-5/`.

---

## 0. Status of last round's fixes (round 4, Mr. Lee's own review)

| # | Item | Status | Note |
|---|---|---|---|
| 1 | Unit 1 Check "45 ÷ 6 = ☐ R ☐" both boxes blank | Fixed | Unchanged since round 4. |
| 2 | Look here outlines its picture, inside the column | Fixed | Seen working on Unit 3 Practice (`u3-pc-yn-prime-wrongtap.png`: the badge sits on the picture). |
| 3 | Unit 2 Watch 72 lines clipped | Fixed | Unchanged. |
| 4 | Tap gives feedback at once on the list | Fixed, replaced by the redesign | The new board checks each line with its own Check (✓/✗ plus the typed number) and gives the division after it. Works (`u3-board-77-*`). |
| 5 | "factor pair" vocab item + the pairs of 6 | Fixed | `FactorPairs.tsx:147–173`. |
| 6 | Watch counts the pairs one by one; Check Q2 starts easy (20) | Fixed | `FactorPairs.tsx:53`, `:180–187`. |
| 7 | D1 stop everywhere in Unit 2 | Fixed, replaced by the redesign | Unit 2 now uses ✋ and "Does Maya need to try t?". See C5-08 (the stop-line note shows one line late). |
| 8 | "7 × 7 uses 7 twice" and the other All-factors slips | Fixed | Kept in `listBoard.tsx:83–123` (`listWhy`). |
| 9 | Unit 3 Check "Why stop at 5 × 5?" rewritten in D1 words | Fixed in round 4, **now contradicts the new board** | See C5-04. |
| 10–12 | Sieve column holds still, chart stays, Look here on the count | Fixed | Unchanged. |
| 13 | "Ben says 59 is prime": D1 steps and a list picture | Fixed in round 4, **now partly contradicts the new board** | The list starts at Try 2. See C5-05. |
| 14 | "Look at the diagram" only with a picture | Fixed | But see C5-10: a composite follow-up gets only this generic line. |
| 15–25 | Unit 4 items | Fixed | Unchanged since round 4. |
| 26 | Wrong-answer walk | Partly | New gaps on the new parts: C5-09, C5-10. |

Summary: 24 Fixed (3 of them now replaced by the redesign), 2 Fixed in round 4 but now in conflict with the new prime board (items 9 and 13), 1 Partly (item 26). No item got worse on its own. The conflict comes from the redesign changing only part of Unit 3.

---

## 1. Verdict

**Ready after fixes.** The new board works well. It never marks a true line wrong, it shows the division, the ✋ button and its "Not yet" lines teach, and the Unit 3 board now starts at Try 1. The biggest problem is that **the rest of Unit 3 still teaches the old prime check**. The Watch, the Key Idea, the Check, the Yes/No Practice draws, Ben's problems, the Unit 3 Test and the Module Test all start at 2 and ask "Which number do you stop at?". A student is taught one method on the board and tested on another.

## 2. Top 5 changes

1. **C5-01, C5-02:** Replace "Which number do you stop at? ☐" in Practice, the Unit 3 Test and the Module Test with the Unit 2 form, "Does Ben need to try t?" plus "Why?". A typed division comes first in Practice.
2. **C5-03, C5-04:** Make the Unit 3 Watch (51, 37), the Key Idea, the Look-here lines and Check Q2 (29) start at Try 1 and end the way the board does: "I found them all". Add one Watch frame that says a student who already knows a prime may tap ✋ after Try 1.
3. **C5-08:** Show the "you already tried 4" note and the glowing ✋ on the stop line itself, not one line later. This affects both units. Today 80 and other numbers never show the note at all.
4. **C5-07 (needs Mr. Lee's decision):** A guesser who taps ✋ after Try 1 on every prime board gets a clean solve every time the number is prime (half the draws). Pick a guard.
5. **C5-05:** Ben's list picture starts at Try 1, and its "Was 7 already tried?" step becomes "Does Ben need to try 9?" + Why, so it matches the board's note.

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Multiples | not re-reviewed (unchanged) | | | | | | | |
| 2 Factor Pairs | Strong | Strong | OK | Strong | OK (note one line late, C5-08) | Strong | OK (no typed step in the "need to try" draws, C5-09) | Strong |
| 3 Prime or Composite | OK | OK | **Weak**: board and everything else teach two methods (C5-01–C5-06) | OK | **Weak**: every list picture starts at 2 (C5-03, C5-05); clipped caption (C5-11) | Strong (all answers true) | **Weak**: Tests check the old stop number (C5-02); board guessable (C5-07) | Strong (board fits at 820×1180, no sideways scroll) |
| 4 Patterns | not re-reviewed (unchanged) | | | | | | | |
| Module Test | Strong | Strong | **Weak**: 3 of its 5 Unit 3 slots can ask the old stop number (C5-02) | n/a | n/a | Strong | Weak (C5-02) | not run |

---

## 4. All findings

### KNOWN ISSUE (flagged by Mr. Lee): where Unit 3 still teaches the old prime check

Mr. Lee's new board (Unit 3 Practice "Prime or composite?" board draws, `listBoard.tsx` prime mode) starts at **Try 1 (1 × n)**. A prime may be called with **I found them all ✋** any time after Try 1, and a composite ends on its first factor. The stop is no longer a number the student must reach or name. The stop reasoning is checked the Unit 2 way: **"Does Maya need to try t?"** (Yes/No), then **"Why?"** (4 reasons, `listBoard.tsx:816–840`).

Every place below still uses the old method: the list starts at 2, the student must go to the stop, or the student must type "the stop number". C5-01 to C5-06 give the fixes.

| # | Where (click path) | File:line | What it says now | What it should become |
|---|---|---|---|---|
| a | Unit 3 → Practice → Prime or composite? (Yes/No draws, about half) → after a right "Yes" on a prime | `units/PrimeComposite.tsx:300` (`stopPrompt`), `:302–316` (hint, explain, diagnose), `:338` | "To check 53, try 2, 3, 4 and so on. Stop when the other number is one you already tried. Which number do you stop at? ☐" | C5-01: "53 ÷ 8 = ☐ R ☐" (typed), then "Ben tried 1 to 7. Does Ben need to try 8?" (No), then "Why?" (the 4 reasons, Unit 2 form). |
| b | Same draws, step 1 hint and explain | `units/PrimeComposite.tsx:335` | Hint "Try 2, 3, 4 and so on… Stop when…"; explain "Yes! No factor before the stop." | Hint "Try 1, 2, 3 and so on. A factor besides 1 and the number means composite."; explain "Yes! 53 is prime." (decision only). |
| c | Same draws, the picture | `diagrams/fmScenes.tsx:529` (start caption), `:531`, `:535–536` (decide frame), `:566–571` (end frame); `lib/fmLogic.ts:93` (`listLines` prime from 2) | "Look for a factor besides 1 and 53. Try 2, 3, 4 and so on." List from Try 2. "No factor before the stop." (`u3-pc-yn-prime-typed-8.png`) | C5-03: the list from Try 1 (1 × 53 ✓), caption "Try 1, 2, 3 and so on.", end "5 is less than 7: you already tried 5. 1 × 53 is the only pair. 53 is prime." |
| d | Unit 3 → Explore → Watch → "Is 51 prime? Is 37 prime?" | `units/PrimeComposite.tsx:55–58`, `:70–80`; `fmScenes.tsx:446`, `:529–571` | Both lists start at Try 2; 37 "No factor before the stop." (`u3-watch-51-start.png`, `u3-watch-51-try3.png`) | C5-03: start at Try 1; 37 ends with the board's words ("5 is less than 7: you already tried 5. I found them all."); add one frame: "If you know 37 is prime, you can tap I found them all after Try 1." |
| e | Unit 3 Key Idea (on screen above every tab) | `units/PrimeComposite.tsx:492` | "To check a number, try 2, 3, 4 and so on… No factor before the stop means prime." (`u3-practice-open.png`) | C5-03: "To check a number, try 1, 2, 3 and so on, as for factor pairs. A factor besides 1 and the number means composite. When 1 × n is the only pair, the number is prime." |
| f | Look-here lines | `units/PrimeComposite.tsx:37` (`list`), `:38` (`stop`) | "Try 2, 3, 4 and so on, in order." / "…So we stop. 37 is prime." | C5-03: "Look here. Try 1, 2, 3 and so on. Find the other number each time." / "Look here. 37 ÷ 7 = 5 R 2. 5 was already tried, so 37 has every pair." |
| g | Unit 3 → Explore → Check → Q2 "Is 29 prime?" | `units/PrimeComposite.tsx:127`, `:170–175`, `:194`, `:205–214` | Picture from Try 2. "Try 2, 3, 4… before the stop?" "Watch: 2, 3, 4 and 5 are not factors. At 6 we stop." "We tried 2, 3, 4 and 5. Now try 6." "Is 4 a number we already tried?" | C5-04: picture from Try 1; "We tried 1, 2, 3, 4 and 5. Now try 6. 29 ÷ 6 = ☐ R ☐", then "Does Ben need to try 6?" No + "Why?" (Unit 2 reasons). Show-it: "Watch: 1 × 29 is the only pair so far. 29 ÷ 6 = 4 R 5, and 4 was already tried. 29 is prime." |
| h | Unit 3 → Practice → Is Ben right? | `units/PrimeComposite.tsx:361`, `:367–369` (`li = at.lines[d - 2]` assumes the list starts at 2), `:388`, `:391–393` | List picture from Try 2 (`u3-ben-ask.png`). "97 ÷ 10 is about 9. Was 9 already tried?" "No factor before the stop." | C5-05: list from Try 1 (change `li` to `at.lines[d - 1]`); step 3 "Does Ben need to try 11?" No + "Why?", or keep the Yes/No but word it as the board's note; explain "1 × 97 is the only pair. 97 is prime." |
| i | Unit 3 → Test, `pcQ` (4 of 10 questions) and `benQ` (2 of 10) on a prime | `units/PrimeCompositeTest.tsx:59–62` (`stopQ`, `stopWhy`), `:64–71`, `:73–83`, `:121` | "To check n, try 2, 3, 4 and so on… Which number do you stop at? ☐" (about 3 questions a sitting) | C5-02: follow-up = "Ben tried 1 to s − 1. Does Ben need to try s?" with "Why?" (both parts right), same as Unit 2 `stopQ`. |
| j | Module Test, Unit 3 slots `pcQ`, `benQ`, `pcQ` | `units/ModuleTest.tsx:35`, `:36`, `:41` | Same old follow-up (about 1.5 a sitting) | C5-02: follows from (i). |
| k | Hints that start at 2 or 3 | `units/PrimeComposite.tsx:228` (Check Q3 "Try 2, then 3"), `:432` (Sort "For an odd number, try 3, 4, 5"), `:440` (Sort follow-up "Try 2, 3, 4") | Mathematically fine (they look for a factor besides 1) | C5-06 (Polish): same words as the board, "Try 1, 2, 3 and so on. A factor besides 1 and the number means composite." |
| l | Plan and vocabulary files (not student text) | `_planning/Grade-4/FactorsMultiplesAndPatternsLab/plan.md:20`, `:43` ("primes: 2, 3, 4, …"), `:49`, `:63`; `vocabulary.md:56`, `:94` | "The prime check is the same list as Unit 2, from 2" | Update to the 2026-12-17 board (Try 1, ✋ any time after Try 1 for a prime, "Does Ben need to try t?"). |
| m | Code comments (no student effect) | `lib/fmLogic.ts:46–47`, `:88–90`, `:109`; `units/PrimeComposite.tsx:17`, `:36`; `fmScenes.tsx:497` | "The prime list (Unit 3) is the same list from 2" | Update with the code. |

Not affected (checked): the "1 and 2" Practice kind and `oneTwoQ` ("Which is the smallest composite?" hint "Try 2, 3, 4" counts up to 4, not a factor check); the sieve; the primes-to-20 tap set; the Unit 3 board itself (`listBoard.tsx`, prime mode).

---

### Unit 3: Prime or Composite

**C5-01 · Major · Layer 3 (arc), 7 (mastery)**: Practice "Prime or composite?" Yes/No draws ask the old stop number.
- **Who it hurts:** the procedure-follower. Half the draws in this tab end on "I found them all" with no stop number. The other half ask "Which number do you stop at?", which the board never asks. The student must remember a second rule just for this kind. A student who learned from the board ("I can call 53 prime after Try 1") types 1 or 2 and gets "53 ÷ 2 = 26 R 1. 26 was not tried yet. Go on." That contradicts the board, which just accepted the same stop.
- **Evidence:** `units/PrimeComposite.tsx:300–316`, `:335–338`. Browser: 73 typed 8 → "73 ÷ 8 = 9 R 1. 9 was not tried yet. Go on."; 10 → "Stop sooner."; 2 → "73 ÷ 2 = 36 R 1. 36 was not tried yet. Go on." (`u3-pc-yn-prime-typed-8.png`, `-10`, `-2`, `-9`).
- **Fix:** For a prime with stop s (the board's `stopOf(n, "prime")`), after "Is n prime?" Yes:
  1. A typed step: "Ben tried 1 to t − 1. n ÷ t = ☐ R ☐" (keep a `diagnose` like Ben's step 1, `:374–381`).
  2. Then the Unit 2 form, **matching `stopProblem` (`FactorPairs.tsx:356–379`)**: Yes/No "Does Ben need to try t?", then "Why?" with `stopReasons` worded for primes ("The other number would be less than 7. Ben already tried it.", "The other number would be bigger than 7. 7 could still be a factor.", "Ben must try every number up to 53.", "Ben already tried 6 numbers. That is enough.").
  3. Versions: about half Yes (t < s, e.g. 47 after 1–4: try 5? 47 ÷ 5 = 9 R 2, 9 > 5) and half No (t = s). **A "No" must always have t = s**, never earlier, or the reason is false. Add composite traps that look prime (49, 77, 91: "Ben tried 1 to 6 on 91. Does Ben need to try 7?" Yes, and 7 is a factor). Pool from the brute force: prime stops are 4 (11, 13), 5 (17, 19), 6 (31), 7 (41, 43, 47), 8 (53, 59, 61), 9 (67, 71, 73, 79), 10 (83, 89, 97).
  4. Never ask "Does Ben need to try 2?" right after Try 1. The board accepts ✋ there for a prime, so a Yes would read as a contradiction. Start t at 4 or more.
  The composite follow-up ("n = f × ☐") can stay.

**C5-02 · Major · Layer 3 (nothing tested that wasn't shown), 7**: the Unit 3 Test and the Module Test check the old stop number.
- **Who it hurts:** every student who learned from the new board. In a Unit 3 Test sitting, `pcQ` (4 slots) and `benQ` (2 slots) give about 3 prime follow-ups that ask "Which number do you stop at? ☐". The Module Test has 3 such slots (`pcQ`, `benQ`, `pcQ`), about 1.5 a sitting. Pass marks are 9/10 and 19/20, so one old-method miss can cost the pass.
- **Evidence:** `units/PrimeCompositeTest.tsx:59–62`, `:64–83`, `:121`; `units/ModuleTest.tsx:35`, `:36`, `:41`.
- **Fix:** Replace the prime follow-up in `pcQ` and `benQ` with the C5-01 question: Yes/No "Does Ben need to try t?" plus "Why?", both graded, the same as Unit 2 `stopQ` (`FactorPairsTest.tsx:35–57`). Tag the answers with `{n, t}` so distinctQ keeps them apart from Unit 2's `stopQ` in the Module Test. Re-run the Yes/No 40–60% check per slot and the no-repeat brute force after the change. Keep the composite follow-up ("n = f × ☐").

**C5-03 · Major · Layer 3 (Explore teaches), 5 (pictures)**: the Watch, the Key Idea and the Look-here lines show the list from 2 and "No factor before the stop".
- **Who it hurts:** the first-timer. The Watch is the only place the prime check is taught, and it starts at Try 2. The Practice board then starts at Try 1 and wants a ✓ and "1 × 51". On the Watch, a prime must go all the way to the stop. The board lets a student stop after Try 1. Nothing in Explore says that is allowed, so the main way the board rewards knowing a prime is never taught.
- **Evidence:** table rows c, d, e, f. Screenshots `u3-watch-51-start.png`, `u3-watch-51-try3.png` (Try 2 is the first line), `u3-practice-open.png` (Key Idea).
- **Fix:** (1) `listLines(n, "prime")` starts at 1 (`fmLogic.ts:93`). Try 1 is a ✓ line "1 × 51 = 51", and the list ends on the first factor besides 1 (keep `d > 1` as the board's `afterLine` does). Every caller that indexes `at.lines` by `d - 2` changes to `d - 1` (Ben, `PrimeComposite.tsx:368`). (2) `listLineText` prime `done` (`fmScenes.tsx:446`) and the end frames (`:535–536`, `:566–571`) use the board's words: "5 is less than 7: you already tried 5." then "1 × 37 is the only pair. 37 is prime." (3) Start caption (`:529`): "Try 1, 2, 3 and so on, in order." (4) Add one frame after 37's list: "If you know 37 is prime, you can tap I found them all after Try 1. Going on to the stop shows you are sure." (5) Key Idea and Look-here lines as in table rows e and f. Watch numbers stay 51 and 37.

**C5-04 · Major · Layer 3 (the Check matches its Watch and the Practice)**: Check Q2 "Is 29 prime?" teaches the old route.
- **Who it hurts:** every student, since the Check gates Practice. It asks for the list from 2 and "At 6 we stop". Then Practice gives a board from 1 where stopping is optional. The Check never checks the "Does Ben need to try t?" reasoning that the Test (after C5-02) will ask.
- **Evidence:** `units/PrimeComposite.tsx:127`, `:166–219` (table row g).
- **Fix:** Keep 29 and the typed "29 ÷ 3 = ☐ R ☐" and "29 ÷ 6 = ☐ R ☐". Change "We tried 2, 3, 4 and 5" to "We tried 1, 2, 3, 4 and 5". Replace "Is 4 a number we already tried?" with "Does Ben need to try 6?" No, then a "Why?" pick (C5-01 reasons). Put the picture on the Try-1 list, and give the show-it "Watch: only 1 × 29 so far. 29 ÷ 6 = 4 R 5, and 4 was already tried. 29 is prime." Point the Look here at the new 37 Watch stop frame. Also do the Unit 2 Check change (C5-12) so both Checks ask the same kind.

**C5-05 · Minor · Layer 5, 3**: "Is Ben right?" uses a list picture from Try 2 and "No factor before the stop".
- **Who it hurts:** the student with a gap. The picture (`u3-ben-ask.png`, 97: "Try 2 … Try 8") skips the 1 × 97 line the board makes them write. The reasoning steps (typed division, "Is 10 a factor?", "Was 9 already tried?") do match the board's note, so this is a wording and picture mismatch, not a second method.
- **Evidence:** `units/PrimeComposite.tsx:361–369`, `:388`, `:391–393`.
- **Fix:** The picture follows C5-03 (from Try 1). For a right claim, step 3 becomes "Does Ben need to try {e + 1}?" No + "Why?" (C5-01 reasons), or keep "Was 9 already tried?" and add the note the board shows ("9 is less than 10: you already tried 9."). Explains: "1 × 97 is the only pair. 97 is prime." in place of "No factor before the stop." Note `li = at.lines[d - 2]` must become `d - 1`, or every Ben picture will be one line off.

**C5-06 · Polish · Layer 2**: hints that start at 2 or 3 (table row k). Use the board's words so a student hears one method. `units/PrimeComposite.tsx:228`, `:432`, `:440`.

**C5-07 · Major · Layer 7 (mastery) · Needs Mr. Lee's decision**: a prime board can be solved cleanly with no work.
- **Who it hurts:** the guesser. On a prime board draw, the student does Try 1 (✓, types n), taps ✋ and gets "You found them all!". Then "So is n prime or composite?" is answered by the screen: one pair and "You found them all!" means prime, while a board that ended itself with "7 is a factor" means composite. The strategy "always tap ✋ after Try 1" gives a clean solve on every prime board (about half of board draws) and costs one miss on a composite. "Not yet" then tells the student it is composite, so they finish it. Mr. Lee chose to reward knowing a prime, which is not a finding. The finding is that knowing and guessing look the same and earn the same star.
- **Evidence:** `listBoard.tsx:78` (`readyAt` = 1 for a prime), `:350–354`. Browser: 61, Try 1 then ✋ → "You found them all!" → done, clean (`u3-board-61-hand1-wrongkind.png`, `u3-board-61-done.png`).
- **Options for Mr. Lee:** (A) Keep it as is. Knowing is checked elsewhere (the C5-01/C5-02 "Does Ben need to try t?" questions and the Sort). (B) An early ✋ on a prime (before the stop) is right, but the board then asks one quick check: "How do you know? Tap: I know n is prime / Show me the stop", and the second walks the remaining lines with no star cost. Only the first earns the star? (C) An early ✋ is right, but the star for this kind needs one board walked to the stop in the same session. (D) An early ✋ is right only for primes the lab has taught by sight (the primes to 20, which the Check and the 20-solve re-check drill); a bigger prime needs the walk to the stop. Recommendation: D, since it keeps "recognize a prime" (the Check drills the primes to 20) and makes 53 need its proof.

**C5-10 · Minor · Layer 4 (wrong-answer walk)**: the composite follow-up "n = f × ☐" in the Yes/No draws has no tailored lines.
- **Evidence:** 80 = 2 × ☐, typed 3 → "Not yet. Look at the diagram and try again." plus the hint. The picture is the empty list start, with no diagram content for this step (`u3-pc-yn-comp-typed-3.png`). `units/PrimeComposite.tsx:339` has no `diagnose`.
- **Fix:** Add `diagnose`: typed f → "f is the factor. How many groups of f make n?"; typed n − f or n + f → "That is adding. How many groups of f?"; typed q ± 1 → "f × v = …. That is more/less than n."

**C5-11 · Minor · Layer 8 (no clipped text)**: the Yes/No draw's start picture cuts its caption at 1180×820: "Look for a factor besides 1 and 73. Try 2, 3, 4 and so o…" (`u3-pc-yn-prime-wrongtap.png`). The rewrite in C5-03 changes this caption. Re-measure at the 6 sizes after it.

### Unit 2: Factor Pairs (and the shared board)

**C5-08 · Major · Layer 5 (pictures), 4**: the "you already tried" note and the glowing ✋ show one line late, on both units' boards.
- **Who it hurts:** the procedure-follower who goes past the last pair. The board's in-the-moment lesson ("7 is less than 8: you already tried 7", plus the ✋ glow and "You can stop: the other number is less than the try") belongs on the stop line, but it first shows on the line after it. On 80 it never shows. The stop line is Try 9 (80 ÷ 9 = 8 R 8), and Try 10 ends the board as a turned-around pair, so the student never sees why. On 31 (Unit 3), Try 6 (31 ÷ 6 = 5 R 1) has no note, but the end message then explains with exactly that line: "31 ÷ 6 = 5 R 1. 5 was already tried."
- **Evidence:** `listBoard.tsx:266` (`pastStop = lastDone.d > stop`), `:504` (`pastNote … l.d > stop …`). `stopAt` returns the stop line itself (`fmLogic.ts:105–108`). Browser log for 80: "after Try 9 (STOP LINE): notes=[] hand=btn ghost fl-hand"; for 14: notes start on Try 5, not Try 4. Screenshots `u2-board-80-stopline.png`, `u3-board-31-820.png`.
- **Fix:** `pastNote`: `l.d >= stop` (the `q < l.d` test already leaves out a square's middle pair, and the pairs-mode factor test leaves out a turned pair). `pastStop`: true when the last done line has `l.d >= stop && Math.floor(n / l.d) < l.d`, so the tip never says "less than" on 49's 7 × 7 line. Re-check that the cap (`stop + 3`) still gives 3 lines after the stop line.

**C5-09 · Minor · Layer 7 (every Practice draw has a typed step)**: "Does Maya need to try t?" (1 in 3 draws of "Did Maya find them all?") is a Yes/No plus a 4-way pick, with no typed step.
- **Evidence:** `FactorPairs.tsx:356–379`. A pure guesser gets a clean solve about 1 time in 8. The hint already says to "Find 24 ÷ 5".
- **Fix:** Add a typed first step "24 ÷ 5 = ☐ R ☐" (`rPair`, already in `fmKit`), then the Yes/No and "Why?". Keep the Test form as is (two graded parts). The same pattern serves Unit 3 (C5-01).

**C5-12 · Minor · Layer 3 (the Check checks what the Test asks)**: Unit 2 Check Q3 (40) still asks "Why stop at 7? … Is 5 a number we already tried?". The Practice and Test kind is "Does Maya need to try t?" + "Why?", which no Check part asks.
- **Evidence:** `FactorPairs.tsx:189–249`.
- **Fix:** Keep the typed "40 ÷ 7 = ☐ R ☐". Replace "Is 5 a number we already tried?" with "Does Maya need to try 7?" No + "Why?" (`stopReasons`), with the 72 Watch "When to stop" as its Look here. This works because 7 is 40's stop line, so No is true. (Do not ask about 6: 40 ÷ 6 = 6 R 4 is not "less than 6", so the reason would be false.)

---

## 5. Persona walkthrough highlights

- **The procedure-follower, Unit 3 Practice, two draws in a row.** Draw 1 is the board for 61: Try 1, ✋, "You found them all!", prime. Done in 20 seconds. Draw 2 is "Is 73 prime?" Yes, then "Which number do you stop at? ☐". They type 2 (they stopped after 1 last time, and 2 is "the next one"). The reply "73 ÷ 2 = 36 R 1. 36 was not tried yet. Go on." is the opposite of what the board just accepted. The hint sends them to the Key Idea, which says "try 2, 3, 4". Two methods in one tab (C5-01, C5-03).
- **The first-timer, Unit 2 Practice, 80.** They do every line carefully. At Try 9 (80 ÷ 9 = 8 R 8) nothing changes: no note, no glow. Try 10 ends the board with "10 × 8 is 8 × 10 turned around." They never see the "8 is less than 9" idea that the Test's "Does Maya need to try 9?" will ask (C5-08).
- **The guesser, Unit 3 board.** Tapping ✋ right after Try 1 earns a clean solve on every prime. On a composite, "Not yet. 1 × 77 is one pair. A bigger try could still be a factor." plays. The guesser now knows the answer is composite and walks to 7 (C5-07).

## 6. What's working well

- The board never marks a true line wrong. ✗ lines show the division after Check ("80 ÷ 9 = 8 R 8"), and the ✓ line's typed partner gets "1 × 76 = 76. That is less than 77." These lines name the mistake.
- "Not yet" on an early ✋ explains with the numbers ("77 ÷ 5 = 15 R 2. 15 is bigger than 5, so a bigger try could still be a factor."). The 2nd miss names the next try. The 2-miss Show me on a line fills it in and says why ("…Nothing is left over, so 7 is a factor. Check ✓.").
- The Unit 3 board's wrong-kind lines teach without a second guess ("7 is a factor of 77: 7 × 11 = 77. A factor besides 1 and 77 means composite.").
- The Unit 3 board from Try 1 fits at 820×1180 with no sideways scroll (`u3-board-31-820.png`). The All-factors slips from round 4 are kept.
- `STOP_VERSIONS`: every "No" version uses the stop line itself (24→5, 30→6, 48→7, 72→9), so the "less than" reason is true for every one. Keep that constraint for the Unit 3 versions.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; source: MG8 Factors round 5, all grades)

1. "When a fix or redesign changes a strategy, search the whole lab for the old words and the old start (Watch frames, Key Idea, Look-here lines, every Check part, every Practice kind and its hints/explains, every Unit Test and Module Test generator, and plan.md/vocabulary.md), and list each place as changed or deliberately kept. A partly changed strategy is a Major finding." (MG8 Factors round 5, C5-01–C5-05; all grades.)
2. "A note, glow or tip that marks a threshold line (the stop, the last pair, the first factor) shows ON that line. Test it on a number where that line is a ✗ and on one where it is the board's last line." (MG8 Factors round 5, C5-08; all grades.)
3. "When a board lets a student finish early on a claim (✋ 'I found them all', 'it's prime'), measure the clean-solve rate of 'always claim at the first chance'. Over ~25% needs a guard or Mr. Lee's decision." (MG8 Factors round 5, C5-07; grades 3+.)

## 8. What I could not check

- Real iPad speech and the iPad keyboard (headless Edge only; read-aloud was off in the runs).
- The Unit 2 Test, Unit 3 Test and Module Test in the browser. They were read from code only (the board's Test mode was checked by the builder in `stop-redesign-2026-12-17.md`).
- Units 1 and 4 (unchanged since round 4) were not re-walked.
- The 100,000-sitting no-repeat and Yes/No-spread runs. Re-run them after C5-01/C5-02 change the Unit 3 generators.

## Counts

Blocker 0 · Major 6 (C5-01, C5-02, C5-03, C5-04, C5-07, C5-08) · Minor 5 (C5-05, C5-09, C5-10, C5-11, C5-12) · Polish 1 (C5-06). Round 4: 24 Fixed (3 replaced by the redesign), 2 Fixed but now in conflict with the new board (items 9 and 13 → C5-04, C5-05), 1 Partly (item 26).
