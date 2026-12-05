# MG5 Shapes & Equal Shares — round 2 curriculum review (2026-12-04)

- **Lab:** `MG5/MG5_ShapesAndEqualSharesLab.tsx` + `MG5/ShapesAndEqualSharesLab/` (3 units, 3 unit Tests, Module Test).
- **Round:** 2 (re-review after `round-1-fixes.md`). Reviewer: curriculum-design checker. Read-only on the lab.
- **Band assessed:** 2nd grade (first-timers plus older students who are behind; iPad; read-aloud), as in round 1.
- **Shared changes also checked:**
  - `shared/styles/lab-base.css:423`: Key Idea hidden while a Unit Test is open (all labs).
  - `shared/tts/mathSpeech.ts:182`: more verbs after a letter "A".
  - `shared/components/KCheck.tsx`: opt-in `RightReplay` context and the twin's own `look`.
- **Evidence:**
  - **Brute force.** An esbuild bundle of the real factories: 6,000 draws per Practice bucket, 3,000 sittings per Test, 30,000 cut draws, and 150,000 random dot sets per size checked against an independent simple-polygon test. Output: `scratchpad/sesc2/bf.out`.
  - **Browser.** Headless Edge on its own port (9901) and profile, against vite on 9900, using a temporary harness. All three Checks were walked with wrong answers at every step and every "Look here" opened, with speech logged. Dot taps on the grid used real touch events at 820 × 1180. Key Idea checked on 4 labs. Picture grid of the changed diagrams.
  - **Cleanup.** Harness files, vite, Edge and the profile were removed afterwards.
  - **Screenshots:** `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\675385a7-62b0-45a6-a6b3-93ac186f5331\scratchpad\sesc2\shots\r2-*.png`.
- **Assumed:** a guest student (progress in localStorage only), as in round 1.

---

## 0. Status of round 1's fixes

