# MG6 Fractions Foundations: summary (2026-12-05)

This grade-3 lab went through the full workflow in the same sitting as MG6 Place Value & Fluency and MG6 Area & Perimeter: look, mockup, build, then 3 review rounds.
- **Rounds:** round 1 had 1 Blocker and 16 Majors, and round 2 had 4 Majors. All are fixed. Round 3 had no Blocker or Major; its fixes were checked by the fixer only (no round 4).
- **Who decided:** Mr. Lee was away for the whole sitting, so every decision below is **Claude's call (you were away)** and easy to undo. The questions for him are on `_planning/reviews/AllLabs_RuleProposals_2026-12-05/`.
- **Not tested:** the live app (it needs a login) and a real iPad (voice, touch, sideways layout) haven't been tried.
- **Screenshots are kept:** 308 files in `screenshots/`. They are `b0-` (build), `r1c-`/`r2c-`/`r3c-` (checkers) and `r1f-`/`r2f-`/`r3f-` (fixers), and they are not committed to git.

## What was built (`round-0-build.md`)

**Shell:**
- Read-aloud is on with **no** EarlyLearnerProvider, so students type with the iPad number keyboard.
- Watch first, PlayShowOnRight, "Try one like it" and the help ladder.
- Fractions are typed in two stacked boxes, top number first (KCheck `frac`).
- Colors: counted parts and the top number are blue, cuts and the bottom number are orange, and the whole is violet.

**Units:**
1. **What a Fraction Is (3.NF.1):** count the fourths; "not fourths" (unequal parts); show 5 eighths. Numerator and denominator are named once, in a tab. "Equal parts" is used, with one bridge line from MG5's "equal shares".
2. **Fractions on a Number Line (3.NF.2):** "count the spaces, not the marks". Students make the marks, then place a fraction themselves (Practice, Check, Unit Test and Module Test).
3. **Fractions Equal to Whole Numbers (3.NF.3c):**
   - "Whole numbers are 0, 1, 2, 3 and so on."
   - 3 = 3 over 1.
   - "Land on a whole number" (the line runs past the answer by 1 or 2 wholes).
   - "A whole number?" (asked on the counted bars).
4. **Equivalent Fractions (3.NF.3a–b):**
   - Equivalents come from cutting each part again; there is no ×2 rule.
   - The cut tools only allow halves to eighths.
   - "Same point?" hides the label it asks about.
   - The tab "The ends match" shows 3 sixths = 4 eighths.
5. **Comparing Fractions (3.NF.3d):**
   - Same bottom number: "More blue parts make a greater fraction."
   - Same top number: "More equal parts make smaller parts."
   - **"Sam says…"**: Sam names the fractions, the wholes are the same size in about 40% of draws, and Sam is right about 50% of the time. Show me draws the small parts covering the big one.

**Tests:** 5 Unit Tests plus the Module Test (25 questions, pass at 23). Tests never repeat a question (`units/testKit.ts`), and every Yes/No Test is exactly half Yes.

## Decisions (`decisions-2026-12-05.md` plus the rounds; all Claude's call)
- **Asked on the rule page:** read-aloud on in MG6, which goes against the builder rule "no read-aloud for MG6+".
- **Made these, tell me if wrong:**
  - **Voice, all labs:** fraction names ("3 fourths"); "?/6" → "blank sixths"; a "?" after a colored word, stacked fraction or box is the question mark. All three are shared changes made by the lead.
  - **MG7:** the Quadrilaterals choice text loses its "(one fourth)" repeat.
  - **Story words:** "paper strip" and "cracker" replace "garden" and "board".
  - **The blank:** a ☐ is called "the blank", never "the box".
- **Rules with a later reach**, shown on the rule page:
  - FF1: bars named by what they show, never "top" or "bottom" for a screen place.
  - FF2: "Sam says" names the fractions.
  - FF3: "more blue parts" vs. "more equal parts".
  - FF4: equivalents by cutting again.
- **Lead fix after round 3:** the eighths make-the-marks hint now reads "Cut it in half. Then cut each space in half, 2 more times." (`diagrams/tools.tsx:85`).

## Rounds

| Round | Curriculum | English | Fixed |
|---|---|---|---|
| 1 | 0 B · 10 M · 16 Mi · 2 P | 1 B · 6 M · 18 Mi · 12 P | All 15 merged Majors (M1–M15) and the Minors. New: place a fraction, "Land on a whole number", a no-repeat Test kit, and Practice Yes/No that plays the show-it. Shared (lead): × read as "times". |
| 2 | 0 B · 2 M · 8 Mi · 6 P | 0 B · 2 M · 8 Mi · 10 P | All of them. Shared (lead): "?/6" read as "blank sixths"; "?" after a word. |
| 3 | 0 B · 0 M · 4 Mi · 3 P | 0 B · 0 M · 2 Mi · 4 P | All 12 Fix items. Fixer-checked only. Shared (lead): "?" after a stacked fraction. |

**Main changes from review:**
- **No giveaways:** labels for asked points are hidden, Look-here lines give the method, right-answer replays stop before the next step's answer, and number lines don't end at answer + 1.
- **No surface cues:** Sam's picture is honest in some draws. The number of bars doesn't predict Yes/No. No typed answer is above about 40%.
- **Taught before it's asked:** placing a fraction, "8 fourths and 2 are the same point", and "whole number".
- **Tap targets:** at least 44 px at all three iPad sizes (45.6 px sideways).

**Verification (last pass, `round-3-fixes.md`):**
- tsc, eslint and vite build all pass with 0 errors. The grade-3 English check is 0% over the length limit.
- Brute force: 10,000 draws per Practice kind and 3,000 sittings per Test gave 0 repeats and 0 render errors. The highest typed answers are at 40.1% (borderline, accepted in round 2).
- Help-ladder walks were done with Playwright at three iPad sizes.

## Shared changes made in this sitting because of this lab

| Shared file | What | Who else is affected |
|---|---|---|
| `shared/components/KCheck.tsx` | Optional `frac` (stacked boxes) and `accept` (more than one right answer) | Additive; only this lab uses them. |
| `shared/components/MathText.tsx` | Fraction names for screen readers; "?/6" said "blank sixths" | All labs (428 lines; list in the `round-0-build.md` appendix). |
| `shared/tts/reading.ts`, `shared/tts/mathSpeech.ts` (lead) | A "?" right after a word, stacked fraction, dropdown or box is the question mark, not "what number" | All labs. |
| `shared/anim/GeoCheck.tsx` | Used as is (Area & Perimeter's new file) | — |

## Open for Mr. Lee
- **Questions on the rule page:** read-aloud in MG6+; the Practice wrong-tap look (shared engine); whether Tests should never repeat a question in every lab.
- **Shared layout:** the read-aloud bar covers the bottom buttons at 820 wide. This lab adds 110 px of bottom padding in its own CSS; other labs still have the problem.
- **Small layout shift:** sideways, the picture column changes width while the place-it step is open.
- **Shared-code candidates (log only):** `diagrams/ff.tsx`, Shade, MakeMarks, CutAgain and TapMark.
