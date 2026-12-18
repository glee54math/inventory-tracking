# Shared fixes log

Fixes made once in shared code, so every lab already has them. They are **not rules** (Mr. Lee
2026-12-05): a builder doesn't need to remember them. A reviewer who sees one of these problems
again should look at the file listed, since something has bypassed or broken the shared fix.
Newest first.

## 2026-12-17 (MG8 Angles & Protractor, MG8 Lines, Angles & Shapes reviews; every read-aloud lab)
| Change | Where it lives | From |
|---|---|---|
| "1°" is spoken "1 degree", "a 35° angle" "a 35-degree angle", plus "ninetieth" and "three-hundred-sixtieth". MM1 "1°C" now reads "1 degree C". | `shared/tts/mathSpeech.ts` | Angles E1-02, `MG8_AnglesAndProtractorLab/round-1-fixes.md` |
| A capital "A" before one capital letter and then a space, punctuation or the end ("A B", "A C.") is the letter "eigh". 217 real strings checked; no spoken line in another lab changes. | `shared/tts/mathSpeech.ts` `isLetterA` | Lines E2-26, `MG8_LinesAnglesAndShapeClassificationLab/round-3-fixes.md` |
| `TypeStep.pair`: two boxes with text between them ("☐ R ☐") in a Check, opt-in. | `shared/components/KCheck.tsx` | Angles round 1 / MG8 Factors |

**Not changed yet (shared causes found in these reviews; each lab works around them):**
- `StepProblem.tsx` (~:337): the fill-in miss line uses an em dash. The fallback "Not yet. Look at the diagram and try again." uses "diagram", a word some labs never teach.
- Skip-then-miss: a Look here from another Watch example doesn't say "In this example" (Angles E2-40).
- `reading.ts:134`: a button with its own spoken text gets no pause after it, so text Yes/No buttons run together in other labs (Lines E2-25).
- The engine's answer chip can't show a button's display form. Show me states the answer 3 times ("… C. / C. / The answer is C.").
- PictureBox has a fixed 520 px max width; a `maxWidth` prop would help (Angles works around it with CSS).
- planVisual shows an empty dashed picture box on no-picture Practice draws until the first miss.
- A keep-the-work-in-view scroll belongs in StepProblem (Angles built a lab-only `useKeepWorkInView`).
- `BlockFramePlayer.tsx:226` warns about mixed `transitionDuration` styles on every replay (console only).
- "The answer is The other number…" capital after "is" (MG8 Factors C6-08).
- First-miss reasons are spoken twice in dev. Cause: React StrictMode, not the app.

## 2026-12-16 (Tab stars; every lab with a Practice tab bar)
| Change | Where it lives | From |
|---|---|---|
| The Practice bar is `PracticeTypePicker`: two small stars per kind beside each tab name (one per clean Mixed solve), "☆ done/total" on tabs with 4+ kinds, and a tap-the-stars pop-up naming each kind. 36 lab shells switched from a bare `Segmented` (MG10 keeps "All types"; MG7 Multiplying and MG8 Dividing keep hiding locked tabs). MK2 (Mixed only), MG11 Geometry and MM1 Ratio are unchanged. | new `shared/units/tabStars.tsx`, `shared/units/unitKinds.ts`; `Segmented` takes an `after` slot (`shared/engine/controls.tsx`); look in `lab-base.css` (`.tab-star`) | Mr. Lee 2026-12-16, `TabStars_2026-12-16/mockup` |
| A clean single-kind tab solve of a kind with an outline star returns `"tabReady"`: "Nice work! You're ready." + "Win this star in Mixed!" and a glowing **Go to Mixed ▶** (`onGoToMixed`, passed by every shell). | `hooks/useModuleProgress.ts` (`starOutcome`), `shared/engine/StepProblem.tsx` | same |
| Plain names for the 360 kinds on the 97 tabs that hold 2+ kinds (`bucketNames`, written by Claude, no review asked); MM1 Real-World Negatives' three tabs now list their kinds. | each unit's `problems`; `ProblemType.bucketNames` in `shared/engine/types.ts` | same |
| Teacher views: All Levels → Lab Progress (Whole class first, then One student) and the Lab map quick look (Viewing as a student, tap a lab). Dev demo with sample data: `/dev/tab-stars`. | `pages/admin-lab-progress/`, `pages/LevelFilesPage.tsx`, `pages/admin-tab-stars-demo/` | same |

Checked: tsc clean; `node scripts/check-tab-stars.mjs` passes (10 units with no kinds yet listed); headless Edge on `/dev/tab-stars`: MG8 Factors and Lines tabs + pop-ups at 1180×820 and 820×1180, the MG5 8-kind count tab, MK1's nudge after a real clean tab solve, the Lab Progress board (both views) and the quick look.

