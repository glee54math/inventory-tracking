# MG5 Measurement, Money & Data — round 3 merged fix list (2026-12-04)

Sources: `round-3-curriculum.md` (MMC3-nn: 0 Blocker, 0 Major, 6 Minor, 5 Polish) and
`round-3-english.md` (MME3-nn: 0 Blocker, 0 Major, 5 Minor, 4 Polish).
No Blocker or Major → last round. Fix the items below, then wrap up (summary.md, LAB_STATUS, glossary).

## Decided by Mr. Lee (2026-12-04)
- **MMC3-03 → "1 foot / 1 meter only".** Unit 2 "Look at the units" typed step asks only "How many inches are in
  1 foot?" / "How many cm are in 1 meter?" (taught in the Watch). Vary the question in other ways (which unit,
  which object, longer/shorter) so it can't be guessed. No multi-foot conversions anywhere in the lab.

## Lead calls (checker recommendations)
- **MME3-05** Tap-board reason "The Green bar is too short." prints "Green" in red: color the name in its own color
  in the Check (KCheck tap step); in Practice accept it unless the engine can already show colored words in feedback.

## Fix
- **MMC3-01 (shared speech, all labs — improvement)** "A pencil" read "ay pencil": fix the `isLetterA` rule in
  `shared/tts/mathSpeech.ts:186` as the report gives (one line). Make sure the letter case it was written for
  (MG4, e.g. "Shape A", "point A") still says "ay". Grep usages across labs and list what changes.
- **MMC3-02** Unit 4 "Time facts" step 2 picture/Show me plays 12:00 while the question says 4:15: match the time.
- **MMC3-04** "a orange strip" → "an orange strip" (generate a/an from the word).
- **MMC3-05** At 375 px "Draw a graph" makes the page ~650 px wide: fit the board to the width (scroll inside or shrink cells; keep 44 px on iPad).
- **MMC3-06 + MME3-01** Unit 3 Test 4-sentence questions ("How much longer?" pick and "Which number sentence finds
  it?"): ≤3 sentences (join facts with ", and").
- **MME3-02** Half-hour hint → "Start at 5 minutes. Count on 30 more minutes by 5s." (and the reason line).
- **MME3-03** Unit 5 "Check it" hint → "Start at 100. Take away 30. Jump back the tens, then the ones." (right numbers),
  and per the curriculum note make sure the "Check it" answer isn't simply copied from the story.
- **MME3-04** Unit 6 Watch "Picture graph to bar graph" last step: put "Read the end of each bar." in the caption.
- **Polish:** MMC3-07 ("pass 12"), MMC3-08 trap leftovers, MMC3-09 "3 meters vs 1 centimeter" draws, MMC3-10 line-plot
  board height fits the data, MMC3-11 type-menu highlight on wrap; MME3-06 … -09 as the English report gives; the
  ring covering the "Green" label at 820 px.

## For Mr. Lee to check by hand on an iPad
Safari speech ("ay em"/"pee em", times, "blank o'clock", "a pencil"), coin press-and-hold drag (Unit 5), Unit 6 tap
boards, how long "Watch first" feels for a new student.
