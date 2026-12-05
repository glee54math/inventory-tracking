# Vocabulary — MG6 Area & Perimeter

- **Level:** MG6 · **Lab:** Area & Perimeter (`AreaAndPerimeterLab`) · **Grade:** 3 · **Standards:** 3.MD.5, 3.MD.6 (Unit 1), 3.MD.7a–b (Unit 2), 3.MD.7c (Unit 3), 3.MD.7d (Unit 4), 3.MD.8 (Unit 5)
- **Written:** 2026-12-05 (round-0 build, from the approved mockup and decisions-2026-12-05.md). Unit order: 1 Cover a Shape with Squares → 2 Area = Rows × Squares in a Row → 3 Split a Rectangle to Find Area → 4 Area of Shapes Made of Rectangles → 5 Perimeter: the Distance Around.
- **Assumes known from earlier labs:** `LAB_NEEDS` = MG5 Even/Odd & Arrays + MG5 Measurement, Money & Data (`_planning/Grade-2/…/vocabulary.md`): row (goes across), rows of ("3 rows of 4"), array, in all / total, skip count by 2s / 5s, square / squares, top row / bottom row, side / sides; ruler, centimeter(s), inch(es), foot / feet, meter(s), unit (inches, feet, centimeters, meters are units), how much longer, the whole / the part. Also from MG2/MG1: add, take away, count on, number sentence, ☐ (spoken "blank"), double.
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.
- **Round 1 fixes (2026-12-05):** rows marked *(r1)* changed in round 1 (`_planning/reviews/MG6_AreaAndPerimeterLab/round-1-fixes.md`).

Paths below are relative to `src/pages/math-levels/MG6/AreaAndPerimeterLab/` (`scenes1.tsx` … `scenes5.tsx` = `diagrams/`; unit files in `units/`).

## Unit 1: Cover a Shape with Squares

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| unit square / 1 unit long | Watch "Cover it with squares": "This is a unit square. Each side is 1 unit long." `scenes1.tsx:35` | all | Blue word |
| cover it / covers | Watch first caption "How much space is inside? Let's cover it with squares."; key idea `UnderstandingAreaAsTiling.tsx` | all | |
| area | Watch "The area is 15 square units." `scenes1.tsx:74`; key idea "Area tells how many unit squares cover a shape." *(r1, E1-31)* | all | Violet word in Explore / Check / Practice; plain in Tests |
| square units | Watch `scenes1.tsx:29`, `:74`; every area answer has the suffix "square units" | all | Decision 12: always in words |
| No gaps. No overlaps. / gap / overlap | Watch "No gaps, no overlaps" `scenes1.tsx:69`; the gap square waits beside, the overlapping square slides back (`gapsFrames`, `:87`) | all | |
| ~~laid right~~ → Do the squares cover it with no gaps and no overlaps? | Check 2; Practice "No gaps"; Test *(r1, E1-27)* | Check, Practice, Test | Yes / No. "Laid" is gone from student text |
| count one row / add the rows | Watch rows slide in with running totals; key idea "Count one row. Then add the rows, one at a time." | all | Thicker line after every 5th square (decision 6) |
| the edge / the middle squares | Check 3 "Mia counted only the pink squares on the edge. Should she count the middle squares too?" *(r1, E1-10)*; Practice "The middle counts"; hint frame "The middle squares are inside too. They count." | Check, Practice, Test | The edge-only count is the named mistake. "Edge" is first said in Check 3 (no Watch says it); the pink squares show it |
| one more row | Practice "Add the rows" words-first step 2: "Lay one more row of N." with its own picture (the new row in violet) *(r1, C1-04)* | Practice | |
| Same area, new shape / looks different | Watch tab "Same area, new shape" (`sameAreaFrames`) | Explore, Check 4, Practice "Which has more?", Test | "The same" is a third button |
| Picture the lines / marks | Watch tab "Picture the lines" (`partialFrames`); Practice "Only marks"; Test "Only a few marks are drawn." | all | |

