# MG6 Area & Perimeter: English check, round 1 (2026-12-05)

- **Lab:** MG6 Area & Perimeter (`MG6/MG6_AreaAndPerimeterLab.tsx` + `MG6/AreaAndPerimeterLab/`), round 0 build.
- **Grade assessed:** 3rd (`grade-3.md`: 15-word sentences, 4-sentence problems, property names not asked). Read-alone text also checked against **2nd** (`grade-2.md`: 12 words, no passive, no relative clauses, no long noun phrases).
- **Read-aloud:** on (decision 4), so the voice was checked too.
- **Approved calls (treated as fixed, not re-reported):** "3 rows of 7. We write 3 × 7." (decision 1); Unit 3 "Split a Rectangle to Find Area", never "distributive" (decision 3); units in words, never "sq ft" (decision 12); rectangle perimeter "5 + 3 = 8, 8 + 8 = 16", no formula (decision 13).
- **How:** `node scripts/english-check.cjs --grade 3 <shell> <lab folder> --all` (654 strings, 21 flagged, **0 over the length limit**); read every unit file, every Test file, the Module Test, the shell and all 5 scene files; ran the real `speakableText()` from `shared/tts/mathSpeech.ts` (bundled with esbuild in the scratchpad) on sample prompts. No screenshots were taken (the builder's `screenshots/b0-*.png` cover the screens). No lab or shared file was edited.
- Click path for every item: Levels → MG6 → Area & Perimeter → unit in the left rail → Explore (Watch / Now you try / Check for Understanding), Practice, or Test. Module Test is the last rail item.

## 1. Verdict

**Not ready: 0 Blockers, 9 Majors.** The sentences are short (none over 15 words) and the approved calls are all followed. The biggest problems are what students *hear* and two words that change meaning across units. The voice never says "times" for the × sign (a shared speech bug). Four Test prompts end "the side marked ?", which is read aloud as "the side marked what number". "Wide" points down in Units 2 and 5 but across in Unit 4. "4 by 6" and "cut off" appear in Unit 4 and are never taught.

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | OK ("2 times") | n/a | Strong | Strong |
| Unit 1 Cover a Shape | Strong (0%) | OK (passive "is laid", "are drawn") | OK ("edge" untaught, "count" double use) | Strong | OK | Strong |
| Unit 2 Rows × Squares | Strong (0%) | Strong | Weak (long / wide direction) | OK ("How long is it?" giveaway) | Weak (× silent, "marked ?") | Strong |
| Unit 3 Split a Rectangle | Strong (0%) | OK ("How many rows is…", "a part 3 wide") | OK | OK (Test word problem phrasing) | OK ("= ? What") | Strong |
| Unit 4 Shapes Made of Rectangles | Strong (0%) | OK | Weak ("4 by 6", "cut off", "wide", "tall/short part") | OK | Weak ("marked ?") | Strong |
| Unit 5 Perimeter | Strong (0%) | Weak (Test "the grass covering it") | OK ("left" two meanings) | OK ("How do we say the stickers?") | Weak ("marked ?") | Strong |
| Module Test | Strong (0%) | Takes the Test items above (E1-02, E1-04, E1-05, E1-08 reach it) | | | | Strong |

## 3. All findings

Severity: **Blocker** (a student who knows the math gets it wrong), **Major** (many weaker readers slowed or confused), **Minor**, **Polish**. "Where" gives file:line and the part of the lab. File paths are relative to `src/pages/math-levels/MG6/AreaAndPerimeterLab/` unless they start with `shared/` or `MG6/`.

### Whole lab / shared

**E1-01 · Major · Voice: the × sign is not read as "times"**
- **Where:** `shared/tts/mathSpeech.ts:138` (the `word` token class `[A-Za-zÀ-ɏ]` covers U+00C0–U+024F, and **× is U+00D7**, so it is read as a "word"; ÷ U+00F7 too; same class at `:171-172`). Checked with the real `speakableText()`: `"4 × 5 = ☐"` → **"4 × 5 equals blank"**, `"3 × 5 = ? What is the area?"` → "3 × 5 equals question mark What is the area?". The raw "×" goes to the device voice. Some voices say "times", some "multiplied by", some "multiplication sign", some say nothing. Not checked on a real iPad.
- **Reach in this lab:** every text with × that has no `speak` override: Unit 2 Check Q1 "4 rows of 5. So 4 × 5 = ☐" (`units/AreaMultiplyingSideLengths.tsx:115`), praise lines (:126, :164, :205, :226), Now you try "We write 3 × 6. What is 3 × 6?" (:314), Key Idea (:735), unit title "Area = Rows × Squares in a Row" (:726, also read on Home), Practice "Write it with ×" title (:651), "3 × 5 = ? What is the area?" (:485, :690), every explain/wrap-up with ×, and Unit 3 show text "15 + 9 = 24. 3 × 8 = 24." (`units/AreaDistributiveProperty.tsx:135`). The Watch frames that pass `speak:` ("We write 3 times 7", `diagrams/scenes2.tsx:100`) are fine.
- **Breaks:** traps §8 (symbols the voice must say); checklist "How it sounds".
- **Rewrite (shared fix, coordinate first since every lab with × or ÷ uses it):** exclude × and ÷ from the letter class: `[A-Za-zÀ-ÖØ-öø-ɏ]` at `mathSpeech.ts:138` (and the same at :171-172). Then "4 × 5 = ☐" → "4 times 5 equals blank". Re-run the MG7 / MG8+ labs' voice after.

**E1-02 · Major · Voice and reading: "How long is the side marked ?"**
- **Where:** Unit 2 Test Q3 `units/AreaMultiplyingSideLengthsTest.tsx:57`; Unit 4 Test Q4 `units/CompositeRectilinearAreasTest.tsx:74`; Unit 5 Test Q3 `units/PerimeterTest.tsx:100`; Unit 5 Test Q6 `units/PerimeterTest.tsx:116`. Three of these are also Module Test items (`missingSideQuestion`, `missingPolyQuestion`, `rectSideQuestion()`); in a Module Test one of them comes up about every 8 questions.
- **Text:** "How long is the side marked ?" Spoken (real `speakableText`): **"How long is the side marked what number"**. On the page, a "?" after a space looks like a typo or a missing word.
- **Breaks:** traps §8 ("?" mid-sentence); grade-2/3 grammar (a sentence that reads as broken).
- **Rewrite:** "How long is the side with the question mark?" For Unit 4: "How long is the top with the question mark?" (the "?" there is on a top). Both say "question mark" as words, so the voice reads them right.

**E1-03 · Major · "Long / wide" means a different direction in different units (needs a lead call)**
- **Where:**
  - Units 2 and 5 use "long" for the top (across) and "wide" for the side (down): `units/AreaMultiplyingSideLengths.tsx:32` (Watch rug), `:67`, `:174` (Check Q3 "7 units long and 4 units wide"), `:217` (Check Q4), `:395` (Practice story), `:580`/`:589-595`, `diagrams/scenes2.tsx:47`, `:51-57`; `units/AreaMultiplyingSideLengthsTest.tsx:38`, `:48`, `:115`, `:132`; `units/Perimeter.tsx:40`, `:74-75`, `:325`, `:446`, `:547`; `units/PerimeterTest.tsx:40`, `:62`, `:82-83`.
  - Unit 4 uses "wide" for **across**: Check Q2 "The pink part's top has no number. How wide is it?" (`units/CompositeRectilinearAreas.tsx:146`), Practice "How wide is the pink part?" (`:729`), diagnose "The pink part is N wide." (`:753`), Watch "The pink part is 5 wide." (`diagrams/scenes4.tsx:132`), Unit 3 Test "a part 5 wide" (`units/AreaDistributivePropertyTest.tsx:64`).
  - Unit 2's Practice sizes let "long" be shorter than "wide": `size()` (`units/AreaMultiplyingSideLengths.tsx:378-383`) gives R up to 6 and Cn from 3, so "A rectangle is **3 units long and 6 units wide**" can be drawn (Practice "Side lengths" words-first, "Square units" story).
  - "Wide" and "tall" are in no vocabulary list (this lab's or MG5's). Only "long" is known (MG5 Measurement: "6 feet long").
- **Why it matters:** in everyday English "wide" means side to side. A student who pictures "4 units wide" as the top gets the hint "7 squares fit in each row. There are 4 rows" backwards. In Unit 4 the same word then *does* mean side to side. The area answers don't change, but the hints, the Show me and "Now it is 1 unit longer" all depend on which side is which.
- **Breaks:** grade-3 → Watch for (one meaning per word); english-learners.md (one word per idea); checklist "Untaught words".
- **Rewrite (recommended, Option A):** keep "long / wide" for real objects (rug, garden, card), since that is natural English, and (1) in every generator that writes "long … wide", make long ≥ wide and draw the long side across (Unit 2 `size()`: when words are used, swap so Cn ≥ R); (2) in Unit 4, stop using "wide" for a top: "The pink part's top has no number. How long is the top?" / "How long is the pink part's top?" / "The pink part's top is 5." (3) Teach "long" and "wide" once in Unit 2's rug Watch: "6 feet long: the top. 4 feet wide: the side." Add both to the vocabulary list. **Option B:** drop long / wide and say "The top is 7 units. The side is 4 units." everywhere (matches the Key Idea's "top side" words, but is less natural for stories).

