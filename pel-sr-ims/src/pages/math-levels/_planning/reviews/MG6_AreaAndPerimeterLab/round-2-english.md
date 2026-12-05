# MG6 Area & Perimeter: English check, round 2 (2026-12-05)

- **Lab:** MG6 Area & Perimeter (`MG6/MG6_AreaAndPerimeterLab.tsx` + `MG6/AreaAndPerimeterLab/`), after the round 1 fixes (`round-1-fixes.md`).
- **Grade assessed:** 3rd (`grade-3.md`: 15-word sentences, 4-sentence problems, no property names). Read-alone text also checked against **2nd** (`grade-2.md`: 12 words, no passive, no relative clauses, no long noun phrases).
- **Read-aloud:** on (decision 4), so the voice was checked too.
- **Approved lead calls (not re-reported):** "long" is the top (across) and never shorter than "wide" (M10); no "by" and no "cut off", "cut" means split into parts (M11). The fixer wrote the corner story as "This shape is 4 rows of 6 with a corner missing." rather than "One corner square is missing." That is right: the corner is often more than one square (2 rows of 2), so "one corner square" would be false. Counted as Fixed.
- **How:**
  - `node scripts/english-check.cjs --grade 3 <shell> <lab folder> --all`: 738 strings, 17 flagged, **0% over the length limit** (task median 6 words). The 17 flags are the 14 "whole" homophone notes (always "the whole area / bottom / shape" over a picture) and 3 false "1 points" plurals (shapes always have 4–5 sides). None is a finding.
  - Read every unit file, every Test file, the Module Test list, `CutPick.tsx`, `apKit.tsx` and all 5 scene files. Read the shell's student text.
  - Ran the real `speakableText()` (`shared/tts/mathSpeech.ts`, bundled with esbuild in the scratchpad) on 41 new or rewritten lines (choose-the-cut miss lines, the pick-the-cut wrap-up, the corner story, Stairs, one-more-row, 1-unit-longer, the long/wide Watch, Unit 5 stories).
  - **No screenshots** this round: the fixer's `screenshots/r1f-*.png` cover the new screens, and nothing here needs a picture to judge. No vite server was started.
  - No lab or shared file was edited.
- Click path for every item: Levels → MG6 → Area & Perimeter → unit in the left rail → Explore (Watch / Now you try / Check for Understanding), Practice, or Test. Module Test is the last item in the rail. Paths are relative to `src/pages/math-levels/MG6/AreaAndPerimeterLab/`.

## 0. Status of the round 1 English findings

**31 Fixed, 1 Partly fixed (E1-18), 0 Not fixed, 0 caused a new problem.**

