# MG8 Angles & Protractor: round 1 fixes

Date: 2026-12-17. Fixer: math-lab-fixer, working from `round-1-merged.md` (lead decisions E1-01 "reword" and C1-05 "big protractor"; Mr. Lee away). Nothing is committed.

**Result:** every Fix row is fixed. E1-06 stays skipped. One question for Mr. Lee (E1-01, below). Two shared files have small edits (listed under "Shared edits").

## Question for Mr. Lee

**E1-01 "Right!" in a right-angle lab.** I kept your rule ("Right!" opens a right No) and reworded around it:
- Claims now ask **"Do you agree with Jo?"** (Mia, Sam too), never "Is Jo right?". Where: Unit 2 Check Q4 (`units/MeasureWithAProtractor.tsx:182`), Unit 2 Practice "Read the protractor" (the Jo third, `:273`), Unit 3 "Pick the dot" (the Mia third, `units/DrawAnAngle.tsx:404`), Unit 4 Check Q3 and "Find n" (`units/AddAndFindAngles.tsx:130`, `:347`), and every Test claim.
- A praise line opens with "Right!" only when the rest of the line doesn't say "right angle": Unit 3 Check Q3 is now "Right! It is more than 90°." (`units/DrawAnAngle.tsx:161`). The brute force flags any "Right! … right angle" line: 0 found.
- The Lines lab raised the same thing. **Do you want "Right!" kept in angle labs, or "Yes!" for every right answer there?** Click path: Lab map → MG8 → Angles & Protractor → Draw an Angle → Explore → Check Q3 (draw 100°, then tap obtuse).

## Rows