## 2026-12-15 (Scratch paper in the engine; opt-in, pilot MG8 Factors Units 2–3; no other lab changes)
| Change | Where it lives | From |
|---|---|---|
| The engine reads an opt-in `ScratchScope` (level, lab id, unit, part, key). With no scope (every lab but the pilot) nothing renders differently. | new `shared/components/scratch/scratchScope.ts` | Mr. Lee 2026-12-15, `ScratchPad_2026-12-15/integration.md` |
| Practice: `StepProblem` wraps its picture in `<PictureWithScratch>` (no picture → only the Scratch tab), `lookHereKey` = the Look here ring's key, a checkpoint on every graded try and on Show me. The pad's key is the shell's problem key, so it is kept between steps and cleared on New / Next problem. | `shared/engine/StepProblem.tsx` | same |
| Tests: `UnitTestView` gives each question its own pad (sitting + attempt + index); a question with no picture gets the no-picture mode in a `.test-scratch` box; a checkpoint when an answer is recorded. | `shared/engine/UnitTest.tsx` | same |
| The Check: `PictureBox` takes an optional `scratch`; `TypeCheck`, `PickCheck` and `BoardCheck` make one pad per question card (`useCheckScratch`), with checkpoints for the question and each follow-up step. A wrong try (and a right tap's replay) brings the Picture tab back. A scratch-on `PickCheck` with no picture yet shows its Scratch tab. | `shared/components/KCheck.tsx`, `shared/components/StepLines.tsx` | same |
| Flags (all optional): `Unit.scratch`, `ProblemType.scratch`, `Problem.scratch`, `TestQuestion.scratch` (`{ mentalMath: true }` = no pad; `{ scratch: true }` = on in a Module Test that only shows flagged questions), `ScratchKindFlag.kind`. | `shared/engine/types.ts`, `shared/units/types.ts`, `shared/components/scratch/scratchTypes.ts` | same |
| The component: one-column screens (≤ 1040 px) open the bottom sheet from the tab by default ("↩ Put back" moves it into the column, and the tab then opens it there); `fitPicture` (Check cards, Tests: the paper is as tall as the picture, at least 300 px); `rememberPlace` (Practice, Tests: a card or sheet stays where it was for the next problem); only one pad is out at a time; a recent pad comes back with its key ("← Previous question"). An open paper widens a picture box that hugs its picture (`.problem-visual:has(> .scr-col-open)`). | `shared/components/scratch/PictureWithScratch.tsx`, `useScratchSession.ts`, `scratch.css` | same |

Checked: tsc clean, eslint (0 errors), vite build; headless Edge at 6 sizes (MG8 Factors Units 2–3 Practice / Check / Test, and MG8 Dividing Bigger Numbers has no scratch tab). Screenshots: `ScratchPad_2026-12-15/screenshots-factors/`.

## 2026-12-12 (MG8 Dividing Bigger Numbers, round 4 review fixes; every lab with a board Check)
| Fix | Where it lives | From |
|---|---|---|
| A board Check (`BoardCheck`) moves the cursor to the next step's first box after a right step, as Practice does, so the iPad keyboard stays open (the rightmost box for an answer row typed ones first), and brings that line and its Check into view (`block: "nearest"`). | `shared/components/StepLines.tsx` (`BoardCheck`, the step-focus effect) | MG8 Dividing Bigger Numbers round 4 review, C4-04 |

Labs with a board Check today: MG7 Multiplying Bigger Numbers (checked in the browser: 23 × 3, the cursor moved to the next line 5 of 5 times), MG8 Multiplicative Comparison and Word Problems, MG8 Dividing Bigger Numbers (84 ÷ 3, 5 of 5). Nothing else changes; tsc clean, vite build clean.

## 2026-12-11 (MG7 Multiplying Bigger Numbers, round 3 fixes; additive, only boards change, today only this lab)
| Fix | Where it lives | From |
|---|---|---|
| A 1-digit board box takes 1 digit (`maxLength` 1; other boxes keep 5). | `shared/engine/StepProblem.tsx` (`CellBox`) | MultiplyByOneDigit round 3, C3-05 |
| An answer row typed ones first (`BoardCell.rightToLeft`): the cursor starts in the row's rightmost box (when a later step opens, and when the student taps a box of an empty row), and a typed digit moves it one box left. Every box stays tappable once a digit is in. Cells without the field are unchanged. | `shared/engine/types.ts` (`BoardCell.rightToLeft`), `shared/engine/StepProblem.tsx` (`CellBox`, `firstBoardInput`, the step-focus effect) | MultiplyByOneDigit round 3, C3-05 |
| An empty leading box (`blankOk`) is never marked green or red after a miss (a mark told the answer's size). It is still graded as 0. | `shared/engine/StepProblem.tsx` (board marks), `shared/components/StepLines.tsx` (`BoardCheck`) | MultiplyByOneDigit round 3, C3-06 |
| A written line's note is a block element (still a flex item, so it looks the same), so the voice ends the line's sentence before the note. | `shared/components/StepLines.tsx` (`LinesBoard`) | MultiplyByOneDigit round 3, E3-41 |
| Not done (open, for a later shared pass; filed at Stage 6): a place-tinted answer box looks almost the same focused and not focused (`input.answer.qa:focus` keeps the same border and shadow), so it is hard to see which box has the cursor. | `shared/styles/lab-base.css` (`input.answer.qa:focus`) | MultiplyByOneDigit round 3 fixes, "Noticed, not fixed" |

Before/after: no other lab uses `CellBox`, `Problem.board`, `CellsStep`, `BoardCheck` or `LinesBoard` (searched again; the MG7 Time "tap board" is a different widget), so nothing else can change; tsc clean, vite build clean.

## 2026-12-11 (MG7 Multiplying Bigger Numbers, round 2 fixes; additive, only boards that set the new fields change, today only this lab)
| Fix | Where it lives | From |
|---|---|---|
| A written line can have a neutral note while it is asked (and on Tests) and its own note once it is done (`WrittenLine.doneNote`), so a note never states a box's answer before the box is filled. Lines without `doneNote` are unchanged. | `shared/components/StepLines.tsx` (`WrittenLine.doneNote`, `LinesBoard`) | MultiplyByOneDigit round 2, M1 / C2-04 / E2-25 |
| A leading answer box may stay empty (`BoardCell.blankOk`): empty counts as 0, Check doesn't wait for it, a done box with 0 shows empty. Lets an answer row always have one more box than the top number's digits, so the box count never shows the answer's size. Cells without it grade exactly as before. | `shared/engine/types.ts` (`BoardCell.blankOk`), `shared/engine/StepProblem.tsx` (`check`, `cellsFilled`, board marks, `CellBox`), `shared/components/StepLines.tsx` (`BoardCheck`), `shared/engine/UnitTest.tsx` (`partFilled`) | MultiplyByOneDigit round 2, C2-08 |

Before/after: no other lab uses `Problem.board`, `CellsStep`, `BoardCheck` or `LinesBoard` (searched), so nothing else can change; tsc clean, vite build clean.

## 2026-12-11 (MG7 Multiplying Bigger Numbers, round 1 fixes; additive, only labs that use `Problem.board` / `BoardCheck` see it, today only this lab)
| Fix | Where it lives | From |
|---|---|---|
| Board slot: on a board problem (written-steps lines, a box, a stack) the Check button, hint, Look here, Show me and feedback move right under the line being filled, so they stay beside it while the iPad keyboard is up. A miss scrolls the card to the middle of the screen. | new `shared/components/boardSlot.tsx` (`BoardSlot`, `useBoardSlot`); `shared/components/StepLines.tsx` (`LinesBoard` puts the slot after the current line, `BoardCheck` portals its tools into it); `shared/engine/StepProblem.tsx` (the active cells step is portaled into the slot); `shared/styles/lab-base.css` (`.board-slot`, `.board-check-tools`, `.board-slot-steps`) | MultiplyByOneDigit round 1, M3 / C1-03 |

## 2026-12-11 (MG7 Multiplying Bigger Numbers build; all additive / opt-in, no other lab changes unless it uses them)
| Fix | Where it lives | From |
|---|---|---|
| Thousands place color: pink `#be185d` (tone "k"), next to ones / tens / hundreds. Carries stay violet. | `shared/anim/placeColors.ts` (`PINK`, `PINK_SOFT`, `TONE_K`), `shared/components/colorWords.tsx` (tone `k`, `QK`), `shared/styles/lab-base.css` (`.qk-text`, `--qk` set by the lab) | Mr. Lee mockup answer (thousands pink) |
| Place words know thousands (`thousandsW`, `pv(..., { thousands })`). `Digits` colors a 4-digit number only with `thousands` set, so MG5's plain 1000 stays plain. | `shared/components/placeWords.tsx` | MultiplyByOneDigit build (before/after check) |
| Typed boxes inside a drawn board: new step kind `CellsStep` (cells with `answer`, optional own `board`, `answerLabel`, `inputText`, `diagnose`) and `Problem.board`; Practice focuses the current line's boxes, reads `.board-now`, keeps Check grey until the step's boxes are filled; Tests show the board with every blank. `CellBox` (live / filled / revealed / empty, `data-cell`, no thousands comma). | `shared/engine/types.ts`, `shared/engine/StepProblem.tsx`, `shared/engine/UnitTest.tsx`, `shared/styles/lab-base.css` (`.has-board`, `.board-wrap`, `.board-cell`) | Mr. Lee mockup answers (written steps template) |
| Written steps on screen from the start, filled top to bottom (`LinesBoard`), and a Check built on the same board (`BoardCheck`: red / green boxes, hint + Look here on the 1st miss, Show me on the 2nd, skip-then-miss lock). | `shared/components/StepLines.tsx` (new), `shared/styles/lab-base.css` (`.wl-*`, `.board-check`) | Mr. Lee mockup answers (written steps template) |

Before/after: no existing lab imports the new pieces; tsc clean; MG5 Extending (plain 1000) and MG7 Multiplication Foundations rendered with no console errors and no visible change.

## 2026-12-09 (MG7 Division & Word Problems rounds 4–6; Stage 6, filed by the lead; all opt-in, no other lab changes unless it uses them)
| Fix | Where it lives | From |
|---|---|---|
| One-line equation step (`SentenceStep.layout: "equation"`): number boxes and sign pickers in one row; narrow boxes win over the 110 px answer box (`.lab-base input.answer.eq-build-num`, 3.4em); the step column has `min-width: 0` so the row fits the iPad with the unit rail at all 6 sizes. | `shared/engine/types.ts` (`layout`), `shared/engine/StepProblem.tsx`, `shared/styles/lab-base.css` (`.eq-build`, `.eq-build-num`) | Mr. Lee 2026-12-09 decision 5; Division C4-01 |
| Sign picker: a small 2 × 2 of sign buttons that folds to the picked sign; buttons 44 px with a 6 px gap; an empty picker is read "sign" (was a 22-word run of every sign's name). | `shared/components/SignPick.tsx`, `shared/styles/lab-base.css` (`.sign-pick`) | Division C4-13, E4-51 (English round 4 proposal 1) |
| The hint writes the first number and sign in for the student, locked (`SentenceStep.hintFill`, `withHintFill`), after a miss or "Show hint". | `shared/engine/types.ts`, `shared/engine/StepProblem.tsx:555, :911` | Mr. Lee 2026-12-09 decision 5 |
| A Check can ask for a whole equation in one go (`EquationCheck`: typed numbers, tapped signs). | `shared/components/KCheck.tsx` (`EquationCheck`) | Mr. Lee 2026-12-09 decision 5 |
| Fill-in sentence of terms (`SentenceStep.layout: "terms"`): each term stays on one line with narrow boxes; a line breaks only before +, − or = (never before the first =). | `shared/engine/StepProblem.tsx:1019`, `shared/styles/lab-base.css` | Division C4-06 |
| A sentence step can carry its written answer (`SentenceStep.answerLabel`), used by the green answer chip and the Test review's "Correct answer:" line (as `ratio` steps already could), so a filled-in sentence can read "1 group of 4" while the empty blank said "☐ groups". | `shared/engine/types.ts:397`, `shared/engine/StepProblem.tsx:71` | Division E6-64 |
| A problem with any one-line equation step keeps one layout from start to end (`.problem.has-eq-step`: one column in landscape, so nothing jumps after that step), and its picture is capped (`max-height: 34vh` on the shared `FitWidth` box, which now shrinks the stage to that height) so step 1's Check is on screen at 1133 × 744. | `shared/engine/StepProblem.tsx:570`, `shared/styles/lab-base.css:1616–1630`, `shared/anim/FitWidth.tsx` (opt-in via `max-height`) | Division C5-10, C6-03 |
| Voice: a capital "A" label is sent as "eigh" (the Windows voice said "Story I"); a lone lowercase letter is said as its letter name ("Call it ess", not "Call its"). | `shared/tts/mathSpeech.ts` (`LETTER_A`, `LETTER_NAMES`) | Mr. Lee 2026-12-09 decision 6 |

## 2026-12-07 (MG7 Time Stage 6 wrap-up, filed by the lead)
| Fix | Where it lives | From |
|---|---|---|
| The round read-aloud icon no longer sits over the first word of a hint line or the Show me "Here's how" title ("💡 49 + ☐…" showed as "🔊 + ☐…"). A lab rule like `.lab-base .hint { padding: … }` was beating the read-aloud block's left padding; a `.lab-base` copy of the rule now outranks it whatever order the CSS loads in. All read-aloud labs. | `shared/tts/tts.css` (`.lab-base [data-readaloud].tts-block`) | MG7 Time round 4 "Noticed" (`r4_u1_practice_until_miss1.png`); lead's fix |
| Not done (open, for a later shared pass): the engine's `questionKey` still keys Test questions by their text, so the same trip under another name is a "new" question. MG7 Time keys by the printed times in its own `units/testKit.ts` (`distinctTest`), which also checks that no time or "N minutes" answer, step or follow-up, is printed in another question. | `shared/engine/noRepeat.ts` (unchanged); `MG7/TimeMeasurementAndDataLab/units/testKit.ts` | MG7 Time C6-08, C7-02, C8-05 |
| Not done (open, on the 2026-12-07 rule page, card C1): a `StepCarousel` whose step list is as tall as its longest example. MG7 Time holds its Watch at the tallest height in the lab (`minHeight`), which leaves up to ~420 px blank under short tabs at 820 px. | `shared/anim/StepFramePlayer.tsx` (unchanged); `MG7/TimeMeasurementAndDataLab/units/MoreThanOneWay.tsx:216, :717` | MG7 Time C8-01, round-8-fixes "Noticed" |

## 2026-12-07 (MG7 Time round 6 fixes; additive options, no lab changes unless it opts in)
| Fix | Where it lives | From |
|---|---|---|
| A Practice step can stay hidden after it is answered: `hideDoneUntil: n` shows its done line as a "✓" only (no answer chip, no explain) until the problem reaches step n. Used for "do it two ways" problems, so way 1's total isn't on screen while way 2's total is asked. Steps without it are unchanged. | `shared/engine/types.ts` (`BaseStep.hideDoneUntil`), `shared/engine/StepProblem.tsx` (done line) | MG7 Time L6-01 (lead's call); `MG7_TimeMeasurementAndDataLab/round-6-fixes.md` |
| The same for a Check's follow-up column: `TypeStep.hideDoneUntil: n` keeps an answered step's card to its prompt and a "✓" (no chip, no praise) until follow-up step n is reached. | `shared/components/KCheck.tsx` (`TypeStep.hideDoneUntil`, `useFollowUps`) | MG7 Time L6-01 |
| `StepCarousel` can report when an example reaches its last step (`onExampleEnd(id)`: played to the end, or stepped there by Next / a bar), e.g. to open a box under a Watch pair only after both sides have played. Carousels without it are unchanged. | `shared/anim/StepFramePlayer.tsx` (`StepCarousel` prop) | MG7 Time L6-02 (lead's call) |

## 2026-12-07 (Mr. Lee's request, made with the MG7 Time round 4 fixes)
| Fix | Where it lives | From |
|---|---|---|
| The Explore "Try practice problems" button glows (the try-me glow) and gives a short buzz every 4 s once the Check is passed, until Practice is opened in that visit to the unit (by the button or the tab); a later visit to an already-passed unit glows again until Practice is opened. Reduced motion: a still glow, no buzz. All 38 lab shells that have the button (MK1–MK4, MG1–MG10, MG11 Mult/Div Fractions, MM1 ×3). Not on MG11 Geometry or MG11 Powers of Ten (no such button). | `shared/engine/TryPracticeButton.tsx`, `shared/engine/practiceNudge.ts` (`usePracticeNudge`), `shared/styles/lab-base.css` (`.try-practice.practice-nudge`, `labPracticeBuzz`); one line + the button in each shell's `UnitView` | Mr. Lee 2026-12-07; `MG7_TimeMeasurementAndDataLab/round-4-fixes.md`, screenshots `AllLabs_PracticeGlow_2026-12-07/` |

## 2026-12-06 (MG7 Stage 6 wrap-up, filed by the lead; shared pieces the four MG7 builds added)
| Fix | Where it lives | From |
|---|---|---|
| A Check / Practice picture plan can name a `hint` frame: the picture shown after a miss or a tapped hint, so a step whose ask frame hides everything still has something to work from. Optional; other labs unchanged. | `shared/anim/StepCheck.tsx` (`PicPlan.hint`) | MG7 Multiplication build; Division C1-01 |
| Fact Warm-up: a timed 10-fact drill at the top of Practice ("3, 2, 1, Go!", visible timer, no stars), × or ÷ (`op`), with Mr. Lee's Fact Warm-up Report on the All Levels page. Not a fix but shared: a second lab only passes `op` and a pool. | `shared/components/FactWarmup.tsx`, `shared/engine/factWarmup.ts` (`FACT_KNOWN_MS = 3000`), `pages/admin-fact-warmups/` | MG7 Multiplication decision 10 (Mr. Lee); Division ÷ |
| Not done, for the lead (no code change): a Show me that starts ON its action frame shows the action already done. All four MG7 labs fixed it in their own files (plans start one frame earlier); `StepFramePlayer.tsx` is unchanged. Also unchanged: `StepFramePlayer.tsx` prints a caption's text raw, so a caption typed "1/4" would show a slash (no lab does today); `CfuPointers.tsx` prints a Look-here `label` raw. Both are on the 2026-12-06 rule page as open items. | `shared/anim/StepFramePlayer.tsx`, `shared/components/CfuPointers.tsx` | Division C3-37, Quadrilaterals C2-05 |

## 2026-12-06 (MG7 Multiplication Foundations round 3; made while Mr. Lee was away)
| Fix | Where it lives | From |
|---|---|---|
| Two-part Test questions, part 1: it can't be sent on empty (Next is grayed out until every part-1 box has something in it; Return on an empty box does nothing and shows "Type an answer first." / "Pick an answer first."). A part-1 choice is final only on Next: a tap selects it (purple, `aria-pressed`), and the student can change it before pressing Next. Once the follow-up shows, part 1 stays locked (round 2). One-part questions are unchanged (a choice still submits on tap). Affects every Test with `followUp` (MG6 Area, Fractions, Round/Add/Subtract; MG7 labs). | `shared/engine/UnitTest.tsx` (`partFilled`, `emptyAt`); `StepProblem.tsx` `StepInput` new optional `pickOnly`; `shared/styles/lab-base.css` `.choice.picked` | MG7 Multiplication C3-03 (lead's call) |
| The wrong-choice line under a wrong pick (grades 2 up; early learners keep their own line) is now "Not that one. Look again." (was "Not that one. Reread each choice and test it against the picture.": an idiom, and odd with two buttons). | `shared/engine/StepProblem.tsx` `check()` | MG7 Multiplication E3-49 (lead's call) |
| Checked, not a bug (no code change): "a value typed in the first ~0.5 s after moving to a two-part Test question is cleared". Real-browser check (Edge, temporary harness) of every Unit Test and the Module Test in MG7 Division, MG7 Multiplication and MG6 Area: typing (or picking) at 0 ms after Next, on part 1 and right after the follow-up shows, kept every value after 1 s (90+ samples); each new question renders once and does not change in the next 1.2 s. The report came from a harness race: a one-part choice submits on tap, so the script's next "Next" check landed on the following (empty) two-part question, whose Next is grey by design. | `shared/engine/UnitTest.tsx` (unchanged) | MG7 Division round 3 "Noticed" note |

## 2026-12-06 (MG7 Multiplication Foundations round 2; made while Mr. Lee was away)
| Fix | Where it lives | From |
|---|---|---|
| Two-part Test questions: once the follow-up has been shown, part 1 is locked (shown answered, read-only). The in-question "← Back" is gone; "← Previous question" reopens an earlier two-part question on its follow-up. Part 2 stays editable until the Test is submitted. A follow-up can print part 1's answer ("7 × 4 = ☐" → "Is 28 even or odd?"), so going back let students copy it. Questions without a follow-up are unchanged. Affects every Test with `followUp` (MG6 Area, Fractions, Round/Add/Subtract; MG7 labs). | `shared/engine/UnitTest.tsx` (`seenF`) | MG7 Multiplication C2-01 (lead's call) |

## 2026-12-06 (MG7 Time, Measurement & Data round 1; MG7_COORDINATION.md)
| Fix | Where it lives | From |
|---|---|---|
| A stacked mixed number is spoken with "and": "2 and 3 fourths" (the voice said "2 3 fourths", which can be heard as 23 fourths or 2 × 3/4). The read-aloud text (`data-tts-say`) now matches the screen-reader label. All labs with mixed numbers (checked: MG6 Fractions "1 1/2", MG9 Fraction Line Plots "3 3/4 inches", MG10 Adding Fractions "2 3/8 + 1 1/4": all say "and"). | `shared/components/MathText.tsx` (`StackedNumber`) | MG7 Time E1-06 |

## 2026-12-06 (MG7 Time, Measurement & Data build; MG7_COORDINATION.md)
| Fix | Where it lives | From |
|---|---|---|
| MG5 Measurement's clock (hour and minute hands, 5s labels, `clockT`, `fivePos`, `Digital`) moved to shared, unchanged, plus a new `minutePos` (where a minute mark sits). MG5's `mmd.tsx` re-exports it, so MG5 code is unchanged. Before/after screenshots of MG5 Measurement's time unit: 0 px (`MG7_TimeMeasurementAndDataLab/screenshots/clock-move/before`, `after`). | `shared/anim/ClockNode.tsx` (was the clock part of `MG5/MeasurementMoneyAndDataLab/diagrams/mmd.tsx`) | MG7 Time decision 17 |
| A time can be typed in two boxes, hour : minutes (answer written "h:mm"), in a Check (`TypeCheck time`) or a typed step. Optional; other labs unchanged. | `shared/components/KCheck.tsx` (`time` prop, TimeBox) | MG7 Time decision 14 |
| A bar-graph tap board can count its side labels by 2, 5 or 10 (`TapBoardSpec.scale`). Optional; other labs unchanged. | `shared/components/KCheck.tsx` (`TapBoardSpec.scale`) | MG7 Time decision 9 |

## 2026-12-06 (MG7 Quadrilaterals & Partitioning build; MG7_COORDINATION.md)
| Fix | Where it lives | From |
|---|---|---|
| MG6 Fractions' fraction picture kit (colors, `Fr`, bars, circles, number lines, hops) and its tools (Shade, Make marks, Cut again, tap marks, tool slots) moved to shared, unchanged; MG6 Fractions imports them from there (old files deleted). MG7 Time can use them. Import from the files, not `shared/anim/index.ts`. Before/after screenshots of all 5 MG6 Fractions units: 0 px. | `shared/anim/FractionKit.tsx` (was `MG6/FractionsFoundationsLab/diagrams/ff.tsx`), `shared/anim/FractionTools.tsx` (was `.../diagrams/tools.tsx`) | MG7 shared extraction |
| MG5 Shapes' tap-the-dots drawing grid (refuses 3 dots in a line, crossing sides and a dot on a side, and names the dot) moved to shared; new optional props only: grid size, shape fill, class name, a quiet Test mode (no red marks, no reasons), an overlay over the finished shape, every change of the dots. MG5 Shapes looks the same (0 px). | `shared/anim/DotGridDraw.tsx` (was `MG5/ShapesAndEqualSharesLab/diagrams/DotGridDraw.tsx`) | MG7 Quadrilaterals decision 6 |
| New shape marks for the step player: square-corner marks, same-length tick marks, a corner checker card laid in each corner (✓ / ✗), a side strip laid along each side (✓ / ✗); GeoScene `corners` / `ticks` / `checker` / `strip`. Additive (MG5 Shapes re-shot: 0 px). | `shared/anim/GeoNodes.tsx` | MG7 Quadrilaterals decision 2 |

## 2026-12-06 (MG7 shared pieces moved before the builds; see MG7_SHARED_EXTRACTION_2026-12-06.md)
| Fix | Where it lives | From |
|---|---|---|
| MG5 Even/Odd's dot and array pictures (pairs, count by 2s, equal addends, arrays with skip count, turn it, build it, rows of 5) moved to shared, unchanged; MG5 imports them from there. MG7 Multiplication (and later Division) use the same pictures. Import from the file, not `shared/anim/index.ts`. | `shared/anim/DotFrames.tsx` (was `MG5/EvenOddAndArraysLab/diagrams/Frames.tsx`) | MG7 Multiplication decisions 6 A, 12 A |
| Step-player Check / Practice pictures with the faster replay after a right answer, the two-button wrong-tap play and words-first pictures moved to shared, unchanged; MG6 Round, Add, and Subtract and MG7 Multiplication Unit 6 (which had an exact copy, removed) import it. | `shared/anim/StepCheck.tsx` (was `MG6/PlaceValueAndFluencyTo1000Lab/diagrams/pics.tsx` and `MG7/MultiplicationFoundationsLab/diagrams/TensPics.tsx`) | MG7 shared extraction |

## 2026-12-05 (MG6 reviews: Fractions Foundations, Place Value & Fluency, Area & Perimeter; made while Mr. Lee was away)
| Fix | Where it lives | From |
|---|---|---|
| × and ÷ are read "times" / "divided by". They sat inside the word letter range, so the raw sign went to the device voice in every lab (1,431 lines changed, none still raw). | `shared/tts/mathSpeech.ts` (`word` token range, `isWordSlash`) | MG6 Place Value E1-01, Area E1-01 |
| Screen readers say fraction names ("3 fourths", "one half", "2 and 3 fourths"; 428 lines in 10 labs); a "?" fraction is said "blank sixths" (was "what number 6"). | `shared/components/MathText.tsx` (`spokenFraction`, `StackedNumber`) | MG6 Fractions decision 2, E2-38 |
| A "?" at the start of a text node right after a word (a colored word, a fraction or a value in its own span) is the question's punctuation, not "what number". "= ?" still says "what number". | `shared/tts/reading.ts` (`visit`, `Builder.tail`), `shared/tts/mathSpeech.ts` (`tokenizeForSpeech` `glued`) | MG6 Fractions round 2 fixer |
| KCheck: optional `frac` (two stacked boxes, top number first) and `accept` (more than one right answer). | `shared/components/KCheck.tsx` | MG6 Fractions build |
| New shared kits: place-colored words and digits; Check / Practice picture helpers for GeoScene frames. | `shared/components/placeWords.tsx`, `shared/anim/GeoCheck.tsx` | MG6 Place Value, Area builds |

## 2026-12-05 (Mr. Lee's decisions on the rule-ideas page)
| Fix | Where it lives | From |
|---|---|---|
| A wrong tap on a two-button question (Yes / No, more / less) keeps the same question: the button is marked wrong (red, ✗), the show line is said and the show-it plays at once, then the student taps again. Twin questions are no longer used (`twin` is ignored). | `shared/components/KCheck.tsx` (`isTwoWay`, `twoWayShowAfter`), `shared/styles/lab-base.css` (`.choice.tried.wrong-pick`) | SH24 |
| Side-by-side Explore pictures: only one moves at a time. The left plays, then holds its end while the right plays; after that nothing loops. Starting one side stops the other. | `shared/anim/ExploreCarousel.tsx` (pair layout) | PV6, U77 |

## 2026-12-04 (MG5 Measurement, MG5 Place Value, MG2 Unit 7, MG5 Shapes reviews)
| Fix | Where it lives | Card |
|---|---|---|
| A custom Test step (like a tap board) gets the student's work back after "Previous question". | shared engine (`prev` 4th render argument) | MD9 |
| The voice: speech rules are tested on split text ("A {name}"); a.m. / p.m. say "ay em" / "pee em" and keep the sentence pause; the article "a" vs the letter "A" (verbs after A, "the / its / Capitalized + A", "from" and dashes after A); every capital-"A" line is compared before and after a voice change. | `shared/tts/mathSpeech.ts` | MD13, MD18, MD22, SH14, SH16, SH21, SH23 |
| "Try one like it" compares what the student sees (text and picture numbers); a picture-only question doesn't compare as empty. | `shared/engine/retryDebt.ts` (`makeUnlike`) | MD16 |
| Step-player carousel: extra tabs play once after the pair on the first visit. | `shared/anim/StepFramePlayer.tsx` (StepCarousel) | PV1 |
| Look here into a step player: shows the step before, then plays the step's motion with its spoken step after the Look-here line, never during the scroll; skips the cue when the step only changes rings or labels. | `shared/anim/StepFramePlayer.tsx` | PV11, PV16, U76 |
| A count inside one step is spaced by speaking time (~450 ms per word + 250 ms). | `shared/anim/StepFramePlayer.tsx` | PV13 |
| Silent show-its start with their show line and finish within about 1 s of it (300 ms hold, 1000 ms per step). | `shared/anim/StepFramePlayer.tsx` | PV14, PV17 |
| A step player acts a step out whenever it arrives there (Play from step 1, Start over, Play again, a tab, a Look here). | `shared/anim/StepFramePlayer.tsx` | U75 |
| The early "Look here!" button scrolls into view above the read-aloud bar. | `shared/components/CfuPointers.tsx` | PV15 |
| While Watch first is locked, nothing outside Explore can pause it or end its first play; a tap on the locked Check starts it again. | shared Watch-first lock (`shared/anim/watchFirst.tsx`) | U71 |
| Try-me glow rules match the button's current label (Stop → Pause). | `shared/engine/tryMe.ts` | U72 |
| A right-answer replay plays to its last frame before the next question opens (20 s cap). | `shared/components/KCheck.tsx` (`useReplayEnd`) | SH11 |
| The English check script doesn't flag "is expanded form" as passive. | `scripts/english-check.cjs` | PV10 |

## 2026-12-08 — Mr. Lee's answers to AllLabs_RuleProposals_2026-12-07 + two bugs he found
- **Skip, then miss (B4 "A" + "Lock until it plays", K–5):** the Check is no longer greyed at the start. A miss before the Watch's first example played greys it ("Watch this part first. Then try again."), lights and plays that question's Look here step, then reopens (voice quiet 1.2 s, min 2.5 s; 6 s with sound off; max 25 s). Once per question part. Counted in localStorage `mathlab.skipMiss.<key>` (no teacher page yet). `shared/anim/watchFirst.tsx` (lockForMiss, useWatchMissLock), `shared/components/CfuPointers.tsx` (record → lock + goThere; the spot stays lit until right). Not built yet: "answer the picture" questions in the first example.
- **Right-answer replay:** right typed answers go straight on; right taps replay at the quick pace with a "Go on ▶" button (`KCheck.tsx` useCompleteWhenSettled → {waiting, skip}, ReplayNext).
- **Double Enter (bug):** Practice/Test `submit` ignores a 2nd submit within 400 ms, a resend of the same wrong answer, and blank boxes (CheckResult.blank; "Fill in …" without a miss). `shared/engine/StepProblem.tsx`.
- **"3:3" accepted as 3:03 (bug):** Check time boxes send the minutes as typed (reason "Minutes always have 2 digits."); RatioStep `twoDigitB` for Practice/Test time steps (MG3, MG5, MG7 Time).

## 2026-12-11 — MG8 Dividing Bigger Numbers build (opt-in, other labs unchanged)
- **Blank remainder box:** `BoardCell.blankSay` (`shared/engine/types.ts`); `StepProblem.tsx` and `StepLines.tsx` show that message for a blank box and cost no try ("Nothing left over means a remainder of 0."; Mr. Lee's note u2). Only MG8 Division sets it.
- **Voice:** `shared/tts/mathSpeech.ts` says "R" before a digit or ☐ as "remainder" ("7 R 2" → "7 remainder 2"). Applies to every read-aloud lab; no other lab printed "R" + digit before.

## 2026-12-12 — MG8 Multiplicative Comparison build + fixes (opt-in, other labs unchanged)
- **Sign boxes and extra right answers:** `BoardCell.signs`, `CellsStep.accept`, `SentenceStep.accept` (`shared/engine/types.ts`), drawn/checked in `StepProblem.tsx` and `StepLines.tsx` (`BoardCheckStep.accept`). Lets a student tap the sign in a written equation and accepts an addition in either order. Only MG8 Multiplicative Comparison sets them.
- **Compare-ways pick CSS:** `.lab-base .mb-compare-pick` added to `shared/styles/lab-base.css` with the same values as the MG7/MG8 copies (no visual change).

## 2026-12-13 — MG8 Factors, Multiples & Patterns round 1 fixes (opt-in, other labs unchanged)
- **An empty box that must stay empty:** `BoardCell.blankAs` (`shared/engine/types.ts`). With `blankOk`, an empty box counts as this number instead of 0. `shared/engine/StepProblem.tsx` (cells check, live typed values) and `shared/components/StepLines.tsx` (`okAt`, typed values, the diagnose) read `blankAs ?? 0`, so every cell without it grades exactly as before. Only MG8 Factors sets it: the Test's whole factor list runs 1 or 2 lines past the stop, and those lines are right only when left empty (C1-07).

## 2026-12-13 — MG8 Factors, Multiples & Patterns round 2 fixes (opt-in, other labs unchanged)
- **A sign that can be cleared:** `SignPick` gets an optional `clearable` prop (`shared/components/SignPick.tsx`): a tapped sign, tapped again, goes back to empty (its label says "Tap to clear." instead of "Tap to change."). `CellBox` in `shared/engine/StepProblem.tsx` passes `clearable={!!c.blankOk}`, so only sign boxes that may stay empty can be cleared. Only MG8 Factors sets `blankOk` on a sign box (the whole factor list's lines, C2-01); MG8 Multiplicative Comparison's sign boxes don't, so they work exactly as before.

## 2026-12-15 — MG8 Factors, Multiples & Patterns round 4 (Mr. Lee's own test)
- **Look here ring wrapped the whole page (root cause, every lab):** `.lab-base .problem.has-eq-step .problem-visual` (wide screens) was `position: static`, so the ring (`position: absolute; inset: 0`) took the nearest positioned box above it: the page. Its badge sat at the top of the screen (Mr. Lee's screenshot 1). Now `position: relative; top: auto` (`shared/styles/lab-base.css`): still not sticky, the picture stays above the steps, and the ring wraps the picture. Which labs it reaches (checked 2026-12-15): the rule only matches `.problem.has-eq-step`, which `StepProblem` sets when a step is a sentence with `layout: "equation"` or `"terms"`. Only two labs make such steps: **MG7 Division and Word Problems** (`dwKit.tsx` equation steps and `shared/components/groupsSentence.ts` "terms" steps, all 4 units) and **MG8 Factors, Multiples & Patterns** (`groupsSentence.ts`, Units 1–4). No other lab sets either layout, so no other lab changes. Before/after in MG7 Division (Unit 4 Two-Step Word Problems → "Do you need another step?" → a wrong Step 1 box, at 1366 / 1180 / 1133): the picture, the question column and the badge stay at the same x/y; only the outline moved from the page edge onto the picture (`MG8_FactorsMultiplesAndPatternsLab/screenshots/round-4-fixes/28-mg7-dw-lookhere-before-*` / `-after-*`).
- **No "Look at the diagram" with no picture (item 14):** `shared/engine/StepProblem.tsx` computes the visual once (`vis`, `hasVis`). The Look here ring shows only when the picture has content, and the feedback line "Not yet. Look at the diagram and try again." becomes "Not yet. Try again." when no picture is on screen. Every lab: a lab whose picture is always there sees no change.
- **Tap feedback right away (item 4, opt-in):** `CellsStep.tapCheck` (`shared/engine/types.ts`) and `BoardCheckStep.tapCheck` (`shared/components/StepLines.tsx`). A tapped sign (✓ / ✗ / 🛑) is checked at once (no 400 ms double-submit guard for taps), Enter in a typed box moves to the next empty box or checks, and the step's Check button is hidden. Only MG8 Factors sets it (one-line-at-a-time list lines in Practice and the Check). Other labs: unchanged.
- **Two typed boxes with text between them in a Check (item 1, opt-in):** `TypeStep.pair` (e.g. `" R "`) in `shared/components/KCheck.tsx` draws `☐ R ☐` (`PairBox`) and sends "7 R 3" as the answer, so `why` can key whole wrong answers ("6 R 9"). Only MG8 Factors sets it. Other labs: unchanged.
- **A wrong pick gets its own words (D4 wrong-answer walk, opt-in):** `ChoiceStep.why?: Record<number, string>` (`shared/engine/types.ts`). In `shared/engine/StepProblem.tsx` a wrong choice shows `why[index]` when set, else the old line ("Not that one. Look again." / the early-lab line). Only MG8 Factors sets it (Yes / No, odd / even and reason picks in Units 3–4). Other labs: unchanged.
- **Not a shared change (note for other labs):** a `StepPlay` Show me cut off at the right on a two-column Practice problem (MG8 Factors, Unit 1 Past the times table) was not a missing `fit` option: `FrameStage` already shrinks with `FitWidth`. The cause was the picture box's one grid track, which could not shrink below the stage's width, so FitWidth never saw a narrow box. Fixed in the lab only (`.fmp-lab .problem-visual { grid-template-columns: minmax(0, 1fr) }`). A lab with the same cut-off picture can add the same one line; `lab-base.css` was not changed.
