# MG5 Measurement, Money & Data — round 2 merged fix list (2026-12-04)

Sources: `round-2-curriculum.md` (MMC2-nn: 0 Blocker, 1 Major, 8 Minor, 6 Polish) and
`round-2-english.md` (MME2-nn: 0 Blocker, 0 Major, 18 Minor, 5 Polish).
1 Major → fix everything below, then round 3 (the last one allowed).

## Fix — Major
- **MMC2-01** Unit 6 color rows take colors by position ("Red" drawn blue, "Blue" orange): every category whose
  name is a color is drawn in that color (`diagrams/scenesData.tsx:96`, `units/LinePlotsAndGraphs.tsx:66`;
  Explore Now you try, Practice, Test).

## Fix — Minor (all) and Polish (where cheap)
- **MMC2-04 (shared, additive)** Test tap board comes back empty after "Previous question": pass the saved inputs
  to `CustomStep.render` (new optional argument) so the board restores and Next shows.
- **MMC2-02** Practice "Make a line plot" shows two number lines: show only the tap board.
- **MMC2-03** step 3 hint "Count the cards" after the cards became X's → count the X's.
- **MMC2-06** tap cells ≥ 44 px on iPad; cell labels say the count; fix the mixed border-style warning.
- **MMC2-07 + MME2 (bed)** Draw the bed to scale with the tape and the meter sticks. 6 ft ≈ 1.8 m, so don't say
  "2 meter sticks fit": "A bed is about 6 feet long. That is about 2 meters." with the sticks shown "almost 2"
  (and avoid "2 meter sticks", heard as "two-meter sticks": say "2 sticks. Each is 1 meter.").
- **MMC2-08** "Minutes later": spread the minutes answers (not 5 in 75%); Practice must include on-the-hour
  results since the Test does.
- **MMC2-09** half-hour step answer must not equal the step before.
- **MMC2-10** "Look at the units": vary the typed answer (not always 12 or 100), so the pick can't be guessed for a star.
- **MME2-01 (shared speech)** "a.m."/"p.m." at a sentence end keeps the sentence break (report has the code fix).
- **MME2-02 (shared speech)** Say a.m./p.m. so no voice reads "uh M": use the sounds "ay em" / "pee em" for speech
  only (the screen still shows a.m. / p.m.).
- **MME2-07** "1 foot is 12 inches" printed above "How many inches are in 1 foot?": hide it on that question.
- **MME2-13 / -14** Unit 4 hints say the answer ("30 minutes", "0 minutes"): rewrite as the report gives.
- **MME2-08 … -12, -16 … -18 and the rest** as the English report gives them (Unit 3 title vs story, "Jump back"
  hint on add-on sentence, Test "How much now?", 4-sentence stories, Unit 5 echo question, tap-step words
  "faint" and "Check its number again", "Cats has more." → "Cats have more.", "unit" taught before the Unit 1
  Look here uses it, vocabulary.md stale rows, Unit 6 line-plot caption = spoken line).
- **Polish (MMC2)** Test review "Correct answer: Line plot" → a useful description; trap numbers never equal the
  answer; "Check it" not always 100; Unit 2 Test repeat (3%).

## Not fixed
- Rule proposals: at wrap-up, with picture pages.