| ID(s) | Status | What changed (file:line) |
|---|---|---|
| C1-01 + E1-08 | Fixed | The Practice clock story is "The minute hand turns from 12 to 9, the way a clock turns." (`units/AnglesAreTurns.tsx:410`). Every turn story was checked (Test Q2 already said it). |
| C1-02 | Fixed | Unit 3 Check Q2, dot A: "Dot A is at 150 on the orange numbers. Their 0 is on the other side. Find the 0 on the black ray first." (`units/DrawAnAngle.tsx:126`). A script checked 10,500 color/reading captions on random setups (0 wrong). |
| C1-03 | Fixed | A wrong pick in Unit 3 Check Q2 rings the blue 0 on the black ray (`DotsStill zero`), never dot D (`units/DrawAnAngle.tsx:122`, `diagrams/u3Scenes.tsx` `DotsStill`). |
| C1-04 | Fixed | Replays stop before the next asked number. Unit 2 Q2 plays angle → a new `vs90` step ("The dashed ray makes a right angle. The violet ray goes past it.", no reading; `diagrams/u2Scenes.tsx` `measureFrames`, `units/MeasureWithAProtractor.tsx:87`, `:128–129`). Unit 2 Q4 stops at "Find the 0 on the black ray. It is on the orange numbers." Unit 4 Q3 (Sam) stops at "Write it: 45 + n = 110." Unit 3 Q2's count says "10, 20, and on to 150" (it used to print 30, the next answer). Script check: all 7 Check replays print no next answer. |
| C1-05 + C1-16 | Fixed (lead call) | The student's own protractor (Now you try, Check, Practice, Tests) is drawn about 609 px wide (`BIG = 1.7`; the radius next to the numbers is now 140, was 126, so "100" and "110" no longer run together). The Watch keeps its 330 px size (`WATCH`). `diagrams/u2Scenes.tsx` top, `AngleNode` / `ProtractorTool` `zoom`. In landscape, Measure and Draw Practice put the picture above the steps, one column (lab CSS, `data-unit` on the shell's unit div). Measured sizes are under Verification. |
| C1-06 | Fixed | Only the current Watch caption card shows (lab CSS); `HoldHeight` (`apKit.tsx`) keeps the tallest height seen around each unit's Watch. Measured below. No shared change. |
| C1-07 | Fixed | **Mia** right → "What do the orange numbers show at dot B? ☐" (180 − m); wrong → "What angle does dot B make with the black ray?" (Practice `units/DrawAnAngle.tsx:384`, Test `miaQ`). **Sam** right → "Write the equation. ☐ + n = ☐"; wrong n is one of three slips: added (w + k), a tens slip (n ± 10), the part copied (k) (`samSlip` in `apKit.tsx`; Practice `units/AddAndFindAngles.tsx:330`, Test `samQ`). Measured: slips 33 / 34 / 33 %, claim bigger than the whole 33 %. **Jo** on the Unit 2 Test: read the angle first, then Jo's claim as the follow-up (`joClaimQ`). |
| C1-08 | Fixed | "Right and straight": two draws in three are by eye; one in three is words, from three pools with changing numbers: "An angle is 47°. How many more degrees would make a straight angle?" + acute/obtuse; "How many right angles make 270°?" + the rest of a full turn; "Is a 95° angle a right angle?" (Yes 54 %) + how many make a straight angle / how far from 90° (`units/DrawAnAngle.tsx:297`). The Test's `benchWordsQ` uses the same pools (Q7 answers 2/3/4 about a third each; Q8 Yes 52 %). "Half of a straight angle" is gone. |
| E1-02 | Fixed | The voice says "1 degree", "a 35 degree angle", "one three-hundred-sixtieth" (narrow rules in `shared/tts/mathSpeech.ts`, see Shared edits). The Watch says "1 degree is one three-hundred-sixtieth of a full turn." |
| E1-09 | Fixed | A clock story asks "How many degrees did the minute hand turn?"; "An angle is a half turn." asks "How many degrees is it?" (`units/AnglesAreTurns.tsx:398–412`). |
| E1-10 + C1-09 + E1 note (answer printed) | Fixed | "In between" now has three ways (`units/AnglesAreTurns.tsx:459`): picture (half): range, then "This angle is 55°. How many more degrees would make a right angle?" (size in the question) or "It turns 25° past the 180° line…"; story (a quarter): "The violet ray turns a half turn from the black ray. Then it turns 35° more." (no black-ray-only story); kind (a quarter, `kindProblem` `:533`): "Is a 125° angle acute or obtuse?" then "How far is 125° from a right angle?". Brute force: 0 % of draws print their own answer. |
| E1 note (Test Q10 not practiced) | Fixed | `kindProblem` practices Test Q10's two steps with the same words; help is `tFrames`, which now handles acute angles ("90 − 55 = 35. It is 35° less than a right angle."). |
| E1 note (Check Q1 Look here, voice twice) | Verified | Browser walk with the voice stub: the 2nd miss on Unit 1 Check Q1 shows "Look here!". The doubled voice is in shared KCheck (see Noticed). |
| E1-11 | Fixed | One name: "one-degree angle". New Watch step "A 1° turn makes a one-degree angle." (`units/AnglesAreTurns.tsx:67`); "Turn through 50 one-degree angles."; Check Q4 "An angle is made of 125 one-degree angles. How many degrees is it? ☐°" (`:274`); caption "The violet ray turns through 125 one-degree angles: 125°."; Practice tab "One-degree turns" → "Fill a turn"; Key Idea "Each one makes a one-degree angle, 1°." |
| E1-22 | Fixed | By-eye straight angle: hint "A straight angle is a straight line. Turn the violet ray to point the other way from the black ray."; miss "Your angle is not a straight line yet. Turn the violet ray until the two rays make one straight line." (`diagrams/ProtractorTool.tsx` `drawWhy`). |
| E1-28 + C1 note | Fixed | Stored verb forms (`STORY_THINGS` in `apKit.tsx`): "A door opens 59°. Then it opens 80° more. How many degrees did it open? Call it n." / "A door opens 152° in two turns. The first turn is 79°. How many degrees is the second turn? Call it n." Practice and Test. |
| C1-14 | Fixed | The Unit 2 Test "place it yourself" protractor keeps its place per question (`memo` on `ProtractorTool`, `placeItQ`). |
| C1-09 | Fixed | See E1-10. |
| C1-10 | Fixed | Every Test question is tagged (`tagQ`) and every Test and the Module Test run through `distinctQ`. `toFullQ` draws 200, 225, 250, 300, 315 or 330. Measured: 0.0 % of sittings print a typed answer ≥ 10 in another question (was 14–90 %). |
| C1-11 | Fixed | Unit 1 Test Q2: q from 1, 2, 3 evenly (34 / 33 / 33 %), and Q1 and Q2 never ask the same turn (fact tag). Q7 (1° angles): a quarter, half, three-quarter or full turn (23–26 % each); Practice "Fill a turn" also uses 270. Unit 3 Q7/Q8: see C1-08. |
| C1-12 | Fixed | Unit 2 Test readings are tagged by the angle; Q1 and Q2 the same reading: 0.00 % of 3,000 sittings (was 7.3 %). |
| C1-13 | Fixed | Unit 4 Check Q2 and Q4 ask the equation first (`TypeCheck pair`, a small shared add), then n (`units/AddAndFindAngles.tsx:102`, Q4 below it). |
| C1-15 | Fixed | By-eye drawings use a flat black ray only (0° or 180°). A missed square corner says "Turn the violet ray a little more." or "Turn the violet ray back a little." |
| C1-17 | Fixed | New `other` step in `drawFrames`: "The orange number at the dot is 30. The orange numbers start at the other end, so 30 is not the angle." Pick the dot step 2's Show me plays it; Check Q2's follow-up plays it and its Look here points at a new spot in the 65° Watch (`LOOK.other`). |
| C1-18 | Fixed | DrawCheck's show-it sits below the tool and the Check button. |
| C1-19 | Fixed | "90 + n = 150" gets "90 is n. The first box is the part you know: 60." (Check Q2, `:107`; Q4 "62 + n = 90"; Practice `eqStep` diagnose). |
| C1-20 | Fixed | Check Q3 Angle B's rays are 45 long (A's are 80, so A's tips are still farther apart); the "1°" note sits 10 px farther out. |
| C1-21 | Fixed | A drawing off by exactly 10 says "Your angle is 110°. Count the tens again." |
| C1-22 | Fixed | New `threeFrames` (`diagrams/u4Scenes.tsx`): add all three parts, then the rest of a straight angle; or add the two parts you know, then take them from the whole. "Three parts" plays them through `hold` / `planVisual`. |
| C1-23 | Verified (no change needed) | Unit 2 Check Q3: the tool top moved 0 px while dragging after a wrong answer; the feedback stays on screen. |
| E1-03 | Fixed | `aN(m)` ("an" for 8, 11, 18, 80–89) in every "a m° angle" template: prompts, captions, speech, wrap-ups, Tests. Brute force: 0 a/an slips. |
| E1-04 | Fixed | "The 110 on the other numbers is not the angle." / "160. Those numbers start at the other end, so 160 is not the angle." |
| E1-05 | Fixed | Home title "Angles are turns" (`MG8_AnglesAndProtractorLab.tsx:102`). |
| E1-07 | Fixed | "your ray" → "the black ray" (Unit 2 Check Q4, Unit 3 Check Q2). |
| E1-12 | Fixed | "The rays of Angle A get 3 times as long. Now Angle A is ☐°." |
| E1-13 | Fixed | Hints start with a capital ("A quarter turn is 90°. Add 55 more."). |
| E1-14 | Fixed | q = 1: "A quarter turn is 90°." (Practice and Test Q1/Q2). |
| E1-15 | Fixed | "Angle A is 60°. Angle B is 105°. How many more degrees is the bigger angle? (Type 0 if they are the same.)" (Practice and Test). `rayLengthPair` no longer makes a pair whose difference equals the smaller angle (it was printed: 80 − 40 = 40). |
| E1-16 | Fixed | "Which is true about this angle?" |
| E1-17 | Fixed | "The black ray is not on a 0." (Watch, Compare ways story, Test Q8); Watch tab "Black ray not on 0 (two ways)". The Practice tab stays "Compare ways". |
| E1-18 | Fixed | "Think of an angle with its black ray on the left. Is the 0 on that ray blue?" |
| E1-19 | Fixed | Reasons are "It …" sentences and true/false fits the way. Unit 2 Way 2's false reason is "It turns the protractor."; Unit 4 Count up: "It jumps to a ten first, so the numbers are easy." / "It adds two jumps."; Subtract: "It is one subtraction." / "It is one equation." |
| E1-20 | Fixed | "That is the reading on the other numbers. Compare with 90." |
| E1-21 | Fixed | No ° box for "not the angle" numbers (Unit 2 Place it yourself step 2, Unit 2 Test Q10, Unit 3 pick-a-dot). |
| E1-23 | Fixed | "Draw a 100° angle. First put the protractor on. Then turn the violet ray by its big dot. Then tap Check." (Practice, Check, Test). |
| E1-24 | Fixed | "Yes! Angle B is a square corner." |
| E1-25 | Fixed | "Watch: turn the violet ray until it makes a square corner." / "…a straight line." |
| E1-26 | Fixed | "An angle is 47°. How many more degrees would make a straight angle? ☐°" (Practice words pool, Test Q9, Module Q15). |
| E1-27 | Fixed | "Dot A makes a 130° angle." |
| E1-29 | Fixed | The fan is now "A spinner arrow turns …". |
| E1-30 | Fixed | "This is a right angle. One part is 28°. The other part is n. …"; Compare ways "… The other part is n. Find n both ways."; Sam Check "… The other part is n. Sam says …". |
| E1-31 | Fixed | Look here lines that play Watch numbers say "In this example, …" (Units 1, 2, 3, 4). |
| E1-32 | Fixed | "25 + 40 = 65. Now the door is open 65°." |
| E1-33 | Fixed | "From 40 to 120, count by tens." |
| E1-34 | Fixed | "Look down at a shut door from above. It lies on the black ray." |
| E1-06 | Skipped | As decided. |

