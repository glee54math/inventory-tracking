# MG4 Shapes and Fractions — English check, anim round 2 (re-review, 2026-12-02)

- **Reviewer:** math-lab-english-checker (Claude, while Mr. Lee was away). Read-only; no code changed.
- **Scope:** every item in `anim-round-1-english.md` marked Fix in `anim-round-1-merged.md`, checked against the
  code. Also every new or changed student line from the round-1 fixes (`anim-round-1-fixes.md`), from both
  reviewers' items: the tall-house question with spoken choices, the stick-build step, "2 long sides and 2 short
  sides", "We also say 4 quarters.", "2 halves make the whole shape.", the "same rectangle 2 ways" captions,
  the rewritten prompts with no NOT questions, and the new Test questions. I skimmed the rest of the lab.
- **Grade assessed:** 1st (1st-grade first-timers + behind 2nd graders, iPad, audio-first, captions spoken).
  Read-alone text was checked against grade-K.md. Spoken limit 10 words, read-alone 8.
- **Files:** `MG4/MG4_ShapesAndFractionsIntroLab.tsx`, `MG4/ShapesAndFractionsIntroLab/` (units + diagrams),
  `shared/anim/ShapePlayers.tsx` (ComposePlayer: `plain`, `outsideCount`, `lastSay`).
- **Script:** `node scripts/english-check.cjs --grade 1 <shell> <lab folder> shared/anim/ShapePlayers.tsx --all`.
  It found 430 strings and flagged 34. Over the length limit: task 0%, after-answer 0%, screen 4% (1 string,
  the shell's hero and path text joined into one, a false alarm), other 2% (all from `ShapeTile.tsx`
  `DEFINING_ATTRIBUTE`, which MG4 no longer uses).
  - The flags are *whole* ×14 (taught now, with the whole square ringed in the picture: OK), *is turned* /
    *is closed* passive ×9 (judged below: OK), and "1 points" plurals ×4 (false alarms, n is never 1).
- **Voice:** I ran the captions through a copy of `spokenCaption` (`shared/anim/voice.tsx:95`) and the
  question text through `speakableText` rules (`mathSpeech.ts`). Results are in §3, "Spoken captions".
  Not heard on a real iPad.

---

## 0. Status of round 1's English fixes

