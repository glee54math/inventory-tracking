# MG8 Angles & Protractor: round 1 merged fix list (2026-12-17)

Sources: `round-1-curriculum.md` (2 Blocker, 6 Major, 11 Minor, 4 Polish) and `round-1-english.md`
(1 Blocker, 7 Major, 17 Minor, 9 Polish). Lab rebuilt today (`round-0-build.md`) from the look mockup's
Recommended options (Mr. Lee did not answer it). Mr. Lee is away: **[lead call]** items are decided
from the saved rules, easy to undo, and listed for him in the summary.

## Decisions on the "needs Mr. Lee" items

| Item | Decision |
|---|---|
| E1-01 "Right!" praise in a right-angle lab ("Right! Jo is not right.", "Right! It is more than a right angle.") | **Keep Mr. Lee's rule for now; reword the questions** so "right" never means two things in one line: "Is Jo right?" → "Do you agree with Jo?"; where the answer line names a right angle, open with "Right!" only if the rest of the line doesn't say "right angle" — else split it ("Right! It is more than 90°." / name the angle in the next sentence). **Asked of Mr. Lee in the report** (Lines lab raised it too). |
| C1-05 protractor drawn 330 px (1° marks ≈ 2 px on iPad; Tests ask exact degrees) | **Fix [lead call]:** wherever the student reads or places a protractor (Explore Now you try, Check, Practice, Tests), draw it at full column width (aim ≥ 4 px per degree at 820 wide, numbers not overlapping; drop every other small label near the top if they crowd, C1-16). Readings asked on Tests stay whole degrees but must be readable at 820×1180. |

## Fix list (details, file:line and wording in the source reports)

| ID(s) | Sev | Problem | Decision | Agreed change |
|---|---|---|---|---|
| C1-01 + E1-08 | Blocker | U1 story "turns the short way, like a clock" for a 270° turn (`AnglesAreTurns.tsx:395`) | Fix | "the way a clock turns" (as the Test says); check every turn story's direction words |
| C1-02 | Blocker | U3 Check Q2: "Dot A is at 30 on the orange numbers" — it is 150 on orange (30 on blue); the false 30 is the next box's answer (`DrawAnAngle.tsx:124`) | Fix | Correct reading per color; script-check every color/reading line in the lab |
| C1-03 | Major | after one wrong tap, U3 Check rings dot D (the answer) (`DrawAnAngle.tsx:120`) | Fix | Look here points at the scale/Watch step, never the answer dot |
| C1-04 | Major | Check replays show the next box's number before it is asked (145 U2 Q2, 110 U2 Q4, n = 65 U4 Q3) | Fix | Replays stop before the next asked number |
| C1-05 + C1-16 | Major | protractor too small / crowded numbers | Fix [lead call] | Above |
| C1-06 | Major | Watch step list grows one card per step, pushing Now you try and the Check down 418–476 px while it plays (U1–3) | Fix | Lab-local: reserve the Watch's full height (or show one caption at a time) so nothing below moves; if the cause is in the shared player, add an opt-in prop only and list it |
| C1-07 | Major | after a right claim (Mia, Sam, Jo), the follow-up asks for the number the claim printed; Sam's wrong claim is always "whole plus part" | Fix | Follow-ups ask something new (per Yes/No follow-up rule); vary wrong claims (several real mistakes) |
| C1-08 | Major | U3 "Right and straight": "Is it a right angle?" always Yes; half the kind is fixed facts, star earnable without drawing | Fix | Balance Yes/No; every draw of the kind includes a drawing |
| E1-01 | Major | "Right!" vs right angle | Partly (reword) | Above |
| E1-02 | Major | voice: "1 degrees", "1 over 360", "35 degrees angle"; Watch says "1 three-hundred-sixtieth" | Fix | Lab text/speech: "1 degree", "a 35-degree angle", one way to say 1/360 ("one three-hundred-sixtieth of a circle" everywhere, stacked fraction on screen). If `shared/tts/mathSpeech.ts` needs a rule, add a narrow one (degree singular/adjective), check no other lab's spoken text changes except to improve, list it |
| E1-09 | Major | U1 question doesn't match its story 1 time in 4 (unmentioned minute hand; names the half turn the student must work out) | Fix | Question built from the same story parts; never names the answer |
| E1-10 | Major | "An angle is 20° more than the black ray." | Fix | Per English report |
| E1-11 | Major | 1° idea has three names; Check Q4 "one-degree angles" never taught | Fix | One name everywhere ("a one-degree angle" per 4.MD.5a), taught in the Watch |
| E1-22 | Major | by-eye straight-angle hint "Line the violet ray up with the black ray" (gives 0°) | Fix | "…make one straight line with the black ray" style, per English report |
| E1-28 + C1 note | Major | U4 story grammar on Practice + Tests ("How many degrees has it open in all?", "It has open 79° so far…") | Fix | "opened" grammar, per English report |
| C1-14 | Minor | U2 Test "place it yourself": Previous resets the protractor, keeps the typed answer | Fix | Keep the protractor position per question |
| All other C1 Minor/Polish (Test answer leaks into other questions' text, U1 Q2 = 270 in 67%, U2 Q1/Q2 same reading 7%, "In between" angle size not shown, slanted-ray "use the grid lines", "Pick the dot" Show me, U4 Check order n before equation, n typed into part box, off-by-10 miss line, U3 Check show-it pushes the draw tool, U2 Check tool jumps while dragging) | Minor/Polish | | Fix | As the report says (Check order follows Practice/Test: equation first) |
| All other E1 Minor/Polish ("a 85°", steps out of order, "Neither ray", "the trap", "Angle A's", "90 = 90.", n before it is named, Look here plays Watch numbers without saying it's another example, home title "A quarter turn is 90°" gives away U1 Check Q1, …) | Minor/Polish | | Fix | As the report says |
| E1 note: a U1 words-only item's answer is the number in the question; U1 Test Q10 obtuse "how far from a right angle" never practiced; U1 Check Q1 2nd miss showed no Look here and each first-miss reason spoken twice (maybe the stub) | Minor | | Fix / verify | Fix the first two; verify the third with the real voice path |

## Proposed rule / guideline changes (Stage 6)
- Curriculum report: 4 builder rules (tool size, wrong-pick rings, checking fixed reasons, story direction words).
- English report: guideline proposals in `round-1-english.md`.
