# MG5 Place Value to 1000 — step round 1 merged fix list (2026-12-04)

Sources: `step-round-1-curriculum.md` (SC1-nn), `step-round-1-english.md` (SE1-nn).
Mr. Lee was away; decisions below were made from the saved rules and are marked
**[decided while away]** so he can check them. Nothing committed.

## Done already (shared, by the lead)
- **SC1-01 (Major)** Tab examples now play once after the pair, then the carousel goes back
  to the pair (shared `StepCarousel` in `shared/anim/StepFramePlayer.tsx`, same as the old
  Explore carousel's tab pass, Mr. Lee 2026-12-03 C1-03). Stops if the student taps outside.
  Fixer: nothing to do; just confirm Units 3–4 look right.

## Fix
1. **SC1-02 (Major)** Unit 3 Check 4 ("Write five hundred forty-two") show-it lists
   "542 = 500 + 40 + 2" before the step that asks for the 40. Stop the show-it so it never
   shows the next step's answer (rule: show-it stops at the step, `math-lab-builder.md` ~903).
   Builder decision 6 is reversed.
2. **SC1-03 (Major) [decided while away]** Unit 4 Check 1 show-it ends on "Hundreds: 6 > 3"
   (twin "2 < 7"), the sign the next step asks. Stop the show-it one step earlier ("Look at the
   hundreds first."/the hundreds pictured) so no sign is shown. Same check for every Unit 4
   show-it: none may show a sign or box answer a later step asks for.
3. **SE1-01 (Major) + SC1-05** "The same. Look at the tens." carries "Hundreds: 3 = 3".
   Rewrite: step 3 "3 hundreds. 3 hundreds. The same." + "Hundreds: 3 = 3"; step 4
   "Look at the tens. 4 tens. 7 tens." + "Tens: 4 < 7". Same pattern wherever a place matches
   (tens equal → ones), including the Check 4 show-it for 421/412. Keep the 347 step numbers so
   Look-here jumps stay right (recheck every `lookFrom`).
4. **SE1-02** "Hundreds: 5 > 4" makes the voice say "greater" a step before "Greater means
   bigger." Pick the report's option that keeps E2-35's order (e.g. read the work line silently
   until the sign step, or move the "Greater means bigger" line up). Say which you chose.
5. **SE1-03** Look-here lines must not repeat, word for word, the step they jump to. The
   Look-here line names the example and what to look at; the step says the rest.
6. **SE1-04 [decided while away]** Unit 3 step 5: caption "Expanded form: put the parts
   together." with "253 = 200 + 50 + 3" read aloud once; remove the triple "200 plus 50 plus 3".
   Keep "expanded form" in all three examples (builder decision 2), tied to "parts".
7. **SE1-05** Name the example in the five Look-here lines that don't (253, 403, 340, 347/372).
8. **SC1-08** Look here for "506 = 5 hundreds, ☐ tens" should land on/say the "No tens" step
   (403) without giving 506's own answer away in words beyond what the 403 step says.
9. **SC1-10 / SE1-07** The "421 ☐ 412" show-it ends with the box empty and says "The open
   side faces 421." with no sign shown: end on the filled sign, or change the line to match.
   (Only if this show-it belongs to the sign step; must not leak an answer of a later step.)
10. **SC1-11** The Mia and "456 ☐ 465" show-its replay from step 1: start them at the step that
    was missed (from = that step).
11. **SE1-06** "Count the tens" → "Count the sticks" (the question's words).

## Not fixed — for Mr. Lee
- **SC1-04 (Ask user)** Units 1–2 keep the old carousel, where both side-by-side pictures move
  at once (answer 5A said that is too distracting, for the Extending redesign). Options: move
  Unit 1 to the step player (one step per place instead of per block), and/or make the old
  shared carousel play one side at a time for every lab. Not changed: it touches every lab.
- **SC1-06** On narrow phones (pair stacked) the right example's growing list pushes the Check
  down ~300 px. Not at iPad 820 px. Left as is.
- Rule proposals from both reports (Look-here line + step read together; caption and work
  line about the same place; show-it never shows a later step's answer even as a work line):
  for Mr. Lee at wrap-up, not added.
