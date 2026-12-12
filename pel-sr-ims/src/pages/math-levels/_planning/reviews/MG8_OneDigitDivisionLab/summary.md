# MG8 Dividing Bigger Numbers (was One-Digit Division): summary (2026-12-11)

Built from mockup v2 + Mr. Lee's answers (16A 15A 1A 3A 4B 5C 6A 7A 8A 9A 10A 11A 12A 13A 14A + notes u1–u3), then 3 review rounds (the cap). Nothing committed.

## Rounds
| Round | Curriculum | English | Fixed |
|---|---|---|---|
| 0 build | 5 units, 5 Unit Tests (10 Q, pass 9), Module Test (12 Q, pass 11) | | tsc/eslint/build pass |
| 1 | 0 B · 14 Major · 8 Minor · 1 Polish | 0 B · 7 Major · 19 Minor · 5 Polish | 39 Fix rows all fixed; 2 skipped (C1-24, E1-03) |
| 2 | 36/39 fixed; new 4 Major · 5 Minor · 1 Polish | 29/30 fixed; new 0 Major · 6 Minor · 5 Polish | 20/21 fixed (C2-08 no change by L10) |
| 3 | 19/20 fixed; new 1 Major · 2 Minor · 4 Polish | 11/11 fixed; new 0 Major · 3 Minor · 3 Polish | 11 fixed; E3-03 waits for Mr. Lee, C3-06 skipped |

Round 3's one Major (C3-01: a new "3 × 6 = ☐" box over a picture showing "18 used") was fixed and brute-force checked (0 of 10,000), but no 4th review round ran (3-round cap).

**Main problems found and fixed:** help that said the next box's number (miss messages, wrong-tap replays, Look-here lines); Checks that reused the Watch's answers; answer spread ("1 ten" in ~80% of Unit 2 draws, 999 ÷ 9 in 13% of Unit 5); claims decided by "has a 0"; Unit 4 Practice subtracting for the student; Test kinds never practiced (Lee's "Does it fit?", Zoe's claim); Unit 5 Test brackets with nowhere to write; "how many bags" stories drawn as sharing; wording ("Share the tens, then the hundreds", "Is 2 3 or more?", "won't share", templates at 0 and 1).

## Lead's calls (Mr. Lee away; easy to undo)
- L1–L3: Check numbers changed so answers differ from the Watch: Unit 1 Q1 23 apples into 5 bags; Unit 2 Q2 91 ÷ 7; Unit 4 Q1 168 ÷ 7.
- L4: Unit 4 Practice type "Does it fit?" (Lee's pick). L8: Unit 5 Practice type "Is it right?" (Zoe). Both because the Tests ask them.
- L5: "the biggest ten that fits" → "the biggest tens number that fits" (MG6 rule: a ten is one stick). 8A behavior unchanged.
- L6: R in bare equations only; story answers in words with nouns.
- L7: Ben's claims include answers with no 0, so the 0 can't decide them.
- L9: on Bracket only and Tests, a top box over every digit (may stay empty). L10: Tests grade every bracket box.
- L11: "how many groups" stories put the groups first (7 bags of 6: 7 × 6).
- L12: Unit 5 stays at 3 stars until every Bracket only kind is done (11A); note "Stars 4 and 5 come from Bracket only problems."
- L13–L14: kept the "ones to share" follow-up and the remainder-0 multiply check.

## Open (for Mr. Lee)
- **E3-03 word order in Unit 4:** "Lee picks 30 groups: 4 × 30 = 120" puts the groups second (vs 13A). Options: (a) "Lee picks 4 × 30 = 120" (recommended), (b) "each of the 4 groups gets 30", (c) keep.
- **C3-06:** on Bracket only, the work rows still show where the first round ends (only the top row was changed, L9).
- Noticed, not fixed: "10 + 0 = 10 ones" in Units 2–3 when the ones digit is 0; a few steps (0.5–3.6% of draws) show the same number as the answer on the ask picture with a different meaning; the read-aloud bar may cover step buttons (seen only in the test harness).
- Found outside this lab (not fixed): shared `ManualDivisionLadder` lets students guess digits (MG9 Two-Digit Division, MG11 decimal division still use it).
- Manual pass in the running app, then a real student on a real iPad.

## Rules and guidelines (Stage 6 sort)
- Added and noted: multiply-divide strand "A written-method Test gives the work boxes" (C1-21; grades 3–5; helps MG9, MG11).
- Made these, tell me if wrong: grade-4.md "R for remainder" and "Name the bracket".
- Reviewer checklists: 8 lines in the curriculum checker, 5 in the English checklist.
- Shared-fixes log: 2 (blank remainder box message; voice "R" → "remainder").
- Glossary: new "Remainder (left over, R)"; MG8 added to Written steps, Stage A / Stage B, Compare ways.
- Rule-proposals page: `rules-mockup/index.html`.

## Files
Shell `MG8/MG8_OneDigitDivisionLab.tsx` (+ styles); `MG8/OneDigitDivisionLab/` (ddLogic, ddKit, ddTest, diagrams/ddScenes, units/*; old `units/Divide.tsx` kept, unlisted). Plan: `_planning/Grade-4/OneDigitDivisionLab/plan.md`, `vocabulary.md`. `levelSubsections.ts`: label "Dividing Bigger Numbers"; LAB_NEEDS += MG7 Multiplying Bigger Numbers; Multiplicative Comparison += this lab.

## Round 4 (2026-12-12): Mr. Lee's answers on rules-mockup, then a review round
- Applied (`round-4-merged.md`, `round-4-fixes.md`): Unit 4 "Lee picks 4 × 30 = 120. Does 120 fit in 136?"; Unit 5 on the shared `ManualDivisionLadder` (new opt-in `board` mode; MG9/MG11 unchanged), classic layout, one box per number, each box marked right/wrong, wrong box = a miss; no remainder of 0 written anywhere (`qr()`); bracket Tests show answer boxes only (R box only if R ≠ 0); classic top boxes (L9 undone). Extra: MG7 `mbKit.tsx` distinctQ reads "2,419" as one number.
- Review round 4: 0 Blocker · 0 Major (curriculum 6 Minor + 1 Polish, English 3 Minor + 2 Polish); all fixed (`round-4-review-fixes.md`), incl. a shared fix: the board Check moves the cursor to the next box (iPad keyboard stays open). Stop: no Blocker/Major.
- Open for Mr. Lee: should Units 1–4 Tests also be answer boxes only? (His 10A said full lines; S-1 named the bracket.) Today: Unit 1 3/10, Unit 2 5/10, Unit 3 6/10, Unit 4 4/10, Module 5/12 questions show work lines.
- Not fixed: the shared board Check draws its help picture above the board (off screen at 1180×500 after a miss); changing it affects every board Check.
