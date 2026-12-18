# MG8 Angles & Protractor: English review, round 3 (re-review, final round this sitting)

- **Lab:** MG8 Angles & Protractor (`AnglesAndProtractorLab`), after the round 2 fixes (`round-2-fixes.md`)
- **Round:** 3 (re-review) · **Date:** 2026-12-17 · **Reviewer:** math-lab-english-checker
- **Grade assessed:** 4th (`grade-4.md`). Text read alone was also checked against 3rd (`grade-3.md`). Read-aloud is on; any age; alone on an iPad.
- **Read:** `round-2-merged.md`, `round-2-fixes.md`, `round-2-english.md`, the shell, `apKit.tsx`, `diagrams/u1–u4Scenes.tsx`, `diagrams/ProtractorTool.tsx`, all 4 units, their Tests, the Module Test, `vocabulary.md` and the plan's "Round 2 changes". `*Old.tsx` files were skipped.
- **How:**
  - `english-check.cjs --grade 4` on the shell and every non-Old lab file: 778 strings, **0 over 18 words** (median longest sentence 5–7 words). 27 flags, all false positives or accepted in round 2 (passive "is cut / is split / is slanted", color placeholders read as "N numbers", "whose" in the Jo line).
  - Every Practice kind drawn 600 times and every Unit Test and the Module Test drawn 300 times (Vite SSR scratch script). Each sentence pattern printed with up to 3 real examples, run through `speakableText()`, and read. Wrong-answer reasons were called with about 20 likely wrong values per box.
  - The fixer's leak brute force re-run (1000 draws per kind, 600 Test sittings): only the by-design cases from round 2 (typed numbers echoed back, "Now Angle A is ☐°" = the angle, equation boxes filled with the story's numbers). 0 a/an slips; no "Right! … right angle".
  - Headless Edge (port 9353, voice stub, closed when done), 820×1180, a brand-new student: Unit 1 Check (every box wrong then right, including the skip-then-miss on Q1), Unit 3 Check (ray drags, ±1°, placing the protractor, all follow-ups), Unit 4 Check (every box wrong then right), Unit 1 Practice "In between" picture way, Module Test Q1.
  - Screenshots: `screenshots/round-3-english/e3-*.png`.
- **Not re-raised:** E1-01 ("Right!" for a right No in this right-angle lab) is still waiting for Mr. Lee. E1-06 was skipped. E2-47 was skipped (dev-only double speech).

## 0. Status of last round's English fixes

| ID | Status | What I checked |
|---|---|---|
| E2-35 (Major) | **Fixed** | Picture way, range step: "Yes! The violet ray is between 270° and 360°." No angle size in any of 600 draws. Seen in Edge (`e3-u1-between-picture-820.png`): the next box "It turns 65° past the 270° line. How many degrees is the angle?" has no answer above it. The words way still says "220° is between 180° and 270°", and there the size was already typed in box 1. |
| E2-36 | **Fixed** | Edge, Unit 4 Check Q2 and Q4 (typed the unknown part first): "That number is the part you are looking for. The first box is the part you know, the one with a number on it." No answer in it. The same line is used in Practice. |
| E2-37 | **Fixed** | "Dot A makes an angle with the black ray. How many degrees is it? ☐°". `speakableText` gives "Dot eigh makes…". The same in Practice, Unit 3 Test Q6 and Module Test Q13. |
| E2-38 | **Fixed** | "…How many degrees did it open in all? Call it n." / "…did it turn in all?". A door appears only when the total is 110° or less (largest seen: 98°). The door "opens 76° in two pushes. The first push is 55°. How many degrees is the second push?" |
| E2-39 | **Fixed** | The Watch captions no longer repeat the work line: "Write the equation." + work "50 + n = 120"; "Add the parts. The whole is 75°." + work "30 + 45 = 75". In Edge, the skip-then-miss step in Unit 4 was spoken once: "Add the parts. The whole is 75 degrees. 30 plus 45 equals 75". |
| E2-40 | Not fixed (shared, logged) | As planned. In Unit 1 the Look here step is now in the same example (Q1 plays "A full turn is 360 degrees. It is cut into 4 equal quarter turns."), so that case is fine. In Unit 4 Q1 it still plays a different example's numbers (30 + 45 = 75) with no "In this example". |
| E2-41 | **Fixed** | "How many right angles make a straight angle? ☐" (Practice and Test Q8 follow-up). |
| E2-42 | **Fixed** | Edge, Unit 3 Check Q6 follow-up: typing 2 gives "2 right angles go only halfway around. Keep counting by 90s to 360." It no longer says 180. |
| E2-43 | **Fixed** | Unit 4 Check Q2 and Q4: "Write the equation. ☐ + n = ☐" is on its own line (`e3-u4-check-done-820.png`). Q3: "Sam adds…" is split into short sentences. |
| E2-44 | **Fixed** | Unit 1 Test Q3: "Which is true about this angle?" Q4: "The violet ray turns a half turn from the black ray. Then it turns 30° more. How many degrees is the angle? ☐°" (the Practice words). |
| E2-45 | **Fixed** | Watch "Draw a 120° angle. Here is the black ray. It is slanted."; "Write the equation." is said in the Unit 4 Watch. `vocabulary.md` lists "slanted", "equation" and "push". |
| E2-46 | **Fixed** | All 10 leftovers are in: "They are the same size. The answer is 0."; the Test says "…about this angle?" and "…not on a 0."; the Jo line names the numbers whose 0 is on the black ray; the slanted story is "The black ray is slanted."; "Read the number in the other color…"; "Count up by tens, then the small marks to 47."; "Turn the violet ray back (a little)."; "A half turn is 180°. Each angle is 20°."; "Count the small marks: …" when there are no tens. |
| E2-47 | Skip | As decided. |

