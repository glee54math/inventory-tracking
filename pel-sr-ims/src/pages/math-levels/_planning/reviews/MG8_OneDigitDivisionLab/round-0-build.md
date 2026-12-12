# MG8 Dividing Bigger Numbers (was One-Digit Division): round 0 build report (2026-12-11)

Built by the math-lab-builder from mockup v2 + Mr. Lee's answers (`mockup-v2/answers.json`: 16A 15A 1A 3A 4B 5C 6A 7A 8A 9A 10A 11A 12A 13A 14A + notes u1, u2, u3). Plan: `_planning/Grade-4/OneDigitDivisionLab/plan.md`, `vocabulary.md`.

Verification: tsc (app) pass, eslint (react-refresh warnings only), vite build pass, grade-4 english check clean on new files, brute-force 0 failures (n <= 9999, 3000 draws per kind), browser 820x1180 no console errors (one 404, favicon). Screenshots: `screenshots/round-0/`.

## Units
1. Left Over: Watch 14 stickers into 4 bags; 47 ÷ 6 number line. CFU: 17 apples into 5 bags (each 3, left 2, "What do we call the 2 left over?" the remainder, 5 × 3 + 2 = 17); 29 ÷ 4 lines R form (7 R 1); Mia 30 ÷ 4 = 6 with 6 left over → No → 6 − 4 = 2 → 7; 45 ÷ 5 lines in words (9, 0 left over). Buckets lines, story, tooMany, findStart. Check-with-× line fades after 3 clean.
2. Share Tens and Ones: Watch 7 ÷ 3 → 7 tens ÷ 3; 72 ÷ 3 on plates; Check with × tab. CFU: 85 ÷ 2 R form; 92 ÷ 4 words; Sam 97 ÷ 4 = 24 R 1 Yes → 4 × 24 = 96 → 96 + 1 = 97; Sam 75 ÷ 5 = 11 No → 1 ten with 2 tens left → 25 ones → 15. Buckets noBreak, breakTen, leftOver, claim.
3. Share Bigger Numbers: "Are there enough hundreds?" Yes/No starts each lines item. Watch 156 ÷ 4 beside 412 ÷ 4 (place mat). CFU: 693 ÷ 3 Yes; 287 ÷ 3 No, R form; 618 ÷ 3 Yes, words, 0 in answer; Ben 832 ÷ 4 = 28 No → 0 tens → 208. Buckets threeDigit, smallFirst, zeroIn, claim.
4. Groups You Know (box): Watch 156 ÷ 4. CFU: 128 ÷ 4; 174 ÷ 6; Lee 136 ÷ 4 picks 30 → fits Yes → 16 → 34; 159 ÷ 7 with R 5. Any fitting pick accepted; below the biggest ten → not clean + "That works. Next time, try the biggest ten that fits." Buckets box, boxLeft, compare (Compare ways, required).
5. The Short Way (bracket): tabs 156 ÷ 4; 412 ÷ 4; 2,345 ÷ 5. CFU: 84 ÷ 3 names beside; 745 ÷ 5 names beside; Zoe 624 ÷ 6 = 14 No → 0 → 104; 2,347 ÷ 4 bracket only (586 R 3). Stage A buckets aThree, aSmallFirst, aZero, aLeft; Stage B bFour, bLeft (locked until Stage A done); a Stage B miss brings the name back.

Unit Tests: 10 Q, pass 9, plain (no colors/pictures/hints/Key Idea), claims right half the time with follow-ups. Module Test: 12 Q, pass 11, shared moduleStars.

## Files
Shell `MG8/MG8_OneDigitDivisionLab.tsx` + `_styles.css` (rewritten). `MG8/OneDigitDivisionLab/`: ddLogic.ts, ddKit.tsx, ddTest.tsx, diagrams/ddScenes.tsx, units/{LeftOver,ShareTensOnes,ShareBigger,GroupsYouKnow,ShortWay}(+Test).tsx, ModuleTest.tsx, index.ts (Divide.tsx kept on disk, unlisted). Shared opt-in: `engine/types.ts` BoardCell.blankSay; `engine/StepProblem.tsx` + `components/StepLines.tsx` blank left-over box message, no try; `tts/mathSpeech.ts` "R" before a digit/☐ read "remainder". Docs: VISUAL_COMPONENT_TODO.txt, MATH_TSX_STYLE_GUIDE.txt. Imports from MG7 mbKit (checkPic, planVisual, hold, tagQ, distinctQ, claimRight, ComparePick, Way). Not touched: DivisionLadder/ManualDivisionLadder.

## Decisions beyond the plan
- Bracket: one box per digit; each cycle top/multiply/subtract stage; an R stage always last, even R 0.
- A box pick larger than a ten-multiple but still fitting counts clean.
- R-form Combine line: "n ÷ d = ☐ R ☐".
- Box answers use the shared two-box answer step.
- Unit 4 Check: Look here / Show me inside the box picks.
- Pictures that break a place cross out that place's count.

## Loose ends
Some empty space in bags / 7 ÷ 3 pictures; wide bracket spacing in Stage B; "Turn on sound" banner covers parts of some screenshots.
