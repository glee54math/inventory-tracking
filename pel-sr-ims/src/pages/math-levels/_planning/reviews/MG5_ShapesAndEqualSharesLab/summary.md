# MG5 Shapes & Equal Shares: summary (2026-12-04)

Fourth MG5 lab through the workflow: look → mockup (Mr. Lee's 10 decisions, `decisions-2026-12-04.md`) → build → 3 review rounds, all on 2026-12-04.
- Round 1 had 14 Majors (all fixed). Rounds 2 and 3 had no Blocker or Major; Mr. Lee asked for all 3 rounds. Round 3's fixes were checked by the fixer only (no round 4).
- Rounds 2–3 ran while Mr. Lee was away: those calls are marked **[lead call] — decided while Mr. Lee was away, easy to undo**.
- **Not run in the live app (it needs a login) or on an iPad.**
- **Screenshots are KEPT** (92 files in `screenshots/`: `u1-`/`u2-`/`u3-` build, `r1-`, `r2-`, `r3c-` reviewer, `r3-` fixer) for the rule-proposals page (`_planning/reviews/AllLabs_RuleProposals_2026-12-04/`). They are not committed to git.

## What was built (round 0, `round-0-build.md`)

**Shell:** MG5 Measurement's grade-2 early-learner shell (number pad), Watch first (key `MG5SES:`), Try one like it (never the same problem), a passed Check stays open. The Explore is wrapped in `PlayShowOnRight` (decision 9). Module Test: 15 questions, pass 14. Unit ids kept (`classifyingShapes`, `partitioningRectangles`, `equalShares`), so saved stars stay.

**Pictures:** every Watch, Check show-it and Practice Show me is a step-by-step picture (shared `StepCarousel` / `StepPlay`), drawn with a new shared kit `shared/anim/GeoNodes.tsx` (polygons, arcs, self-drawing lines, numbered sides / angles / dots, dot grids). A Look here jumps to the exact step.

**Checks:** 12, one at a time (KCheck), most with a typed step; every step has a Look here. Yes/No twins are Yes or No at random (this lab only).

**Units:**
1. **Name a Shape by Counting (2.G.1):** Count to name it (lopsided pentagon), Does it look like one? (an angle that points in), A cube (faces 1 to 6 in pairs), Draw it (dots first, then sides; tick marks for same length; a lopsided one). Now you try: tap dots on a dot grid (shapes that touch or cross are refused, with a reason). Practice: Name the shape, Is Sam right?, Draw a shape, A cube, Angles and sides.
2. **Rows and Columns of Squares (2.G.2):** Rows and columns (add the rows), Not the same size (lay one part on the next; move the lines), How many rows?, The middle counts. Now you try: rows / columns steppers. Practice: Cut it, Add the rows, Same size?, How many rows?
3. **Equal Shares: Halves, Thirds, Fourths (2.G.3):** Thirds of a circle (small stacked 1 over 3, Watch only), Same size, new shape (cut, turn, lay on), Not thirds, Which is bigger? Now you try: pick the cut that makes 3 equal shares. Practice: Name the share, Equal or not?, Same size, new shape, Which is smaller / bigger?

## Decisions

**From the mockup (`decisions-2026-12-04.md`, Mr. Lee):**
1. Say "angles"; once: "A corner is called an angle."
2. "equal shares", with "Equal parts are called equal shares." once; unequal ones are "parts".
3. Teach "fourths"; once: "We also say quarters."
4. A small stacked 1 over 3 beside "a third" in the Thirds Watch only.
5. Colors: sides orange, angles violet, faces blue; rows blue, columns orange, total violet; each share its own color.
6. One Now you try per unit (dot grid, rows/columns steppers, pick the cut).
7. Unit 2: the pair plus 2 tabs (4 examples).
8. Cube faces counted 1 to 6, one at a time, in pairs order.
9. A right Check answer still plays its show-it once, a little faster.
10. Keep the "Draw it" tab.

**Mr. Lee's round-1 decisions (top of `round-1-merged.md`):**
1. **Key Idea hidden on Tests, all labs** (SHC1-01); this lab's Key Ideas reworded to the method.
2. **Yes/No twins random, this lab only** (SHC1-14).
3. **Shorten Unit 3's first Watch example** (SHC1-18): first-visit Check wait ~40 s (was ~68 s).
4. **English word calls:** "lopsided" explained once; "blue parts" until they fit; "from one angle to the other"; "Add the rows" story no longer gives step 1's answer; "cut into" only where it names the cut.

Round-1 lead calls (checker recommendations, applied in round 1): more verbs after a letter A read "ay" (SHE1-01, shared); a `RightReplay` context instead of reading the page (SHC1-21, shared, opt-in); Test Yes/No slots shuffled (SHC1-22); Look-here lines never say the answer (SHC1-05 / SHE1-20); the first Check hexagon clearly lopsided (SHC1-20).

**Decided while Mr. Lee was away — easy to undo:**
- **[lead call] SHC2-01 (round 2):** cube "How many more faces?" counts the new faces from 1 in violet, so the count ends on the answer; "Count on." dropped; a wrong 6 gets its own reason. Undo: `diagrams/scenes1.tsx` `cubeCountFrames`.
- **[lead call] SHC2-03 (round 2):** Unit 1 Test Q8 ("What shape is each face?", always "a square") → "Which face makes a pair with the {face} face?". Undo: `units/ClassifyingShapesByAttributesTest.tsx` `cubePairQuestion`.
- **[lead call] SHE2-01 (round 2):** "Lopsided means not even." → "It looks lopsided. Its sides are not the same." (round 3 adds "length"); short / long labels on the picture.
- **[lead call] SHE2-12 (round 2):** Practice title "Two rules" → "Angles and sides".
- **[lead call] SHE2-13 (round 2, shared voice):** a capital A between "the" / "its" / a capitalized word and a lowercase word reads "ay" ("the A term", "Team A sells"): 85 lines in 8 other labs, all letter labels.
- **[lead call] SHE3-06 (round 3, shared voice):** "from" and a dash after A also read "ay": 11 lines in MG7 Division and MM1 Exponents (list in `round-3-fixes.md`).
- Round 3's other items (SHC3-04 replay wait, cube hint, 2 × 5 twin, "It fits" solved picture, Not-thirds numbers, wording) were plain Fix items from the merged list, not calls.

## Rounds

| Round | Curriculum | English | Fixed |
|---|---|---|---|
| 1 | 0 B · 7 M · 13 Mi · 6 P | 0 B · 7 M · 19 Mi · 8 P | All 14 Majors; 32 Minors / Polish; SHC1-24 kept as is (LAB_NEEDS = MG4 only). Shared: Key Idea hidden on Tests (all labs), letter-A verbs, `RightReplay`. |
| 2 | 0 B · 0 M · 6 Mi · 4 P | 0 B · 0 M · 7 Mi · 7 P | All 24 (5 lead calls). Shared: letter-A "the / its / Name A word" rule. |
| 3 | 0 B · 0 M · 4 Mi · 2 P | 0 B · 0 M · 1 Mi · 5 P | All 12 (incl. code comments). Shared: right-answer replay waits for the last step; letter-A "from" + dash. Fixer-checked only. |

**Main changes from review:**
- **No giveaways:** stories, titles, wrong-pick reasons, Look-here lines and Look-here pictures never show the answer (Not thirds numbers hidden on step 1; the Yes twin is 2 × 5 so "4 + 4 = 8" isn't its answer).
- **No surface cue decides Yes/No:** each cut family is Yes 47–51%; the uneven side is left / right ~50%.
- **Dot grid** refuses shapes that touch or cross, and names and rings the dot ("Dot 4 is on a side…").
- **Cube:** "how many more" counts the new faces from 1 in violet, in their own row; the hint outlines only the faces still to count; reasons for 6, 3 and the story's number.
- **Same length** is shown (tick marks, "Count the spaces on each side: 3, 3, 3, 3.") before Practice and Test ask it.
- **Right-answer replay plays to the end** (it used to stop on its first, still step), so the "It fits" / "It does not fit" picture is seen; Practice Yes draws end on "It fits".
- **Test Q8** varies (face pairs, 16–18% each); no constant-answer Test slot.
- **Vocabulary** kept current every round (`_planning/Grade-2/ShapesAndEqualSharesLab/vocabulary.md`).

**Verification (last pass, `round-3-fixes.md`):** tsc, eslint (0 errors), vite build pass; grade-2 English script 0% over the limit; brute force 6,000 draws per Practice bucket and 3,000 sittings per Test (0 giveaways, 0 plural slips, Yes/No 49–51%, Try one like it never repeats); headless Edge right-answer replays in Unit 1 and Unit 2 (both twins) reach their last step, MG2 Unit 3 replay unchanged, picture grid of every changed picture.

## Shared changes made by this lab

| Shared file | What | Who else is affected |
|---|---|---|
| `shared/anim/GeoNodes.tsx` (new) | Shape overlay kit for step frames: polygons, arcs / sectors, self-drawing lines, numbered sides / angles / dots, dot grids, `GeoPace`. | Only this lab (additive). |
| `shared/anim/StepFramePlayer.tsx` | Pace `"quick"` for a show-it after a right answer (shorter holds, ~70% of reading time); round 3: optional `onEnd` on `StepPlay`. | Additive; nothing else passes them. |
| `shared/components/KCheck.tsx` | `RightReplay` context (round 1); round 3: **replay wait** (`useReplayEnd`): a step-by-step show-it tells the Check its last step has shown, and the next question waits for it (cap 20 s, was 15 s). | MG2 (the other `PlayShowOnRight` lab): its pictures don't report an end, so they keep the "no change for 2.2 s" timing; walked in Edge, unchanged. |
| `shared/styles/lab-base.css` | **Key Idea hidden while a Unit Test is open, in every lab** (Mr. Lee's round-1 decision). | All labs (Explore / Check / Practice unchanged). Needs iPadOS 15.4+; on older iPads the box stays visible. |
| `shared/tts/mathSpeech.ts` | Letter "A" read "ay": r1 more verbs after A (have, had, was, were, follows, looks, fits, makes, gets, goes, shows); r2 "the / its / Capitalized-word + A + lowercase word" [lead call]; r3 "from" and a dash after A [lead call]. No article "A …" changed (checked on ~4,800 samples each round). | Newly heard as "ay" in **MG7** Division (Story A), **MG8** Angles & Protractor (Angle A), **MG8** Multiplicative Comparison (Story A), **MG10** Numerical Expressions & Patterns (Pattern A, the A term), **MK1** Counting (Group A), **MM1** Exponents (subtract A from B, B − A), **MM1** Negative Numbers (Account A), **MM1** Ratio (Store A, Team A); plus this lab's Shape A lines. Lists: `round-2-fixes.md`, `round-3-fixes.md`. |

## What Mr. Lee must check on an iPad

1. **Right-answer replay feel:** Unit 2 → Check → Q2, tap No. One part slides onto the next ("It does not fit"), then the next part comes. On Slow this takes ~12 s. Too long? (Lower the quick pace in `StepFramePlayer.tsx` `QUICK_SCALE`.)
2. **Safari voice "ay":** MG10 Patterns ("the A term"), MM1 Ratio ("Store A sells"), MM1 Exponents ("subtract A from B"), MK1 ("Group A runs out first"), this lab ("Shape A has 5 angles").
3. **Cube hint:** Unit 1 → Practice → A cube, a "4 faces have numbers." draw → type 6, then 3. Can a student tell blue (have numbers) from the violet outlines (still to count)?
4. **Dot-grid touch:** tap a corner onto another side. Is the violet ring visible under a finger; are Undo / Start over big enough?
5. **Watch-first wait** in Unit 3 (~40 s measured headless).
6. **Speech said once:** the dev server said 1st-miss lines twice (likely StrictMode in dev only); check the built app.

## Still open

1. MM1 "A less than B" / "A divided into B" at the start of a quote still read "uh" (MM1 `units/WritingReadingExpressions.tsx:433, 603`, Test `:94, 116`). Reword in MM1; no safe voice rule.
2. `diagrams/DotGridDraw.tsx:122` screen-reader label says "N of {target} dots tapped" when the count is hidden (VoiceOver only).
3. Test "two identical question+answer in one sitting" counts (Unit 2 / Unit 3 / Module) come from Yes/No questions that share a prompt; unchanged since round 2.
4. Not checked: live app (login), Firestore progress, dark mode, real students.

## Rule proposals (all 3 rounds, both checkers; NOT added; for Mr. Lee to decide)

All are on the picture page `_planning/reviews/AllLabs_RuleProposals_2026-12-04/` (Shapes cards SH1–SH24). Each tagged with source (MG5 Shapes, round / ID) and a proposed grade scope.

**Builder (`math-lab-builder.md`), from the curriculum reports:**
1. **The Key Idea holds no answer**: it states the method, never a fact a Check / Practice / Test asks; (decided) the shell hides it on Tests. — r1 (SHC1-01); all grades.
2. **The giveaway check includes the story, the title and wrong-pick reasons.** — r1 (SHC1-02, -03, -06, -08); all grades.
3. **No surface cue predicts a Yes/No answer**: every layout family appears with each answer 40–60%; brute force reports the split. — r1 (SHC1-04, -11); all grades.
4. **Student-drawn shapes must be simple**: a tap-to-draw / stick builder refuses touching or crossing sides, with a reason; a script checks every dot set. — r1 (SHC1-07); K–5 geometry labs.
5. **A Look here line never says its step's answer**, including the word to pick; a twin gets its own Look here when it is the opposite case. — r1 (SHC1-05, -15); all labs with pointers.
6. **(Ask user) A twin keeps the original's answer** (or is random, as decided here for this lab). — r1 (SHC1-14); all labs using KCheck twins.
7. **"How many more" pictures count the more**: the added items in their own color, numbered from 1; the show-it ends on the answer; a wrong total names the total. — r2 (SHC2-01); K–3 (ask: all grades?).
8. **The Look here spot must not say or label the answer either** (the Watch step it plays, not only the line). — r2 (SHC2-02, -07) + r3 (SHE3-01); all labs with pointers.
9. **Every follow-up has a pointer, twins included.** — r2 (SHC2-05); all labs using KCheck.
10. **No constant-answer Test slot.** — r2 (SHC2-03); all grades.
11. **A hint frame must visibly change** (outline, arrow, numbers). — r2 (SHC2-06); all grades.
12. **A right-answer replay must reach its last frame**; time it. — r3 (SHC3-04); labs using PlayShowOnRight (ask: all grades?).
13. **A hint picture marks only what is left to do.** — r3 (SHC3-01); K–3.
14. **A Yes/No step's teaching picture must be reachable** (it is the solved picture, both sides). — r3 (SHC3-05); all grades.
15. **Write the article lowercase mid-sentence** (a capital A after a word is read "ay"). — r3; all labs.
16. **Twin numbers differ from their Look-here spot.** — r3 (SHC3-03); all labs with KCheck twins.

**English guidelines (`.claude/reference/english-for-math/`), from the English reports:**
17. traps §8: check the word after a letter label; put the letter before punctuation. — r1 (SHE1-01); all grades.
18. checklist §3 Giveaways: a twin question's wrong-answer line is a giveaway too; write the action, not the result. — r1 (SHE1-05/-06); all grades.
19. english-learners: "two same squares" is not English; "Two squares. They are the same size." — r1; all grades.
20. traps §1: don't explain a word with "even" / "odd" outside number work. — r2 (SHE2-01); grades 2–3.
21. checklist §2: pluralize pool words with a stored plural, not `${word}s`. — r2 (SHE2-04); all grades.
22. traps §8: a letter label after "the" or a capitalized noun — check every label line with `speakableText`. — r2 (SHE2-13); all grades.
23. checklist §2: a story is read before the prompt: don't start it with "it" / "its"; name the thing first. — r3 (SHE3-04); all grades.
24. traps §8: after a change to the shared voice rules, compare `speakableText` before and after on every capital-A line and list each changed line. — r3 (SHE2-13 / SHE3-06); all grades.

**Strongest:** 5 + 8 (Look here never shows the answer: 3 rounds), 15 + 17 + 22 + 24 (letter A: all 3 rounds, 2 checkers), 3 (overlaps MG5 Measurement's "Traps break both ways"), 7 + 13 (count-on pictures, 2 rounds).