| ID | Round 1 | Status | Checked at |
|---|---|---|---|
| E1-01 | × not spoken "times" | **Fixed** (lead). "4 × 8 = 20 + 12 = 32" is spoken "4 times 8 equals 20 plus 12 equals 32". | `shared/tts/mathSpeech.ts` |
| E1-02 | "the side marked ?" | **Fixed.** "How long is the side with the question mark?" / "the top with the question mark". No bare " ?" is left. | `units/AreaMultiplyingSideLengthsTest.tsx:57`, `units/CompositeRectilinearAreasTest.tsx:83`, `units/PerimeterTest.tsx:120`, `:136` |
| E1-03 | long / wide flip | **Fixed.** `size()` gives Cn > R (`units/AreaMultiplyingSideLengths.tsx:380`, Test `:15`); U5 `rectSize` returns long ≥ wide; U4 says "How long is the pink part's top?" (`units/CompositeRectilinearAreas.tsx:149`, `:820`). The rug Watch teaches it (`diagrams/scenes2.tsx:64-77`, see E2-39 for wording). | |
| E1-04 | "4 by 6 … cut off … Then what?" | **Fixed.** "This shape is 4 rows of 6 with a corner missing. We fill in the corner. Do we add the corner or take it away?" (`units/CompositeRectilinearAreas.tsx:273`); Practice `:908`; Test `units/CompositeRectilinearAreasTest.tsx:158`. | |
| E1-05 | "The grass covering it is 28" | **Fixed.** "… Grass covers it. How much space does the grass cover?" (`units/PerimeterTest.tsx:48-50`, `:71`). | |
| E1-06 | "How do we say the stickers?" | **Fixed.** "How much space do the stickers cover? Pick the right words." (`units/Perimeter.tsx:569`, `:629`); U2 Check Q4 `units/AreaMultiplyingSideLengths.tsx:233`. A nearby hint in the same story has a new agreement slip, reported as E2-34. | |
| E1-07 | "the part 3 wide" | **Fixed.** "Cut it after 5. What is the area of the part on the right?" (`units/AreaDistributivePropertyTest.tsx:78`). | |
| E1-08 | "How long is it?" copies the story | **Fixed.** "A rug covers 21 square feet. One side is 7 feet. How long is the other side?" (Practice `units/AreaMultiplyingSideLengths.tsx:609-637`, Test `units/AreaMultiplyingSideLengthsTest.tsx:137`). | |
| E1-09 | Show me says "Leo … his" | **Fixed.** `splitFrames(..., { name })`, "{name} cut 4 rows of 8 after 5. Look at the pink part." (`diagrams/scenes3.tsx:71`, `units/AreaDistributiveProperty.tsx:817`). The Check keeps "Leo … his" (`:253`), which is correct for Leo. | |
| E1-10 | "count" two ways, "edge" | **Fixed** (`units/UnderstandingAreaAsTiling.tsx:171`). | |
| E1-11 | "Which shape has more area?" when "The same" | **Fixed** everywhere ("Which has more area, or are they the same?"). | |
| E1-12 | Passive / "laid" (U1) | **Fixed.** | |
| E1-13 | "Slide them into place" for one square | **Fixed** (`diagrams/scenes1.tsx:137`; diagnose `units/UnderstandingAreaAsTiling.tsx:643`). | |
| E1-14 | "Row 1 has 1 squares" | **Fixed** (`diagrams/scenes1.tsx:433`). | |
| E1-15 | "Type the square units" | **Fixed** (`units/UnderstandingAreaAsTiling.tsx:470`). | |
| E1-16 | "two times" | **Fixed** (`diagrams/scenes1.tsx:127`; shell `:121` "twice"). | |
| E1-17 | Key Idea example is a Practice answer | **Fixed** (`units/AreaMultiplyingSideLengths.tsx:785-789`). | |
| E1-18 | "What is the green part?" with no noun | **Partly fixed.** Every Check, Now you try and Practice line now says "What is the area of the … part?". One Test line was missed: see E1-18 below. | `units/AreaDistributivePropertyTest.tsx:118` |
| E1-19 | "How many rows is the pink part?" | **Fixed** (all 7 places, plus the Watch caption `diagrams/scenes4.tsx:195`). | |
| E1-20 | "= ? What" run together | **Fixed.** No "= ☐ [A-Z]" or "= ? " is left; spoken "… equals blank. What is the whole area?". | |
| E1-21 | Passive (U3–U4) | **Fixed.** | |
| E1-22 | "The same 4 rows of 8, cut two ways." | **Fixed** (`units/AreaDistributiveProperty.tsx:899`, `diagrams/scenes3.tsx:190`). | |
| E1-23 | "the tall / short part" | **Fixed** (U4 Test says green / pink part). | |
| E1-24 | "What is left of 20?" | **Fixed** ("Take 14 away from 20."). See E2-44 for a small grammar polish in the same line. | |
| E1-25 | "Both have a perimeter…" | **Fixed** (`units/Perimeter.tsx:215`). | |
| E1-26 | "The top is on 2 sides." | **Fixed** (`units/Perimeter.tsx:737`). | |
| E1-27 | "laid right" | **Fixed.** | |
| E1-28 | "Which" with no noun | **Fixed** ("Which number sentence …?" in all four places). | |
| E1-29 | Unit 5 goal | **Fixed** (`units/Perimeter.tsx:864`). | |
| E1-30 | "Each side across is the same." | **Fixed** (`diagrams/scenes5.tsx:108`). | |
| E1-31 | Unit 1 Key Idea | **Fixed** (`units/UnderstandingAreaAsTiling.tsx:871`). | |
| E1-32 | "Around is a length." | **Fixed** (`units/Perimeter.tsx:630`, `units/PerimeterTest.tsx:73`). | |

## 1. Verdict