## Unit 2: Area = Rows × Squares in a Row

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| top side / the side | Watch "The top side is 7. So 7 squares fit in each row." `scenes2.tsx:78`; hint frames "Look at the top side." / "Look at the side." `:114` | all | Top orange, side blue |
| squares in a row | Unit title; Check 1 "How many squares fit in one row?" | all | |
| × / "We write 3 × 7." / times (spoken) | Watch "3 rows of 7. We write 3 × 7." `scenes2.tsx:98`, spoken "3 times 7" `:100` | Units 2–5 | NEW: Even/Odd & Arrays avoided ×. Rows first (decision 1) |
| a missing side / Add rows until you reach … | Watch "Find a missing side": "Add rows until you reach 24: 4, 8, 12, 16, 20, 24." `scenes2.tsx:224` *(r2, E2-42)* | Check 2, Practice, Test | No ÷ (decision 1) |
| number sentence that matches | Check 2 pick "3 × 5 = 15 / 15 + 5 = 20 / 3 + 5 = 8"; Practice "Which number sentence matches?" | Check, Practice | |
| square feet / square meters / square centimeters | Watch tab "A rug: square feet" ("Each square is 1 square foot."); Check 4 "How much floor does the rug cover? Pick the right words." 16 feet / 16 square feet *(r1)* | Units 2, 5, Tests | Never "sq ft" (decision 12). The unit word is held back until the pick (r1, M2) |
| long / wide | Watch tab "A rug" adds a frame: "The top is 6 feet long. The side is 4 feet wide." *(r1, E1-03; r2 wording, E2-39/E2-42)* | Units 2, 5 stories, Tests | Lead call M10: "long" is the side across (the top) and is never shorter than "wide" (the side going down). Unit 4 says "the pink part's top", never "wide" |
| How much space does it cover? / How long is the other side? / Pick the right words. | Practice "Square units" story *(r1, C1-08/E1-08)*; Unit 5 *(r1, E1-06)* | Units 2, 5, Tests | Replaces "How do we say…?" |
| add the sides (the trap) | Check 3 "Add the sides: 4 + 7" leaves gaps (`addSidesTrapFrames`) | Check, Practice diagnose, Test | Named wrong way |