| ID | Was | Status | Note |
|---|---|---|---|
| E1-01 | Blocker | **Fixed** | The door is gone. Check 2 (`ComposingShapes.tsx:91`) asks "Which two shapes make this tall house? A rectangle and a triangle? 2 rectangles? Or 2 triangles?" Every button is said in button order. Each sentence is 7 words or fewer, and the "?"s are read as pauses. The words are all taught. |
| E1-02 | Major | **Fixed, but caused a new problem** | The prompt no longer says the answer, and both pictures are drawn. But "Ana made **this one**…" has two pictures and no label (E2-41). |
| E1-03 | Major | **Fixed** | No half or quarter circles in student text. Labels are "2 squares", "A square and a triangle" in Practice, Test and the sandbox. |
| E1-04 | Major | **Fixed** | U2 Test Q6 and Q7 have pictures, and their answers change. |
| E1-05 | Minor | **Fixed, but caused a new problem** | New titles, no *splits*, no door story. The new story "Some same shapes make it." isn't grammatical (E2-39). |
| E1-06 | Minor | **Fixed** | `plain`: "2 squares make a rectangle." MK4 is unchanged. |
| E1-07 | Polish | **Fixed** | "Which solid is on top", the LOOK lines, the sandbox lines and the Key Idea are all changed. |
| E1-08 | Major | **Fixed** | "This shape is turned. How many straight sides…" then "What shape is it: a rectangle, a square, or a triangle?". Test Q5: "The small shape got bigger and turned. What shape is it now?" |
| E1-09 | Major | **Fixed** | There's no *square corners* in student text. The old strings are left only in the unused `DEFINING_ATTRIBUTE` (E2-47). Side effect: with no corner idea, help can't say why a trapezoid isn't a rectangle (E2-37, out of lane). |
| E1-10 | Major | **Fixed** | "Look at the second shape. Is it a ___ too?" |
| E1-11 | Major | **Fixed** | No NOT questions anywhere (grep). Test Q4 and Q9 ask positive questions. Sam's *claims* still use "not": see E2-40. |
| E1-12 | Major | **Fixed** | "Look at both shapes. Which ones are ___s?" Both / Only the small one / Only the big one. |
| E1-13 | Major | **Fixed** | "One is red. One is blue. Are they the same shape?" over a picture. Yes and No both happen. |
| E1-14 | Minor | **Fixed** | No *curved*. The lab uses *bends / bent* and *not straight*. |
| E1-15 | Minor | **Fixed** | The why for 3 is "Count again. Check each shape for 3 straight sides." |
| E1-16 | Minor | **Fixed** | "Make it big or small. Turn it. Pick a color. It is still a ___." The goal line is short. |
| E1-17 | Minor | **Fixed** | Sam's circle claims name only the color. A similar slip is in the Yes explain (E2-47). |
| E1-18 | Minor | **Fixed** | "It is red." / "It is this size." |
| E1-19 | Major | **Fixed** | "Is each part a half or a fourth?" in the CFU, Practice and Test. |
| E1-20 | Minor | **Fixed** | No *slice*. "Which part is bigger: a half or a fourth? Or are they the same?" "This pizza" with two pizzas: E2-41. |
| E1-21 | Minor | **Fixed** | "More parts make smaller parts." everywhere. |
| E1-22 | Minor | **Fixed** | *Put* everywhere. No *lay*. |
| E1-23 | Minor | **Fixed** (judged) | Questions say "has" now. *is turned* / *is closed* are kept. **Judgment: keep.** They're describing words for a state the child can see (MK4 taught "closed"; "turn" is a control and a caption verb). They aren't action passives like "is cut into". U3 Test Q7 "Are both cut into fourths?" is my own round-1 wording. It's fine there. |
| E1-24 | Minor | **Fixed** | Every KCheck retry reason is a statement. |
| E1-25 | Minor | **Fixed** | "not all the same size" and "Look at how big each part is." |
| E1-26 | Minor | **Fixed** | The "a whole" wrong choice is gone, and *whole* is taught. |
| E1-27 | Minor | **Fixed** | The control is "Move the cut". It still shows 10–40 (out of lane). |
| E1-28 | Minor | **Fixed** | "Cut it. Not in the middle." Steps 4–5 are fixed, the carousel line is fixed, and "Two shapes, the same size." |
| E1-29 | Major | **Fixed** | Q7: "Each one has 4 parts. Are both cut into fourths?" Q9 is typed and has a picture. |
| E1-30 | Polish | **Fixed** | "This shape has 4 parts. Are they fourths?" |
| E1-31 | Minor | **Fixed** | "Each part is half of the square." / "2 halves make the whole square." / "Each part is a fourth of the circle." |
| E1-32 | Minor | **Fixed** | A real red (`#d64545`) wherever the lab says red. "Put one part on the other part." |
| E1-33 | Polish | **Fixed** | "It is still a triangle." / "They are not halves." |
| E1-34 | Minor | **Fixed** | The vocabulary list is in MK4's format. A few new words are missing (E2-48). |
| E1-35 | Polish | **Fixed** | "Learn what makes a shape. …" and "Tap again to clear all stars". |
| E1-36 | Polish | **Fixed** | "Right! …" after a right "No". |

**Old findings: 34 Fixed · 0 Not fixed · 2 Fixed, but caused a new problem (E1-02, E1-05).**

---

## 1. Verdict