**E1-04 · Major · Unit 4: "a 4 by 6 rectangle has a corner cut off … Then what?"**
- **Where:** Check Q4 `units/CompositeRectilinearAreas.tsx:270`; Practice "Take away the corner" story `:810`; Test Q8 (also a Module Test item) `units/CompositeRectilinearAreasTest.tsx:142`.
- **Text:** "A 4 by 6 rectangle has a corner cut off. We fill in the corner. Then what?" / "A 5 by 7 rectangle has a corner cut off. The corner is 2 rows of 3. What is the area of the shape?"
- **Problems:** (1) "**by**" (4 by 6) is untaught. The lab says "4 rows of 6" everywhere else, and in a Test there is no help. (2) In Units 3–4, "**cut**" means "split, keep both parts, and add". Here "**cut off**" means "removed". The Check item tests exactly add vs. take away, so a student who learned "cut = add the parts" is pushed toward "Add the corner". (3) "**Then what?**" is an idiom, and ELs may not know it is a question about the two buttons.
- **Breaks:** checklist "Untaught words"; traps §1 (one word, two meanings in one unit); english-learners.md (idioms).
- **Rewrite:**
  - Check Q4: "This shape is 4 rows of 6 with a corner missing. We fill in the corner. Do we add the corner or take it away?" (It names both buttons, so it gives nothing away.)
  - Practice: "This rectangle is {gh} rows of {Wc}. A corner is missing. Fill in the corner, then take it away."
  - Test: "A rectangle is {gh} rows of {Wc}. A corner is missing. The corner is {ch} rows of {pw}. What is the area of the shape?"
  - Watch "Take away the corner" already says "Fill in the missing corner" (`diagrams/scenes4.tsx:189`). Use "missing" everywhere.

