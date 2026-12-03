# MG3 Measurement, Time and Data, round 3 (final) merged fix list (2026-12-02)

Sources: `anim-round-3-curriculum.md` (0 Blocker, 6 Major, 3 Minor, 4 Polish) and
`anim-round-3-english.md` (0 Blocker, 1 Major, 2 Minor, 1 Polish). Final round: fixes are
applied without another review round; anything not fixed is listed as open in the summary.
Decisions below made by Claude while Mr. Lee is away (pending his OK).

| ID(s) | Sev | Where | Change |
|---|---|---|---|
| C3-01 + E3-44 | Major | U2 Practice title `MeasuringWithUnits.tsx:292` | Title "Did Sam count right?"; step "Did Sam make a mistake?" Yes, gaps / Yes, tiles on top / No, Sam is right |
| C3-02 | Major | U2 Practice stars | "Sam is right" problems don't count toward the gaps / on-top star (own bucket or unstarred), and Sam's tiles aren't numbered with the answer before it's asked |
| C3-03 + E3-46 | Major | U2 Practice/Test overlaps | Tiles on top overlap clearly (≥ ~25% of a tile) at every length; a miss rings the problem tiles; hint "Look at the tiles. Are there gaps? Are some on top?" |
| C3-04 | Major | U2 Check Q2, Q3 | The twin keeps the typed recount follow-up (twin.then), so every path fixes the tiles and types the count |
| C3-05 | Major | U4 Test | Choice order shuffled / answer position varied for more, fewer, in all |
| C3-06 | Major | U1 Practice + Test third-thing compare | The answer is sometimes "shorter" (vary which object is longer) |
| E3-45 | Minor | U3 `TellingTime.tsx:389, :408` | Titles "Read the clock" / "Set the clock" |
| C3-07 | Minor | U3 Practice typed time | Clock-specific wrong-answer reasons (no generic ratio/quantity messages) |
| C3-08 | Minor | U4 Practice sort / two-row | React after a miss (ring extras / count on) + Show me line |
| E3-47 | Polish | U2 `:320` | "Count the tiles in the bottom row." |
| C3-09…C3-13 | Minor/Polish | — | Fix if small (Test pictures match Practice; fewer ≠ more answer; 1-dog match shows more than one pair; rods stay lined up for the next step; o'clock miss rings the short hand) |
