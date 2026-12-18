# MG8 Lines, Angles & Shape Classification: English check, round 2 (re-review)

- **Lab:** MG8 Lines, Angles & Shapes (`MG8_LinesAnglesAndShapeClassificationLab`), round 2 re-review after the round-1 fixer pass (`round-1-fixes.md`).
- **Date:** 2026-12-17
- **Grade assessed:** 4 (4.G.1–3), limit 18 words a sentence. Text a student reads alone is also checked against **grade 3** (15 words; passive and relative clauses kept rare).
- **Audience:** students working at grade-4 level, any age, alone on an iPad, read-aloud on.
- **Read:** `round-1-merged.md`, `round-1-fixes.md`, `round-1-english.md`; every changed unit, Test, diagram and lib file; plan.md and vocabulary.md.
- **Script:** `node scripts/english-check.cjs --grade 4 …`: 646 strings, **0 over 18 words** (median longest sentence 5–7 words), 9 flags, all checked: 6× "At which vertex…" (a question word, not a relative clause), "Some corners are slanted" (see E2-37), the "neither" caption (fine), "Look at the N." (the letter).
- **Voice:** `speakableText()` run on samples (esbuild bundle of `shared/tts/mathSpeech.ts`), plus a headless Edge pass (port 9363, speech stubbed so every spoken string was logged) of Unit 2 Practice "Parallel sides" (both kinds), "Perpendicular?" and Unit 4 "Special shapes", with wrong answers first, then right. Screenshots in `screenshots/round-2/` (files starting `E2-`; the `p-*` files there belong to the curriculum checker).
- **Not re-raised:** E1-01 ("Right!" for a right No) is waiting for Mr. Lee.

Paths are relative to `src/pages/math-levels/MG8/LinesAnglesAndShapeClassificationLab/` unless they start with `src/`.

## 0. Status of last round's English fixes

| ID | Was | Status | Note |
|---|---|---|---|
| E1-01 | Major | Waiting for Mr. Lee | "Do you agree with Mia?" is in (`units/ClassifyingTriangles.tsx:212`); no line says "Right! She is not right." Not re-raised |
| E1-02 | Major | **Fixed, but caused a new problem** | Prompts and Watch lines use `Seg` and are spoken "A B". New: side-name buttons are read as one run ("C D D eigh B C."), see **E2-25**; the letter A inside "A B" is not given its letter name, see **E2-26**; a few plain "PQ" / spaced "D A" strings are left, see **E2-33** |
| E1-03 | Minor | Fixed | Home and Unit 1 goal: "Name lines, rays and angles." / "Name a line segment, a ray and a line." |
| E1-04 | Major | Fixed | No adjective "close" left; "Close it" stays on the button (verb). "Turn the ray in.", "Almost square is not a right angle.", Test "Angle 2 looks square, but the corner is not square." |
| E1-05 | Minor | Fixed | "Lay the corner checker in it. It is a card with a square corner." (`diagrams/scenes1.tsx:128`) |
| E1-06 | Minor | Fixed | "Tap P and Q. Then add any arrows it needs." |
| E1-07 | Minor | Fixed | Tallies speak "Acute: done. Right: not yet. …" |
| E1-08 | Polish | Fixed | |
| E1-09 | Major | **Fixed, but caused a new problem** | "neither" is taught in the Watch ("We call that neither."). New: the same unit now also uses "neither" for "not either line" ("neither line", "fits at neither crossing"), see **E2-29** |
| E1-10 | Major | **Fixed, but caused a new problem** | "steps" is gone and the hint gives the move from P. New: "Swap the numbers and **turn**" does not say what turns, see **E2-31** |
| E1-11 | Minor | Fixed | `sqApart`: "1 square apart" |
| E1-12 | Minor | Fixed | "BC meets AB at B. They are not parallel." |
| E1-13 | Minor | Fixed | "Count the gap at dot 1 and at dot 2." |
| E1-14 | Minor | Fixed | `aAn`: "Make an obtuse scalene triangle." |
| E1-15 | Minor | Fixed | "What is the most right angles one triangle can have?" |
| E1-16 | Minor | Fixed | "Name this triangle by its angles and by its sides." |
| E1-17 | Polish | Fixed | Lengths carry "cm" |
| E1-18 | Major | **Fixed, but caused a new problem** | One-blank sentence is in, but it ends "What number goes in **the box**?", see **E2-28** |
| E1-19 | Major | Fixed | Side strip: "Look at the side strip. It is as long as side AB. Does it match every side?" (browser checked) |
| E1-20 | Minor | Fixed | "What does every rectangle have?" |
| E1-21 | Polish | Fixed | "the Rhombuses ring"; "It is a X. A smaller ring fits it. Find the smallest ring." |
| E1-22 | Minor | Fixed | One phrase: "Think about folding on the line. Does each part land on a matching part?" |
| E1-23 | Minor | Fixed | "1 up-and-down fold, 1 side-to-side fold and 2 corner-to-corner folds. 4 lines." |
| E1-24 | Polish | Fixed | "Find both lines of symmetry." |
| E1 note (plan Q4) | Minor | Fixed | |
| E1 note (shell comment) | Minor | Fixed | |

