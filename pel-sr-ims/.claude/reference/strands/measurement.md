# Measurement — strand notes

## An estimate is not a count
The estimate picture doesn't show the exact answer, and the estimate differs from the
measurement in most draws.
- **Helps later:** grade 3 estimating (rounding to check a sum) and grade 3–4 estimates of
  liquid volume and mass. An estimate is a close guess, not the count.
- **Source:** MG5 Measurement, Money & Data, Unit 1, 2026-12-04 (MMC1-06). Scope: grades 2–5.

See also `reference/english-for-math/grade-2.md`: the short forms in, cm, ft, m are taught once
or written out.

## Area and perimeter (grade 3 start)
Decided while Mr. Lee was away (2026-12-05); each is easy to undo.
- **Grid squares stay even:** no gap after the 5th square; a thicker line after every 5th
  square instead, so the scale is the same all the way across.
- **Perimeter is walked, not a formula:** a rectangle's perimeter is "5 + 3 = 8, 8 + 8 = 16",
  and perimeter is kept out of the area units (Unit 5 only).
- **Units in words:** "square feet", never "sq ft". On a unit pick, no "N square feet" appears
  anywhere before the pick.
- **Skip count before × (Mr. Lee 2026-12-05, Q2):** the lab stays before MG7 Multiplication.
  Area of a rectangle is found by skip counting the rows (7, 14, 21), then named once: "3 rows of
  7. We write 3 × 7."
- **The student chooses the split (Mr. Lee 2026-12-05, AP1):** any cut that makes two rectangles
  is right; the cut at 5 is shown after as the easy one. Reach: 4th-grade area-model
  multiplication (MG9) and the distributive property.
- **Source:** MG6 Area & Perimeter, 2026-12-05. Scope: grades 3–5.

## Time, mass and liquid volume (grade 3 start; MG7 Time, 2026-12-06, Claude's calls while Mr. Lee was away)
- **Elapsed time on a time line:** start at the time you know, jump to the hour (back to the hour
  when the end is known), then jump the rest; one typed step per jump. Makes "an hour is 60, not
  100" visible.
- **Read a scale like a clock:** skip count the labels to the last one passed, then count on the
  small marks. Whole units only (no half liters) until decimals.
- **Which unit?** is asked about how heavy (grams / kilograms) vs how much it holds (liters),
  including the trap "a bottle of water on a scale → kilograms". The tool never prints the unit
  before the pick.
- **Helps later:** grade 4 conversions (MG9) and elapsed time across hours; skip-count-then-count-on
  is the same move on rulers, clocks, scales and graphs.
- **Source:** MG7 Time decisions 3–5, C1-08, C2-26. Scope: grades 3–5.

## Elapsed time: make 60 and more than one way (MG7 Time redesign, 2026-12-07)
- **Make 60, not "count on to 60" (Mr. Lee 2026-12-07):** minutes to the next hour are
  "52 + ☐ = 60" ("An hour is 60 minutes."), in Unit 1 and in every jump-to-the-hour hint.
  It is NOT printed in the question ("How many more minutes until 8:00? An hour is 60 minutes.");
  "56 + ☐ = 60" shows in the hint and under the clock after a miss (Mr. Lee 2026-12-08, B1).
- **Five ways, one cue (Mr. Lee's mockup, 1A–4A):** Get to the hour, Jump 1 hour first, Jump 1
  hour then come back, and in the same hour tens then ones or jump past to an easy number and come
  back. Cue, same words everywhere: "Look at the minutes first. Same hour? Use only the minutes.
  End minutes more than start minutes? Jump 1 hour first. A little less? Jump 1 hour, then come
  back. A lot less? Get to the hour." Never graded; Tests accept any way; each way is the quick
  one in about 20% of draws.
- **A jump back takes away;** "1 hour = 60 minutes, not 100" (the 135 slip for 6:15 → 7:50).
- **Come back at most 15 minutes (Mr. Lee 2026-12-08, rule page D2):** "jump 1 hour, then come
  back" is only used (and only compared) when the back jump is 15 or less; a bigger gap uses
  another way, even if the draw is a little forced, so students learn which way is quick.
  (`MAX_BACK` in MG7 Time `waysLogic.ts`.)
- **Times have 2-digit minutes (Mr. Lee 2026-12-08, all labs, grades 1+):** "3:3" is wrong for
  3:03, and "3:0" for 3:00 ("Minutes always have 2 digits."). Check time boxes send the minutes
  as typed; Practice/Test time steps set `twoDigitB`.
- **Helps later:** grade 4 elapsed time and conversions (MG9, 4.MD.2), and the same
  "jump past and come back" move in later add/subtract strategies.
- **Source:** MG7 Time rounds 4–8 (`MG7_TimeMeasurementAndDataLab/summary.md`, 2026-12-07).
  Scope: grades 3–5.

## Measuring tools on screen (MG8 Angles & Protractor, 2026-12-17; grades 3–5; added and noted by the lead)
- **A measuring tool the student reads or places (protractor, ruler, scale) fills its picture box**:
  at least 4 CSS px per smallest asked mark at 820×1180, numbers not overlapping, the same size in
  the Check, Practice and Tests (Angles C1-05, C2-03: a 330 px protractor made 1° about 2 px).
- **Helps later:** reading a ruler to the ¼ and ⅛ inch (line plots, grade 4–5) and any scale read.