| ID | What | Status | Evidence |
|---|---|---|---|
| SHC1-01 | Key Idea gave answers | **Fixed** (see the Key Idea row below) | The Unit 1 and Unit 3 Key Ideas now state the method only (`ClassifyingShapesByAttributes.tsx:809-818`, `EqualSharesOfCirclesAndRectangles.tsx:636-641`). |
| — | Key Idea hidden on Test, **all labs** | **Fixed, works in every shell tried** | Measured at 820 × 1180 with touch: **MG5 Shapes**, **MG2** (other K–1 shell, `PlayShowOnRight`), **MK2** (K shell) and **MG9 Decimals** (grade-4 `<aside>` shell). In every one it shows (`display: grid`) on Explore, with the Check on screen, and on Practice. It hides (`none`) on Test and shows again on return to Explore. All 38 shells render `.unit > .key-idea`. No lab stylesheet sets `display` on `.key-idea`. "Read all" on the Test panel can't reach it (its root is the panel). Screenshots `r2-{ses,mg2,mk2,mg9}-keyidea-{explore,test}.png`. |
| SHC1-02 | "Two rules" story printed the answer | **Fixed** | Brute: the typed answer appears in the story or an earlier prompt in 0% of draws. Answers are 3/4/5/6 at 25% each. |
| SHC1-03 | "Same size?" story printed the answer | **Fixed** | 0%. Yes 50.1%. |
| SHC1-04 | Cut type and side gave the Yes/No answer | **Fixed** | `makeTwoWays`: every family pair is 50–51% Yes. The uneven square is on the left 7,406 times and on the right 7,505. Practice Yes 51.5%. |
| SHC1-05 | Unit 3 Q4 Look here said the answer | **Fixed** | Spoken: "Look here. Count the shares. They make the whole circle." No number. |
| SHC1-06 | Unit 1 Q3 reason gave the next answer | **Fixed** | Spoken: "Count the angles of shape ay. A quadrilateral has 4." The follow-up answer is 5. |
| SHC1-07 | Dot grid accepted pinched shapes | **Fixed** | 0 disagreements with an independent simple-polygon check for 3, 4, 5 and 6 dots (150,000 each). Touch taps: a bowtie gives "The sides cross."; a corner on a side gives "The sides touch."; a valid dented pentagon and hexagon are accepted (`r2-dots-*.png`). |
| SHC1-08 | "Add the rows" step 1 copied the story | **Fixed** | Word draws ask only the total. 0% giveaway. |
| SHC1-09 | Cube answer always 6 | **Fixed, but caused a new problem** | 6 is now the answer 51% of the time (4: 25%, 2: 24%). New problem: the count-on picture ends at 6, not at the answer → **SHC2-01**. |
| SHC1-10 | "A half" won 2 of 3 | **Fixed** | Practice: half 33%, third 34%, fourth 33%. Test Q7/Q8: 32–35% each. |
| SHC1-11 | Triangle/grid cuts only in Yes | **Fixed** | `makeWhole`: every family is 49–52% Yes. The `diagOff` / `gridOff` pictures are clearly uneven (`r2-pics.png`). |
| SHC1-12 | "How many rows?" trap = answer | **Fixed** | `per ≠ R` in Practice and in the Test (`PartitioningRectanglesTest.tsx:78`). |
| SHC1-13a | Dented sides not practiced | **Fixed** | `nameProblem` draws a dented shape about 30% of the time for 4+ angles. |
| SHC1-13b | "How many rows?" not practiced | **Fixed, but caused a new problem** | Picture draws ask it half the time. New problem: its hint picture barely differs from the question picture → **SHC2-06**. |
| SHC1-14 | Yes/No twins always flipped | **Fixed (decision 2)** | Each twin's answer is drawn once per visit, Yes or No. Walked: Unit 1 drew No, Unit 2 drew Yes, Unit 3 Q2 drew Yes and Q3 drew No. A student who repeats the same button now passes about half the time, as decided. |
| SHC1-15 | Two Look here pointers didn't fit | **Fixed, but caused a small new problem** | The Unit 1 Q1 follow-up and the Unit 3 Q3 No-twin point at the right spots. Unit 3 Q2 now points at "Not thirds", whose first step says aloud "This rectangle has 3 parts." → **SHC2-07** (Polish). |
| SHC1-16 | Three-in-a-line loop | **Fixed** | A violet ring sits on the middle dot, and the message says "Tap Start over." (`r2-dots-line-first.png`). |
| SHC1-17 | "Try one like it" repeated the numbers | **Fixed** | `makeUnlike` gave the same problem 0 of 400 times in every bucket. "Same size?" also avoids the last total. |
| SHC1-18 | Unit 3 first-visit wait ~68 s | **Fixed (decision 3)** | Measured again on a fresh profile at 820 px with Slow pace: the Check unlocked at **~40 s**, at the top of the 30–40 s target. |
| SHC1-19 | "2 halves / 4 fourths make the whole" not shown | **Fixed** | `scenes3.tsx:388` and `:457`. |
| SHC1-20 | The Check Q1 hexagon didn't look lopsided | **Fixed** | `ClassifyingShapesByAttributes.tsx:87-94`. |
| SHC1-21 | Right-answer replay found by reading the page | **Fixed** | `RightReplay` context. A right answer to Unit 1 Q1 replays the show-it, and the follow-up opens about 2.2 s later. All three units behave the same way. In other labs nothing reads the context, and the Provider wrappers change no rendering (checked the diff). |
| SHC1-22 | Test Yes/No slots fixed | **Fixed** | Every Yes/No slot in all 4 Tests is 49–51% Yes. |
| SHC1-23 | Small Now you try buttons | **Fixed** | The "N angles" buttons are 94 × 49 px. The counter now sits under the grid. |
| SHC1-25 | "corner to corner" | **Fixed** (decision 4) | — |
| `mathSpeech` (SHE1-01, shared) | Letter "A" before verbs | **Fixed, no regression found** | "Does shape A have…", "Shape A follows/looks/fits/makes…" → "ay". The article is kept in "A pencil…", "A row goes across.", "A half is bigger.", "A face has…" and "A shape has 5 angles." |

**Tally:** 24 Fix items checked. 21 are Fixed, and 3 are Fixed but caused a new problem (SHC1-09, -13b, -15), none of them worse than Minor. None is Not fixed.

---

## 1. Verdict

**Ready for students.** No Blocker or Major findings are left.