**E1-05 · Major · Unit 5 Test: "The grass covering it is 28. Which is right?"**
- **Where:** `units/PerimeterTest.tsx:62` (Test Q2 and Q8; Module Test Q22).
- **Text:** "A garden is 7 meters long and 4 meters wide. The grass covering it is 28. Which is right?" / "… The fence around it is 22. Which is right?" / "A poster … The paint covering it is 28."
- **Problems:** "The grass covering it" is a reduced relative clause (grade-3 "not yet"; grade-2 "not yet"). "The paint covering it is 28" has no unit, which is the very thing asked, so it reads oddly. "Which is right?" doesn't say what to judge.
- **Breaks:** grade-3 → Grammar (relative clauses); grade-2 → long noun phrases.
- **Rewrite:** perimeter: "A garden is 7 meters long and 4 meters wide. A fence goes around it. How long is the fence?" (choices "22 meters" / "22 square meters"). Area: "… Grass covers it. How much grass is there?" (choices "28 meters" / "28 square meters").

**E1-06 · Major · Unit 5 Practice: "How do we say the stickers?"**
- **Where:** Practice "Area or perimeter?" last step `units/Perimeter.tsx:561` (produces "How do we say the fence?", "the tape?", "the ribbon?", "the string?", "the grass?", "the rug?", "the paint?", "**the stickers?**"); Check Q1 follow-up `:104` "How do we say the fence?"; Unit 2 Check Q4 follow-up `units/AreaMultiplyingSideLengths.tsx:232` "How do we say the rug's area?" (clearer; Minor).
- **Problem:** "say the stickers" isn't English. The student has to guess that the question asks for the unit words.
- **Breaks:** grade-3 → Grammar; checklist "Titles and stories" (a prompt asks what it means).
- **Rewrite:** perimeter: `How long is the ${pWord}? Pick the right words.` ("How long is the ribbon? Pick the right words."). Area: `How much does the ${aWord} cover? Pick the right words.` ("How much do the stickers cover?": use "do" for stickers, the only plural, or store a verb per story). Check Q1: "How long is the fence? Pick the right words." Unit 2 Check Q4: "How much floor does the rug cover? Pick the right words."

