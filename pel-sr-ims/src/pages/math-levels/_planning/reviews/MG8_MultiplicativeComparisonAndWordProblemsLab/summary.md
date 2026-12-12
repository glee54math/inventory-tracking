# MG8 Multiplicative Comparison & Word Problems: summary (2026-12-12)

Rebuilt from the mockup + Mr. Lee's answers (1A 2A 3A 4A 5C 6C 7B 8A 9A 10A 11A 12A + notes u1–u4), then 3 review rounds. Nothing committed.

| Round | Curriculum | English | Fixed |
|---|---|---|---|
| 0 build | 4 units (Times As Many · Times As Many or More Than? · Multistep Word Problems · Remainders in Stories), Unit Tests 10 Q, Module Test 20 Q (pass 19) | | tsc/eslint/build pass |
| 1 | 0 B · 7 Major · 7 Minor · 3 Polish | 1 Blocker · 9 Major · 16 Minor · 6 Polish | all (merged list + L1–L6) |
| 2 | 13 fixed, 1 partly, 3 new problems; new 1 Major · 8 Minor · 7 Polish | 28 fixed, 4 new problems; new 1 Major · 8 Minor · 10 Polish | all |
| 3 | 0 B · 0 Major · 2 Minor · 2 Polish | 0 B · 0 Major · 0 Minor · 5 Polish | all 10; stop |

**Main problems found and fixed:** pictures, replays and wrong-answer lines that showed the asked number; right-claim follow-ups that copied the claim; "how much more" asked but never shown; Mixed titles naming the operation; twin stories always in the same order; "8 cartons for every egg" (read as a rate); claim shortcuts ("a multiple → Yes", "1-digit → right") now 57–58%; about-right slips 25% each; printed computation removed from about-right items (grade 3+ rule); 7–8 box pictures cut off.

## Lead's calls (easy to undo)
- L1 "every": round-up questions read "How many cartons do we need so **every** egg has a spot?" (keeps note u4's bold+underlined "every" in Practice, plain in Tests).
- L2 multi-select: 5 statements, 2 true (note u2); which kinds are true and the order vary; "Pick the 2 true statements".
- L3 "shares the rest equally into 8 bags" (not "with 8 friends"). L4 "fee" → "costs $18 for each kid". L5 letters n, k, p, w, s, h. L6 `.mb-compare-pick` CSS added to lab-base.css (same values; no lab changes).
- Builder: a turned × equation is marked wrong lab-wide with a reason (note u3 over 4A's "accepted"); 3-number equations only in the story's order; Unit 1 prints ×, Units 2–3 the student taps the sign; Unit 2 Check 5 items, Unit 3 Check 6.
- Fixer: Unit 4 Check Q4 44 ÷ 5; wrong-claim mixes tuned so shortcuts stay under 60%.

## Open / noticed, not fixed
- "How many paths fit along the road?" reply reads a little oddly; Unit 3 Check Q3/Q5 still say "First, estimate."; a wrong "9 times" claim can show a number over 225.
- Watch-pair scenes drawn at ~75% size (numbers small on iPad); dark mode not screenshotted.
- Manual pass in the running app, then a real student on a real iPad.

## Rules (Stage 6 sort)
- Added and noted: multiply-divide strand "Comparison teaches both questions" (C1-03; helps MG9, MM1).
- Made these, tell me if wrong: grade-4.md "'for every' after a number reads as a rate" and "Rounding directions name the numbers".
- Checklists: 9 curriculum lines, 6 English lines. Shared fixes: 2 (opt-in sign boxes + `accept` in the shared engine; lab-base CSS).
- Rule page (both MG8 labs): `AllLabs_RuleProposals_2026-12-12/index.html`.
