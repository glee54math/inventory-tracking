# MG8 Factors, Multiples & Patterns: round 6 merged fix list (2026-12-17)

Sources: `round-6-curriculum.md` (0 Blocker, 1 Major, 5 Minor, 2 Polish) and `round-6-english.md`
(1 Blocker, 1 Major, 6 Minor, 6 Polish). Mr. Lee away; **[lead call]** items are easy to undo.

## The stop question (E6-01 Blocker + E6-02 Major + C6-01 Major) [lead call]

Problem: (1) the student types "72 ÷ 5 = 14 R 2" and is then asked "Does Maya need to try 5?" (she just
did); (2) prime Yes versions ("Does Ben need to try 4?" for 31) mark a true No wrong for a student who
knows 31 is prime (the Watch teaches "you can stop after Try 1"), and the "right" reason "There could
be a new pair" is false for a prime.

Decision (option B of C6-01, keeps Mr. Lee's approved Test wording "Does Maya need to try t?"):
1. **Order:** the Yes/No "Does Maya/Ben need to try t?" comes FIRST, then "Why?", then the typed
   "n ÷ t = ☐ R ☐" as the check that shows it ("Try it: …"). Applies everywhere the question appears:
   Unit 2 Practice + Check Q3 + Unit 2 Test + Module Test; Unit 3 Practice + Check Q2 + Unit 3 Test +
   Module Test. On Tests keep Yes/No + followUp "Why?" as graded; the typed check may stay as Practice/
   Check only if a Test can't hold three parts.
2. **Yes versions only where t really makes a new pair:** t is a factor of n and n ÷ t > t, and no try
   before t was skipped. Unit 2: replace 72@5 with 72@6 (36@4, 60@6, 48@4 stay). Unit 3: Yes versions
   are composites only (e.g. 51@3, 57@3, 87@3, 93@3, 35/55/65/85/95@5, 77@7, 91@7). Primes get only No
   versions (asked at the stop line t, where the other number is less than t or equal). The right reason
   for Yes is then literally true ("The other number for t is bigger than t. It makes a new pair." —
   English wording per E6-02: use "is", not "would be"). Every wrong reason is false in every version
   (re-run the reasons script).
3. **Leads say what was tried** (C6-02, C6-03, E6-07, E6-08): "Ben is checking if 53 is prime. He tried
   1 to 7." on Practice AND Tests, and the Unit 2 Check says Maya tried 1 to 6 before 7.
4. Keep the Yes/No spread near half on Tests (choose Yes/No first, then a version); re-run no-repeat
   brute force.
5. Wrap-ups never claim one try proves prime (C6-04, E6-10): e.g. "No. 7 × 7 is more than 53, so every
   pair from here is one Ben already has. 53 is prime." for No; "Yes. 51 ÷ 3 = 17. 3 × 17 is a new
   pair, so 51 is composite." for Yes (English checker's style; one idea per sentence).
6. "Try one like it" after help on a stop question draws another stop question (C6-06).

## Fix list

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| E6-01 + E6-02 + C6-01 | Blocker | stop question everywhere (see above) | true answer marked wrong; asks about the number just tried | Fix [lead call] | Section above |
| C6-02 + E6-08 | Minor | Unit 3 Test / Module Test follow-up "Find the other number for 8" | no lead says why 8 | Fix | Lead "He tried 1 to 7." |
| C6-03 + E6-07 | Minor | Unit 2 Check Q3 | jumps 5 → 7, never says 6 was tried | Fix | Say she tried 1 to 6 |
| C6-04 + E6-10 | Minor | wrap-ups | "Ben needs to try 5 to show it" misleading | Fix | Point 5 above |
| C6-05 | Minor | Unit 3 Key Idea | no longer says when to stop | Fix | Add the board's stop sentence (method, no answers) |
| C6-06 | Minor | retry after help on a stop question | draws a board or composite instead | Fix | Point 6 above |
| E6-03 | Minor | "The box is the number of groups of 3." / "you were given" | "box" for a blank (grade 4: "blank"); passive | Fix | "The blank is…"; active voice |
| E6-04 | Minor | prime stop line / prime board ending | never says "We can stop"; "Every pair from here is one you already have, turned around" doesn't fit a prime | Fix | Prime ending: "{stop line math}. Every other try would give a pair we already have. You found them all!" style, per English report |
| E6-05 | Minor | Unit 3 board story + step | "Start with 1." / "When you are sure" | Fix | Story "Is 53 prime? Try 1, 2, 3 and so on, one line at a time." Step "Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. Is 1 × 53 the only pair? Then tap the hand button: I found them all." |
| E6-06 | Minor | Unit 3 Watch "know it is prime" frame | comes right after 37 is proven prime; "Tap the hand button" on a picture with no button | Fix | Move/reword: "On the board, if you already know a number is prime, you can tap I found them all after Try 1." |
| E5-11 rest (C6) | Minor | `plan.md:17, 39` | still describe the 🛑 board | Fix | Update |
| E6-09, E6-11, E6-14 | Polish | lead wording, Test ✓-line directions, Key Idea "as for" | inconsistent wording | Fix | Per English report |
| E6-12 | Polish | vocabulary.md; `.claude/reference/english-for-math/grade-4.md` | old "Stop." lines | Fix vocabulary.md; grade-4.md → Stage 6 (lead) | |
| C6-07 | Polish | primes 11–19 always "No" | | Skip | With section point 2, every prime is a No version by design |
| C6-08 | Polish | shared Show me "The answer is The other number … pair.." | shared engine | Skip here | Logged for the shared-fixes list (Stage 6) |
| E6-13 | Polish | Try 1 line shows "1 × 53 = 53" and "53 ÷ 1 = 53" | | Skip | Every line shows its division the same way (Mr. Lee Q4: the division is shown by the board) |

## Proposed rule changes (Stage 6)
- 3 rule-gap sentences in `round-6-curriculum.md` §7; English checklist ideas in `round-6-english.md`.
