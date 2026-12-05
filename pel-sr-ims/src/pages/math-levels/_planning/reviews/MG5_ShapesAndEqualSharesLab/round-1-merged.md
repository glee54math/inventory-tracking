# MG5 Shapes & Equal Shares — round 1 merged fix list (2026-12-04)

Sources: `round-1-curriculum.md` (SHC1-nn: 0 Blocker, 7 Major, 13 Minor, 6 Polish) and
`round-1-english.md` (SHE1-nn: 0 Blocker, 7 Major, 19 Minor, 8 Polish).
Fix all Majors and Minors; Polish where cheap. Then round 2.

## Decided by Mr. Lee (2026-12-04)
1. **SHC1-01 Key Idea box → "Hide on Test, all labs".** Reword this lab's Unit 1 and Unit 3 Key Ideas to the
   method (no answers). AND in the shared lab shell, hide the Key Idea box while a Unit Test or the Module Test
   is open, in every lab (find where the Key Idea renders, e.g. `shared/engine/*` LabShell/UnitView; one change,
   additive; Explore / Check / Practice unchanged). Glossary note.
2. **SHC1-14 Yes/No twins → "This lab only".** In MG5 Shapes, a Yes/No twin's answer is Yes or No at random
   (not always the flip). Do it in the lab's own Check data; do NOT change the shared twin behavior for other labs.
   (If the shared KCheck must change, make it an opt-in prop that only this lab sets.)
3. **SHC1-18 Watch wait → "Shorten the first example".** Trim/merge steps in Unit 3's first Watch example so the
   first-visit Check wait is about 30–40 s. Re-check every Look-here / show-it index into that example.
4. **English word calls → all 5 as recommended:** explain "lopsided" once ("Lopsided means not even.");
   "Are the two blue halves the same size?" → "Are the two blue parts the same size?" and the Watch says "parts"
   until it shows they fit; "corner to corner" → "from one angle to the other"; the words-only "Add the rows"
   story no longer gives step 1's answer; keep "cut into" only where it names the cut.

## Lead calls (checker recommendations)
- **SHE1-01 (shared speech, improvement for all labs)** Add "have" and "follows" (and similar verbs the report
  lists) to `AFTER_LETTER` in `shared/tts/mathSpeech.ts` so "Shape A have/follows" reads the letter "ay". Also
  reword the lab lines if clearer. Keep "A pencil" → article.
- **SHC1-21** Replace the lab's page-reading right-answer detection with a small opt-in context in
  `shared/components/KCheck.tsx` that tells the picture "this is a right-answer replay" (other labs unchanged).
- **SHC1-22** Shuffle which Test slots hold Yes and No answers per sitting.
- **SHC1-05 / SHE1-20** Look-here lines never say the answer; Unit 3 Q4 points at the "pull the shares apart and count" step.
- **SHC1-20** Push one corner of the first Check hexagon out so it's clearly lopsided.

## Fix — Majors (the rest)
- **SHC1-02 / -03 / -04** Stories and cut types must not give the answer: Unit 1 "Two rules" (story prints the
  typed answer 67%), Unit 2 "Same size?" (prints it 100%), Unit 3 "Same size, new shape" (cut type decides Yes/No;
  uneven always on the right) — vary so Yes/No and side are ~50/50 and the cut type doesn't decide it.
- **SHC1-06 / SHE1-05 / -06 / -14 / -21** Wrong-answer lines never give the answer or the next step's answer.
- **SHC1-07** Dot grid rejects self-touching/crossing shapes (and explains briefly).
- **SHE1-22** "How many halves make a whole?" (no picture) → "…make the whole circle?" (Test + Module Test).

## Fix — Minor / Polish
All SHC1 and SHE1 Minors as each report gives them (incl.: cube typed answer not always 6, "a half" not winning
2 of 3, "Equal or not?" cut type, trap number = answer in "How many rows?", the two never-practiced Test kinds
get Practice draws, two Look-here pointers, dot-grid "Tap Undo" loop, Try one like it never same numbers,
"4 fourths make the whole" shown in the Watch, passive "is cut into"/"are counted" → "has N parts",
"two same squares", "dent"/"goes with" taught or replaced, vocabulary.md). Polish where cheap.
**SHC1-24 LAB_NEEDS:** keep MG4 only.

## Not fixed
- Rule proposals (curriculum §7, English additions): at wrap-up.