All seven round-1 Majors hold up under brute force and in the browser:
- No story, title or reason prints the answer.
- No cut type or side predicts Yes/No.
- The dot grid rejects every non-simple shape, on touch too.
- The Key Idea is hidden on every Test.

What's left is 6 Minor and 4 Polish. The biggest is the new cube "how many more" step, whose picture counts on to 6 while the answer is 4 or 2 (SHC2-01).

## 2. Top 5 changes

1. **SHC2-01** Cube "How many more faces?": make the picture count the new faces 1, 2, 3, 4, and stop the wrong-6 reason from saying "Count on" again.
2. **SHC2-03** Unit 1 Test Q8 (and half the Practice cube draws) is always "a square". Ask the face-pair question instead, which no Test asks today.
3. **SHC2-02** Unit 1 Check Q4 "What shape is each face?": its Look here plays the Watch step that says "Each face is a square."
4. **SHC2-05** Unit 2 Check Q2 Yes-twin follow-up has no Look here, so the 2nd miss jumps straight to the show-it.
5. **SHC2-04** "all sides the same length" is asked in Practice and on the Test but never shown in a Watch.

## 3. Scorecard (changed parts)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Name a Shape | Strong | Strong | OK: "same length" not shown (SHC2-04) | OK: Q4 Look here says the answer (SHC2-02) | OK: count-on picture ends at 6 (SHC2-01) | Strong (dot grid exact) | OK: Test Q8 constant (SHC2-03) | Strong |
| 2 Rows and Columns | Strong | Strong | Strong | OK: twin follow-up has no Look here (SHC2-05) | OK: faint "rows" hint (SHC2-06) | Strong | Strong | Strong |
| 3 Equal Shares | Strong | Strong | Strong | Strong | Strong | Strong | Strong | OK: ~40 s Watch first (as decided) |

---

## 4. All findings

### Unit 1: Name a Shape by Counting

**SHC2-01: Minor. Cube "How many more faces?": the picture counts on to 6, but the answer is 4 or 2. The wrong-6 reason says "Count on" again. (New problem from the SHC1-09 fix.)**

- *Who it hurts:* the behind 2nd grader, in Practice "A cube" (half the draws) and in Test Q7 / Module Q5 (half the sittings).
- *Where:*
  - `ClassifyingShapesByAttributes.tsx:671-686`: prompt "How many more faces? Count on." Its diagnose at `:685` answers a 6 with "That is all the faces. {lit} have numbers. Count on."
  - Picture `diagrams/scenes1.tsx:259-289` (`cubeCountFrames`): the new faces get tiles 3, 4, 5, 6, the same blue as tiles 1 and 2.
  - Test: `ClassifyingShapesByAttributesTest.tsx:79-80`.
- *Evidence:*
  - `r2-pics.png`, cells "cube lit2 ask" and "cube lit2 rest". The Show me ends with six identical tiles, 1–6, and the last number seen and heard is 6.
  - The answer box wants 4. Only the Show me text says "4 more faces".
  - A student who counts on correctly (3, 4, 5, 6) types 6 and is told "Count on", which is what they just did. That's a loop until Show me.
  - This breaks the "one equation, picture and unknown" model rule (builder: Models paint one concept…), and the K–2 rule "each spoken count ends with the answer".
- *Fix:*
  - Draw the faces counted on in a second color (e.g. violet or orange), with a small 1, 2, 3, 4 under tiles 3–6. End the show-it on "4 more. 2 + 4 = 6."
  - Change the wrong-6 reason to "6 is all the faces. {lit} have numbers already. How many more did you count?"
  - Same frames for the Test still.
- **Ask user (option):** keep "how many more" (it stops "always 6", but adds a missing-addend step to a geometry bucket), or go back to "How many faces in all?" and get variety from the pair question (see SHC2-03).
- *Layer:* 5, 4.

**SHC2-02: Minor. Unit 1 Check Q4 follow-up "What shape is each face?": the Look here plays the Watch step that says the answer.**