## Unit 3: Split a Rectangle to Find Area

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| break apart / cut / cut after 5 | Watch "Adding 7s is hard. Break the 7 apart." then "7 is 5 and 2. Cut after 5." `scenes3.tsx:73`, `:104` | Units 3–4 | Decision 3: never "distributive" |
| part / green part / pink part | Watch: parts fill green then pink with running totals | Units 3–4 | Green / pink words match the picture (not in Tests) |
| Both parts keep all the rows. | Watch `scenes3.tsx:112`, rings on both sides; key idea | Unit 3 all | The named mistake: a short pink part (Leo's cut) |
| Add the parts. / Every square is still there. | Watch `scenes3.tsx:143`, `:149` (was "No squares were lost.", passive, *r1 E1-21*) | Units 3–4 | |
| Where do you cut? Make the adding easy. / rows of 5 / That works. | Practice "Choose the cut" *(r1, C1-14)*: tap a dashed line. *(r2, C2-08)*: every cut is right; a cut that is not after 5 adds "That works. Rows of 5 are easy to add, too." *(r3, E3-45)*: now "That works. Next time, try rows of 5. They are easy to add." | Practice | Builds on "A cut after 5 makes adding easy" (key idea) and "The cut does not change it" (Check 3) |
| What is the area of the green part? / How many rows does the pink part have? | All of Units 3–4 *(r1, E1-18, E1-19)* | Units 3–4, Tests | Same words in Practice and Test |
| Here is one rectangle … We cut it two ways. | Practice "Two cuts" story, Watch caption *(r1, E1-22)* | Practice | |
| Another cut / The parts always add up to the whole. | Watch right "Another cut" (6 × 7 cut after 3); Check 3 two cuts `scenes3.tsx:199` | Check, Practice "Two cuts", Test | |
| Two rectangles joined | Watch tab (Unit 4's L scene) | Explore | Bridge to Unit 4 |

## Unit 4: Area of Shapes Made of Rectangles

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| not a rectangle / cut it into 2 rectangles | Watch "This shape is not a rectangle. Find its area." → "Cut it into 2 rectangles." (`lFrames`) | all | |
| its own side / own sides | Watch "How many rows does pink have? Look at its own side: 2." *(r1)*; hint "Look at the pink part's own side." | all | Reusing the tall side is the named mistake |
| cut down / cut across | Now you try; Practice "Cut and add" picture draws: the student taps a cut, either is right, then the other cut plays *(r1, C1-18)* | Practice | Across: "Green: 5 − 2 = 3 rows. Pink: 4 + 3 = 7 in each row." *(r2, C2-09)*: the replay of the other cut names the parts by place: "The other way: cut down." / "the left part", "the right part", "the top part", "the bottom part" |
| a side with no number / the whole bottom / How long is the pink part's top? | Watch right "A side with no number": "The pink part's top has no number. The whole bottom is 8." `scenes4.tsx:119`, the green top slides down; "The pink part's top is 3." *(r1, M10)* | all | 8 − 5 = 3. The found top is orange like every top (r1, M14) |
| a corner is missing / fill in the missing corner / take it away / the corner is not part of the shape | Watch tab "A corner is missing" (was "Take away the corner") `scenes4.tsx` (red slash, the take-away rule); Check 4 "This shape is 4 rows of 6 with a corner missing. We fill in the corner. Do we add the corner or take it away?" *(r1, E1-04)* | Explore, Check 4, Practice, Test | Red word "away". "by" and "cut off" are gone; "cut" only means split into parts |
| stairs / each step is its own rectangle / the part on the right | Watch tab "Stairs"; Practice "Stairs" and a Unit 4 / Module Test item *(r1, C1-19)* | Explore, Practice, Test | 3rd part teal; called "the part on the right" (a place) |

## Unit 5: Perimeter: the Distance Around

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| perimeter / the distance around / walk around | Watch "Walk around": a dot walks, each side lights orange with a running total `scenes5.tsx:65`, `:74`; key idea | Unit 5, Module Test | Orange word; perimeter only in Unit 5 (decision 2) |
| The other side is the same. / The bottom is the same as the top. | Watch walk captions `scenes5.tsx` (`walkFrames`) | Unit 5 | |
| halfway around / a faster way / double it | Watch "A faster way: 5 + 3 = 8. That is halfway around." `scenes5.tsx:85`, "8 + 8 = 16" | Unit 5 | Decision 13: no formula |
| Area or perimeter? / covers the inside / goes around / a length | Watch right "Area or perimeter?" (`areaPerimFrames`): "Area covers the inside … Perimeter goes around …" | Check 1–2, Practice, Test | Hints "Going around is a length." / "Covering counts squares." *(r1, E1-32)* |
| How much space does the rug cover? / How long is the tape? / Pick the right words. | Check 1–2, Practice "Area or perimeter?", Test *(r1, E1-05, E1-06)* | Unit 5, Tests | Replaces "How many square meters of rug?" / "How do we say the fence?" |
| Take 14 away from 20. | Check 3 why, Practice diagnose *(r1, E1-24)* | Unit 5 | Replaces "What is left of 20?"; "left" now only names a place |
| fence, tape, ribbon, string (around); grass, rug, paint, stickers (cover) | Check 1–2; Practice "Area or perimeter?" stories | Practice, Test | |
| Add the sides you know. / the missing side | Watch tab "Find a missing side" (`missingPerimFrames`) | Check 3, Practice, Test | 20 − 14 = 6 |
| Half of 20 is ☐. (a rectangle's missing side) | Practice "A rectangle's missing side" (`rectHalfFrames`): "The top and one side are halfway around." | Practice, Test | Halving by "what number plus itself" |
| Same fence, different space / The same perimeter, but not the same area. | Watch tab (5 × 1, 4 × 2, 3 × 3; then 6 × 2 and 4 × 3) (`compareRectFrames`) | Check 4, Practice, Test | "Which has more area, or are they the same?" *(r1, E1-11)* |
| the side with the question mark | Test and Unit 2 / 5 prompts *(r1, E1-02)* | Tests, Practice | Never a bare "?" in text (it is spoken "what number") |

## Shell / all units

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| Watch / Now you try / Check for Understanding / Try one like it | Shell and Explore (same as MG5 labs) | all | Read-aloud on; no on-screen number pad (decision 4) |

## Words this lab avoids on purpose

| Avoided | Used instead | Why |
|---|---|---|
| distributive (property) | Split a rectangle / break apart / parts | Decision 3 |
| sq ft, sq m, cm, m, ft | square feet, square meters, centimeters, meters, feet | Decision 12 |
| ÷, divide, factor | Add rows until you reach …; half of … | Decision 1 (no ÷ sign) |
| length × width, P = 2 × (l + w) | rows of …; top + side, then double it | Decision 13 |
| tiling / tile | cover it with squares | Grade-3 words |
| decompose / composite / rectilinear | cut into rectangles; shapes made of rectangles | Grade-3 words |
| 4 by 6, cut off *(r1, E1-04)* | 4 rows of 6, a corner is missing | "by" was never taught; "cut" keeps one meaning (split into parts) |
| 2 times (occasions) *(r1, E1-16)* | twice; "Two squares cover the same space." | "times" means × in this lab |
| How do we say …? *(r1, E1-06)* | How long is …? / How much space does … cover? Pick the right words. | Not English as asked |

## Findings

- **New in this lab:** × ("We write 3 × 7.") — MG5 Even/Odd & Arrays avoided multiply / times / ×. MG6 Multiplication Foundations (if built first) may teach it too; check the board order.
- "whole" (the whole area / the whole bottom) is flagged by the English check as a homophone (hole); it is always said over a picture.
- *(r1)* Unit 5 says perimeter is "the distance around"; Practice and Test questions ask "How long is the fence?" (a length), so "distance" is only the title word.