**Ready on English: 0 Blockers, 0 Majors.** All 9 round 1 Majors are fixed, and the new text (Choose the cut, Pick the cut, the corner story, Stairs, one more row, 1 unit longer, the long/wide Watch) is short, clear and reads correctly aloud. What is left: 6 Minors and 7 Polish items. The most important Minor is E2-33: the Choose the cut miss line marks a working cut wrong without saying it works. That goes against what the unit teaches ("The cut does not change it.").

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Cover a Shape | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 2 Rows × Squares | Strong (0%) | Strong | Strong (long / wide taught once) | Strong | Strong | Strong |
| Unit 3 Split a Rectangle | Strong (0%) | Strong | OK (E2-35) | Strong | Strong | Strong |
| Unit 4 Shapes Made of Rectangles | Strong (0%) | OK (E2-36) | Strong | Strong | Strong | Strong |
| Unit 5 Perimeter | Strong (0%) | OK (E2-34) | Strong | Strong | Strong | Strong |
| Module Test | Strong (0%) | Takes the Test items above (E1-18's line reaches it) | | | | Strong |

## 3. All findings

Severity: **Blocker**, **Major**, **Minor**, **Polish** (same scale as the curriculum checker).

### Unit 3: Split a Rectangle to Find Area

**E2-33 · Minor · Choose the cut: the miss line calls a working cut wrong**
- **Where:** Practice "Choose the cut", the tap step: `units/AreaDistributiveProperty.tsx:645`. Click path: Unit 3 → Practice → "Choose the cut" → tap any dashed line except after 5 or after Cn − 5. It comes up on every wrong tap. With 7–9 in a row there are 4–6 such lines, so it is the most common first answer in this bucket.
- **Text:** "That cut makes rows of 3 and rows of 4. Cut so one part has rows of 5." (spoken the same). It shows in wrong-answer red with ✗.
- **Problem:** the unit has just taught that any cut works ("The cut does not change it.", `:241`; "The parts always add up to the whole.", `:940`), and this bucket's own wrap-up says "A cut after 3 works too." (`:737`). A student who cut after 4 hears that they were wrong but not why. The message describes the cut ("rows of 3 and rows of 4") but never says the cut is fine, only harder to add. A weaker reader takes ✗ to mean "that cut gives the wrong area".
- **Breaks:** checklist §3 "Switches" / "Text vs. picture" (a line must stay true with the rest of the unit); traps §1 (the word "cut" now carries "wrong").
- **Rewrite:** "That cut works too. But rows of 5 are easy to add. Cut so one part has rows of 5." (3 short sentences, max 9 words.) It keeps the goal and doesn't give the line away. (The curriculum checker may want this to be a soft "Try again" with no ✗. See Out of my lane.)

**E1-18 (reopened) · Minor · Unit 3 Test: "What is the pink part?"**
- **Where:** Test Q7 `units/AreaDistributivePropertyTest.tsx:118` (`twoCutsQuestion`). It is also a Module Test item (`units/ModuleTest.tsx` imports it), so it comes up in every Unit 3 Test and every Module Test.
- **Text:** "Both cuts make 35. In Cut 2, the green part is 15. What is the pink part?"
- **Problem:** Practice asks the same thing as "What is the area of the pink part?" (`units/AreaDistributiveProperty.tsx:926`). This is the one Test line still without "area". The Test gives no help, and "What is the pink part?" can be answered "a rectangle".
- **Rewrite:** "Both cuts make 35. In Cut 2, the green part is 15. What is the area of the pink part?" (16 words over 3 sentences; the longest sentence is 9.)

**E2-35 · Minor · Look here: "Count the area of each cut."**
- **Where:** `units/AreaDistributiveProperty.tsx:30` (LOOK.other). It is read aloud on Check Q3's 1st miss (Cut 1 / Cut 2 / "Do the two cuts make the same area?") and opens the Watch "Another cut". New in round 1 (M1 rewrite).
- **Problem:** a cut is a line. In this unit "cut" means the line or the act of cutting, never a part. "The area of a cut" asks for something that doesn't exist. Elsewhere the lab says "Cut 1 makes 30" (praise) and "Add the parts".
- **Rewrite:** "Look here. Add the two parts for each cut." (It says how to find the answer and gives no number.)

### Unit 4: Area of Shapes Made of Rectangles

**E2-36 · Minor · Cut across: the green part's wrong-answer message names the wrong side**
- **Where:** Practice "Cut and add", picture draws, after the student taps "Cut across": `units/CompositeRectilinearAreas.tsx:579` (`partWhy(gR, gW, across ? l.gh : undefined)`) → `:543`.
- **Text:** a student who types gh × gw (the whole left side, e.g. 5 rows of 3 = 15, where green across is 3 rows of 3) gets "That uses the other part's side. This part has its own side: 3."
- **Problem:** across, the "other part" is the pink bottom (its side is 2). The number the student used is the whole left side of the L, which the across picture hides (`diagrams/scenes4.tsx:145` conceals "left"). The message describes a side that isn't on screen. Cut across is new this round, so this message is new.
- **Breaks:** checklist §3 "Text vs. picture"; builder rule "a wrong-answer message names the mistake".
- **Rewrite (across only):** "That uses the whole left side. Green has its own side: 3." (Down keeps today's text.) For the across pink part (`:594`, gh × Wc = the big rectangle), "That uses the whole left side. Pink has its own side: 2." works too.

### Units 1, 3, 5: Yes / No Checks

**E2-37 · Minor · "Yes!" praise right after a correct "No" tap**
- **Where:**
  - U1 Check Q2: `units/UnderstandingAreaAsTiling.tsx:146` "Yes! There is a gap. A space has no square." (the answer is No).
  - U3 Check Q4: `units/AreaDistributiveProperty.tsx:262-266` "Yes! The pink part needs all 3 rows." (the answer is No).
  - U5 Check Q4, 3rd part: `units/Perimeter.tsx:261` "Yes! Not the same area." (the answer is No).
- Each is a one-time Check item.
- **Problem:** the student tapped **No** and hears "Yes!". On a Yes/No question, a listener (and an English learner) can take "Yes!" as the correct button, and think their No was wrong. The Practice explains already avoid this ("No. There is a gap.").
- **Breaks:** english-learners.md (one word, one job on a screen); traps §1.
- **Rewrite:** use "Right!" on these three: "Right! There is a gap. A space has no square." / "Right! The pink part needs all 3 rows." / "Right! Not the same area." (Keep "Yes!" where the answer is Yes or a number.)

### Unit 5: Perimeter

**E2-34 · Minor · "The stickers covers the inside"**
- **Where:** Practice "Area or perimeter?", the card story (1 of 4 stories, and only on the area step): hint `units/Perimeter.tsx:578` `The ${st.aWord} covers the inside: …`; diagnose `:584` `… The ${st.aWord} covers the inside.`
- **Text:** "The stickers covers the inside: 3 rows of 8." / "22 goes around. The stickers covers the inside."
- **Problem:** subject–verb agreement. The fixer added `aVerb` ("do" for stickers) to the question but not to these two lines.
- **Breaks:** checklist §3 "Generated plurals".
- **Rewrite:** store the verb with the story (`aCovers: "covers"` / `"cover"`) and write `The ${st.aWord} ${st.aCovers} the inside`, giving "The stickers cover the inside: 3 rows of 8."

### Polish

- **E2-38 · Polish · Unit 4 Now you try repeats "Now try the other cut." after both cuts** (`units/CompositeRectilinearAreas.tsx:405`). After the second cut it still says to try the other one. → After the 2nd cut: "Yes! 9 + 8 = 17. Both cuts make 17." (Unit 3's version, "Try another cut. It makes 42 too.", is fine because there are many cuts.)
- **E2-39 · Polish · long / wide Watch frame is two fragments:** "6 feet long: the top. 4 feet wide: the side." (`diagrams/scenes2.tsx:66-76`). → "The top is 6 feet long. The side is 4 feet wide." These are full sentences in the same order as the picture (top first). The voice reads them more naturally too.
- **E2-40 · Polish · Choose the cut story "4 rows of 8. Cut it into two parts."** (`units/AreaDistributiveProperty.tsx:722`): "it" points back to a fragment. → "A rectangle is 4 rows of 8. Cut it into two parts." (matches split5 words-first `:591`).
- **E2-41 · Polish · Look here "The whole bottom, take away the green top."** (`units/CompositeRectilinearAreas.tsx:28`), a fragment. Not new, but it is a spoken line. → "Look here. Take the green top away from the whole bottom."
- **E2-42 · Polish · Vocabulary list is out of date** (`_planning/Grade-3/AreaAndPerimeterLab/vocabulary.md`): row 37 quotes "8 feet long: the top. 2 feet wide: the side." but the rug Watch is 6 by 4 (`units/AreaMultiplyingSideLengths.tsx:33`); row 34 quotes "Add rows until you reach 18: 6, 12, 18." but the missing-side Watch is now 24 with a top of 4 (`:33`, round 1 C1-06). Update both quotes (and to E2-39's wording if taken).
- **E2-43 · Polish · Unit 5 Check Q1 starts with "the garden"** (`units/Perimeter.tsx:88`: "A fence goes around the garden. 9 + 3 + 9 + 3 = ☐."). The sentence that introduces the garden is the picture's first caption (`:75`), which a still Check picture doesn't show, so "the garden" is the first mention. → "A fence goes around a garden. 9 + 3 + 9 + 3 = ☐."
- **E2-44 · Polish · "14 is the sides you know."** (`units/Perimeter.tsx:197`, `:694`): the number and the noun don't agree. → "The sides you know make 14. Take 14 away from 20." (the Test explain already says "The sides you know make …", `units/PerimeterTest.tsx:120`).

## 4. What's working well

- **All 9 round 1 Majors are fixed**, and the fixes read well aloud: "How long is the side with the question mark?" is spoken as written; "× " is "times"; "= ☐. What …" pauses.
- **The new text is at level.** Choose the cut: "Where do you cut? Tap a dashed line. Make the adding easy." Pick the cut: "Cut the shape into 2 rectangles. Tap a dashed line." Corner: "This shape is 5 rows of 7 with a corner missing. We fill in the corner." Stairs: "This shape looks like stairs. We cut it into 3 rectangles." No sentence is over 10 words, and none has passive voice, "by", "cut off" or a relative clause.
- **long / wide is consistent across all 5 units.** Every generator that says "long … wide" draws long ≥ wide, and Unit 4 never uses "wide" for a top.
- **The unit words wait for the pick** in every story ("How much space does it cover?" → "Pick the right words."), with "do" for "the stickers".
- The across-cut caption speaks its arithmetic as words ("5 minus 2 is 3 rows"), and "Adding 7s is hard" is read "sevens".
- The two-cut wrap-up ("You cut down: 12 + 8 = 20. Cut across: 6 + 14 = 20. Both ways make 20 square units.") names both ways in 3 short sentences.

## 5. Out of my lane (for the curriculum checker)

- **E2-33:** whether a non-5 cut in Choose the cut should get ✗ at all. It works mathematically, so a soft "That works, but…" with the step staying open may fit the "two natural strategies" rule better than a wrong mark.
- **Choose the cut, after a wrong tap:** the picture box above the story is empty (the fixer noted it). The rectangle is still in the tap widget below, so it is harmless for reading. But two picture areas, one empty, is a screen-load question.
- **Unit 4 cut across:** the gh label is hidden in the across frames, so a student who saw "5" on the left before tapping no longer sees it. That is fine for the steps, but check that the Show me for green across starts on a frame that shows "3" (it does: `gSide`).

## 6. Guideline gaps (proposed; not edited)

- `checklist.md` §3, "Generated plurals and prepositions", add (from MG6 Area & Perimeter round 2, 2026-12-05; all grades): "When a story pool stores a verb for its question ('do' for *stickers*), use the same stored verb in that story's hint and wrong-answer lines too." (E2-34)
- `checklist.md` §3, new row "Praise on a No answer" (all grades, read-aloud labs): "When the right answer is **No**, praise with 'Right!', not 'Yes!'; 'Yes!' right after a No tap sounds like the other button." (E2-37) **Ask Mr. Lee** whether this is lab-wide or K–2 only. It is a choice of house style.
- `checklist.md` §3, "Loaded questions", add (from MG6 Area & Perimeter U3 round 2; all grades): "In a 'choose your strategy' step, a miss line for a strategy that still works says so ('That works too. But …') before it points to the easier one." (E2-33)

## 7. What I could not check

- Real iPad / iOS voice. `speakableText()` output was checked, not the device voice.
- Generators were read and worked out by hand at their smallest and largest values (and the fixer's brute force covers crashes, repeats and printed answers). I did not re-run a brute force this round.
- No screenshots were taken. The fixer's `r1f-*` set covers the new screens.
- Real students.