**E1-07 · Major · Unit 3 Test: "the area of the part 3 wide"**
- **Where:** `units/AreaDistributivePropertyTest.tsx:64` (Test Q4, no picture).
- **Text:** "A rectangle is 4 rows of 8. Cut it into a part 5 wide and a part 3 wide. What is the area of the part 3 wide?"
- **Problems:** "the part 3 wide" is a noun with an after-modifier, a long noun phrase (grade-2/3 "not yet"). "Wide" is used here for across (see E1-03), and Practice never says it: Practice says "Break the 8 into 5 and 3" and "cut after 5". It is a no-picture Test item with no help.
- **Breaks:** grade-3 → Grammar (noun phrases over 4 words); checklist "Untaught words".
- **Rewrite (Practice words):** "A rectangle is 4 rows of 8. Cut it after 5. What is the area of the part on the right?"

**E1-08 · Major · Unit 2: "How long is it?" copies its answer from the story**
- **Where:** Practice "Square units" last step `units/AreaMultiplyingSideLengths.tsx:621` (half the draws); Test Q5 / Q9 `units/AreaMultiplyingSideLengthsTest.tsx:132` (one of the two slots each sitting); Module Test Q7 (half the time).
- **Text:** "A rug is 7 feet long and 3 feet wide. How long is it?" with choices "7 feet" / "7 square feet". The right choice is printed word for word in the story ("7 feet long"), so a student can match the words without knowing area from length.
- **Breaks:** checklist "Giveaways".
- **Rewrite (keeps the unit-word skill and the missing-side idea already taught in this unit):** "A rug covers 21 square feet. One side is 7 feet. How long is the other side?" with choices "3 feet" / "3 square feet". If that is too much for the slot (two steps), use "A rug is 7 feet long and 3 feet wide. How long is the side that is not 7 feet?"; the lead may prefer to decide with the curriculum checker.

**E1-09 · Major · Unit 3 Practice "Is the cut right?": Show me says "Leo … his" for Ana, Sam and Mia**
- **Where:** `diagrams/scenes3.tsx:69` hard-codes "Leo cut {R} rows of {Cn} after {cut}. Look at **his** pink part." Practice `units/AreaDistributiveProperty.tsx:653` picks Leo / Ana / Sam / Mia, and the story says "Mia cut 4 rows of 8 after 5." Show me plays from `f.at.ask`, so its first caption names Leo (with "his") for 3 of the 4 names.
- **Breaks:** checklist step 2 (pronouns that match names); "Text vs. picture".
- **Rewrite:** pass the name into `splitFrames` and drop the pronoun: "{name} cut {R} rows of {Cn} after {cut}. Look at the pink part."

