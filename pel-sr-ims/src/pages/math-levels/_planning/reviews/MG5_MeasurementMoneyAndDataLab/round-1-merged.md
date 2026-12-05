# MG5 Measurement, Money & Data — round 1 merged fix list (2026-12-04)

Sources: `round-1-curriculum.md` (MMC1-nn: 0 Blocker, 10 Major, 13 Minor, 4 Polish) and
`round-1-english.md` (MME1-nn: 0 Blocker, 11 Major, 23 Minor, 5 Polish).
Fix ALL Majors and Minors; Polish where cheap. Then round 2.

## Decided by Mr. Lee (2026-12-04)
- **MMC1-07 → build tap-to-place.** Add a new step kind to the shared one-at-a-time Check
  (`shared/components/KCheck.tsx`, additive; existing step kinds unchanged): tap above a number to put an X
  (line plot) and tap to grow a bar / add a picture-graph row (by 1s). Usable in Check, Practice and Test.
  Unit 6 gets make-a-line-plot and draw-the-bars questions in all three. Touch-friendly (iPad), undo by tapping
  again, number pad not needed. Glossary entry.
- **MMC1-11 + MME1-11 → "Bed in Watch + meter line".** Unit 1 Watch's last big example becomes
  "A bed is about 6 feet long. That is about 2 meters." (picture to match). Check Q4 keeps the door (about 7 feet).
  Meters stay in Practice/Test now that a meter is shown.

## Fix — Majors
- **MMC1-01** Money "who has more": fewer coins must sometimes be less money, and which person wins must vary
  (Practice + Test). Mix both directions.
- **MMC1-02** Unit 2: sometimes the smaller unit gives the bigger number for the same thing and the student must
  reason about it; don't let "bigger unit wins" always be right (vary which side/answer).
- **MMC1-03** Unit 3 (and Unit 2 "Which number sentence?"): mix put-together and cut-off so + and − are both right
  answers; vary option order.
- **MMC1-04** Unit 4 later-time clock must not show the next step's answer (Check Q4 10:05 vs "How many minutes past
  10?"; Practice "Minutes later").
- **MMC1-05** Money "Bills and coins" Practice must not write the cents total once dollars are right.
- **MMC1-06** Unit 1 guess ≠ always the measurement; Check Q3 step 2 must not equal step 1.
- **MMC1-08** Unit 3 Check Q4 dot on a 0–50–100 line: teach it (a Watch step or tab) and point Look here at it, or
  use a line with tick labels the Watch teaches.
- **MMC1-09** Every Practice kind needs a typed step (a.m./p.m., cents↔dollars, picture-graph "most") — no pick-only
  stars.
- **MMC1-10** Money conversions include zeros ($1.05, $2.50, 105¢, 250¢).
- **MME1-01 (shared speech)** `shared/tts/mathSpeech.ts`: read "a.m." / "p.m." as "A M" / "P M" (and "1¢" as
  "1 cent", ":00" as "o'clock" where it's a time). Additive rules; check other labs aren't affected wrongly.
- **MME1-02 / -03** Singular/plural everywhere generated text uses a count (1 inch/foot/meter/coin/vote/ten;
  "leaves").
- **MME1-04 / -05** Wrong-answer messages, nudges, Look-here lines and Practice hints must not say the answer
  (13 listed + Unit 3 jump hints).
- **MME1-06** The 4 Look-here lines that point at the wrong idea: retarget.
- **MME1-07** Unit 3 "start" means two things: rename the story unknown ("how many were there first?").
- **MME1-08** Unit 2 Practice: ask the question before "Which number sentence finds it?".
- **MME1-09** "How many more 5s than 6s?" → plain words, same as the Test.
- **MME1-10** Abbreviations in, cm, ft, m: teach them (one line each where first shown) and the voice reads the
  full word; no "5 in." heard as "in".

## Fix — Minor / Polish
All MMC1 Minors (incl. MMC1-27 coin drag loses first moves after the hold on touch; MMC1-20 repeat rates) and
MME1 Minors as each report gives them; Polish where cheap (incl. Unit 2 Q1's answer 4 visible in the right-hand
Watch picture). Update `vocabulary.md` and the glossary.

## Not fixed
- Rule proposals (curriculum "Rule gaps", English proposed additions): at wrap-up, with picture pages.
