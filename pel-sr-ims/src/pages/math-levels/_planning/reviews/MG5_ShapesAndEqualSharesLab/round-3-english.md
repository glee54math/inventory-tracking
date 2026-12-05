# MG5 Shapes & Equal Shares — round 3 (last), English check (2026-12-04)

- **Lab:** `MG5/MG5_ShapesAndEqualSharesLab.tsx` (shell, unchanged this round) + `MG5/ShapesAndEqualSharesLab/` after the round-2 fixes (`round-2-fixes.md`). Also the shared speech rule in `shared/tts/mathSpeech.ts` (`isLetterA`, SHE2-13).
- **Grade assessed:** 2nd (MG5; 2.G.1–2.G.3). Read-alone text also checked against the 1st-grade file. Read-aloud is on.
- **Read:** `round-2-english.md`, `round-2-merged.md`, `round-2-fixes.md`, `vocabulary.md`, the `screenshots/r2-*` images, and the changed code (`git diff` for `mathSpeech.ts`; the lab's diagram files are still untracked, so I re-read every changed string in place).
- **Script:** `node scripts/english-check.cjs --grade 2 <shell> <lab folder> --all` → 373 strings, 51 flags, **0% of task and after-answer text over the 12-word limit**. All 51 are the same false-alarm kinds as round 2 ("1 points"/"1 are" where N is never 1, "in all", "pair", "whole", "Equal or not?", the shell's home text joined together).
- **Voice:** I bundled the current `mathSpeech.ts` and a copy with only the SHE2-13 lines removed, then ran `speakableText` with both on every line, string literal and JSX text run with a capital "A" in all of `src/` (4,669 samples). Also 24 spot lines from this lab (§0b).

## 0. Status of last round's English fixes

| ID | Was | Status | Where it is now |
|---|---|---|---|
| SHE2-01 | Minor | **Fixed** (small new Polish, SHE3-02) | `diagrams/scenes1.tsx:425` "It looks lopsided. Its sides are not the same." with "short" / "long" on the picture. No "even" left in student text. |
| SHE2-02 | Minor | **Fixed** | `diagrams/DotGridDraw.tsx:66-67` "Dot 4 is on a side. Sides meet only at the angles. Tap Start over." The ringed dot carries the same number (`r2-fix-dots.png`). |
| SHE2-03 | Polish | **Fixed** | `DotGridDraw.tsx:66` "Dot 2 is not an angle. It is in a line. Tap Start over." Ring on dot 2. |
| SHE2-04 | Minor | **Fixed** | `units/EqualSharesOfCirclesAndRectangles.tsx:575` stored plurals ("sandwiches"). |
| SHE2-05 | Minor | **Fixed** | `:226-240` and `LOOK.sameSize` `:46`. The words match the Watch captions (`scenes3.tsx:371-381`). |
| SHE2-06 | Minor | **Fixed** | `units/PartitioningRectangles.tsx:155-158, 649-655`; caption `diagrams/scenes2.tsx:366` "Lay one part on the next one. It fits. Every part is the same size." Text and picture now agree (`r2-fix-grid.png`). |
| SHE2-07 | Polish | **Fixed** | `units/ClassifyingShapesByAttributes.tsx:730` |
| SHE2-08 | Polish | **Fixed** (small new Polish, SHE3-04) | `:621` "Count its angles. Then draw it." The "its" comes before the shape is named. |
| SHE2-09 | Polish | **Fixed** | `units/PartitioningRectangles.tsx:602` |
| SHE2-10 | Polish | **Fixed** | `diagrams/scenes3.tsx:477` |
| SHE2-11 | Polish | **Fixed** | `units/ClassifyingShapesByAttributes.tsx:307` |
| SHE2-12 | Minor | **Fixed** | Title "Angles and sides" (`:763`); `vocabulary.md` has "covers more", the lopsided line, the dot-grid lines, "same length" (now taught), "a mark on each side", "the new faces". |
| SHE2-13 | Minor | **Fixed** | `shared/tts/mathSpeech.ts:202-207`. See §0b: every changed line is a letter label; no article changed. |
| SHE2-14 | Polish | **Fixed** | `units/EqualSharesOfCirclesAndRectangles.tsx:584` |

**Summary:** 14 of 14 Fixed (2 with a small new Polish item). Not fixed: 0. Partly fixed: 0.

### 0b. Shared speech rule (SHE2-13) — checked

**Method:** `speakableText` with and without the two new lines (`mathSpeech.ts:206-207`), on 4,669 samples from all of `src/`. **86 samples changed. All are letter labels now read "ay".** That matches `round-2-fixes.md` (its 85 + one duplicate that I counted twice). The changed lines, by lab — each reads right:

| Lab | File:line | Now spoken | OK? |
|---|---|---|---|
| MG10 Num. Expressions & Patterns | `lib/patternSteps.ts:11, 23, 27, 28, 34, 65, 69, 71, 81, 99, 101`; `units/Patterns.tsx:75, 78, 111, 131, 219, 345, 359, 380, 404`; `units/PatternsTest.tsx:61, 62, 136, 139, 140` | "the matching Pattern **ay** term", "Each B term is N times the **ay** term", "more than its **ay** term", "Plot the N ordered pairs Pattern **ay** term, Pattern B term", "Pattern **ay**: start at 0, add 3." | ✓ |
| MG7 Division | `units/WhatDivisionMeans.tsx:118` | "Right, Story **ay** already tells you…" | ✓ |
| MG8 Angles & Protractor | `units/WhatIsAnAngle.tsx:446, 461`; `units/WhatIsAnAngleTest.tsx:155` | "a copy of Angle **ay** that was turned…", "Angle **ay** measures N degrees." | ✓ |
| MG8 Mult. Comparison | `units/MultVsAddComparison.tsx:32` | "To find Zoe's apples, Story **ay** uses" | ✓ |
| MK1 Counting | `units/ComparingGroupsAndNumerals.tsx:191` | "Look. Group **ay** runs out first." | ✓ |
| MK3 Measurement | `units/ComparingTwoObjectsDirectly.tsx:186, 191` | code comments only, never spoken | — |
| MM1 Exponents | `units/WritingReadingExpressions.tsx:410`; `…Test.tsx:77` | "Subtract **ay** from B means B minus A, …" (the 2nd "A" is still a gap: SHE3-06) | ✓ (first A) |
| MM1 Negative Numbers | `units/ComparingOrdering.tsx:106` | "Correct, Account **ay** owes more…" | ✓ |
| MM1 Ratio | `units/ModuleTest.tsx:130, 312`; `RateProblems.tsx:287`; `RateProblemsTest.tsx:245`; `TablesGraphsTest.tsx:310, 312` | "Store **ay** sells…", "Team **ay** inflates…" | ✓ |

**No article "A …" changed.** I also searched for the risky shapes:
- A template that puts a variable right before an article "A" (`${story} A classmate …`, MG8 `units/MultistepWordProblems.tsx:256`, `…Test.tsx:125`): every story ends in "?" or ".", so the word-before rule can't fire. ✓
- Sentence-start "A" after "Yes! / Look here. / Now": unchanged ("Yes! A cube has 6 faces." → article). ✓
- Title Case "Make A Ten" → article. "8:00 a.m." → "8 o'clock ay em". ✓
- The known edge "Then A row" → "ay": no such string exists in any lab.

**This lab's own lines** (spot run): "Count the angles of shape **ay**.", "Shape **ay**: 1, 2, 3, 4, 5.", "Here are shapes **ay**, B and C.", "Shape **ay** has 5 angles. All its sides are the same length." ✓; "A cube has 6 faces.", "A row goes across.", "A fourth is smaller than a third." → article ✓. "Dot 4 is on a side…", "6 is all the faces…", "Count the new faces: top 1, bottom 2, …" read as written ✓.

## 1. Verdict

**Ready on the English: 0 Blocker, 0 Major.** Every round-2 English item is fixed, the shared "A" rule changed only letter labels, and all new text is short (longest new sentence 8 words). One Minor is left: the Look here picture for Unit 3 Check Q2 prints the numbers 1, 2, 3 over the parts, so it shows the answer (3). The rest is Polish.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | Strong (0%) | Strong | Strong | — | Strong | Strong |
| Unit 1 Name a Shape | Strong (0%) | Strong | Strong | — | Strong | Strong |
| Unit 2 Rows and Columns | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 3 Equal Shares | Strong (0%) | Strong | Strong | Strong | Strong | OK (Look here picture, SHE3-01) |
| Unit Tests + Module Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Shared speech (`mathSpeech.ts`) | — | — | — | — | Strong | — |

## 3. Findings

Severity: Blocker 0 · Major 0 · Minor 1 · Polish 5 (6 in all).

### Unit 3: Equal Shares

**SHE3-01 · Minor · Check Q2's Look here picture shows the answer (1, 2, 3 over the parts).**
- Where: `diagrams/scenes3.tsx:401` (labels `n0`–`n2` are drawn with no `hide`) and `:404` (the `ask` frame). Click path: Unit 3 → Check → Q2 "Look at this rectangle. How many parts?" (answer 3) → type a wrong number twice → Look here → Watch "Not thirds", step 1. Happens on every 2nd miss of Q2. Screenshot: `r2-fix-grid.png`, panel "Not thirds: ask".
- Current: caption "Here is a rectangle, cut into parts. Count them." The words no longer say "3 parts" (SHC2-07), but the picture prints "1  2  3" above the 3 parts. The Check rectangle also has 3 parts, so a student can copy the last number.
- Breaks: builder rule "Look here never says the step's answer"; checklist §2 (help must point, not tell).
- Fix (picture, not words): hide the 3 number labels on the `ask` frame (`{ hide: true }`) and show them one at a time in the next frame ("3 parts. Are they thirds? …"), like `sharesFrames` does (`scenes3.tsx:211, 218`). The caption stays as it is.
- Also the curriculum checker's lane (help shows the answer). Not Ask user.

### Unit 1: Name a Shape by Counting

**SHE3-02 · Polish · "Its sides are not the same." The same what?**
- Where: `diagrams/scenes1.tsx:425` (Watch → tab "Draw it" → step 7; also the Check Q3 Look here jumps here). Every time the Watch reaches the step.
- Why: the step right before says "All the sides are the same length." Saying "length" again ties the two steps, and the picture's "short" / "long" labels. "Not the same" alone could be heard as "not the same shape".
- Rewrite: `It looks lopsided. Its <B>sides</B> are not the same length.` (4 + 7 words). Update the `vocabulary.md` lopsided row to match.

**SHE3-03 · Polish · The tick-mark lines don't say what a mark means; the Practice caption's "its" has no shape.**
- Where:
  - Watch "Draw it" step 5: `diagrams/scenes1.tsx:413` "Each side has a mark. All the sides are the same length."
  - Practice → Angles and sides → Show me (last frame): `diagrams/scenes1.tsx:525` "Each side has a mark. All its sides are the same length." The voice says the Show me line instead: "Shape A has 5 angles. Its sides are all the same length." (`units/ClassifyingShapesByAttributes.tsx:794`). The caption's "its" points back to a caption that is no longer on the screen.
- Why: a student can read "has a mark" as the reason the sides are the same. Same marks *show* same length. Caption and spoken line should say the same thing.
- Rewrites:
  - Watch: `The same mark is on each <B>side</B>. Same marks mean the same length.` (8 + 6 words). If that is too much, keep the current two sentences.
  - Practice caption: `` <>Each <B>side</B> of shape {letters[count]} has the same mark. All its <B>sides</B> are the same length.</> `` (it then matches the spoken "Shape A … Its sides are all the same length.").

**SHE3-04 · Polish · Practice "Draw a shape" stories use "it" / "its" before the shape is named.**
- Where: `units/ClassifyingShapesByAttributes.tsx:621`. Click path: Unit 1 → Practice → Draw a shape. The story is read first, before the prompt names the shape.
  - Name-first half: "Count its angles. Then draw it." (then the prompt: "How many angles does a pentagon have?")
  - Count-first half: "Name it. Then draw it." (then: "A shape has 5 angles. What is it?")
- Why: a pronoun with nothing before it (english-learners.md: say the noun first). Grade-2 listeners hear the story before they see the prompt.
- Rewrite: `` story: byName ? <>Count the angles of a {name}. Then draw it.</> : <>Name the shape. Then draw it.</> `` (8 / 3 + 3 words). The name is already in the prompt, so nothing is given away.

**SHE3-05 · Polish · Practice "A cube": the wrong-6 line is 3 sentences, and the hint says "faces with no number" (the numbers are on the tiles, not on the faces).**
- Where: `units/ClassifyingShapesByAttributes.tsx:692` (hint), `:698` (wrong 6). Click path: Unit 1 → Practice → A cube, when the story is "2 faces have numbers." (or 4) → type 6, or tap the hint. About half the cube problems. Screenshot `r2-fix-cube.png`: the cube's faces are blue, and the numbers 1, 2 are on the tiles beside the cube.
- Current:
  - wrong 6: "6 is all the faces. 2 have numbers already. How many more?" (grade-2 feedback limit is 1 short sentence; the last sentence repeats the prompt).
  - hint: "Count the faces with no number. Count the faces you can't see too."
- Rewrites:
  - wrong 6: `` `6 is all the faces. Count only the new faces.` `` (5 + 5 words; "new faces" is the show-it's word).
  - hint: `Count the faces that are not blue. Count the faces you can't see too.` (the numbered faces stay blue in every frame). Keep the current hint if the fixer prefers the story's word "numbers".

### Shared speech (other labs; not caused by this round)

**SHE3-06 · Polish · Ask user · Two "A" labels in MM1 still read "uh".**
- Where: MM1 Exponents & Expressions `units/WritingReadingExpressions.tsx:410, 415`, `units/WritingReadingExpressionsTest.tsx:77`. Lines: `"Subtract A from B" means B − A — …` and the prompt `In general, "subtract A from B" means...`.
- Now spoken: "Subtract **ay** from B means B minus **A**, …" and "In general, subtract **A** from B …". The 2nd label (before "—") and the label after the lowercase "subtract" are left as "A", which the voice reads "uh". Older gap, not caused by SHE2-13; MG5 Shapes is not affected.
- Proposed (shared, needs Mr. Lee's OK like SHE2-13): in `isLetterA`, add "from" to `AFTER_LETTER` (the article never comes before "from") and treat "—" / "–" like the other punctuation in the end check (`/^[.,?!;:)—–]/`). Rerun the same all-`src/` scan; only these 3 lines should change.

## 4. What's working well

- All 14 round-2 English items are fixed, and the 5 lead calls were carried out as written.
- New lines are short and concrete: "Dot 4 is on a side. Sides meet only at the angles." names the dot that has the ring; "Look at one face. Count its sides." points to the picture and doesn't say "square".
- The Unit 2 "Yes, same size" show-it now does what its words say ("Lay one part on the next one. It fits.").
- No plural or a/an slips in any generated line (sandwiches, faces, "1 dot" / "N dots" counter).
- The new Test Q8 ("Which face makes a pair with the back face?") uses only words the Watch "A cube" teaches, and its picture names the face.
- The shared "A" rule fixed about 40 letter-label lines in MG10 alone, with no article changed anywhere.
- `vocabulary.md` is complete for this round: every new phrase ("the new faces", "a mark on each side", "short" / "long", "Angles and sides", the dot lines, "covers more") has a row or a note.

## 5. Out of my lane (for the curriculum checker)

- SHE3-01 is a picture fix (number labels on the "Not thirds" first frame).
- `DotGridDraw.tsx:122`: the screen-reader label still says "N of {target} dots tapped" when `showTarget` is off (SHC2-08), so a VoiceOver user hears the count. Not read by the app's voice.
- `scenes1.tsx:235, 292` code comments still call the counted-on faces "green"; they are violet. Comments only.
- Practice "A cube": the hint frame outlines every hidden face in violet, including a hidden face that already has a number (the back, when 2 have numbers). Check that this doesn't read as "count this one".

## 6. Guideline gaps (proposed, not edited)

- `checklist.md` §2 (generated text): "A story is read before the prompt: don't start it with 'it' / 'its'. Name the thing first (for example, 'Count the angles of a pentagon. Then draw it.') (from MG5 Shapes round 3, 2026-12-04; all grades)."
- `math-language-traps.md` §8: "After a change to the shared voice rules, compare `speakableText` before and after on every capital-'A' line in `src/` and list each changed line (from MG5 Shapes round 3, 2026-12-04; all grades)."

## 7. What I could not check

- Real iPad / iOS voice: I checked `speakableText`, not the speech engine.
- I did not open the app. I read the changed code and the round-2 screenshots (`r2-fix-cube.png`, `r2-fix-dots.png`, `r2-fix-draw.png`, `r2-fix-grid.png`).
- I did not rerun the brute-force generator harness; the fixer's round-2 run (0 plural slips, 0 printed answers) covers it, and I read every new template at its smallest and largest values.
