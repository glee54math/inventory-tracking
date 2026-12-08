**Confirmed by Mr. Lee 2026-12-07 (rule page B1/B2; this lab is B2):** "OK, keep them all" (`AllLabs_RuleProposals_2026-12-06/`). Every call below now stands as approved.

# MG7 Time, Measurement & Data: decisions for the build (2026-12-06)

Mr. Lee is away (6–7+ hours) and said to keep going on best judgment; he has NOT answered this
lab's mockup (`mockup/index.html`, no `answers.json`). Every call below is **Claude's call (Mr. Lee
away)** and is easy to undo. Default = the mockup's recommendation. Patterns carried over from his
Multiplication and Division answers (`MG7_MultiplicationFoundationsLab/mockup/answers.json`,
`MG7_DivisionAndWordProblemsLab/mockup/answers.json`): skip counting first and × named after;
strategy first (not bare facts); start at the known number; skip counts by 2s, 5s and 10s play
faster ("5 + 5, 10 + 5 … should all be very quick"); "no counting on from 3" for facts students know.

| # | Decision | Call | Why (one line) | How to undo |
|---|---|---|---|---|
| 1 | Sharing equally before the Division lab (Unit 4) | **A: equal groups with a missing number, "4 × ☐ = 20"; pour 1 liter in each jug and count by 4s; no ÷ sign, no word "divide".** Claude's call (Mr. Lee away) | Division is not on this lab's needs list; a missing factor is how Multiplication leads into division. | Swap the share step's equation text to "20 ÷ 4 = ☐" in `units/WordProblemsWithMassAndVolume.tsx` (`shareProblem`) and its Test; add Division to LAB_NEEDS (lead). |
| 2 | Fourths on a ruler: Fractions Foundations on the needs list (Unit 6) | **A: Fractions Foundations IS required** (the lead already added `MG6_FractionsFoundationsLab` to LAB_NEEDS). Unit 6 uses its words: equal parts, count the fourths, stacked fractions typed top number first. Claude's call (Mr. Lee away) | Students meet fourths on a line before they plot them; FF1–FF4 carry over. | Lead removes it from LAB_NEEDS; Unit 6 would then need one more Watch step teaching fourths. |
| 3 | Half liters / kilograms typed as decimals (Unit 3) | **A: whole units only.** Containers labeled by 2s or 5s, kilogram scales by 5s or 10s, gram scales by 100s with a mark every 10; skip count to the last label, then count on the marks. Claude's call (Mr. Lee away) | Decimals are 4th grade; skip count then count on is the same move as the clock and graphs. | Generators in `units/MeasuringVolumeAndMass.tsx` and `units/common.tsx` (`reading`). |
| 4 | Elapsed time picture (Unit 2) | **A: a time line in every Watch, Check and Show me, with small clocks at the ends.** Start at the time you know, jump to the next hour, then jump the rest; one typed step per jump in Practice. Claude's call (Mr. Lee away) | 3.MD.1 names a number line; jumping to the hour makes "an hour is 60, not 100" visible; matches MG5 jumps from the known number. | Picture only: `diagrams/timeScenes.tsx` (`lineFrames`); steps in `units/ElapsedTimeAndIntervals.tsx`. |
| 5 | How to read the minutes (Unit 1) | **A: count by 5s to the last number passed (or start at "the 6 is 30"), then count on by 1s. No "multiply by 5".** Claude's call (Mr. Lee away) | His MG6/MG7 answers: skip count first, strategy first; MG5 taught the same. | Hint and showMe strings in `units/TellingTimeToTheMinute.tsx`. |
| 6 | Telling Time and Elapsed Time: 2 units or 1 | **A: keep 2 units.** Claude's call (Mr. Lee away) | Each has its own trap (hour hand near the next number; an hour is 60, not 100) and its own picture. | Unit list in `units/index.ts`. |
| 7 | Bar graph side numbering (Unit 5) | **A: number the side by value (0, 5, 10 …); skip count up it; trap = counting squares ("Lena counted 5 squares").** Claude's call (Mr. Lee away) | Real graphs print values; skip counting up the side is his "skip count first". | Axis labels in `diagrams/graphScenes.tsx` (`barGraphFrames`). |
| 8 | Keys, half pictures, bars between labels (Unit 5) | **A: keys and scales of 2, 5 and 10; a half picture only when each picture is 2 or 10; a bar between labels only halfway.** Claude's call (Mr. Lee away) | Counts students know; "half of 10 is 5" is easy to see; counting by 4s is not fluent yet. | Key pools in `units/ScaledGraphs.tsx` / Test. |
| 9 | Students draw the graphs (Unit 5) | **A: tap to draw: tap pictures into a row (tap again for a half), tap a bar up to its height; in Check, Practice and Test.** Claude's call (Mr. Lee away) | Drawing is half of 3.MD.3. **As built:** the shared KCheck tap board (`BuildCheck` in Check; `TapBuildInput` in a custom step in Practice and Tests) with a new optional `scale` for the bar side labels. Whole pictures only: the tap board has no half pictures yet, so drawn rows use whole pictures and half pictures are read, not drawn (round-0-build.md, open items). | `units/graphData.tsx` (`drawSpec`); `KCheck.tsx` (`TapBoardSpec.scale`). |
| 10 | Line plot marks (Unit 6) | **A: count the fourths after the whole number; the middle mark is "2 fourths, the same as 1 half"; marks show small stacked fractions in Watch, Check and Practice; Test marks show whole numbers only.** Claude's call (Mr. Lee away) | Counting equal parts is what makes fractions on a number line work later (FF4). | `diagrams/rulerScenes.tsx` (`plotFrames` `wholeOnly`, `plotSpec`). As built, Test line plots to READ show whole numbers only; the Test line plot to BUILD still shows small stacked fractions (open item). |
| 11 | X's or dots on line plots | **A: X's, as in MG5.** Claude's call (Mr. Lee away) | Same picture students made in MG5. | One mark shape in the plot picture. |
| 12 | "Fourth inch" or "quarter inch" | **A: "fourth inch" everywhere, with one Watch line "We also say a quarter inch."** Claude's call (Mr. Lee away) | One word for one idea across the fractions labs; the standard's word is still heard once. | Text only. |
| 13 | The "same units?" trap (Unit 4) | **A: a "Can we add them?" Yes / No step first in about a quarter of Practice stories, Yes about half the time; a No is followed by "Which one tells how heavy?"; the Test asks it with a follow-up part.** Claude's call (Mr. Lee away) | A Test question needs a Practice group, and an always-No question can be guessed. | `sameUnits` bucket in Unit 4. |
| 14 | Number pad or iPad keyboard | **A: the iPad keyboard** (Mr. Lee's MG7-wide answer). Times in two boxes (hour : minutes); lengths in a whole-number box + stacked fraction boxes, top number first. Claude's call (Mr. Lee away) | Matches the other grade-3 labs; the two boxes keep the format visible. | Shell has no `EarlyLearnerProvider`; adding it brings the pad back. |
| 15 | A right Check answer still plays its show-it | **A: yes, a little faster** (as in MG5 Shapes / MG6; shared `StepCheck` `Show`). Claude's call (Mr. Lee away) | A lucky guess still sees the picture; his Division answer 12 A. | `PlayShowOnRight.Provider value={false}` in the shell. |
| 16 | How many Watch examples | **A: a pair plus 1–2 tabs (Unit 1: 3, Unit 2: 4, Unit 3: 3, Unit 4: 4, Unit 5: 4, Unit 6: 3).** Claude's call (Mr. Lee away) | Each tab is a Practice group or a Check trap. | Drop a tab from a unit's `StepCarousel` list. |
| 17 | Clock look | **A: MG5's clock (blue hour hand, orange minute hand, 5s labels outside the face), moved to the shared picture kit.** Claude's call (Mr. Lee away) | Students see the clock they learned on; one clock to fix later. | Import path only. |

## Small calls made while building (also Claude's, Mr. Lee away)

- Skip counts by 2s, 5s and 10s in the Watch play at a faster pace (one beat per number), from his
  Multiplication note ("5 + 5 … 45 + 5 should all be very quick").
- Unit 4 take away: the bar shows both numbers and the red slash on the part taken (his MG5
  "take-away red slash" rule); jump from the known number: 45 − 10 = 35, 35 − 8 = 27.
- Unit 2 "1 hour = 60 minutes" stays a Check step and keeps `reintroEverySolved` (a fact to
  remember).
- Grams stay within 1,000 and products within grade-3 facts (× up to 10, groups of 2, 3, 4, 5, 10;
  6–9 only up to 3 groups, his Multiplication decision 4 A).
