# MG5 Even/Odd & Arrays: round 3 merged fix list (2026-12-03)

- Inputs: `round-3-curriculum.md` (0 B · 0 M · 2 Mi · 2 P; round 2: 18/18 fixed), `round-3-english.md` (0 B · 0 M · 5 Mi · 3 P; round 2: 12 fixed, 1 fixed-with-new-issues, 0 not fixed).
- **Stopping rule met:** no Blocker or Major in round 3, and round 3 is the last round. These small, safe items get one fix pass, checked by the fixer only (no round 4).
- Mr. Lee away; [away] = decided for him. Same constraints as before.
- Totals: Fix 11 · Skip 1.

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C3-01 | Minor | U1 small Practice groups | Small Test groups use rows of 5; small Practice never does | Fix | Small Practice groups of 6+ use rows of 5 about half the time. |
| C3-02 | Minor | U3 Test picture-B mix | "Yes, then No" passes both half the time | Fix | Test only: turned / different / same about a third each. Practice stays half turned. |
| C3-03 + E3-55 | Polish/Minor | U1 hint `DeterminingOddAndEven.tsx:410` | "Pair across the rows too." misread; help picture no longer shows rows of 5 | Fix | Hint "Make pairs of 2. The last one in a row can pair with the next row." shown only when the picture is rows of 5; the help picture keeps the rows-of-5 layout with pairs drawn across the break. |
| C3-04 | Polish | U3 "Look the same?" | Always decided by counting rows | Fix | Sometimes give the different picture B the same number of rows as A. |
| E3-52 | Minor | U3 Turn it `RectangularArraysFindingTotal.tsx:615` | Explain says "The same total." above the question | Fix | Always "Picture B has {totalB}." |
| E3-53 | Minor | U2 Can it split, no picture `EvenNumbersAsEqualAddends.tsx:560` | Step 1 explain gives step 2's answer | Fix | Step 1 only: "Yes. 16 is even." / "No. 15 is odd." |
| E3-54 | Minor | U4 Is Lee right `ArraysAsEqualAddendEquations.tsx:652` | Step 1 explain gives step 2's answer | Fix | "Yes. Each row gives one addend." / "No. One addend for each row." |
| E3-56 | Minor | U3 Practice title `:594` | "Turn it" when B isn't turned | Fix | Title "Picture A and picture B" (bucket label unchanged). |
| E3-57 | Polish | U2 Explore | "Pick a number." vs "Counters" | Fix | Match Unit 1's wording. |
| E3-58 | Polish | U3 "look the same?" | Could use taught words | Fix | "Are they the same picture?" |
| E3-59 | Polish | `vocabulary.md` | Stale line refs, missing new wording | Fix | Refresh. |
| E1-01 remainder | — | U1 tab "Skip count by 2s" | Shared voice map | Skip | To move to shared later. |
