# MK2 Units 2, 3, 5 Explore moving pictures: English review, round 1

- **Lab:** MK2 Addition, Subtraction and Teen Numbers (Units 2, 3 and 5, the new Explore carousels only)
- **Round:** 1 (anim2) · **Date:** 2026-12-02
- **Grade assessed:** Kindergarten (non-readers, iPad, audio-first). There is no younger grade file, so K limits apply to everything: spoken sentences of 8 words or fewer, nothing the child must read.
- **Scope:** the text that is new in this build: carousel tab labels, spoken step captions (`StepSay`), the key lines under each picture, "Ways so far", "Now you try.", and the Look-here lines that point at the carousels. Code: `MK2/AdditionSubtractionAndTeenNumbersLab/diagrams/StoryPlayers.tsx`, `units/WordProblemsWithin10.tsx`, `units/DecomposingNumbers.tsx`, `units/FastFactsWithin5.tsx`.
- **Approved text:** Mr. Lee approved the mockup (`_planning/reviews/AllLabs_ExploreAnimations/mockups/mk2/project/Main.dc.html`). Text that matches it ("6 birds." "2 more come." "Start at 6. Count on." the new number, "6 + 2 = 8."; "8 is 7 and 1." "Move one dot." "Many ways make 8!"; "Ways so far"; "2 + 1.") is kept unless there is a strong reason. I found none.
- **How the voice was checked:** I copied the kit's `spokenCaption` rule (shared/anim/voice.tsx) into a scratch script, built each player's step list from the code, played them in order (with the before caption, and with each Look-here `lookFrom` start), and ran every spoken line through the real `speakableText` (shared/tts/mathSpeech.ts, bundled with esbuild). Script pass: `node scripts/english-check.cjs --grade K` on the four files: 0 of 163 strings over the length limit; its 3 flags are older Practice lines, out of scope.

## What the child hears (simulated)

| Example | Heard, in order |
|---|---|
| Unit 2 · More come | "6 birds." "2 more come." "Start at 6. Count on." "7." "8." "6 plus 2 equals 8." |
| Unit 2 · More come, Look here (starts at step 3) | "6 birds." "Start at 6. Count on." "7." "8." "6 plus 2 equals 8." *(see E1-03)* |
| Unit 2 · Some go | "9 dots." "Take away 3." "Count the dots left. 1." "2." … "6." "9 minus 3 equals 6. 6 are left." |
| Unit 2 · Who has more? | "Zoe has 7. Ben has 4." "Line them up." **"Line them up. 1."** "2." "3." "4." "Look at the extras. Zoe has more." *(see E1-01)* |
| Unit 3 · 8 | "8 is 7 and 1." "Move one dot." "8 is 6 and 2." "Move one dot." "8 is 5 and 3." "Many ways make 8!" |
| Unit 3 · 4 | "4 is 3 and 1." "Move one dot." "4 is 2 and 2." "Move one dot." "4 is 1 and 3." "Many ways make 4!" |
| Unit 5 · Add | "2 plus 1." "Start at 2. Count on." "3." "2 plus 1 equals 3." |
| Unit 5 · Take away | "4 dots." "Take away 3." "Count the dots left. 1." "4 minus 3 equals 1. 1 is left." |

Repeated captions ("2 more come." on two steps; the before caption equal to step 0) are said once, as intended. Every counting step says only the newest number, except the first pairing count in "Who has more?" (E1-01).

## 1. Verdict

Ready after small fixes. No Blocker or Major findings: every caption is short (longest 6 words), present tense, and uses words the lab already teaches. The biggest item is in the one example that was not in the mockup, "Who has more?": the voice says "Line them up." twice in a row, and it tells the child to line up rows that are already lined up.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 2 carousel (More come, Some go, Who has more?) | Strong (0% over) | Strong | Strong | Strong | OK (E1-01, E1-03) | OK |
| Unit 3 carousel (8, 4) | Strong (0% over) | Strong | Strong | n/a | Strong | OK |
| Unit 5 carousel (Add, Take away) | Strong (0% over) | Strong | OK (E1-04) | n/a | Strong | OK |
| StoryPlayers.tsx (shared to these units) | Strong (0% over) | Strong | Strong | n/a | OK (E1-01) | OK |

## 3. Findings

### Unit 2: Word problems