### Unit 1: Cover a Shape with Squares

**E1-10 · Minor · "Mia counted … Do the middle squares count too?" uses "count" two ways**
- **Where:** Check Q3 `units/UnderstandingAreaAsTiling.tsx:170`.
- **Text:** "Mia counted only the pink edge squares. Do the middle squares count too?" The first "count" means saying numbers. The second means "be part of" (an idiom). "Edge" appears here before any Watch says it.
- **Breaks:** traps §1; english-learners.md (idioms).
- **Rewrite:** "Mia counted only the pink squares on the edge. Should she count the middle squares too?"

**E1-11 · Minor · "Which shape has more area?" when the answer can be "The same"**
- **Where:** Check Q4 `units/UnderstandingAreaAsTiling.tsx:256`; Practice `:752`; Test Q7 `units/UnderstandingAreaAsTilingTest.tsx:111` (Module Test Q5); caption `diagrams/scenes1.tsx:430`.
- **Breaks:** checklist "Loaded questions" ("What is wrong?" when nothing can be wrong).
- **Rewrite:** "Which shape has more area? Or is it the same?"

**E1-12 · Minor · Passive voice and "laid" (Unit 1)**
- **Where / text → rewrite:**
  - Practice "Add the rows" `units/UnderstandingAreaAsTiling.tsx:468` "One more row of 5 is laid. What is the area now?" → "Lay one more row of 5. What is the area now?"
  - Practice "Only marks" `:528` "Only a few marks are drawn on this rectangle." → "This rectangle has only a few marks."
  - Test Q5 `units/UnderstandingAreaAsTilingTest.tsx:58` "Only a few marks are drawn. How many unit squares would cover it?" → "This rectangle has only a few marks. How many unit squares cover it?" (same at `diagrams/scenes1.tsx:257`).
  - `diagrams/scenes1.tsx:69` and Look here `units/UnderstandingAreaAsTiling.tsx:25` "Every space inside is covered." → "Squares cover every space inside."
  - Check Q2 show/praise `:144-145` "A space is not covered." → "A space has no square."
- **Breaks:** grade-2 → not yet: passive; grade-3 → keep rare.

**E1-13 · Minor · "Slide them into place." when one square moves; "the square that moved in" when none did**
- **Where:** `diagrams/scenes1.tsx:136` (Check Q2 and Practice "No gaps" use kind "gap" or "overlap", so only one square moves); Practice diagnose `units/UnderstandingAreaAsTiling.tsx:627` "Count the square that moved in too." also shows for "overlap" and "right" draws, where no square moved in.
- **Breaks:** checklist "Text vs. picture"; generated plurals.
- **Rewrite:** gap: "Slide the square into the gap." Overlap: "Slide the square back to its place." Both: keep "Slide them into place." Diagnose for overlap / right: "Count every square. Add the rows."

**E1-14 · Minor · "Row 1 has 1 squares."**
- **Where:** `diagrams/scenes1.tsx:384` (`shapeFrames`, shown in the Practice "Rows of different sizes" Show me). `unevenRows` (`:454`) can make a row of 1.
- **Breaks:** checklist "Generated plurals".
- **Rewrite:** `Row 1 has ${n} ${n === 1 ? "square" : "squares"}.`

**E1-15 · Minor · "What is the area? Type the square units."**
- **Where:** Practice "Add the rows" words-first `units/UnderstandingAreaAsTiling.tsx:463`.
- **Problem:** "Type the square units" reads as "type the words 'square units'".
- **Rewrite:** "What is the area in square units?"

**E1-16 · Minor · "Covered two times" in a lab that teaches × as "times"**
- **Where:** `diagrams/scenes1.tsx:127` "These two overlap. That part is covered two times."; shell `MG6/MG6_AreaAndPerimeterLab.tsx:121` "Solve each kind of problem 2 times with no help."
- **Breaks:** grade-3 → Watch for ("times" also means occasions).
- **Rewrite:** "These two overlap. Two squares cover the same space." (matches the Practice Show me). Shell: "Solve each kind of problem twice with no help."