**Totals:** 11 Fixed, 0 Not fixed (lab), 0 caused a new problem, 1 shared and logged (E2-40), 1 Skip. E1-01 is still waiting for Mr. Lee.

## 1. Verdict

**Ready on English: 0 Blocker and 0 Major.** Every round 2 English fix worked. None of them broke any wording, voice or giveaway rule I could check. Every sentence is still within the grade 4 length limit. The voice matches the screen in every line I heard, for right and wrong answers. What is left is 1 Minor and 3 Polish. The Minor: two hints end in "90 + 90 = ?", but the box asks *how many* (answer 2), so a student who follows the hint types 180.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Angles Are Turns | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 2 Measure with a Protractor | Strong (0%) | Strong ("the reading on the other numbers", Polish) | Strong | n/a | Strong | Strong |
| Unit 3 Draw an Angle | Strong (0%) | OK (E3-48 hint; "That is to a straight angle") | Strong | n/a | Strong | Strong |
| Unit 4 Add & Find | Strong (0%) | Strong ("That adds", Polish) | Strong | Strong | Strong | Strong |
| Module Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |

## 3. Findings (new, round 3)

### Unit 3: Draw an Angle

**E3-48 · Minor.** A hint asks a sum, but the box asks *how many*.
- **Where:** `units/DrawAnAngle.tsx:386`. This is Practice "Right and straight", "A straight angle by eye", follow-up "How many right angles make this angle? ☐". It is 1 of 4 follow-ups after a 180° draw, so about 8% of "Right and straight" draws.
- Also `units/DrawAnAngle.tsx:344`, the words draw "How many straight angles make a full turn? ☐". That is about 4% of draws.
- Click path: Lab → 3 Draw an Angle → Practice → Right and straight → draw 180° by eye → Check → tap Show hint.
- **Text:** "A right angle is 90°. 90 + 90 = ?" and "A straight angle is 180°. 180 + 180 = ?"
- **Heard:** "…90 plus 90 equals what number".
- **Problem:** the answer is 2, but "what number" here is 180 (or 360). A student who does what the hint says types 180 and misses. Every other count question in the lab uses a "Count by 90s." or "How many 90s make…?" hint.
- **Breaks:** checklist §3 "A hint asks the question the box asks"; traps §5 (the question word must match the answer type).
- **Rewrite:**
  - :386 → "A right angle is 90°. How many 90s make 180?"
  - :344 → "A straight angle is 180°. How many 180s make 360?"
  - These are the same form as Unit 1's "Each quarter turn is 90°. How many 90s make 360?"