**Totals:** 19 Fixed, 4 Fixed but caused a new problem (E1-02, E1-09, E1-10, E1-18), 0 Not fixed, 1 waiting for Mr. Lee (E1-01).

## 1. Verdict

**Not ready: 0 Blocker, 3 Major.** The round-1 fixes landed well: sentences are still short, "close", "steps", "the card", "full name" and "at least how many" are gone, and the new corner-checker tool line, side strip and wrong-tap reasons read clearly. The three Majors are new: (1) the new **Perpendicular sides** Practice kind is titled **"Parallel sides"** (and sits under the "Parallel sides" tab), so the title says the opposite of the question; (2) side-name answer buttons are **read aloud as one run** ("C D D eigh B C."), so a listener cannot tell the choices apart; (3) the spoken "A B" leaves the letter A as a bare "A", which voices can read as the word "a" ("side uh B").

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Points, Lines, Rays & Angles | Strong (0%) | Strong | Strong | n/a | OK ("You drew ray PQ.") | Strong |
| Unit 2 Parallel & Perpendicular | Strong (0%) | OK | OK ("neither line", "turn") | n/a | **Weak** (side buttons run together, "A B") | OK (title vs question) |
| Unit 3 Classifying Triangles | Strong (0%) | OK ("It fits one corner.") | Strong | Strong (Mia claim) | Strong | Strong |
| Unit 4 Classifying Quadrilaterals | Strong (0%) | Strong | OK ("the box", "slanted") | n/a | OK ("side A B") | Strong |
| Unit 5 Lines of Symmetry | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Module Test | Strong (0%) | Strong | inherits E2-28 | n/a | inherits E2-25, E2-26 | Strong |

## 3. All findings

New IDs start at E2-25 (round 1 ended at E1-24).

### Unit 2: Parallel & Perpendicular Lines

