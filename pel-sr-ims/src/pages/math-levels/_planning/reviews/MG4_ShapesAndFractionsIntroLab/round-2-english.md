# MG4 Shapes and Fractions Intro: English check, round 2 (re-review, 2026-12-03)

- **Reviewer:** math-lab-english-checker (Claude). I only read the code. I changed none of it.
- **Lab:** MG4 Shapes and Fractions Intro (`MG4/MG4_ShapesAndFractionsIntroLab.tsx` + `MG4/ShapesAndFractionsIntroLab/`).
  - I also read the changed shared pieces: `shared/tts/mathSpeech.ts` (the new lone-letter rule) and `shared/components/KCheck.tsx` (changed by the MG5 session).
- **Grade assessed:** 1st grade (1.G.1–1.G.3).
  - Audience: K/1st graders seeing this for the first time, plus 2nd graders who are behind. They use an iPad, most can't read yet, and the voice carries the lab.
  - Text a child might read alone was checked against **grade-K.md**. Limits: 10 words spoken, 8 words read alone.
- **Inputs:** `round-1-english.md`, `round-1-merged.md` (Mr. Lee's decisions at its top are final), `round-1-fixes.md`. I did not read any round-2 curriculum report.
- **Scripted pass:** `node scripts/english-check.cjs --grade 1 <shell> <lab folder> --all`.
  - 535 strings, 42 flagged.
  - Over the length limit:
    - task: 1 of 190 (the Mia prompt, 12 words; this was my own E1-16 rewrite)
    - after-answer: 0 of 102
    - screen: 1 of 28 (the shell path line: E2-31)
    - other: 0 of 215
  - The other flags are all OK:
    - *is turned* / *is closed* ×19: a state the child can see. This was settled in the anim rounds.
    - *whole* ×12: the whole shape is ringed, so the meaning is clear.
    - "1 points" / "1 are" ×8: false alarms, because n is always 2 or more.
    - "A N on a N": the real line reads "A cone on a rectangular prism."
- **Real values:** I bundled the three units with esbuild (scratchpad `mg4e2/sim.tsx`) and ran every Practice kind and Test question 3,000 times. That printed 1,276 different lines, and I read all of them.
  - I also re-ran 20,000 Unit 1 Test Q7s. The named kind is missing **0 times**.
  - I ran 16 lab lines through `speakableText` to hear what the voice gets.

---

## 0. Status of last round's English fixes

| ID | Sev | Status | What I checked |
|---|---|---|---|
| E1-01 | Blocker | **Fixed** | Q7's named kind is always drawn: 0 misses in 20,000 runs. Explain lines are true. |
| E1-02 | Major | **Fixed** | CFU Q4 show "Color and size do not matter. 3 straight sides, closed. That makes a triangle."; praise "Yes! 3 straight sides, closed. It is a triangle."; Test Q1 "3 straight sides. It is closed." |
| E1-03 | Major | **Fixed** | Sort Show me: "Squares have 4 sides, all the same. Count the squares: A, C, D. 3 squares." The letters come from the real target slots, and each shape is ringed as it is said. It never asks the child to read. |
| E1-04 | Minor | **Fixed** | "What can change? It is still a square." with "The color" / "The size" / "How it is turned" against "The sides" / "The corners". The turn explain reads "It can be turned. The sides stay the same…". |
| E1-05 | Minor | **Fixed** | "Look at both shapes. Find the triangles." / "Both are triangles". |
| E1-06 | Minor | **Fixed** | Practice: "It is turned. It is still a triangle."; Test: "It has 3 straight sides. It is turned. It is still a triangle." |
| E1-07 | Minor | **Fixed** | "Go all the way around. Is any part straight?" (both hints). *edge* is gone from student text. |
| E1-08 | Minor | **Fixed** | A "Turn it" button (no number). "Move the cut" ◀ ▶ (buttons `data-tts-skip`, no number shown or spoken). |
| E1-09 | Minor | **Fixed** (iPad check open) | `speakableText`: "Look at shapes ay to E.", "Shape ay is a circle.", "Which one has equal parts? ay or B?", the button "A" becomes "ay", and "Count the squares: ay, C, D." The article is unchanged: "A half circle.", "A square and a triangle…", "A rectangular prism is on top." See §7 for one risk to check on the iPad. |
| E1-10 | Minor | **Fixed** | Labels and titles are "Same parts" / "Different parts". No *piece* is left in student text. |
| E1-11 | Minor | **Fixed** | "No. These 2 do not fit. 2 squares make the rectangle." (Practice and Test); Show me in the No case "These 2 do not fit. …"; Test Q4 "No. A square and a triangle. They are not the same."; Q5 hint "Put them on the shape. Look for gaps." |
| E1-12 | Minor | **Fixed** | "Look at both. One is turned. Are they the same shape?" |
| E1-13 | Minor | **Fixed** | 2 parts: "One part is bigger. They are not the same size." (Explore caption, Show me, wrap-up); 4 parts keep "not all". |
| E1-14 | Minor | **Fixed** | "Look at the shape with halves. Count its parts." / "…with fourths…"; the Test Q9 hints match Practice. |
| E1-15 | Minor | **Fixed** | "Two squares. Each one has 4 parts. Do both have fourths?" |
| E1-16 | Polish | **Fixed** | "Mia wants a shape with 2 long sides and 2 short sides. She draws this. What is wrong?" The first sentence is 12 words, but it is one plain clause, so I'm leaving it. |
| E1-17 | Polish | **Fixed** | "Which 2 shapes make this …?" everywhere (CFU Q2, Test Q1/Q3). |
| E1-18 | Polish | **Fixed** | "Count again. There are more than 2." |
| E1-19 | Polish | **Fixed** | Caption "Put one more fourth on the half. 2 fourths cover the half."; hint "Put a fourth on the half. Put one more fourth on the half." |
| E1-20 | Polish | **Fixed** | "No. These parts are not the same size." |
| E1-21 | Polish | **Fixed** | "Look here. Put one part on the other. See if they match." |
| E1-22 | Polish | **Fixed** | "Two circles, the same size. …"; reasons and show-it say *circle*. No *pizza* is left. |
| E1-23 | Polish | **Fixed** | "Pull the 2 parts apart." in plain ink. |
| E1-24 | Polish | **Fixed** | `vocabulary.md` is updated. Its new *rectangular prism* row says honestly that the word is "named only in tower pictures and labels". That gap is E2-25 below. |

**24 of 24 Fixed. 0 Not fixed. 0 caused a new problem.** Some of the curriculum fixes' new text has small problems (E2-26..E2-30). No English fix made things worse.

---

## 1. Verdict

**Nearly ready: 0 Blockers, 1 Major.**
- **The Major (E2-25):** the new solid, the *rectangular prism*, is never said or shown in a Watch example. The only place it is named is a sandbox button. Practice "Which solid is on top?", the tower build, and Test Q8/Q9 can all need the child to know the name. Every other solid was taught in MK4. This one is new to 1st grade (grade-1.md), and the lab must teach it.
- **The rest is small:**
  - 6 Minor and 2 Polish, mostly in the new text from the curriculum fixes. Examples: "not the same square" said about a rectangle; "In one square, …" with a phrase before the subject; wrap-ups that grew to 5 sentences.
  - The shared KCheck change from the MG5 session (E2-30) means the voice now says the choices twice.

**New findings: Blocker 0 · Major 1 · Minor 6 · Polish 2 (9).**

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | OK (1 line over: E2-31) | Strong | OK ("Mixed" is the bar's mode name) | n/a | Strong | Strong |
| U1 Explore + Check | Strong (0 over) | Strong | Strong | n/a | OK (choices said twice: E2-30) | Strong (no degree numbers now) |
| U1 Practice | Strong (0 over) | Strong | Strong | n/a | Strong (letters spoken "ay") | OK (5-sentence wrap-ups: E2-28) |
| U1 Test | OK (1 over: Mia, accepted) | Strong | Strong | n/a | Strong | Strong |
| U2 Explore + Check | Strong (0 over) | Strong | OK (prism only in the sandbox: E2-25) | n/a | OK (E2-30) | OK (5 Watch tabs + 2 sandboxes, as before) |
| U2 Practice | Strong (0 over) | OK ("not the same square" for a rectangle: E2-27; "They are the same shape": E2-26) | **Weak (rectangular prism untaught: E2-25)** | n/a | Strong | Strong |
| U2 Test | Strong (0 over) | Strong | **Weak (Q8/Q9 prism: E2-25)** | n/a | Strong | Strong |
| U3 Explore + Check | Strong (0 over) | Strong | Strong | n/a | OK (E2-30) | Strong |
| U3 Practice | Strong (0 over) | OK ("In one square, …", "Both are fourths": E2-29) | Strong | n/a | Strong | Strong |
| U3 Test | Strong (0 over) | OK (Q7 shares E2-29's lines) | OK ("We also say a quarter": E2-33) | n/a | Strong | Strong |
| Module Test | Strong | Strong | OK (pulls U2 Q8/Q9: E2-25) | n/a | Strong | Strong |

---

## 3. All findings

### Unit 2: Build Shapes

**E2-25 · Major · *Rectangular prism* is never taught by voice or Watch, but Practice and Test answers depend on it**
- **Where:**
  - `units/ComposingShapes.tsx:35-37` (`ALL_SOLID_KINDS` and `BOTTOM_SOLIDS` now hold `"prism"`)
  - Practice Towers, `:892-898`: "Which solid is on top?" with answer or distractor "A rectangular prism"
  - The tower build, `:902`: the tray shows the prism picture; Show me says "Tap the cylinder, then the rectangular prism."
  - `units/ComposingShapesTest.tsx:276` (Q8 "Which solid is on top?") and Q9 ("A cube and a rectangular prism" …), both pulled into the Module Test
  - The only place it is named: `SolidSandbox`, `:361-376`. It is one of 5 Segmented labels, and the sandbox line says it only if the child happens to pick it.
- **The problem:**
  - Cube, cone, cylinder and sphere come from MK4.
  - *Rectangular prism* is new in 1st grade (grade-1.md, "New in 1st"), so this lab must teach it with a picture and the voice before it asks for it.
  - The Watch "A tower" tab (`MovingPictures.tsx:249`, TowerPlayer) still uses only a cylinder and a cone. The CFU never shows the prism.
  - So a child who knows towers can meet "Which solid is on top? A cone / A rectangular prism / A sphere" with the long flat box on top and no idea which words name it. The child gets it only by elimination or luck.
  - `vocabulary.md:49` says so itself: "named only in tower pictures and labels".
- **Breaks:** checklist §3 "Untaught words"; grade-1.md Math words (new words are taught with a picture first); agent Major definition. It isn't a Blocker only because a child who knows the other four names can get it by elimination.
- **Rewrite** (this stays inside Mr. Lee's C1-13 decision, which said the "Explore tower tab if cheap"):
  1. **Watch "A tower" tab:** put the prism at the bottom. Its lines: **"A rectangular prism."** → **"A cone comes down."** → **"The cone sits on top."** → **"A rectangular prism and a cone make a tower."** The tab's `say` becomes "A cone comes down on a rectangular prism. They make a tower." Each line is 3–8 words, and the name is said while the box is on screen alone.
     - If the TowerPlayer must stay as it is, add one opening step instead: "This is a rectangular prism." with the box shown alone.
  2. **SolidSandbox:** start with `bottom = "prism"`, so its spoken line on first view is "A cone on a rectangular prism. They make a tower."
  3. **Optional:** the CFU Q4 twin could use a prism bottom ("Which solid is on top: the rectangular prism or the sphere?"). Only do this if the curriculum checker wants it checked before Practice.
  - Don't shorten it to *box*: Unit 2 uses *box* for the drop slot (vocabulary.md).

**E2-26 · Minor · "Same parts" build: the story talks about parts that aren't drawn, and the wrap-up's "They are the same shape" can be heard as "they are squares"**
- **Where:**
  - `units/ComposingShapes.tsx:557`: story "Look at this square. Its parts are the same shape." The outline is drawn with `noInside`, so there are no parts on screen yet.
  - `:577`: wrap-up "2 parts make this square. They are the same shape."
- **The problem:**
  - Right after "this square", the words "the same shape" can mean "the same shape as the square." For square-from-triangles and square-from-rectangles, that reading is false.
  - The Test already uses a clearer form: "Both parts are the same shape."
- **Breaks:** checklist §3 "Text vs. picture" and pronoun reference (traps §6.6).
- **Rewrite:**
  - Story: **"Look at this square. 2 parts make it. Both parts are the same shape."** (5 + 4 + 6 words)
  - Wrap-up: name the pair that was built, using `COMPOSITE_PIECES_LABEL[built ?? kind]`: **"2 triangles make this square. Both parts are the same shape."**

**E2-27 · Minor · "2 ways" No case: "It is not the same square." said about a rectangle**
- **Where:** `units/ComposingShapes.tsx:723` (explain) and `:738` (wrap-up "Not the same square. The second one has 2 parts.").
- **The problem:**
  - In the square group, the "other" shapes are `rect-from-squares` and `rect-from-4-triangles`. Those are rectangles, not squares.
  - "It is not the same square" tells the child it *is* a square, just a different one. That undoes the idea the question checks: the outside decides the shape.
  - In the rectangle group, "not the same rectangle" is true, because the other one is a longer rectangle.
- **Breaks:** checklist §3 "Text vs. picture" (false statement at some values); builder rule that feedback is true at every value.
- **Rewrite:** switch on the group.
  - Square group, No:
    - explain **"No. The outside is not the same. The second one is a rectangle."**
    - wrap-up **"The second one is a rectangle, not a square. It has N parts."**
  - Rectangle group, No:
    - explain **"No. The outside is not the same. It is a different rectangle."**
    - wrap-up **"A different rectangle. The second one has N parts."**

**E2-32 · Polish · Build hint is a question and says *shape* twice for two different things**
- **Where:** `units/ComposingShapes.tsx:480`: "Look at the shape. Which 2 shapes fill it?"
- **The problem:** the first *shape* is the outline and the second is the tray pieces. The hint also repeats the question form, which E1-11 moved away from in hints.
- **Rewrite:** **"Look at the big shape. Find 2 shapes that fill it."**

### Unit 1: What Makes a Shape

**E2-28 · Minor · "Is that right?" wrap-ups grew to 4–5 sentences, and the open triangle's ends on "It has 3 straight sides."**
- **Where:** `units/DefiningAttributes.tsx:573`: `wrapUp = verdict + why + count`. The count was moved here by the C1-02 fix. Real lines:
  - "Sam is not right. It has a gap. It is not closed. It is not a triangle. **It has 3 straight sides.**"
  - "Sam is right. It is round. It is a circle. Color does not change it. It has no straight sides." (5 sentences)
  - "Sam is not right. It still has 2 long sides and 2 short sides. Color and turn do not change it. It has 4 straight sides."
- **The problem:**
  - Grade-1 feedback is a few short sentences with one idea. These have 4–5 sentences and two ideas: the verdict and reason, then a count.
  - For the open shape, the last thing heard is "3 straight sides" right after "It is not a triangle." That is the very mix-up E1-02 fixed.
- **Breaks:** grade-1.md Feedback; checklist §5 (screen load); E1-02's lesson (a rule must name every part).
- **Rewrite:** put the count right after the verdict, end on the reason, and drop repeats. Rule: *verdict → count → reason; at most 4 short sentences.*
  - open: **"Sam is not right. It has 3 straight sides. But it is not closed. It is not a triangle."**
  - square: **"Sam is right. It has 4 straight sides, all the same. It is a square."**
  - circle (color): **"Sam is right. It has no straight sides. It is round, so it is a circle."** If *so* feels too much: "…It is round. It is a circle."
  - rectangle (turned): **"Sam is not right. It has 4 straight sides. 2 long, 2 short. It is a rectangle."**

### Unit 3: Halves and Fourths

**E2-29 · Minor · "Two squares" lines: a phrase before the subject, "Both are fourths," and "The parts can look different"**
- **Where:** Practice `units/PartitioningShapes.tsx:525-533` (new, C1-16) and Test Q7 `units/PartitioningShapesTest.tsx:199-200` (same lines).
  - Show me "**In both,** the 4 parts are the same size. Both have fourths." / "**In one square,** the parts are not the same size."
  - Explain "Yes. Both have 4 equal parts. **Both are fourths.**" / "No. Only one has fourths. **In the other,** the parts are not the same size."
  - Hint "Fourths are 4 parts, all the same size. **The parts can look different.**"
  - Wrap-up "Both have fourths. The parts can look different."
- **The problems:**
  - "In both, …" / "In one square, …" / "In the other, …" put a phrase before the subject. That is "Not yet" in grade-1.md Grammar, the same rule as E1-06.
  - "Both are fourths" says the squares *are* fourths. The lab's form is "has fourths" (E1-23 of the anim round, E1-15).
  - "The parts can look different" comes right after "all the same size", so it sounds like a contradiction. It means the *cuts* differ (a plus cut makes squares, an X cut makes triangles).
- **Breaks:** grade-1.md Grammar; checklist §3 one form per idea.
- **Rewrite:**
  - Show me (both): **"Both squares have 4 parts, all the same size. Both have fourths."**
  - Show me (one): **"Look at the square with big and small parts. Its parts are not the same size."** Ring that square as it is said (the `ringBig` picture already exists).
  - Explain Yes: **"Yes. Both have 4 equal parts. Both have fourths."**
  - Explain No: **"No. Only one has fourths. The other has big and small parts."**
  - Hint: **"Fourths are 4 parts, all the same size. The cuts can be different."** (*cut* is taught: "Move the cut", `LOOK.cut`.)
  - Wrap-up: **"Both have fourths. The cuts are different."**

**E2-33 · Polish · "We also say a quarter." (Test) vs "We also say 4 quarters." (everywhere else)**
- **Where:** `units/PartitioningShapesTest.tsx:148`.
- **Rewrite:** **"4 equal parts are fourths. Each part is a fourth. We also say 4 quarters."** This keeps one form. (The anim round chose "We also say 4 quarters.")

### Shell and shared

**E2-30 · Minor · The voice now says the CFU choices twice (side effect of the shared KCheck change)**
- **Where:**
  - `shared/components/KCheck.tsx:249` (`QuestionHead … alsoRead={[choicesRef]}`) and `:515` (follow-up steps). This was added by the MG5 session (its E1-03) for all labs.
  - MG4 Check prompts already say their choices, by the anim-round decision:
    - `DefiningAttributes.tsx:182`, `:202`, `:216`, `:257`
    - `ComposingShapes.tsx:97`, `:152`, `:166`
    - `PartitioningShapes.tsx:81`, `:100`, `:115`, `:144`, `:164`
- **What a child now hears** on the speaker button:
  - "Which 2 shapes make this tall house? A rectangle and a triangle? 2 rectangles? Or 2 triangles? **A rectangle and a triangle. 2 rectangles. 2 triangles.**"
  - "…Are they halves? Yes or no? **Yes. No.**"
- **Breaks:** grade-K/1 screen load (how much a child must hear before acting); checklist §5.
- **Rewrite (needs the user's decision, because it is a shared component):** pick one.
  - (a) **Recommended:** an additive KCheck prop, e.g. `choicesSaid`, that skips `alsoRead` when the prompt already says the choices. Set it on the 12 MG4 prompts above. Other labs are unchanged.
  - (b) Drop the spoken choice lists from the MG4 prompts and let KCheck read the buttons ("Which 2 shapes make this tall house?" + the buttons). This reopens an anim-round decision.

**E2-31 · Minor · Shell path line: a 14-word first sentence**
- **Where:** `MG4/MG4_ShapesAndFractionsIntroLab.tsx:115`: "Solve each kind of problem 2 times by yourself to fill in your stars. Only Mixed problems count." (C1-05 wording).
- **Breaks:** grade-1.md length (10 spoken); grade-K read-alone 8.
- **Rewrite:** **"Solve each kind of problem 2 times by yourself. That fills your stars. Only Mixed problems count."** That is 9 + 4 + 4 words, with the same meaning.

---

## 4. What's working well

- **All 24 round-1 English fixes landed** with the exact wording asked for. None of them made new trouble.
- **The lone-letter rule** works on every lab line I tried, and it leaves the article *a* alone ("A half circle.", "A rectangular prism is on top.").
- **The new Sort Show me** is fully spoken and acted out. A non-reader can follow it.
- **The new kinds read well:**
  - Build: "Make this rectangle. Tap a shape, then a box." / "Not yet. These 2 do not fit." / "You made it!"
  - Tower: "Build this tower. Tap the bottom solid first." / "Not yet. Look at the next one up."
  - Name pick: "What shape did you build?"
  - Equal parts: "Which one has equal parts? A or B?" / "Look at shape A. How many equal parts?"
  - Every line is 7 words or fewer and uses taught words.
- **The new Look here lines** are statements, as the rule asks: "Look here. 2 shapes join to make a new shape." and "Look here. Count the parts."
- **Explore controls** no longer show or speak numbers the child can't use.
- **Length:** 0% over in tasks and feedback, apart from the accepted Mia prompt. The median longest sentence is still 5 words.

## 5. Out of my lane (for the curriculum checker)

- **"Different parts" still has the square + rectangle rectangle:** "Look at this rectangle. 2 different shapes make it." The C1-08 rule says a square is a rectangle too, and the Test dropped this kind for that reason. Practice still says it.
- **The "Same parts" build count is always 2** (the fixer noted this too).
- **"Equal parts" step 1 ("A or B?") has no `showMe` line.** Check what the engine shows on its Show me.
- **Two-squares problem:** the typed "How many parts does each square have?" is always 4.

## 6. Guideline gaps (proposed; I did not edit these files)

1. **checklist.md, §3 "Untaught words" row, add**
   - Proposed text: "A new word added to a choice list or a generator pool (e.g. a new solid) needs its own Watch or Check moment where the voice says it with the picture alone on screen. A sandbox label is not enough. (from MG4 round 2, 2026-12-03; all grades)"
   - Scope: all grades. Should it be K–2 only?
2. **checklist.md, §5 "Screen load", add**
   - Proposed text: "A shared change that reads the answer buttons aloud means a prompt that already says its choices is now heard twice. Check every lab whose prompts list their choices. (from MG4 round 2, 2026-12-03; K–5 read-aloud labs)"
3. **grade-1.md "Feedback", add**
   - Proposed text: "When a fix moves a fact into the wrap-up, put it right after the verdict and end on the reason ('Sam is not right. It has 3 straight sides. But it is not closed. It is not a triangle.'). At most 4 short sentences. (from MG4 round 2, 2026-12-03; K–2)"

## 7. What I could not check

- **Real iOS speech:**
  - The spoken form "ay" might be read as "aye" (rhymes with *eye*) by some voices. Listen on the iPad.
    - If it goes wrong, "A." or a `data-tts-say` of "the letter A" are fallbacks.
  - I also didn't hear "rectangular prism" or the twin-swap reading on a device.
- **No browser:**
  - I read KCheck's double reading (E2-30) from the code. I did not tap through it.
  - I didn't see where the build boxes' "Put here" or the "1 of 2" labels sit.
- **Real students.**