### Unit 2: Area = Rows × Squares in a Row

**E1-17 · Minor · The Key Idea's example is a Practice answer**
- **Where:** Key Idea `units/AreaMultiplyingSideLengths.tsx:735` "3 rows of 7: we write 3 × 7." Practice "Write it with ×" (`:640-649`) can draw 3 rows of 7 and asks "How do we write it?" with "3 × 7" as the answer; the Key Idea shows in Practice.
- **Breaks:** user rule "Key Ideas state the method, never answers".
- **Rewrite:** "Add the rows. Write the rows first: rows × squares in a row. Area is in square units."

### Unit 3: Split a Rectangle to Find Area

**E1-18 · Minor · "What is the green part?" asks for a number with no noun**
- **Where:** Unit 3 Check Q1 `units/AreaDistributiveProperty.tsx:89`, `:108`, Q2 `:171`; Now you try `:379`, `:382`; Practice `:534`, `:549`, `:624`, `:749`; Unit 4 Check Q1 `units/CompositeRectilinearAreas.tsx:83`, `:102`; Now you try `:427`, `:430`; Practice `:578`, `:593`, `:668`, `:744`. The Tests say "What is the area of the green part?", so Practice and Test use different words.
- **Breaks:** english-learners.md (same words in Practice and Test); grade-2 (a question a weak reader can answer with "a rectangle").
- **Rewrite:** "What is the area of the green part?" (keep the green word color).

**E1-19 · Minor · "How many rows is the pink part?"**
- **Where:** Unit 3 Check Q2 `units/AreaDistributiveProperty.tsx:152`, Practice `:609`, Test `units/AreaDistributivePropertyTest.tsx:51` (Module Test Q11); Unit 4 Check Q3 `units/CompositeRectilinearAreas.tsx:209`, Practice `:653`, Test `units/CompositeRectilinearAreasTest.tsx:47`, Watch `diagrams/scenes4.tsx:153` "How many rows is pink?"
- **Breaks:** grade-2/3 grammar (count + "is" + a thing is not the usual frame).
- **Rewrite:** "How many rows does the pink part have?" Watch: "How many rows does pink have? Look at its own side: 3."

**E1-20 · Minor · "= ? What is …" / "= ☐ What is …" run together when spoken**
- **Where:** Practice `units/AreaDistributiveProperty.tsx:564`, `:734`; `units/CompositeRectilinearAreas.tsx:608`, `:865`; `units/AreaMultiplyingSideLengths.tsx:485`, `:690`; `units/Perimeter.tsx:616`, `:675`. Check `units/AreaDistributiveProperty.tsx:127`, `:289`; `units/CompositeRectilinearAreas.tsx:121`, `:184`, `:328`; `units/Perimeter.tsx:189`.
- **Spoken (real `speakableText`):** "30 plus 12 equals **question mark What** is the whole area?" and "15 plus 9 equals **blank What** is the whole area?" (no pause, and the Practice ones say "question mark").
- **Breaks:** traps §8.
- **Rewrite:** "30 + 12 = ☐. What is the whole area?" (☐ is read "blank", the period gives the pause, and Practice then matches the Check).

**E1-21 · Minor · Passive voice (Units 3–4)**
- **Where / text → rewrite:**
  - Practice "How many rows?" `units/AreaDistributiveProperty.tsx:597` "A rectangle is cut after 3. The pink part's side has no number." → "We cut this rectangle after 3. The pink part's side has a question mark."
  - Check Q3 why / Watch `:237`, `diagrams/scenes3.tsx:149` "No squares were lost." → "Every square is still there."
  - Unit 4 Check Q1 `units/CompositeRectilinearAreas.tsx:83` "The shape is cut." → "We cut the shape."; Practice `:566` "This shape is cut into 2 rectangles." → "We cut this shape into 2 rectangles."; `:640` "This shape is cut." → "We cut this shape."
- **Breaks:** grade-2 → not yet: passive.

