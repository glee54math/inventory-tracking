# MG8 Factors, Multiples & Patterns: review summary (2026-12-13)

Built from Mr. Lee's mockup answers (`mockup/answers.json`, 2026-12-11), with 3 review rounds. The stopping rule ended it at 3 rounds. Mr. Lee was away during rounds 2–3, so the lead made the decisions listed below. They're on the rules page for him to check.

## Rounds

| Round | Found (merged) | Result |
|---|---|---|
| 1 | 3 Blocker · 19 Major · 22 Minor · 9 Polish | All fixed except C1-21 (pair columns small at 820 wide), which was only partly fixed. Mr. Lee answered 3 questions: the share-by-place hint plus half as many near-100 lists; "the other factor" in Units 2–3; one wording for "prime" |
| 2 | 1 Blocker · 7 Major · ~18 Minor · ~10 Polish | All fixed. C1-11 (Compare ways showing way 1's answer) failed twice and was settled by the lead. C2-15 was kept on purpose. |
| 3 | 0 Blocker · 2 Major · 11 Minor · 7 Polish | 19 of 19 fixed. C2-14 was skipped. |

**Main changes over the 3 rounds:**
- Captions now come from the numbers drawn.
- Check show-its stop on the decision frame.
- Hints past the times table share by place.
- On Tests, the whole factor list runs past the stop. Lines past the stop are right when empty or 🛑, signs can be cleared, and Practice uses the same board.
- Test no-repeat is keyed by every answer and claim (0 repeats in 20,000 sittings).
- The Test review shows signs as words.
- The whole board gets the full-width column in landscape.

**Checks (round 3):** type check, eslint and vite build pass. Brute force: 3,000 draws per Practice kind and 20,000 sittings per Test. The grading of all 46 whole-list pool numbers (3,741 boards) matches. Headless Edge at 6 sizes.

## Decided while Mr. Lee was away (on the rules page)
1. **✓ on the "other half" line (C3-06, option B).** For 42, 56 and 90, ✓ plus the repeat factor, then 🛑 on the next line, also counts. 🛑 on the line itself is still right, and hints and Show me teach 🛑.
2. **Lines past the stop on Tests (C2-01, the round 2 Blocker).** There are 1–2 lines past the stop. They are right when empty or 🛑, and a sign clears when tapped again. The prompt is: "…After stop 🛑, leave the lines empty."
3. **Real lines may be left empty.** They count as wrong but don't block Finish, so an empty line never tells the student where the stop is.
4. **The Practice whole-board directions are the story above the board.** The card under the board says "When the board is done, tap Check."

Smaller calls are listed in `round-2-fixes.md` (11) and `round-3-fixes.md` (7). Among them:
- there are 1–4 spare blanks, so the box count doesn't give the factor count away;
- the pair pictures stack under 900 px (C1-21);
- Test Sort numbers are 11–59;
- the loose pile is a scattered heap.

## Rule ideas, sorted
- **Shared-code fixes:** `BoardCell.signSay`, `BoardCell.blankAs`, the SignPick `clearable` option, the HundredChart move to shared, and the groups sentence move to shared. All were logged in rounds 0–2 in `SHARED_FIXES_LOG.md`. Round 3 added none.
- **Reviewer checklist:** 10 lines in `math-lab-curriculum-design-checker.md` and 8 in `english-for-math/checklist.md`.
- **Added and noted:**
  - `strands/multiply-divide.md`: "Hints past the times table share by place" (Mr. Lee's Q1) and "Finding factors: in order, stop at the other half" (his 2026-12-11 decision);
  - `grade-4.md`: the factor-list words ("the other factor", one prime definition, which leaves out 1) and "term".
- **For Mr. Lee (rule R1):** a whole-method Test board doesn't show where to stop. It runs past the stop, and lines past it are right when left empty. This extends his Written steps rule ("Tests show the full lines").

## Still open
- **C2-14** (Polish, shared): the step meter's length shows how long the list is.
- **Practice marks with option B:** if the student also gets something else wrong, the ✓ and its box are painted red, though the written feedback names the real mistake. A fix needs a shared "marks follow accept" option.
- **"You crossed out 9 and 15."** also shows after Show me.
- **After a right Check, the finished whole board shows the stored answer** (🛑 on Try 7) instead of the student's own ✓ 7 × 6. Found while taking the rules-page screenshots.
- **The Module Test** shows a sorted number in another question in 0.03% of sittings.
- **Not run:** the help ladder with the sound on, dark mode, real iPad Safari speech, and real students.