## Shared edits (both narrow / add-only)

1. `src/pages/math-levels/shared/tts/mathSpeech.ts` (the file was clean before my edit; the Lines fixer's letter-name rule is separate):
   - `FRACTION_NAMES` gains 90 ("ninetieth") and 360 ("three-hundred-sixtieth"). Only angle labs show /90 or /360.
   - "°" is said "degree" (not "degrees") after a bare "1" or before "angle(s)" / "turn(s)" / "line(s)": "1°" → "1 degree", "a 35° angle" → "a 35 degree angle", "the 180° line" → "the 180 degree line". In other labs only MM1's "1°C" changes (now "1 degree C"). Everything else still says "degrees" (temperatures and "125°." are unchanged).
2. `src/pages/math-levels/shared/components/KCheck.tsx`: an optional `pair` prop on `TypeCheck` (two typed numbers with fixed text between them, as `TypeStep.pair` already does), so a Check can ask "☐ + n = ☐" first. Checks without it are unchanged.

## Other files changed (this lab only)

`apKit.tsx` (zoom in `AngleScene`, `aN`/`AN`, `tagQ`/`distinctQ` re-export, `samSlip`, `STORY_THINGS`, `HoldHeight`), `diagrams/AngleNode.tsx`, `diagrams/ProtractorTool.tsx`, `diagrams/u1Scenes.tsx`, `diagrams/u2Scenes.tsx`, `diagrams/u3Scenes.tsx`, `diagrams/u4Scenes.tsx`, `lib/angleFacts.ts`, all four units and their Tests, `units/ModuleTest.tsx`, `MG8_AnglesAndProtractorLab.tsx`, `MG8_AnglesAndProtractorLab_styles.css`; `_planning/Grade-4/AnglesAndProtractorLab/vocabulary.md` and `plan.md`; the glossary entries "iPad protractor (move, turn, draw)" and "Compare ways" (`admin-glossary/glossaryData.ts`).

## Verification

- `npx tsc --noEmit -p tsconfig.app.json`: 0 errors in this lab (the only errors were in the Lines lab, another fixer's work in progress).
- eslint on the lab folder: 0 errors (warnings are the existing fast-refresh ones).
- `node scripts/check-tab-stars.mjs`: passes. `npx vite build`: passes. Test/unit import check: no Test imports its unit.
- `node scripts/english-check.cjs --grade 4`: 686 strings, 0 over 18 words; 22 flags, all false positives (passive "is split / is cut / is slanted", "N numbers" placeholders).
- Brute force (3000 draws per Practice kind, 2000 Test sittings per Test): 0 a/an slips, 0 "Right! … right angle", 0 old wordings ("Is X right?", "the trap", "Neither", "your ray", "has open"); 0 % of Practice draws print their own answer; 0.0 % of Test sittings print a typed answer ≥10 in another question (Units 1–4 and Module Test); Unit 2 Q1/Q2 same reading 0.00 %.
- Yes/No splits 48–54 % everywhere (Unit 2 Practice 52/48, Unit 3 benchmark 54, pick a dot 50/50, Unit 4 Find n 54, Test slots 48–52). Answer spreads: Unit 1 Test Q1/Q2 about 33 % per answer, Q7 23–26 %; Unit 3 Test Q7 2/3/4 about 33 % each, Q8 Yes 52 %; Sam slips 33/34/33 %.
- Color/reading lines: 10,500 checked, 0 wrong. Check replays: all 7 (Unit 2 Q1, Q2, Q4; Unit 3 Q2; Unit 4 Q2, Q3, Q4) stop before the next asked number.
- Watch stability: the top of everything below the Watch, sampled every 0.5 s for about 110 s, moved 0 px in Units 1–4 at 820×1180 and 1180×820.
- Protractor size: 609 px wide (about 4.15 px per degree) in Unit 2 Now you try, Read, Place it yourself, Unit 3 Draw it and Pick the dot, at both sizes; numbers don't overlap (screenshots `fix-u2-practice-read-1180`, `fix-u3-practice-draw-820`, `fix-u2-q3-820`). Watch stays 330 px.
- C1-14: Unit 2 Test Place it: the protractor kept its place after Previous and back (`fix-u2-test-placeit-back.png`).
- Headless Edge walks with the voice stub (Checks in Units 1, 2, 4 at 820×1180 with right and wrong answers; Practice wrong answers in Units 1–4): right/wrong lines and spoken text correct. Screenshots in `screenshots/round-1-fixes/`.
- Not walked in the browser: Unit 3 Check (needs drags; covered by brute force and the replay check) and Check walks at 1180×820.

## Noticed, not fixed

- Shared KCheck: every first-miss reason and two-button show-it line is spoken twice (second misses and praise once). Click path: any lab Check, miss once with read-aloud on.
- Shared speech: "Angle A" is said "Angle eigh" (the Lines fixer's letter rule) and "n" is said "en".
- Two-button wrong taps show the show-it text, not the `why` text (existing shared behavior).
- Shared fill-in miss line "One of the blanks isn't right yet — check both against the problem." has an em dash; number steps without a diagnose fall back to "Not yet. Look at the diagram and try again." (shared text).
- Landscape (1180×820): the one-column protractor sits left-aligned in its picture box (works, looks a little off-center).