**E1-22 · Minor · "The same 4 rows of 8, cut two ways." with nothing before it**
- **Where:** Practice "Two cuts" story `units/AreaDistributiveProperty.tsx:722`; caption `diagrams/scenes3.tsx:182`.
- **Breaks:** checklist "Titles and stories" (a story is heard first; "the same" points back to nothing).
- **Rewrite:** "Here is one rectangle, 4 rows of 8. We cut it two ways."

### Unit 4: Area of Shapes Made of Rectangles

**E1-23 · Minor · Test says "the tall part on the left / the short part on the right"**
- **Where:** `units/CompositeRectilinearAreasTest.tsx:34`, `:47` (Module Test Q17), `:60`.
- **Problems:** "the short part on the right" is a 5-word noun phrase. "Tall" is untaught. Practice and the Unit 3 Test say "green part / pink part", and the Test pictures keep those colors.
- **Rewrite:** "What is the area of the green part?" / "How many rows does the pink part have?" / "What is the area of the pink part?"

### Unit 5: Perimeter

**E1-24 · Minor · "What is left of 20?" (and "left side" in Unit 3)**
- **Where:** Check Q3 why `units/Perimeter.tsx:196`; Practice diagnose `:626`. Unit 3 uses "left" for a place ("Look at the left side", `units/AreaDistributiveProperty.tsx:158`, `:612`).
- **Breaks:** traps §1 (*left*).
- **Rewrite:** "14 is the sides you know. Take 14 away from 20."

**E1-25 · Minor · "Both have a perimeter of 20 units." before A and B are named**
- **Where:** Check Q4 `units/Perimeter.tsx:214`.
- **Rewrite:** "A and B both have a perimeter of 20 units. What is the area of A?"

**E1-26 · Minor · "The top is on 2 sides."**
- **Where:** Practice "A rectangle's missing side" diagnose `units/Perimeter.tsx:669` "That takes away the top once. The top is on 2 sides. Find half of 24."
- **Rewrite:** "The top and the bottom are both 7. Find half of 24 first."

### Polish

- **E1-27 · Polish · "Are the squares laid right?"** (`units/UnderstandingAreaAsTiling.tsx:138`, `:609`; Test `units/UnderstandingAreaAsTilingTest.tsx:69`). "Laid right" is an idiom. → "Do the squares cover it with no gaps and no overlaps?"
- **E1-28 · Polish · "Which" with no noun:** "Which adds the two parts?" (`units/AreaDistributivePropertyTest.tsx:117`), "Which finds the area of the shape?" (`units/CompositeRectilinearAreas.tsx:852`, `units/CompositeRectilinearAreasTest.tsx:125`), "Which matches the squares?" (`units/AreaMultiplyingSideLengthsTest.tsx:81`). → "Which number sentence …?"
- **E1-29 · Polish · Unit 5 goal** "Tell area and perimeter apart." (`units/Perimeter.tsx:796`) → "Know when to find area and when to find perimeter."
- **E1-30 · Polish · Hint** "Each side across is the same." (`diagrams/scenes5.tsx:102`) → "Sides across from each other are the same."
- **E1-31 · Polish · Unit 1 Key Idea** "The area is how many unit squares cover a shape." (`units/UnderstandingAreaAsTiling.tsx:842`, script "echo-question") → "Area tells how many unit squares cover a shape."
- **E1-32 · Polish · Hints** "Around is a length." / "Covering counts squares." (`units/Perimeter.tsx:562`; Test explain `units/PerimeterTest.tsx:64`) → "Going around is a length." / "Covering counts squares." (or "A fence is a length.")

### Rule ideas (ask Mr. Lee; source MG6 Area & Perimeter, 2026-12-05)

- **R-1 (proposed scope: grades 3–5, every lab with side words):** "One side word = one direction in the whole lab. 'Long' is the top (across) and is never shorter than 'wide'; a part's top is 'the top', not 'wide'." (E1-03)
- **R-2 (all grades):** "Never write a bare ' ?' to point at a picture's question mark. Say 'the side with the question mark'. Practice blanks use ☐, as in the Check, and a '.' before the next sentence." (E1-02, E1-20)
- **R-3 (all grades, speech):** "× and ÷ must be spoken 'times' / 'divided by': check `speakableText('3 × 4')`." (E1-01; mathSpeech fix)

