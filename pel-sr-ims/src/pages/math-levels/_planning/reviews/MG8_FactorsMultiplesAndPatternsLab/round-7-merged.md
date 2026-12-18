# MG8 Factors, Multiples & Patterns: round 7 merged fix list (2026-12-17, final round of this sitting)

Sources: `round-7-curriculum.md` (0 Blocker, 1 Major, 4 Minor, 1 Polish) and `round-7-english.md`
(0 Blocker, 0 Major, 2 Minor, 4 Polish). Round cap reached: these fixes are applied and verified by the
fixer; no round 8 review. Mr. Lee away: **[lead call]** items are easy to undo.

| ID(s) | Sev | Problem | Decision | Agreed change |
|---|---|---|---|---|
| C7-01 + E7-03 | Major | Unit 3 "Does Ben need to try t?" is Yes exactly when t is a factor (t alone gives the answer 78–88%); Yes lines teach "try it because it is a factor" | Fix [lead call] | (1) Reword `fmKit.tsx:484, 485, 499` to the stop idea ("Ben has not reached a try where the other number is one he already tried. So he must keep going: try 3."). (2) **Option A:** add Yes versions where t is NOT a factor and Ben is not done (composites only, no factor before t, n ÷ t > t: e.g. 35@3, 77@5, 91@5, 91@3, 85@3 …). These are true for every reader (a composite with no pair found yet still needs more tries; primes stay No-only, so a student who knows a prime is never marked wrong). Right reason: "The other number for t is bigger than t. Ben is not done yet." Re-run the reasons script (right true, wrong false, every version) and measure that t alone (and t's parity) predicts the answer ≤ 65% |
| C7-02 | Minor | Unit 2 versions guessable from t parity (87%) | Fix | Use the checked swap set: Yes 36@4, 60@6, 45@5, 63@7; No 24@5, 48@7, 30@6, 60@8 (re-run the reasons script) |
| C7-03 | Minor | both Checks: a miss shows the later "Check it" answer two steps early ("29 ÷ 6 = 4 R 5") | Fix | Show-its, pictures and reasons before the typed check give the reason by size ("6 × 6 = 36 is more than 29"), no quotient |
| C7-04 | Minor | Practice "Is n prime?" wrong tap: "Not that one. Look again." (`PrimeComposite.tsx:400`) | Fix | One line per side: prime tapped for composite → names the factor pair; composite tapped for prime → "Only 1 × n. No other pair." style (English checker wording) |
| C7-05 + E7-01 | Minor | prime follow-up "You tried 1 to 7. Find the other number for 8." — on Tests the student tried nothing; board directions don't invite an early ✋ | Fix [lead call] | Follow-up lead "2 to 7 are not factors of 47. Find the other number for 8." (Tests + Practice). Board step adds one short sentence: "If you know it is prime, you can tap it after Try 1." (keep under 18 words; Mr. Lee: "incentivize students recognizing prime whenever possible") |
| E7-02 | Minor | one wrong tap shows two near-identical lines (`stopSteps`, Checks) | Fix | Use the report's short lines that name the mistake; one line + hint, not two copies |
| C7-06 | Polish | after a reload, the owed retry on a stop question can draw any kind (shell 218–224) | Fix | Persist the kind with the retry debt |
| E7-04 | Polish | story "Is 13 prime or composite?" then step "Is 13 prime?" | Fix | Story and step agree |
| E7-05 | Polish | "We tried 1, 2, 3, 4 and 5." | Fix | "We tried 1 to 5." |
| E7-06 | Polish | `vocabulary.md` row 40 "… Stop." | Fix | Update |