**E1-01 · Minor · "Line them up." is spoken twice in a row**
- **Where:** `diagrams/StoryPlayers.tsx:265` (CompareStepPlayer captions). App: MK2 → Unit 2 → Explore → Watch tab "Who has more?" (plays every pass of the carousel, and on the Check's Look here for Check 4).
- **Text:** step 0 "Line them up.", then step 1 "Line them up: 1". Heard: "Line them up." "**Line them up. 1.**" "2." "3." "4."
- **Breaks:** voice.tsx "say only what is new" (E2-16); grade-K.md → Limits (one idea per sentence, nothing extra to hold). JoinStoryPlayer already avoids the same problem with a `speak` override (StoryPlayers.tsx:113–115).
- **Rewrite:** give the counting steps a `speak` of just the new number, as JoinStoryPlayer does: steps 1…pairs speak `"1."`, `"2."` … (the shown caption stays "Line them up: 1, 2, …"). Heard then: "Line them up." "1." "2." "3." "4." "Look at the extras. Zoe has more."

**E1-02 · Minor · Needs the user's decision · "Line them up." over rows that are already lined up**
- **Where:** `diagrams/StoryPlayers.tsx:265` (step 0 and the counting captions); key line `units/WordProblemsWithin10.tsx:196` "Line them up. Zoe has more."; Look here `WordProblemsWithin10.tsx:42` "Look here. Line them up." Same app spot as E1-01.
- **Text:** "Line them up." while CompareRows draws both rows already lined up one under the other; the only motion is the pairs lighting up.
- **Breaks:** checklist.md → Loaded questions (from MK4, K–1): "Don't tell the child to do what the picture has already done ('Line them up.' over rows already lined up); say 'Look at…'."
- **Why not just reword:** "line them up" is the lab's one phrase for this idea (CFU Check 4 show-it and hint, Look here, the try-it, vocabulary.md line 36), and is known from MK1. Changing only the carousel would add a second phrase for one idea.
- **Options:**
  1. *(recommended)* Keep the words; make them true. The rows start apart (Ben's dots spread or shifted) and slide into line on "Line them up.", then the pairs light 1, 2, 3, 4. This is a picture change (curriculum checker's lane).
  2. Keep the picture; change the carousel words to "Look at the rows." (step 0) and "Match them: 1, 2, 3, 4" (spoken "1." "2." …), key line "Match them. Zoe has more." Adds "match" next to the lab's "line them up".
  3. Leave as is (the child is watching, not doing).

**E1-03 · Minor · The Look-here play of "More come" skips "2 more come."**
- **Where:** `units/WordProblemsWithin10.tsx:181` (`lookFrom: 3`). App: MK2 → Unit 2 → Check 1 (Jen's stickers) → miss once → Look here.
- **Text heard:** "6 birds." "Start at 6. Count on." "7." "8." "6 plus 2 equals 8." The child never hears that 2 more came, so "7, 8" and "plus 2" have no story reason; the orange dots are already inside the box when the play starts.
- **Breaks:** english-learners.md → "the same sentence pattern every time" (the story pattern is "__ birds. __ more come."); grade-K.md → Word problems (the story is told, then acted out).
- **Rewrite:** `lookFrom: 2`. Step 2 is the slide-in step, captioned "2 more come.", so the child hears "6 birds." "2 more come." while the orange dots slide in, then "Start at 6. Count on." This adds about 1.2 s and still reaches "Start at 6" within about 5 s.

### Unit 3: Break apart

**E1-05 · Polish · The 8 key line says "There are many ways." but the picture says "Many ways make 8!"**
- **Where:** `units/DecomposingNumbers.tsx:203`. App: MK2 → Unit 3 → Explore → Watch tab "8" (the line under the picture).
- **Text:** "8 is 7 and 1. Move one dot. 8 is 6 and 2. There are many ways."
- **Breaks:** english-learners.md → one wording per idea in a unit (the caption's last line, from the approved mockup, is "Many ways make 8!").
- **Rewrite:** "8 is 7 and 1. Move one dot. 8 is 6 and 2. Many ways make 8!" (The try-it line "Move the dot. Find another way. There are many ways." can stay; it is a different spot.)

### Unit 5: Fast facts

**E1-04 · Minor · Look here says "Some go away." in a unit that says "Take away"**
- **Where:** `units/FastFactsWithin5.tsx:42` (`LOOK.sub`). App: MK2 → Unit 5 → a take-away Check (5 − 2 or 4 − 1) → miss once → Look here. It lights the carousel's "Take away" example.
- **Text:** "Look here. Some go away."
- **Breaks:** english-learners.md → several words for one idea in one unit. In Unit 5 the tab says "Take away", the caption says "Take away 3.", the try-it stepper says "Take away"; "some go away" is Unit 2's story phrase.
- **Rewrite:** "Look here. Count the dots left." (the same as Unit 2's take-away Look here, and the line the play reaches). Or "Look here. Take away. Count the dots left." (6 words).

**E1-06 · Polish · Two key lines put the answer before the steps the picture shows**
- **Where:** `units/FastFactsWithin5.tsx:182` (Add) and `:189` (Take away); `units/WordProblemsWithin10.tsx:189` (Some go, minor order swap).
- **Text:** "2 + 1 = 3. Start at 2. Count on." · "4 − 3 = 1. 1 is left." · "9 dots. Take away 3. 6 are left. 9 − 3 = 6."
- **Breaks:** builder → cohesive models (before → action → after); english-learners.md → same pattern every time. Unit 2's More come line already follows the play's order.
- **Rewrite:** "Start at 2. Count on. 2 + 1 = 3." · "4 dots. Take away 3. 4 − 3 = 1." (or keep "4 − 3 = 1. 1 is left.", which matches the last caption) · "9 dots. Take away 3. 9 − 3 = 6. 6 are left." (the play's last caption, word for word).

### StoryPlayers.tsx (shared)

**E1-07 · Polish · "1 orange dots" in the picture's screen-reader label**
- **Where:** `diagrams/StoryPlayers.tsx:140` (`aria-label`). Unit 5 Add uses b = 1, so VoiceOver reads "2 blue dots and 1 orange dots". The app's own voice skips it (`data-tts-skip`), so only screen-reader users hear it. Related: the before-state caption at line 165 uses `noun ?? "dots"` without the singular that step 0 has (line 106); no example reaches a = 1 today.
- **Breaks:** checklist.md → Generated plurals.
- **Rewrite:** `` `${a} blue ${a === 1 ? "dot" : "dots"} and ${b} orange ${b === 1 ? "dot" : "dots"}` ``, and use the same `what` for the before caption.

### Checked and kept (no finding)
- "6 birds." with dots, not birds; "More come" tag; "Ways so far: 7 + 1 · 6 + 2 · 5 + 3" (not spoken, a child can't read it, but it is an approved mockup record of the equations, like the equation line). Matches the mockup; no strong reason to change.
- Two rows of tabs with the same labels ("Watch: More come / Some go / Who has more?" and "Pick one: More come / Some go / Two colors / …") under "Now you try." The mockup approved this layout; "Now you try." separates them.
- "Look at the extras." *extras* is on the lab's vocabulary list (line 36) and taught with ringed dots in CFU Check 4 and the try-it.
- Tab labels "8" and "4" (Unit 3) and "Add" / "Take away" (Unit 5): short, spoken, and match the try-it words.
- "2 plus 1." as a caption with "2 + 1 = ?" on screen: fine; the "?" is not spoken in the caption.

## 4. What's working well
- Every caption is 1–6 words, one idea, present tense; nothing to read.
- The approved story pattern is followed exactly, and counting says only the new number ("7." "8."), so the child hears the count, not a growing list.
- The same phrases as the CFU and Practice: "Start at 6. Count on.", "Count the dots left.", "8 is 7 and 1.", "Move one dot.", so the Look-here lines land on the words the Check used.
- The equation is said after the picture ("6 plus 2 equals 8."), and minus/plus/equals are spoken correctly.
- No Check answers or numbers appear in the carousels.

## 5. Out of my lane
- E1-02 option 1 (rows start apart and slide into line) is a picture change for the curriculum checker to weigh.
- Unit 2's "Two colors" and "Missing part" have no moving example (builder's choice); worth a curriculum look at whether "Count both colors." needs one.

## 6. Guideline gaps
- **checklist.md, "Voice" row, add:** "A moving picture's first counting caption that starts with the step before's whole caption ('Line them up.' then 'Line them up: 1') is spoken in full again ('Line them up. 1.'). Give it a `speak` of just the number. (from MK2 anim2, 2026-12-02; all K–5 carousels)"
- **checklist.md, "Mode-dependent lines" row or a new "Look here starts" row:** "A Look-here play that starts partway (`lookFrom`) must still say the sentence that brings in the numbers being counted ('2 more come.'); listen to the play from its start step. (from MK2 anim2, 2026-12-02; all labs with carousels)"

## 7. What I could not check
- Real iPad speech: timing, whether "Line them up. 1." sounds rushed, and whether the before caption finishes before step 0 on a slow voice (the code waits for it).
- Whether the before caption is spoken on a Look-here play in the real app (the simulation assumes it is, as the code reads).
- Real Kindergarten listeners.
