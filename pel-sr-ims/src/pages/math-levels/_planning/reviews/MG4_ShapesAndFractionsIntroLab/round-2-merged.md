# MG4 Shapes and Fractions Intro: full-lab review, round 2 merged fix list (2026-12-03)

Sources: `round-2-curriculum.md` (0 Blocker, 1 Major, 4 Minor, 1 Polish; round 1 all fixed except C1-06 partly,
which caused C2-01) and `round-2-english.md` (0 Blocker, 1 Major, 6 Minor, 2 Polish; round 1: 24 fixed).
Round 2 has Majors, so round 3 follows these fixes.

## Decided by Claude (easy to undo)
- **C1-06 "Same parts" typed count always 2 after a build:** acceptable as is (curriculum checker agrees);
  the optional "How many sides does one part have?" is not added.
- **E2-30 (Check reads its buttons twice):** the MG5 session's shared KCheck change ("alsoRead", all labs)
  now reads the answer buttons after the question, on purpose. Same as MG3: drop the spoken choice list
  from MG4's Check prompts that list their choices (no shared opt-out).
- **C2-05:** skip (Polish, optional; Q1's Look here already points to the "2 ways" picture).

## Fix
| ID(s) | Sev | Where | Change |
|---|---|---|---|
| C2-01 | Major | ComposingShapes.tsx `BUILD_FITS` | Accept every pair that really fits (2 rectangles for the 2-square rectangle; 2 triangles for the long rectangle; square-counts-as-rectangle rule); take the square out of the tall house's list; keep drawing the target shape after the build. Script over all targets × pairs: 0 true fits rejected, 0 false fits accepted |
| C2-02 + E2-25 | Minor + Major | MovingPictures "A tower" tab; tower sandbox | Watch "A tower" tab starts with "A rectangular prism." with the prism in the picture; sandbox starts with the prism at the bottom |
| C2-03 | Minor | "2 ways" kind | Yes/No 50/50 |
| C2-04 | Minor | Unit 3 "Do both have fourths?" / "Are they halves?" | First wrong tap changes the picture in the Yes case too |
| E2-26 | Minor | Same parts build | per report |
| E2-27 | Minor | 2 ways No line | name the real shape ("not the same rectangle" etc.) |
| E2-28 | Minor | "Is that right?" wrap-ups | ≤3 sentences; open triangle doesn't end on "It has 3 straight sides." |
| E2-29 | Minor | two-squares lines | per report ("have", subject first, no contradiction) |
| E2-30 | Minor | MG4 Check prompts | As decided |
| E2-31 | Minor | shell home line | "Solve each kind of problem 2 times by yourself. That fills your stars. Only Mixed problems count." |
| E2-32, E2-33 | Polish | per report | as written ("We also say 4 quarters.") |

Open for the hand check: "ay" for letter labels on a real iPad voice (E1-09).
