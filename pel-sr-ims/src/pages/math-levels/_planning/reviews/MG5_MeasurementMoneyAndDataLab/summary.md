# MG5 Measurement, Money & Data: summary (2026-12-04)

Third MG5 lab through the workflow: look → mockup (Mr. Lee's 12 decisions, `decisions-2026-12-04.md`) → build → 3 review rounds, all on 2026-12-04.
- Round 3 had no Blocker or Major. Its fixes were checked by the fixer only (no round 4).
- **Nothing committed.**
- **Not run in the live app (it needs a login) or on an iPad.**

## What was built (round 0, `round-0-build.md`)

**Shell:** early-learner number pad (grade 2), Watch first (key `MG5MMD:`), and Try one like it (never the same problem). A passed Check stays open, and an optional Practice type doesn't lock the retry. Module Test: 30 questions, 5 per unit, pass 28.

**Explore, every unit:** step-by-step moving pictures on the shared step player (`StepCarousel`). A pair of examples plus extra tabs; one plays at a time. Captions are spoken, and "Now you try" controls come after.

**Checks:** 24, asked one at a time (KCheck), most steps typed. Every Check step has a Look here that jumps to the Watch step that teaches it.

**Units:**
1. **Measure and Estimate Length (2.MD.1, 2.MD.3):** Line up at 0. Not at 0 ("7 − 2 = 5" on the picture). Guess, then measure. The bed with a measuring tape and meter sticks, drawn to scale.
2. **Two Units, and How Much Longer (2.MD.2, 2.MD.4):** Same pencil, two units. How much longer? Look at the units (1 foot is 12 inches, 1 meter is 100 centimeters).
3. **Length Stories and the Number Line (2.MD.5, 2.MD.6):** Put together, and Cut off (the cut part sits inside the whole bar with a red slash; jumps are tens, then ones). What was there first? Find the number on a 0–50–100 line.
4. **Telling Time to 5 Minutes (2.MD.7):** Count by 5s. Near the next hour. a.m. or p.m. 10 minutes later (60 minutes = 1 hour, 30 = half an hour).
5. **Money (2.MD.8):** Coins in real colors and sizes; press and hold to move them; a wrong total slides them into order; Test coins have no values. Bills and coins. $7 and 45¢ / $7.45. $1.25 = 125¢. Change by counting up. More coins, more money?
6. **Line Plots and Graphs (2.MD.9, 2.MD.10):** Make a line plot. Picture graph to bar graph. How many more? In all? Students make line plots and draw bars and picture rows by tapping ("Tap to place") in the Check, Practice and Test. Count by 2s is a Practice-only challenge.

## Decisions

From the mockup (`decisions-2026-12-04.md`, Mr. Lee):
1. One lab. The Unit 3 cut picture keeps the whole bar, with the cut part inside it and slashed in red.
2. "The short hand is the hour hand." After that, only "hour hand" / "minute hand".
3. Both money forms are taught: "$7 and 45¢" and $1.25, with hundreds / tens / ones.
4. Real coin colors and sizes, with a colored edge and a word in the matching color. Values are printed except on the Test.
5. "About 15 cm": things sit near a whole number.
6. Number-line jumps are tens, then ones, from the known number, with the same equation shown.
7. Ruler not at 0: count, subtract, slide to check. "7 − 2 = 5" is on screen.
8. Coins can be pressed and held to drag in the Check, Practice and Test. A wrong total slides them into order.
9. Both extra Watch tabs are kept in Units 4–5.
10. Bar graphs by 2s: Practice only.
11. Controls under the Watch are kept as "Now you try".
12. The 24 Check questions are built as listed.

During review:
- **Round 1, MMC1-07 (Mr. Lee):** tap-to-place, a new shared KCheck step, in Unit 6 Check, Practice and Test.
- **Round 1, MMC1-11 + MME1-11 (Mr. Lee):** the bed is in the Unit 1 Watch; Check Q4 keeps the door.
- **Round 3, MMC3-03 (Mr. Lee):** "Look at the units" asks only 1 foot / 1 meter. It varies the unit, the winner, and "longer" or "shorter"; no multi-foot conversion anywhere.
- **Round 3, MME3-05 (lead call):** the Check's tap-board reason colors the row name. Practice keeps red text.

Builder calls accepted in round 1: some Check numbers differ from the mockup table so a Check answer is never a Watch answer; Unit 4 Q1's 3rd step is "5 minutes later, it is 4:☐"; the door stays in Unit 1 Check Q4; StepFrameKit repeats MG5 Extending's helpers.

## Rounds

| Round | Curriculum | English | Fixed |
|---|---|---|---|
| 1 | 0 B · 10 M · 13 Mi · 4 P | 0 B · 11 M · 23 Mi · 5 P | All 21 Majors and all Minors. 1 Polish skipped (MMC1-23). Shared: tap to place, time/cent words, custom Test steps graded. |
| 2 | 0 B · 1 M · 8 Mi · 6 P | 0 B · 0 M · 18 Mi · 5 P | The Major (color-word rows), all 26 Minors, all curriculum Polish, 4 of 5 English Polish (MME2-03 needed no change). Shared: Test boards survive "Previous question"; "ay em" / "pee em". |
| 3 | 0 B · 0 M · 6 Mi · 5 P | 0 B · 0 M · 5 Mi · 4 P | All 11 Minors (MME3-03 partly: hint fixed, "Check it" answer is still the price in the story). 7 of 8 Polish. Not fixed: MMC3-11 (shared type menu). 2 extra trap cases fixed. Fixer-checked only. |

**Main changes from review:**
- **Traps work both ways.** Fewer coins can be more money. The smaller unit can win. Add and take-away stories are mixed.
- **No step shows the next step's answer** (clock readouts, coin running totals, fact lines).
- **Every Practice draw has a typed step.**
- **Money amounts include zeros** ($1.05, $2.50).
- **Color-word rows are drawn in their own color.**
- **Answers are spread out**, and a trap number is never the right answer.
- **Unit 4:** "Time facts" step 2 shows the step's own clock, and the hints say "Start at 20 minutes".
- **Shared voice:** "ay em" / "pee em", "1 cent", "blank o'clock", and "A pencil" said as the word "a".
- **Phones:** the tap boards fit the screen.
- **Vocabulary:** `vocabulary.md` kept current (r1–r3).

**Verification (last pass, `round-3-fixes.md`):** tsc, eslint (0 errors) and vite build pass; grade-2 English script 0 sentences over the limit; brute force 10,000 draws per changed Practice kind and 3,000 Unit Test sittings; headless Edge "Draw a graph" at 375 and 820 and Unit 4 "Time facts" step 2.

**Screenshots:** all 96 review screenshots were deleted at wrap-up (Mr. Lee deletes review screenshots before commits).

## Shared changes made by this lab

| Shared file | What | Who else is affected |
|---|---|---|
| `shared/anim/StepFrameKit.tsx` (new) | `Scene`, `StillFrame`, `ShowPlay`, `showMs`, `checkPic`, `planVisual`, `wordFirst`, `ofIds`, `idStarts` | This lab (MG5 Extending's `Moves.tsx` could move to it). |
| `shared/components/KCheck.tsx`: tap to place | `BuildCheck`, `TapBuildInput`, `TapBoard`, `tapBoardGrade`. 44 px cells on iPad. Reasons never say how many. Round 3: colored row name in the Check reason, phone fit (≤60% shrink, then scroll inside), labels clear of the ring. | Only this lab. |
| `shared/engine/types.ts`, `StepProblem.tsx`, `UnitTest.tsx` | `CustomStep.grade` / `inputText`; `render`'s 4th argument `prev` (restores a board on "Previous question"). | Additive. MG2 Unit 7 "Pick a way" checked: no change. |
| `shared/tts/mathSpeech.ts` | "ay em" / "pee em" (a final period stays a pause), "1 cent", "blank o'clock". Round 3: "A " before a colored or bold word is the word "a". | All read-aloud labs. The round-3 change is newly heard in MG3, MG4, MG5, MG7, MG8, MG10, MK3, MK4, MM1 (list in `round-3-fixes.md`). Letter labels ("Shape A.", "point A", "A or B?") still say "ay". |

## What Mr. Lee must check on an iPad

- **Safari voice:** "ay em" / "pee em"; "6 45", "4 oh 5", "blank o'clock"; "1 cent"; "A pencil on an inch ruler." (the word "a"); MG4 "Shape A." (still "ay").
- **Touch:** Unit 5 coin press-and-hold drag (Check, Practice, Test); Unit 6 tap boards (44 px boxes, take an X away, no double taps; Test "Previous question" brings the board back); number pad beside its boxes.
- **Watch first:** how long a new student waits before the Unit 2 and Unit 4 Checks open (about 30 s in the test page).
- **Unit 4 "Time facts", 1 hour:** Show me counts 12 fives (about 20 s at Slow). OK?
- **Phone, only if students use phones:** "Draw a graph" at 375 px (26 px boxes, scroll inside).

## Still open

1. **Shared type menu (`Segmented`, all labs).** When the menu wraps, the white "selected" pill covers 2–4 rows. Where: Unit 6 → Practice, at 820 and 375. Code: `shared/engine/controls.tsx:124-140`. Fix idea: use `offsetTop` / `offsetHeight`, or color the selected button itself (MMC3-11).
2. **Practice tap-board reasons print the color name in red** (engine feedback is text only; MME3-05, accepted).
3. **"Check it" (Unit 5 Practice "Count up for change", step 2):** the answer is the price, already in the story. The hint now points at the take-away (MME3-03).
4. **Unit 3 Practice jump steps:** in about 1.5% of draws, the middle "Jump back 2 tens. You land on ☐." equals the given shorter length (final answer differs).
5. **Not checked:** live app (login), Firestore progress, dark mode, real students.

## Rule proposals (all rounds; NOT added; for Mr. Lee to decide)

Each tagged with its source and a proposed grade scope.

**Builder (`math-lab-builder.md`), from the curriculum reports:**
1. **Traps break both ways.** When a unit teaches that a surface cue can mislead, also include cases where the cue happens to be right (about 40–60% each), so the opposite shortcut fails too. — MG5 Measurement r1 (MMC1-01/-02/-03); all grades.
2. **A Check `then` step without its own picture inherits the done picture**; if that picture shows a readout or total the later step answers, give the later step its own picture. — r1 (MMC1-04); all labs using KCheck `then`.
3. **Running totals and readouts are answers**: draw them only for steps already done. — r1 (MMC1-04/-05); all grades (overlaps PV rule 6).
4. **An estimate is not a count**: the estimate picture doesn't show the exact answer; estimate ≠ measurement in most draws. — r1 (MMC1-06); grades 2–5.
5. **Every draw of every bucket has a typed step.** — r1 (MMC1-09); all grades.
6. **Money with zeros** ($1.05, $2.50) in about a third of conversion draws, with the dropped-zero distractor. — r1 (MMC1-10); grades 2–4.
7. **Scales stay even**: chunk-by-5 gaps for counters and picture rows only, never axes, rulers or number lines. — r1; all grades.
8. **Color-named categories wear their own color** (label, bar, row, stepper, Now you try). — r2 (MMC2-01, the r2 Major); all grades.
9. **A custom Test step keeps its work on "Previous question".** — r2 (MMC2-04); labs with custom Test steps.
10. **A narrowing fix is re-checked for spread**: no typed answer above ~40%, every Test case still in Practice. — r2 (MMC2-08); all grades.
11. **A follow-up step never repeats the step before it** and isn't the same constant every time. — r2 (MMC2-09/-10/-12); all grades.
12. **The trap number is never the answer**: redraw when the misconception's number equals the answer. — r2 (MMC2-11) + r3 (MMC3-08); all grades.
13. **A JSX text node ending in "A " is the article**: test speech rules on `A {name}` / `A <span>`. — r3 (MMC3-01); all labs.
14. **A step's stuck picture and Show me use that step's own numbers.** — r3 (MMC3-02); all grades.
15. **A new typed skill added by a fix gets a Show me picture and a Watch step**, or the user is asked whether it's in scope. — r3 (MMC3-03); all grades.
16. **A no-repeat check compares text and picture data**; a JSX prompt must not compare as empty. — r3 (`noRepeat`); all labs.
17. **The article fits the noun**: a/an helper; brute force flags "a [aeiou]". — r3 (MMC3-04); all grades.

**English guidelines (`.claude/reference/english-for-math/`), from the English reports:**
18. traps §8: the voice says a.m. / p.m. as "ay em" / "pee em". — r1 (MME1-01; done in code); all grades.
19. checklist §3: unit and money plurals need a singular case ("1 inches", "1 coins", "1¢" spoken "cents"). — r1 (MME1-02/-03); grades 1–3.
20. checklist §3: a Look-here line reused across steps must fit each step. — r1 (MME1-06); all grades.
21. grade-2.md: abbreviations *in, cm, ft, m* are taught once or written as the word. — r1 (MME1-10); grade 2.
22. traps §8: an abbreviation with a final dot keeps the sentence's period as a pause. — r2 (MME2-01); all grades.
23. checklist §3 Giveaways: an explain line above the next step must not hold that step's answer. — r2 (MME2-07); all grades (overlaps PV rule 15).
24. checklist §2: a Practice title asks the same thing as the story. — r2 (MME2-08); all grades.
25. traps §1: say "Start at 15 minutes", not "Start at 15" (clock-number trap). — r3 (MME3-02); grades 1–3.
26. checklist §5: a row's color word is in its own color or plain ink, never wrong-answer red. — r3 (MME3-05); K–5.
27. checklist §3 Giveaways: a "check it" step whose answer is in the story gets no hint naming that part of the story. — r3 (MME3-03); all grades.

**Strongest:** 12 (2 rounds), 3 + 23 (overlap PV), 8 + 26 (color words), 11 + 14 (follow-up steps). Picture page for the proposals not made yet.