- *Where:* `ClassifyingShapesByAttributes.tsx:328` (`look: LOOK.cubeAll`, defined at `:44`). The target is "A cube", step `at.all`, in `scenes1.tsx:248`.
- *Click path:* Unit 1 → Explore → Check Q4: type 6, then tap "a triangle", "a circle", then "Look here!".
- *Evidence:* the voice log says: "Look here. Look at each face. 6 faces. Each face is a square. They are all the same size." After two misses, the student taps the word they just heard. With 3 options, a pure guesser gets there anyway, but the pointer should teach "count the sides of one face".
- *Fix:*
  - Point the Look here at the "front / back" pairs step (`LOOK.cube`, `ex.cube.at.fb`), where one face is outlined.
  - Line: "Look here. Look at one face. Count its sides."
  - Keep "Each face is a square" for the show-it on the 3rd miss.
- *Layer:* 3, 4.

**SHC2-03: Minor. Unit 1 Test Q8 is always "a square", and so is the Practice cube 2nd step in half its draws. No Test question asks the face pairs that Practice teaches. (Fixer's "noticed" item 2.)**

- *Where:*
  - `ClassifyingShapesByAttributesTest.tsx:87-96` (`cubeFaceShapeQuestion`, slot Q8).
  - Practice: `ClassifyingShapesByAttributes.tsx:656, 702-713` (`faceShape`).
- *Evidence:*
  - Brute force: Q8 is "a square" in 100% of 3,000 sittings. The Practice step is "a square" in 49% of draws.
  - A re-taker learns that slot. With a pass score of 9/10, it is one free point.
  - The pair question ("Which face makes a pair with the top face?") is practiced in the other half of cube draws but is never tested.
- *Fix:*
  - In the Test, replace Q8 with a pair question: `cubePairFrames(face)`, still `at.ask`, answer `the ${PAIR_OF[face]}`, two wrong faces. Plain words, no color.
  - In Practice, keep the face-shape step at most 1 draw in 4, or drop it.
- **Ask user:** this changes one approved Test slot (face shape → face pair). I recommend the change.
- *Layer:* 7, 3.

**SHC2-04: Minor. "All sides the same length" is asked in Practice "Two rules" and in Test Q10, but no Watch step shows how to see it. (Fixer's "noticed" item 3; vocabulary.md lists it as open.)**

- *Where:*
  - Practice: `ClassifyingShapesByAttributes.tsx:775-786`. Its Show me plays only the angle count (`f1.at.count`), and the text says "Its sides are all the same length".
  - Test: `ClassifyingShapesByAttributesTest.tsx:99-117`.
  - No "same length" anywhere in `scenes1.tsx`.
- *Evidence:*
  - The lopsided shapes are visibly uneven (no side over 80% of the longest), so most students can judge by eye.
  - But the idea and the way to check it are only told in Practice help, never shown. This is 2.G.1's "attributes" part.
- *Fix:* add one step to the "Draw it" Watch example, which already draws a lopsided shape:
  - Show the regular shape with matching tick marks on every side: "All the sides are the same length."
  - Then the lopsided one with one short side lit: "These sides are not the same length."
  - Have the "Two rules" Show me end on the tick-mark frame.
- *Layer:* 1, 3.

### Unit 2: Rows and Columns of Squares

**SHC2-05: Minor. Unit 2 Check Q2, Yes twin: its follow-up "How many squares in all?" has no Look here, so the 2nd miss jumps straight to the show-it.**

- *Where:* `PartitioningRectangles.tsx:160-171`. The `then` step of the Yes twin has no `look`. The No twin's follow-up has `look: LOOK.move` (`:200`).
- *Click path:* Unit 2 → Check Q2: tap Yes (wrong). If the twin is Yes, tap Yes, then type 4, then 5.
- *Evidence:* walked: after "That is one row. Add the rows." the next miss played "4 + 4 = 8" right away. No "Look here!" rung appeared, which breaks "Every CFU part points to Explore".
- *Fix:* add `look: LOOK.add` ("Look here. Add the rows, one at a time.") to that step.
- *Layer:* 3, 4.

**SHC2-06: Minor. The "How many rows?" hint picture is almost the same as the question picture. (New problem from the SHC1-13b fix.)**

- *Where:* `diagrams/scenes2.tsx:321-327` (`hintRows`): the row bands are lit at opacity 1 / 0.35 on a very pale fill. Used by Practice "Add the rows" picture draws (`PartitioningRectangles.tsx:536`).
- *Evidence:*
  - `r2-pics.png`, cells "grid ask" and "grid 3x4 hintRows": the change can hardly be seen.
  - After a wrong try the picture should show where to look (Layer 5). Here the words carry it alone: "A row goes across. Count the rows."
  - The show-it (`rowCount`) works, because it numbers the rows 1, 2, 3.
- *Fix:* in `hintRows`, outline each row with a thick blue band, or alternate stronger blue fills (e.g. `BLUE_SOFT` at full opacity vs. none). Better still, put a small blue arrow "→" at the left of each row.
- *Layer:* 5.

**SHC2-09: Polish. Now you try lets rows or columns go down to 1. (Fixer's "noticed" item 4.)**

- *Where:* `PartitioningRectangles.tsx:337-338` (`min={1}`).
- *Evidence:* with 1 × 1 the "rectangle" is one uncut square, and the lab says "Yes! 1 row of 1. 1 square." The math is true, but nothing is cut, which isn't what 2.G.2 practices. The default is 2 × 3, so few students go there.
- *Fix (optional):* `min={2}` on both steppers. Leave the Practice `CutWidget` as is: it starts at 1 × 1 so the student must build the cut.
- *Layer:* 1.

### Unit 3: Equal Shares

**SHC2-07: Polish. Unit 3 Check Q2 "How many parts?": the new Look here spot says aloud "This rectangle has 3 parts." The Check's answer is also 3. (Small new problem from the SHC1-15 fix.)**

- *Where:* `EqualSharesOfCirclesAndRectangles.tsx:172` (`look={LOOK.ntCount}`). The spot is "Not thirds" `at.ask`, `scenes3.tsx:403`: "This rectangle has 3 parts. Are they thirds?" with the parts numbered 1–3.
- *Evidence:*
  - Voice log at the 2nd miss: "Look here. Count each part once. This rectangle has 3 parts. Are they thirds?"
  - It is a different rectangle, so it counts as a worked example under the 2026-11-26 exception. But the number is said aloud right before the student types it again.
  - Q3's spot (two halves, labels "2 parts") has the same pattern, but nothing is said aloud.
- *Fix (cheap):* change the "Not thirds" first line to "Here is a rectangle, cut into parts. Count them." Its numbered parts still teach the count. Keep "3 parts" in the next step.
- *Layer:* 3.

**SHC2-10: Polish. In "Which is smaller?", the Show me picture's caption says "A half is bigger than a fourth."**

- *Where:* `diagrams/scenes3.tsx:520-524` (`compareFrames` `bigger` step), used by Practice `compareProblem` Show me (`EqualSharesOfCirclesAndRectangles.tsx:603`) for both words.
- *Evidence:* the spoken Show me says "A fourth is smaller." The caption on the picture states the reverse comparison. It's true, but it's not the sentence that was asked.
- *Fix:* give `compareFrames` a `word` argument. For "smaller", the caption reads "{small} is smaller than {big}. More shares make smaller shares."
- *Layer:* 5.

### Whole lab

**SHC2-08: Polish. In half of "Draw a shape" draws there is no typed step. (Fixer's "noticed" item 1.)**

- *Where:* `ClassifyingShapesByAttributes.tsx:584-611` (`byName = false`: "A shape has n angles. What is it?" is a 3-way pick). Then the draw prompt says "Draw a {name}. Tap {n} dots." (`:626`).
- *Evidence:*
  - Brute force: 49.8% of draws have no number step.
  - A guesser's clean-solve chance on those draws is 1 in 3: the pick, then following the printed "Tap n dots".
  - The variant exists for a reason: it is the no-picture practice for Test Q6 (rule: "no-picture Test kinds need no-picture Practice draws"). The drawing is real production.
- *My judgment:* leave the structure. Cheap improvement: in these draws, the draw prompt drops the number ("Draw a {name}. Tap one dot for each angle."), so the draw depends on the count, not on a printed n.
- *Layer:* 7.

---

## 5. Persona walkthrough highlights

- **The behind 2nd grader, Unit 1 → Practice → A cube ("2 faces have numbers. How many more faces? Count on."):**
  - Counts on: 3, 4, 5, 6. Types 6.
  - Hears "That is all the faces. 2 have numbers. Count on."
  - Counts on again and gets 6 again. Show me: the tiles fill 1…6, and the words say "4 more faces".
  - The idea arrives only in the words (SHC2-01).
- **The guesser, Unit 1 → Check Q4 follow-up:**
  - Taps "a triangle", then "a circle", then "Look here!".
  - Hears "Each face is a square."
  - Taps "a square". The pointer gave the word instead of the way to find it (SHC2-02).
- **Positive, the first-timer on the dot grid (touch):**
  - A bowtie gives "The sides cross."
  - A dot on another side gives "The sides touch."
  - Three dots in a line get a violet ring on the middle dot and "Tap Start over."
  - A dented hexagon is accepted. Naming it "pentagon" gives "Count the angles: 6. A pentagon has 5."
  - Every message tells the student what to do next.

## 6. What's working well

- **Help ladder in every Check, walked wrong at every step.** Each step gives a specific reason on the 1st miss, the reason plus "Look here!" on the 2nd, and the show-it on the 3rd. Examples:
  - Unit 2 Q3: "That is only the edge. The middle squares count too." Its Look here plays the edge-only 14 in the 4 × 5 example, a different number.
  - Unit 3 Q4: "You counted the halves. Count the thirds."
  - No Look here line says its step's answer, except SHC2-02 (the Watch step after the line).
- **Right answers replay quickly**, and the next question waits for the replay. All three units behave the same way.
- **Giveaway-free.** 0% typed-answer giveaways in all 13 Practice buckets. No wrong-answer reason prints the answer (all reasons checked for wrong values 0–40). Yes/No is 49–51% in every bucket, Test slot and cut family.
- **Key Idea rule, all labs.** It shows on Explore, the Check and Practice, and hides on the Test and its results screen. Checked in 4 shells (K, K–1 Check-heavy, grade 2, grade 4).
- **Unit 3 Watch first** is ~40 s, and the shortened example still speaks "3 thirds make the whole circle."

## 7. Rule gaps (proposals for `math-lab-builder.md`; not added)

1. **"How many more" pictures count the more.** "When a step asks how many MORE (a missing part), the picture shows the counted-on items in their own color, numbered from 1, and the show-it ends on the answer, not the total. A wrong-total reason names the total ('6 is all of them') and asks how many were added."
   - Source: MG5 Shapes r2 (SHC2-01). Proposed scope: K–3 (count-on labs).
   - Ask: is it grade-specific, or all grades?
2. **The Look here spot must not say the answer either.** "The Watch step a Look here plays, not only the Look here line, must not say or label the step's answer (the word to pick, or the number to type, said aloud); point to a step that shows the method on one part."
   - Source: r2 (SHC2-02, SHC2-07), extends round 1 proposal 5. Scope: all labs with CFU pointers.
3. **Every follow-up has a pointer, twins included.** "Every CFU step, including a twin's own follow-up steps, has a `look`; a brute check lists steps without one."
   - Source: r2 (SHC2-05). Scope: all labs using KCheck.
4. **No constant-answer Test slot.** "No Test question's right answer is the same in every sitting; if a fact is always true (a cube's face is a square), ask it in Practice only or pair it with a varying question."
   - Source: r2 (SHC2-03). Scope: all grades.
5. **A hint frame must visibly change.** "A Practice/Check hint frame must differ from the ask frame by a mark a student sees at arm's length (outline, arrow, numbers), not only a pale fill change; check it in a side-by-side screenshot."
   - Source: r2 (SHC2-06). Scope: all grades.

## 8. What I could not check

- **A real iPad and Safari voice.** The Key Idea hide uses CSS `:has()`, which needs iPadOS 15.4 or later. On older iPads the box just stays visible, as before. I don't know the school's oldest iPad.
- **Firestore progress** for a logged-in student, **dark mode**, and **real students**.
- **The React "style property during rerender" development warning.** It still appears 4 times during the Unit 2 and Unit 3 Check walks. Students don't see it, and I didn't trace its source; it is likely the Check toggle button's `background` / `borderColor` style.
- **MG2's right-answer replay in the browser.** I checked it by reading the KCheck diff (Provider wrappers only, nothing in MG2 reads `RightReplay`), not by a live walk.