### Polish (one line each)

**E3-49 · Polish.** "That is to a straight angle, 180°. A right angle is 90°." is not a sentence. It is Unit 3 Check Q2's reason when a student types 145 (`units/DrawAnAngle.tsx:136`).
- Rewrite: "That is how far 35 is from a straight angle, 180°. A right angle is 90°."

**E3-50 · Polish.** Reasons that open with "That adds." / "That subtracts." / "That adds them." "That" means the typed number, and "adds" has no object. This is odd English for an English learner, though the rest of each line steers the student.
- 14 lines: `units/AddAndFindAngles.tsx:79, :89, :123, :191, :245, :260, :400, :404, :409, :449`; `units/AnglesAreTurns.tsx:615`; `units/DrawAnAngle.tsx:136, :408, :413`; `units/MeasureWithAProtractor.tsx:432`.
- Rule: start with "You added." / "You subtracted."
- Examples:
  - "You added. Take 30 away from 180."
  - "You subtracted. The whole is both parts together."
  - "You added the whole and the part. n is a part, so it is less than 150."

**E3-51 · Polish.** Two small wording mismatches in "how far" items:
- `units/AnglesAreTurns.tsx:578` says "Take the smaller number **from** the bigger one." Everywhere else says "…**away from** the bigger one". Use "away from".
- `units/MeasureWithAProtractor.tsx:334` ("Between the marks", typed 180 − m): "That is the reading on the other numbers. Compare with 90." "Reading" as a noun is never taught. The lab's own line for this slip elsewhere (`DrawAnAngle.tsx:413`, `AnglesAreTurns`) is "That is how far it is from a straight angle, 180°. Compare with 90°." Use that line.

## 4. What's working well

- **Length and voice:** 0 of 778 strings are over the limit. The voice matches the screen in every line heard in Edge, for right and wrong answers: "a 35 degree angle", "one three-hundred-sixtieth", "Dot eigh", "en equals 90 degrees", "blank degrees", and "Keep counting by nineties to 360".
- **No giveaways in the new lines:** the range praise, the Unit 4 order reasons, the Unit 3 follow-up reasons and the new Look here steps never state the current or a later answer. Unit 1 Check Q1's skip-then-miss step ("A full turn is 360°. It is cut into 4 equal quarter turns.") points the way without saying 90.
- **Wrong-answer reasons** are specific and short, and each names the slip. Examples: "Count the small marks again past 140. Each one is 1°."; "Switch them. The whole goes after the = sign."; "3 right angles leave a gap. Keep counting by 90s to 360."; "Your angle is 80°. You counted from the 0 on the other side."
- **Stories:** each one is a plain join or separate problem, with the question last. "In all" is used as everyday English, not a keyword. The door now only "opens" and "pushes", by small amounts.
- **Fractions:** the 1/4, 1/2 and 3/4 choices are stacked on screen and read "one fourth / one half / three fourths" (`e3-module-test-q1-820.png`).

## 5. Out of my lane (for the curriculum checker)

- Unit 3 Check Q4: tapping Check before placing the protractor (ray at 80°, target 100°) gives "You counted from the 0 on the other side." The student hasn't put the protractor on yet, so "Put the protractor on first" may fit better when it is still at its start spot.
- Two-choice wrong taps (Unit 1 Check Q4 "acute", Unit 3 Q5, Unit 4 Q3 "Yes") show the show-it line ("Watch: 125° goes past the right angle. It is obtuse."). This is by design (two-button rule). The lab's own `why` for those choices is never shown.

## 6. Guideline gaps (proposed text; not edited)

- **checklist.md → Hints** (all grades; from MG8 Angles E3-48): "A hint's own question must ask for the same kind of answer as the box. For 'How many…?' use 'How many 90s make 180?', never '90 + 90 = ?', which asks for the total."

## 7. What I could not check

- Real iPad voices. Speech was checked with `speakableText` and a stub. "eigh" for the letter A, and "nineties", depend on the voice.
- The iPad keyboard with the pinned landscape picture (C2-10). I walked only 820×1180 this round.
- Unit 2 Check drags. They were read in code and in the round 2 fixer's walk, not walked by me this round.