**E2-27 · Major. The "Perpendicular sides" problem is titled "Parallel sides".**
- **Where:** `units/ParallelPerpendicular.tsx:716` (`perpSideProblem`, `title: "Parallel sides"`); it is also filed under the kind tab "Parallel sides" (`:882`, the kind's buckets are `inShape` "Parallel sides" and `perpSide` "Perpendicular sides"). App path: Unit 2 → Practice → tab "Parallel sides" → New problem until the question says "perpendicular". Screenshot `screenshots/round-2/E2-u2-perpside-title.png`.
- **The exact text:** title "Parallel sides" above "Look at the sides of the shape." and "Which side is **perpendicular** to side AB?"
- **How often:** about half of all "Parallel sides" tab problems and every `perpSide` draw in Mixed.
- **Breaks:** checklist §3 "Also check (2026-12-04)": "a Practice title asks what its story asks"; grade-4.md → Math words (parallel and perpendicular are the two words this unit teaches apart, so the title points the wrong way at the exact word in the question).
- **Rewrite:** title **"Perpendicular sides"** (`:716`). Tab label: **"Sides of a shape"** (the Watch tab's name), or split into two tabs "Parallel sides" / "Perpendicular sides".

**E2-25 · Major. Side-name answer buttons are read as one run.**
- **Where:** every side-name choice built with `namedChoice` (`units/testKit.ts:87`): Practice "Parallel sides" and "Perpendicular sides" (`units/ParallelPerpendicular.tsx:608` `sideChoice`), Unit 2 Test `parSideQ` / `perpSideQ` (`units/ParallelPerpendicularTest.tsx:100–165`) and the Module Test. Checked in the browser: tapping the question's speaker says **"Which side is perpendicular to side A B? C D D eigh B C."** One sentence, no pause between names. Text buttons in the same lab are read with a stop after each ("both lines. the green line. neither line. the orange line.").
- **Why:** the buttons are picture-choice buttons that carry `data-tts-say` on the `<button>` itself (`choice choice-pic`, `data-tts-say="A B"`). `shared/tts/reading.ts:134` pushes a `data-tts-say` element as one word and returns before the block break (`brk`) that BUTTON would get, so no period is added.
- **How often:** every side-name question (2 per Unit 2 Test sitting, about 1 per Module sitting, every "Parallel sides" tab problem).
- **Breaks:** traps §8 / checklist §3 "Voice": word-only answer buttons must be spoken, and spoken so they can be told apart.
- **Rewrite (pick one):** in the lab, end each spoken name with a stop: `namedChoice` / `sideChoice` choice text "A B." is not good (it shows in the answer chip), so give the **display** node the stop instead: `<Seg n="AB" />` with `data-tts-say="A B."` only inside answer buttons. Or (shared, narrow, list it): in `reading.ts` `visit`, after pushing a `data-tts-say` element that is a BLOCK tag (BUTTON), call `b.brk()`. Check that the MG5 picture buttons ("Picture A") still read the same.

**E2-26 · Major (needs a real-iPad listen). The letter A inside "A B" is not given its letter name.**
- **Where:** every `Seg` name and spaced choice that starts with A: "side **A B**" (the most common side: `i = 0`, the side strip line "It is as long as side AB." on every Unit 4 Special shapes problem and the Unit 4 Watch, Unit 2 Check Q3 "Which side is parallel to side AB?"), Unit 1 "Draw line segment A B." (name pair A, B).
- **What the voice gets:** `speakableText("Which side is parallel to side A B?")` → unchanged ("side A B"). `speakableText("D A is …")` → "D eigh is …". `isLetterA` (`shared/tts/mathSpeech.ts:217`) does not treat "A" before a capital letter as the letter, so the voice may say "side uh bee" (the reason `LETTER_A = "eigh"` exists, MME2-02 / MG7 Division).
- **How often:** about a quarter of side questions, every Special shapes wrong tap or hint, every Unit 4 Watch.
- **Breaks:** traps §8 (a capital letter as a name is spoken oddly); E1-02's own fix.
- **Rewrite:** in `Seg` (`diagrams/kit.tsx:52`), speak "A" as "eigh": `data-tts-say={n.split("").map((c) => (c === "A" ? "eigh" : c)).join(" ")}`, and the same in `figDraw.ts:53` `said` and the spaced choice text. Or (shared, list it) in `isLetterA`: a capital A followed by a space and one capital letter that ends the word is the letter.

**E2-29 · Minor. "neither" now has two meanings in Unit 2.**
- **Where:** taught meaning (Watch, `diagrams/scenes2.tsx:145, 200`): "Not parallel and not perpendicular. We call that neither." Second meaning, "not either of the two lines": answer button **"neither line"** (`units/ParallelPerpendicular.tsx:100, 511`; Test `ParallelPerpendicularTest.tsx:24`), Show me "The checker fits at **neither crossing**." (`:564`), wrap-up "**Neither line** is perpendicular to the blue line." (`:596`), Watch caption "Neither line crosses the blue line at a right angle. **Neither is** perpendicular to it." (`diagrams/scenes2.tsx:293`).
- **Breaks:** math-language-traps.md §1 (one word, two meanings in one lab); grade-4.md → Grammar ("neither/nor" kept rare, 5th).
- **Rewrite:** keep "neither" for the relation only. Button: **"no line"** (beside "both lines"). Show me: "The checker does not fit at either crossing." → simpler: "**The checker fits at no crossing.**" Wrap-up / caption: "**No line is perpendicular to the blue line.**" / "No line crosses the blue line at a right angle."

**E2-30 · Minor. Two wrong-choice reasons in "Which line is perpendicular to the blue line?" are false for some draws.**
- **Where:** `units/ParallelPerpendicular.tsx:571–576`.
  - "neither line" tapped: "Check each crossing on the blue line. **The checker fits at one of them.**" False when the answer is "both lines" (browser: the answer was both; this line played).
  - "the green line" tapped when the answer is "both lines": "Lay the checker where the green line crosses the blue line. **Look for a gap.**" There is no gap there; the green line *is* perpendicular, so the line tells a right idea is wrong.
- **Breaks:** checklist §3 "Fixed reasons inside generators" (a reason must be true for every draw).
- **Rewrite:** "neither line": "**The checker fits at a crossing on the blue line. Look again.**" A single-line pick when the answer is "both lines": "**That line is perpendicular. Check the other line too.**" A single-line pick that is wrong: keep "Lay the checker where X crosses the blue line. Look for a gap."

**E2-31 · Minor. "Swap the numbers and turn."**
- **Where:** Watch `diagrams/scenes2.tsx:217` "Swap the numbers and turn. From P, go 1 right and 2 up."; Look here `units/ParallelPerpendicular.tsx:52` "Look here. Swap the numbers and turn."; Draw it hint `diagrams/linesDraw.tsx:48` "The blue line goes 2 right and 1 down. Swap the numbers and turn for your line: from P, go 1 right and 2 up."
- **Breaks:** checklist "Text vs. picture" and §3 "Untaught words": nothing on screen turns, and "turn" in this unit already means turning a line (Now you try buttons "Turn one way"). What changes is down → up.
- **Rewrite (the step always points right, so the up/down word flips):** Watch: "**Swap the numbers. Down becomes up. From P, go 1 right and 2 up.**" Look here: "Look here. Swap the numbers. Down becomes up." Hint (generated): "The blue line goes 2 right and 1 down. For your line, swap the numbers and change down to up: from P, go 1 right and 2 up." (Use "up to down" when the blue line goes up.)

### Unit 4: Classifying Quadrilaterals

**E2-28 · Minor. "What number goes in the box?"**
- **Where:** `units/ClassifyingQuadrilateralsTest.tsx:121` (Unit 4 Test and Module Test "Every?" follow-up when the shape is a trapezoid; also Practice "Every?" through `FACTS`). The voice says "…at least blank pair of parallel sides. What number goes in the box?"
- **Breaks:** grade-4.md → Watch for: "☐ is 'the blank', never 'the box'" (Mr. Lee 2026-12-07, grades 3 and up). In this unit "box" is also not a shape word.
- **Rewrite:** "A trapezoid has at least ☐ pair of parallel sides. **What number goes in the blank?**"

### Unit 1 and whole lab (E1-02 leftovers)

**E2-33 · Minor. A few names are still plain text or show spaced letters.**
- **Where:**
  - `units/PointsLinesRaysAngles.tsx:728` Practice explain "You drew ray PQ." and `:731` result text "ray PQ" (plain strings; the voice gets "PQ" as one word: `speakableText` leaves it unchanged).
  - `units/PointsLinesRaysAnglesTest.tsx:195` Test review "A ray PQ has one arrow, past Q." and result text `${kind} PQ` = "**segment** PQ" (vocabulary.md says "always 'line segment', never 'segment' alone").
  - The answer chip after a side choice shows **"D A"** with a space right above "DA is perpendicular to AB." (screenshot `E2-u2-perpside-2nd.png`): the spaced choice text is shown, not only spoken. Same for Unit 2 Test review chips.
- **Breaks:** traps §8 (E1-02); vocabulary.md (line segment); english-learners.md (one form per name).
- **Rewrite:** give these the `said()` / `Seg` node ("You drew ray <Seg n="PQ" />."); Test review "Ray PQ has one arrow, past Q." / "A line segment has no arrows."; result text "line segment PQ" (with a `Seg`-style spoken form if the review reads it). Show the chip with the display node (`Seg`), or keep the choice text unspaced and put the spacing only in the spoken form.

### Unit 3: Classifying Triangles

**E2-34 · Minor. "It fits one corner." right after "Is it a right triangle?"**
- **Where:** `units/ClassifyingTriangles.tsx:558` Show me "It fits one corner." / "It does not fit any corner."; `:413` Show me "It fits one corner: a right triangle."
- **Breaks:** checklist "One name per part" / pronouns: "it" in the prompt is the triangle; here "it" means the checker, so it reads "the triangle fits one corner".
- **Rewrite:** "**The corner checker fits one corner.**" / "The corner checker does not fit any corner." / "The corner checker fits one corner: a right triangle."

### Unit 5: Lines of Symmetry

**E2-32 · Minor. "The corner-to-corner folds do not match." is false for a rhombus and odd for a letter.**
- **Where:** `units/LinesOfSymmetry.tsx:336` `countSlip`: when the answer is 2 and the student types 4. Shapes with 2 lines (`lib/unit5Gen.ts`): rectangle (true), **rhombus** (its 2 lines *are* the corner-to-corner folds, so the line is false), **H shape** and the letter H (no corner-to-corner fold idea).
- **Breaks:** checklist §3 "Fixed reasons inside generators".
- **Rewrite:** by shape: rectangle "The corner-to-corner folds do not match."; rhombus "**The up-and-down and side-to-side folds do not match.**"; H / others "Some of those folds do not match. Check each one."

### Polish

**E2-35 · Polish. Unit 2 "neither" lines say it two ways.**
- `units/ParallelPerpendicular.tsx:51` Look here "Not parallel and not perpendicular **is called** neither." (passive) vs the Watch "**We call that** neither." → "Look here. Not parallel and not perpendicular: we call that neither." (checklist "A taught cue keeps its words").
- `diagrams/scenes2.tsx:200` "**Tip** the green line a little." → "**Turn** the green line a little." (the Now you try buttons say "Turn").

**E2-36 · Polish. Numbers without their unit.**
- `units/ParallelPerpendicular.tsx:492, 496` "The gap is 3 at both dots." / "The gap is 3, then 1." and Test `ParallelPerpendicularTest.tsx:45` "No. The gap is 3, then 1." → "The gap is 3 squares at both dots." / "The gap is 3 squares, then 1 square." (use `sqApart`-style plurals).
- `:846` wrap-up "Your line keeps a gap of 3 from the blue line." → "Your line stays 3 squares from the blue line." (1 → "1 square").
- `units/ClassifyingTriangles.tsx:506` explain "8." for "How long is each side?" → "8 cm."

**E2-37 · Polish. A taught cue changes its words.**
- `units/ClassifyingQuadrilaterals.tsx:341` "Some corners are **slanted**. The checker does not fit there." Units 1 and 2 say "Some corners only look square. Look for a gap at the checker." Use that.
- `units/ClassifyingTriangles.tsx:568, 576` "biggest angle" (prompt) vs "**widest corner**" (hint), and "The angle at A is **smaller**." (smaller than what?) → hint "Find the biggest angle. It is across from the longest side."; reason "The angle at A is not the biggest. Look again."
- `units/ClassifyingTriangles.tsx:491` "Do not trust your eyes." (idiom) → "Do not go by how it looks. Read all 3 lengths."

**E2-38 · Polish. A typed miss falls through to the engine's "Look at the diagram".**
- `units/ParallelPerpendicular.tsx:591`: in "How many right angles are in the picture?", 0 typed when the answer is 4 or 8 gets the shared line "Not yet. Look at the diagram and try again." ("diagram" is never used in this lab; it says "picture"). Add a lab reason for x < k: "**Lay the checker at each crossing. It fits at more of them.**"

## 4. What's working well
- Still 0 of 646 strings over 18 words; median 5–7 words.
- The new tool line "Tap a corner to lay the corner checker in it." is short and the same everywhere.
- Wrong Yes / No taps now give a real reason ("Watch. The side strip matches every side.", "That side meets it at B. They are not parallel.", "That side is across from it. They do not meet at a corner."), each a statement, not a question.
- "Do you agree with Mia?" removes the "Right! She is not right." clash.
- The side strip line "It is as long as side AB. Does it match every side?" names the tool, links it in one line, and asks one thing.
- Plurals at 1 are handled in all the new text ("1 square apart", "1 corner", "1 right angle", "1 pair").
- vocabulary.md is up to date (corner checker as a tool, neither, side strip, "go … right and … up").

## 5. Out of my lane (for the curriculum checker)
- In "Perpendicular sides", after the side is picked the picture marks the right angle at that corner while the next step asks "How many right angles does the shape have?" (`E2-u2-perpside-2nd.png`); it shows one of them, not the count.
- The Practice retry ("Try one like it") keeps a student on the same kind of problem after any wrong tap, including a first-tap wrong Yes / No that only played the show-it; check this is intended.

## 6. Guideline gaps
- **math-language-traps.md §8**, add: "**Answer buttons with a spoken form** (`data-tts-say` on the button) are read with no stop between them ("C D D A B C"). Each button's spoken form must end the sentence, or the reader must break after it (from MG8 Lines, Angles & Shapes E2-25, 2026-12-17; all grades, any lab with letter or picture buttons)."
- **math-language-traps.md §8**, add after the capital-letter line: "**A spoken name that starts with A** ("A B", "A C") spells A as the letter ("eigh B"); a bare "A" before a capital is read as the word "a" (from MG8 Lines, Angles & Shapes E2-26, 2026-12-17; grades 3 and up, any lab that names sides, points or pictures)."
- **checklist.md §3 "Also check"**, add: "**A Practice title names the kind's question word.** When one tab holds two kinds (parallel / perpendicular), each problem's title matches its own question (from MG8 Lines, Angles & Shapes E2-27, 2026-12-17; all grades)."

## 7. What I could not check
- How iOS voices say "A B", "D A", "PQ" (E2-26, E2-33); only the text sent to the voice and the browser's spoken log were checked.
- Whether the Check's side buttons (`PickCheck` with `sideOpt`, Unit 2 Check Q3) run together like the engine buttons do; only the Practice engine buttons were captured in the browser (the Test uses the same engine buttons).
- Real students; the 820×1180 layout (not English).