Round 1's problems are fixed. The Blocker door question is now a spoken-choice tall-house question with only
taught words, and there are no NOT questions and no prompts that state their answer. The new captions read
and sound well. **Two new Majors** are left:
- **E2-37:** Unit 1 Practice help says false things about the near-miss shape. For an oval it says "Circles
  are round. They have no straight sides. This one is not." For a bent triangle it says "They are closed.
  This one is not."
- **E2-38:** Unit 3 "Same size?" Practice gives the typed count's answer in its title and story ("Are they
  halves?" / "This square has 2 parts." → "How many parts?").

**New findings: Blocker 0 · Major 2 · Minor 7 · Polish 3 (12).**

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| U1 Explore + Check | Strong (0 over) | Strong | Strong | n/a | Strong | Strong |
| U1 Practice + Test | Strong (0 over) | OK (Sam's "not" claims, "This one is not.") | OK (*length*; 5 forms of "2 long, 2 short") | OK | OK (quotes vanish when spoken) | OK |
| U2 Explore + Check | Strong (0 over) | OK ("this one" with 2 pictures) | Strong | n/a | Strong (choices spoken) | OK (the 2-ways side is 18 steps) |
| U2 Practice + Test | Strong (0 over) | OK ("Some same shapes make it.") | Strong | OK | OK | Strong |
| U3 Explore + Check | Strong (0 over) | OK ("This pizza" with 2 pizzas) | OK (*quarters* said 4 ways; *cover* not shown) | n/a | Strong | OK (9 steps, 2 new words in one caption) |
| U3 Practice + Test | Strong (0 over) | Weak (story gives the count) | OK (*cover*, *ringed*) | OK | OK | Strong |
| Module Test | Strong | uses U1 Q3 (Sam claims) | uses U3 Q9 (*cover*) | OK | OK | OK |
| Shell | Strong (hero lines 4–6 words) | Strong | Strong | n/a | Strong | Strong |

---

## 3. All findings (new, round 2)

### Unit 1 — What Makes a Shape

**E2-37 · Major · "What makes it?" help and wrap-up say false things about the second shape**
- **Where:** `units/DefiningAttributes.tsx:412-413` (step 2 showMe / explain), `:419` (wrapUp), with the
  near-miss shapes from `nearMiss()` `:358-365` and `KIND_RULE` `:33-41`.
- **The text** (the No case; the second shape is the near-miss):
  - **Circle, shown an oval.** showMe: "Look at the sides. Circles are round. They have no straight sides.
    This one is not." Explain: "No. Circles are round. They have no straight sides." WrapUp: "The sides make
    a circle. Color and turn do not."
    - The oval *is* round, with no straight sides. So "This one is not" is false, the explain gives no reason,
      and "The sides make a circle" is wrong, since a circle has no sides.
  - **Triangle, shown a bent triangle.** showMe: "Look at the sides. Triangles have 3 straight sides. They
    are closed. This one is not."
    - "This one is not" comes right after "They are closed", so it reads "not closed". That's false for the
      bent shape, which is closed but has a side that isn't straight.
  - **Square, shown a rectangle.** "Squares have 4 sides, all the same. This one is not." This one is true,
    but the elided "is not" is hard for English learners.
- **Breaks:** checklist §3 Text vs. picture; traps §6 (verb left out: "This one is not"); builder "the
  explain says why".
- **Rewrite:** give each near-miss its own reason line, and drop "This one is not":
  - bent: "One side is not straight. It is not a triangle."
  - open: "It has a gap. It is not closed. It is not a triangle."
  - square → rectangle: "2 sides are long. 2 are short. It is not a square."
  - circle → oval: "A circle is the same all the way around. This one is longer one way." (explain:
    "No. It is longer one way. It is not a circle.")
  - wrapUp for a No: "Look at the sides and the shape, not the color." Or, per kind, "A circle has no sides.
    It is round all the way around."
  - Rectangle → trapezoid: see "Out of my lane". The lab has no words left for why it isn't a rectangle.

**E2-40 · Minor · Sam's "This is not a …" claims: a negative inside a yes/no question, and the voice drops the quotes**
- **Where:** Practice claims `DefiningAttributes.tsx:442-448` (5 of 7 start "This is not a…"). Test Q3
  `DefiningAttributesTest.tsx:119-126` (5 of 8; also in the Module Test).
- **The text:** "Sam says: "This is not a triangle. It has 4 sides." Is Sam right?" The answer is **Yes**,
  which means "it is not a triangle".
  - Round 1 allowed the trap claims, since every "not" claim was wrong then. This round added *right* "not"
    claims (square, bent, round), so "Yes" now can mean "not".
  - Spoken, the quotes vanish: "Sam says. This is not a triangle. It has 4 sides. Is Sam right?"
- **Breaks:** grade-1.md Grammar "Not yet: negatives in questions"; traps §6.5.
- **Rewrite:** make every *right* claim positive, and keep "not" only in the trap (wrong) claims:
  - square: "This is a square. It has 4 sides, all the same." (name → square)
  - round: "This is a circle. It is round."
  - bent: "This has a bent side. It is a new shape, not a triangle." Or drop it, and keep the bent shape as
    the wrong claim "This is a triangle."
  - This keeps right and wrong claims about 50/50 (curriculum to confirm).

**E2-43 · Minor · "2 long, 2 short" said 5 ways; *length* untaught (Test Q8)**
- **Where:**
  - "2 long, 2 short" (help label `DefiningAttributes.tsx:25`, CFU `:140`, Test Q1 answer `DefiningAttributesTest.tsx:22`).
  - "2 long sides and 2 short sides" (sort prompt `:546`, Test Q7 `:281`, Q9 `:361`).
  - "2 are long. 2 are short." (`KIND_RULE :36`, CFU nudge `:138`).
  - "2 sides are long. 2 are short." (Test Q9 answer `:350`).
  - "2 long and 2 short sides" (claim why `:447`).
  - Squares: "4 same sides" / "4 sides, all the same" / "4 straight sides, all the same **length**"
    (Test Q8 `DefiningAttributesTest.tsx:294`).
- **Breaks:** english-learners.md (one pattern per idea). Checklist §3 Untaught words: *length* isn't on any
  earlier list, and Test Q8's answer depends on it.
- **Rewrite:** sentences say "2 long sides and 2 short sides" and "4 sides, all the same". Short labels keep
  "2 long, 2 short" and "4 same sides".
  - Test Q8: "Which shape has 4 straight sides, all the same?"

### Unit 2 — Build Shapes

**E2-39 · Minor · "Same pieces" story isn't grammatical; the singular question has plural answers**
- **Where:** `ComposingShapes.tsx:396` "Look at this rectangle. Some same shapes make it." with `:403`
  "Which shape makes this rectangle?" (choices "Squares" / "Triangles" / "Rectangles").
- **Breaks:** grade-1.md Grammar (word order); checklist §3 Text vs. answer choices.
- **Rewrite:** story "Look at this rectangle. Its parts are all the same shape." Prompt "What shape are the
  parts?" (choices unchanged).

**E2-41 · Minor · "this one" / "This pizza" / "part 1" with two unlabeled pictures**
- **Where:**
  - U2 CFU Q3 follow-up `ComposingShapes.tsx:121`: "Ana made **this one** with 2 squares. Is it the same
    rectangle?" Two rectangles side by side; "Ana's shape" is only an aria-label.
  - U3 CFU Q4 why "fourth" `PartitioningShapes.tsx:178`: "**This pizza** has more parts…". showText `:179`:
    "**This pizza** has 4 parts." There are two pizzas.
  - U2 Test Q4 hint `ComposingShapesTest.tsx:102`: "Look at part 1. Look at part 2." The Test picture has no
    numbers (the E1-12 pattern).
  - U2 Test Q7 `:197` "This one is turned." Clear enough, since only the second picture is turned. No change.
- **Breaks:** checklist §3 Text vs. picture, and Number of items named.
- **Rewrite:**
  - "Ana made the second one with 2 squares. Is it the same rectangle?"
  - "One pizza has 4 parts. Look at how big each part is." / showText "One pizza has 4 parts. Its parts are
    smaller. A half is bigger."
  - Test Q4 hint: "Look at one part. Then look at the other part."

### Unit 3 — Halves and Fourths

**E2-38 · Major · "Same size?" Practice gives the typed count in its title and story**
- **Where:** `PartitioningShapes.tsx:366` title "Are they halves?" / "Are they fourths?", `:369` story
  "This square has 2 parts.", then step 1 `:379` "How many parts?" (typed; answer 2).
- The count step is meant to be the trap (fixer note C1-27). The story says the number, and the title's
  *halves / fourths* says it again.
- **Breaks:** checklist §3 Giveaways ("A prompt that names the thing it asks about", MK4, all grades).
- **Rewrite:**
  - Title "Same size?" (the menu's own label).
  - Story "Look at this square." (or "This square has parts.").
  - Step 2 keeps "Are they halves?". By then the count is done, so naming halves is fine.

**E2-42 · Minor · *quarters* said four ways**
- **Where:**
  - Caption "4 fourths make the whole square. We also say 4 quarters." (`MovingPictures.tsx:184`).
  - Carousel line "We also say quarters." (`PartitioningShapes.tsx:228`).
  - Practice explain "We also say quarters." (`:345`).
  - Key Idea "We also call fourths quarters." (`:473`).
  - Test Q5 "We also say a quarter." (`PartitioningShapesTest.tsx:130`).
- "call fourths quarters" (verb + two nouns) is the hardest of these, and it's in the Key Idea. "We also say
  quarters" on its own doesn't say what is called that.
- **Breaks:** english-learners.md (same sentence pattern every time).
- **Rewrite:**
  - After "4 fourths make the whole ___." always say "We also say 4 quarters." (carousel line, Practice
    explain, Key Idea).
  - After "Each part is a fourth." say "We also say a quarter." (Test Q5 as is).
- Judgment on the caption itself: fine. With the 4 parts ringed, "4 quarters" points at the picture, not at
  coins.

**E2-44 · Minor · *cover* ("How many fourths cover a half?") is asked but never shown**
- **Where:** Practice compare `PartitioningShapes.tsx:449-452`; Test Q9 `PartitioningShapesTest.tsx:216,
  230` (also in the Module Test).
- Explore says "Put a fourth on a half. The fourth is smaller." It lays **one** fourth and never says *cover*.
- The Practice hint "Then put on one more." uses a phrasal verb with no object. Test hint "How many fit on
  it?" adds *fit on*.
- **Breaks:** checklist §3 Untaught words (the typed answer depends on what "cover" means here);
  english-learners.md (phrasal verbs).
- **Rewrite:**
  - Teach it in SmallerPlayer after "The fourth is smaller.": "Put on one more fourth. 2 fourths cover the
    half." (A picture change, so check with the curriculum side.)
  - Practice hint: "Put a fourth on the half. Then put another fourth on it."
  - Test hint: "A fourth is smaller than a half. Count the fourths on one half."

### Captions, small wording, list

**E2-45 · Polish · "2 ways" captions**
- Carousel line `ComposingShapes.tsx:208` "… 2 ways, the same rectangle." is a reversed fragment. Use "One
  rectangle, 2 ways."
- The CFU Q3 Look here starts the TwoWaysPlayer at its second half. So "2 triangles make the same rectangle."
  is heard without the squares first. The LOOK line ("Squares make a rectangle. Triangles make the same one.")
  covers it. No change needed if that line is always spoken first.

**E2-46 · Polish · "2 equal parts" twice in a row (U3 left example)**
- `MovingPictures.tsx:109-111`: step 4 "They match. 2 equal parts." then step 5 "2 equal parts. They are
  halves."
- **Rewrite:** step 5 "They are halves." (the right side's step 5 still mirrors it: "They are not halves.").

**E2-47 · Polish · Small wording**
- U1 "Is that right?" step 2 explain `DefiningAttributes.tsx:482` "It has 0 straight sides." (circle) → "It
  has no straight sides."
- U1 "What makes it?" Yes explain `:413` "A new size, color, and turn." for a circle (a turned circle looks
  the same) → for circles "A new size and color."
- U1 build: the story `:578` and step `:587` both say "Build a ___". The hint says "corner to corner" and
  Show me says "ball". → story "Use sticks."; hint "Join ball to ball, all the way around."
- U3 compare showMe `:440` "Look at the ringed parts." (*ringed*) → "Look at the parts with a ring."
- U3 Test Q7 explain `PartitioningShapesTest.tsx:181` "Only one. One square has parts that are not the same
  size." (no "No.") → "No. Only one has fourths. In the other, the parts are not the same size."
- U2 Test Q7 explain No `ComposingShapesTest.tsx:199` "Its sides are not the same." (same as what?) → "No.
  It is a different shape."
- `diagrams/ShapeTile.tsx:33-41` `DEFINING_ATTRIBUTE` is unused in MG4 but still holds *square corners*,
  *curved*, *parallel* and a dash aside. Delete it so nobody reuses it.

**E2-48 · Minor · Vocabulary list: new words missing, one row wrong**
- `_planning/Grade-1/ShapesAndFractionsIntroLab/vocabulary.md`:
  - **Add:** *stick*, *ball* (build step), *tall house* (as a picture word), *pizza* (CFU 4 setting),
    *cover* (the "How it's taught" cell must name a picture once E2-44 is fixed), *top / bottom* labels.
  - **Avoid or remove:** *length*, *ringed*.
  - **Fix rows:** "part 1 and part 2" says Test, but Test pictures have no numbers (E2-41). "quarters": one
    form (E2-42).

**Tally (new):**
- **Major:** E2-37, E2-38.
- **Minor:** E2-39, 40, 41, 42, 43, 44, 48.
- **Polish:** E2-45, 46, 47.

---

## Spoken captions (simulated with `spokenCaption`; "|" = next step)

- **U1 left:** A triangle. Count the sides. | 1. | 2. | 3. | 3 straight sides. | Turn it. | Make it big. |
  Make it red. | It is still a triangle.
- **U1 right:** Look at this shape. | One side bends. | This side is not straight. | It is not a triangle.
- **U1 tab:** Look at this shape. | One corner opens. There is a gap. | It is not closed. | It is not a
  triangle.
- **U2 left:** Triangles. | Turn one. Slide it in. | Turn the other one. Slide it in. | The triangles join. |
  Count the outside sides. 1. | 2. | 3. | 4. | 2 triangles make a square.
- **U2 right (2 ways):** Squares. | Count the squares. 1. | 2. | The squares join. | Count the outside sides.
  1. | 2. | 3. | 4. | 2 squares make a rectangle. ‖ Triangles. | Turn one. Slide it in. | Turn the other
  one. Slide it in. | The triangles join. | Count the outside sides. 1. | 2. | 3. | 4. | 2 triangles make the
  same rectangle. 2 ways.
- **U2 tab:** A cylinder. | A cone comes down. | The cone sits on top. | A cylinder and a cone make a tower.
- **U3 left:** A square. | Cut it down the middle. | Pull the parts apart. | Put one part on the other part. |
  They match. 2 equal parts. | 2 equal parts. They are halves. | Each part is half of the square. | 2 halves
  make the whole square.
- **U3 right:** A square. | Cut it. Not in the middle. | Pull the parts apart. | Put one part on the other
  part. | They do not match. | Not the same size. They are not halves.
- **U3 tab:** Two squares. Same size. | Cut this one into 2. | 2 equal parts. Halves. | Cut this one into 4. |
  4 equal parts. Fourths. | 4 fourths make the whole square. We also say 4 quarters. | Put a fourth on a half.
  | The fourth is smaller. | More parts make smaller parts.

All of them read well by ear. No caption is over 10 words; the longest is the 10-word "quarters" step, two
sentences. Every count is spoken as only the newest number. The tall-house Check is spoken as "Which two
shapes make this tall house? A rectangle and a triangle? 2 rectangles? Or 2 triangles?", where each "?" is a
pause, not "question mark".

## 4. What's working well
- **The rebuilt questions are clean.** No NOT questions, no "still a…?" questions, every KCheck follow-up
  says its choices, and every Test question has a picture.
- **New captions are short and mirror each other.** "2 squares make a rectangle." / "2 triangles make the same
  rectangle." "Each part is half of the square." / "2 halves make the whole square." These are the standard's
  phrases, each said once with the picture doing the same thing.
- **The build step reads well.** "Build a triangle. Close it all the way around." then "How many sticks did
  you use?" (6 words). Then "You used 3 sticks. 3 straight sides." ties sticks to sides.
- **"2 long sides and 2 short sides"** is a good way to avoid "Which one is a rectangle?" among squares.
  It's 10 words and every word is known. Only the number of forms needs fixing (E2-43).
- **"We also say 4 quarters."** in the caption is the right size for a second name: once, with the picture.
- Grammar of generated text, read with real values: no a/an, plural or helper-verb slips. Examples: "How many
  outside sides does the tall house have?", "This is not a rectangle. It is orange, and it is turned.", "2
  equal parts. Each part is a half. 2 halves make the whole circle."

## 5. Out of my lane (for the curriculum checker)
- With *square corners* gone, nothing tells a rectangle from the trapezoid near-miss. The rectangle rule is
  "2 long, 2 short", and the trapezoid has a long bottom, a short top and two middling sides
  (`DefiningAttributes.tsx:363`, Test Q8 candidates `DefiningAttributesTest.tsx:301`). Use a different
  near-miss, or teach a square corner with a picture.
- U2's right example plays 18 steps against the left's 9, so the two voices take turns very unevenly.
- U2 CFU Q3 asks about 4 triangles in a rectangle; Explore only ever shows 2.
- U3 Explore never lays 2 fourths on a half, but Practice and Test ask "How many fourths cover a half?"
  (E2-44).
- "Move the cut" still shows 10–40, and the U1 "Turn" stepper shows 0–345.
- In the U1 sort Practice, the second odd shape is sometimes among the "Which one is a ___?" decoys. That's
  fine (it's the other kind), but check that it is never also the named kind.

## 6. Guideline gaps (proposed; not edited)
- **checklist.md §3 Giveaways**, add: "The **story and title** count too. If a step asks 'How many parts?',
  neither the title ('Are they halves?') nor the story ('This square has 2 parts.') may say the number (from
  MG4, 2026-12-02; all grades)."
- **math-language-traps.md §6**, add: "No elided '**This one is not.**' after a two-part rule. The child
  attaches it to the last clause ('They are closed. This one is not.'). Say the one thing that is different
  (from MG4, 2026-12-02; K–2)."
- **grade-1.md → Grammar**, add: "'Is Sam right?' about a claim with *not* is a negative question in
  disguise. Keep *not* in wrong claims only (from MG4, 2026-12-02; K–2)."

## 7. What I could not check
- Real iPad speech: how "4 quarters" and "tall house?" sound, and whether the 18-step pair side keeps the
  turn-taking.
- Real students.
- I read the generators by template with real pool values, and didn't run them. The fixer's 1,000-draw
  simulation covers answer variety.