## 4. What's working well

- **No sentence is over 15 words** (0 of 654 strings). Median longest sentence is 5–6 words. Stories are 1–3 sentences with the question last.
- All approved calls hold: "3 rows of 7. We write 3 × 7."; no "distributive", "÷", "divide", "formula", "sq ft", "cm" or CAPS on any student screen; no em-dash asides; no grade references.
- The 13 "whole" homophone flags are fine: "whole" always comes with a noun ("the whole area / bottom / way around") over a picture, never alone.
- The Yes/No and A/B/The same questions are true for every draw. Wrong-answer messages name the mistake ("That adds the sides. Add the rows.") without stating the box's answer.
- Watch frames that need × spoken already pass `speak:` (`diagrams/scenes2.tsx:100`, `:222`; `scenes3.tsx:151`). The fix in E1-01 makes the rest match.
- The letter labels A and B are spoken "ay" in every form used ("A is", "A:", "A and B", "of A?").
- Settings are familiar (rug, garden, poster, play mat, card, tape, ribbon) and the names are short.

## 5. Out of my lane (for the curriculum checker)

- Unit 4 Check Q2 and Practice "A side with no number": the answer box is orange (`tone: "b"`, `units/CompositeRectilinearAreas.tsx:150`, `:737`) while the answer appears pink in the picture (`pTopN` PINK, `diagrams/scenes4.tsx:92`) and in the praise. That breaks the color-match rule.
- Area-or-perimeter stories always say "goes around" for fence / tape / ribbon / string and "covers" for grass / rug / paint / stickers, so a student can answer from that one word. Consider one Test item with no "around" or "covers" ("How much fence does the garden need?").
- E1-08's rewrite turns a one-tap item into a two-step one. Check the Test balance.

## 6. Guideline gaps (proposed; not edited)

- `checklist.md` §3 table, new row: "**Bare '?' after a space** — '… the side marked ?' is read 'marked what number'. Say 'the side with the question mark' (from MG6 Area, 2026-12-05; all grades)."
- `scripts/english-check.cjs`: flag ` ?` followed by end of string in a prompt, and `= ? [A-Z]` / `= ☐ [A-Z]` (no period before the next sentence). Today it flags "?" mid-sentence only in some cases.
- `grade-3.md` → Math words, new bullet: "**long / wide / tall / by:** 'long' and 'wide' are everyday words but point a direction. Use one direction for each in a lab; 'by' ('4 by 6') is not taught before 3.MD and needs a picture first."
- `checklist.md` → "How it sounds": add "Run `speakableText` on one sample of every symbol the lab uses (×, ÷, −, ☐, ?)." (E1-01 shows a symbol can pass silently.)

## 7. What I could not check

- Real iPad / iOS speech: how Safari's voice reads a raw "×" (E1-01). The finding stands whatever the voice does, since it may vary by device.
- I read every generator in the code and worked out the smallest and largest values by hand, but did not run them (the builder's brute force covered crashes and "1 rows"; E1-14 "1 squares" was found by reading `unevenRows`).
- No screenshots were taken in this round; the builder's `screenshots/b0-*.png` were not re-opened.
- Real students.

## Vocabulary list notes (`_planning/Grade-3/AreaAndPerimeterLab/vocabulary.md`)

- Add **long / wide** (and decide on **tall**) per E1-03; add **by** only if it is kept and taught (E1-04 suggests removing it).
- "perimeter / the distance around … taught in Watch": no Watch line says "distance" (it says "How far is it all the way around?"). Either add "That is the distance around." to the walk's last frame (`diagrams/scenes5.tsx:77`) or change the list.
- "the edge" is listed as taught in Check 3. Check 3 is its first use, and no Watch shows it (E1-10).
- × is listed "spoken 'times'": true only in the Watch `speak` frames until E1-01 is fixed.
