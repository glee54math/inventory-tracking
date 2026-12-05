# MG5 Shapes & Equal Shares — round 3 merged fix list (2026-12-04)

Sources: `round-3-curriculum.md` (SHC3-nn: 0 Blocker, 0 Major, 4 Minor, 2 Polish) and
`round-3-english.md` (SHE3-nn: 0 Blocker, 0 Major, 1 Minor, 5 Polish).
Last round. Fix these, then wrap up (summary.md, LAB_STATUS, glossary, vocabulary). **Keep all screenshots.**

## Fix — Minor
- **SHC3-04 (shared, careful)** A right-answer replay stops on its first frame because the Check moves on after
  ~2.2 s of no change (`shared/components/KCheck.tsx:43-82`; replay hold in `StepFramePlayer.tsx`). Make the Check
  wait until the replay reaches its last frame (e.g. the RightReplay context reports "done"), with a sane cap.
  This turns Mr. Lee's decision 9 back on. Re-check MG2 (the other lab with replay-on-right): its behavior must
  stay the same or get better; walk one MG2 Check right answer in the browser.
- **SHC3-01** Cube "how many more" hint: ring only the faces still to count; add reasons for a wrong 3 and for
  typing the story's own number. Also SHE3-05: wrong-6 line "6 is all the faces. Count only the new faces.";
  hint "Count the faces that are not blue." (if it matches the picture).
- **SHC3-03** Unit 2 Check Q2 twin "Yes" follow-up: make that rectangle 2 × 5 (answer ≠ the Watch step's 8).
- **SHC3-05** Practice "Same size?" Yes answer: show the "It fits" picture as the solved picture (`done: g.at.fits`).
- **SHE3-01** Unit 3 Check Q2 Look here picture prints "1 2 3": hide the labels on that step, show them on the next.

## Fix — Polish
- SHC3-02 violet "new faces" tiles in their own row; SHC3-06 tick marks: "Count the spaces on each side: 3, 3, 3, 3."
- SHE3-02 "…not the same length."; SHE3-03 tick-mark captions say what a mark means, Practice caption names the
  shape and matches the Show me line; SHE3-04 "Count the angles of a {name}. Then draw it." / "Name the shape.
  Then draw it."
- **SHE3-06 [lead call] (shared speech)** add "from" to `AFTER_LETTER` and treat "—"/"–" as punctuation so MM1
  "subtract A from B" / "B − A —" read "ay". List every changed string across labs; no article may change.
- Code comments that say "green" for the violet faces.

## Not fixed
- Rule proposals → the rule-proposals page (`AllLabs_RuleProposals_2026-12-04/`).
