# MG4 Shapes and Fractions Intro: curriculum review, round 3 (re-review, last round)

- **Lab:** MG4 Shapes and Fractions Intro (`MG4/MG4_ShapesAndFractionsIntroLab.tsx`, `MG4/ShapesAndFractionsIntroLab/`)
- **Round:** 3. This re-reviews the round 2 fixes (`round-2-merged.md`, `round-2-fixes.md`).
- **Date:** 2026-12-03
- **Grade band assessed:** K–1. The students are K and 1st graders seeing this for the first time, plus 2nd graders who are behind. They use an iPad, most can't read, and they depend on the voice.
- **Assumed / context:**
  - The decisions at the top of `round-2-merged.md` are final: C1-06 stays as is, C2-05 is skipped, and the Check prompts drop their spoken choice lists (E2-30).
  - MG5 was ignored, and I did not read the round 3 English report.
- **How I checked:**
  - I read the changed code: `ComposingShapes.tsx` in full, `ComposingShapesTest.tsx` in full, `CompositeShape.tsx`, the TowerPlayer in `MovingPictures.tsx`, the prism in `SolidIcon.tsx`, the CFU and claim wrap-ups in `DefiningAttributes.tsx`, the C2-04 pictures in `PartitioningShapes.tsx`, the shared KCheck `alsoRead` code, and the engine's Show me panel.
  - I re-ran `mg4r1/sim.tsx` and `sim2.tsx`, and `mg4r2/r2.tsx`. `sim3.tsx` still stops at the build step, as noted in round 2.
  - I wrote a new script, `scratchpad/mg4r3/r3.tsx` (20,000 runs). It checks:
    - Test choice buttons against the build's accept table;
    - builds against their stories;
    - the Module Test for repeated questions;
    - typed-answer leaks.
  - **Correction to round 2:** the leak sweep in `mg4r2/r2.tsx` had a broken pattern (`"\b"` inside a template string is not a word boundary), so its "0 leaks" proved nothing. The corrected sweep in `r3.tsx` also finds **0 leaks in all 12 Practice kinds**, so the conclusion stands.
  - `tsc --noEmit -p tsconfig.app.json`: no errors outside MG5.
  - No live browser pass (see §8).

---

## 0. Status of last round's fixes

| ID | Sev | Status | Evidence |
|---|---|---|---|
| C2-01 | Major | **Fixed, but caused a new problem** | The accept table is now right. Script table: the 2:1 rectangles accept 2 squares, a square and a rectangle, 2 rectangles, and 2 triangles. The 3:1 and 4:1 accept a square and a rectangle, 2 rectangles, and 2 triangles. The squares accept 2 triangles and 2 rectangles. The house accepts a square or rectangle body with the triangle; the tall house only a rectangle body. The picture never switches to another made shape (`buildMatch`, `ComposingShapes.tsx:439–464`). **New:** Practice now says, for example, "2 triangles make this rectangle." over a rectangle drawn as 2 rectangles. The Unit 2 Test and Module Test then mark that same answer wrong on that same picture (C3-01). The build also accepts pairs its own story rules out (C3-02). |
| C2-02 + E2-25 | Minor + Major | **Fixed** | TowerPlayer step 0 shows the prism alone, with "A rectangular prism." The cone starts 125 px above, out of the picture (`MovingPictures.tsx:255–307`). The tab line and sandbox start (`ComposingShapes.tsx:240, :362`) are fixed too. The prism is drawn the same way as SolidIcon's long, low box. |
| C2-03 | Minor | **Fixed** | `< 0.5` (`:729`). Script: Yes is right in 49.6% of problems. The typed count is 2 / 3 / 4 in 62 / 8 / 30%. |
| C2-04 | Minor | **Fixed** | "Same size?" with equal parts: a miss rings part 1, with "1 of n" under it (`PartitioningShapes.tsx:457–461`). Two squares that both have fourths: one part is ringed in each, each with "1 of 4" (`:515–527`). A small teaching gap is left (C3-05, Polish). |
| E2-26 | Minor | **Fixed** | The story reads "…You will build it. Both parts are the same shape." The wrap-up names the built pair (`:590–605`). No count appears in the story (the corrected leak sweep finds 0). See C3-02 for the story vs. what the build accepts. |
| E2-27 | Minor | **Fixed** | The square group's No line says "The second one is a rectangle." (`:772–776, :791–795`). It is true for both "other" shapes. |
| E2-28 | Minor | **Fixed** | Each claim has its own `wrap`, in the order verdict, count, reason. All 10 are mathematically true (`DefiningAttributes.tsx:523–533`). |
| E2-29 | Minor | **Fixed** | Spot-checked: Practice `:546–556` and Test `:200`. |
| E2-30 | Minor | **Fixed (as decided)** | The Check prompts no longer list their choices. KCheck reads the buttons after the question (`KCheck.tsx:249`), and follow-up steps do too (`:515`). Every button in the MG4 Checks has a text label. |
| E2-31 | Minor | **Fixed** | Shell `:115`. |
| E2-32, E2-33 | Polish | **Fixed** | `ComposingShapes.tsx:519`; `PartitioningShapesTest.tsx:148`. |

**Counts:**
- Fixed: 10 rows (all except C2-01).
- Fixed, but caused a new problem: 1 (C2-01, which led to C3-01 and C3-02).
- Not fixed: 0.

**Shared code:** no shared code was changed this round. The KCheck `alsoRead` change came from the MG5 session and was taken as decided.

---

## 1. Verdict

**Ready after one fix.** Every round 2 item landed, and the prism, the "2 ways" split and the C2-04 pictures are good. The one Major comes from the C2-01 fix. Practice now teaches, correctly, that other pairs fill the same rectangle, and says "2 triangles make this rectangle" over a picture of 2 rectangles. The Unit 2 Test and the Module Test still ask "Which 2 shapes make this rectangle?" and mark "2 triangles" wrong. This happens in 63% of Unit 2 Test sittings.

## 2. Top 5 changes

1. **Make the Test's "Which 2 shapes make this ___?" ask about the drawn parts**, so it never marks wrong a pair the lab taught fills the outline (C3-01, Major).
2. **Make the build's wrap-up true about what the student built**, and stop the story from ruling out pairs the build accepts (C3-02).
3. **Build Show me: don't say "You made it!" / "You built the tower!"** to a student who was shown (C3-03).
4. The sandbox's "House" should accept a rectangle and a triangle, as Practice does (C3-04).
5. Optional: on the "same size?" Yes miss, lay one part on the other instead of "1 of n" (C3-05).

## 3. Scorecard (changed parts)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 What Makes a Shape | OK (C2-40 open, by decision) | OK | Strong | Strong | Strong | Strong | Strong | Unverified |
| 2 Build Shapes | Strong | OK | **Weak** (Practice and Test disagree on "which 2 shapes make this"; C3-01) | OK (C3-03) | Strong (the prism is introduced; the outline is kept) | OK (C3-02 wrap-up lines) | OK | Unverified |
| 3 Halves and Fourths | Strong | Strong | Strong | Strong | OK (C3-05) | Strong | OK | Unverified |

---

## 4. All findings

### Unit 2: Build Shapes

**C3-01 · Major · Layers 3/6 · The Test marks wrong a pair that Practice accepts and names for the same picture.**

*Who it hurts:* the student who learned the unit best, "one rectangle, 2 ways." Examples:
- **The behind 2nd grader.** In Practice "Same parts", target = the long rectangle drawn as 2 rectangles, they build it with 2 triangles. The lab says "You made it! 2 triangles make it too.", then the wrap-up "2 triangles make this rectangle." The picture still shows the 2 rectangles. On the Unit 2 Test, Q1 shows that same picture and asks "Which 2 shapes make this rectangle?" They tap "2 triangles", and it is scored wrong, with no help.
- **The careful first-timer.** The Watch "2 ways" tab said "2 squares make a rectangle. 2 triangles make the same rectangle." Test Q1 shows the squares rectangle, and "2 triangles" is a wrong button.

*Evidence:*
- `ComposingShapesTest.tsx:65–85` (Q1) and `:111–130` (Q3). `distinctLabels` filters only the square-is-a-rectangle case (`trueUnderSquareRule`), not pairs that fill the outline another way.
- Practice wrap-up: `SameBuildWrap` (`ComposingShapes.tsx:590–594`) says "{the pair built} make this {target}." The picture shows the target's own parts when no drawing of the built pair exists (`buildMatch` falls back to `target`, `:463`).
- Script `mg4r3/r3.tsx`, wrong buttons that the Practice build accepts for the drawn outline:

  | Test question | Sittings with such a button | Breakdown |
  |---|---|---|
  | **Test Q1** | **62.7%** | 2:1 squares rectangle with wrong "2 triangles": 14.0%; 4:1 rectangle with wrong "2 triangles": 10.0%; 2:1 triangles rectangle with wrong "2 rectangles": 10.0%; square from triangles with wrong "2 rectangles": 9.9%; and others |
  | **Test Q3** | **19.9%** | 3:1 rectangle (square + rectangle) with wrong "2 triangles" |

- Module Test Q6 uses the same Q1 generator (`ModuleTest.tsx:34`).
- Part of this (Q1 against the Watch's "2 ways") predates round 2. But the round 2 build now says the conflicting sentence word for word, over the Test's picture.
- **Where to see it:** Unit 2 → Practice → "Same parts" → the long, thin rectangle. Build it with a triangle and a triangle, then listen to the wrap-up. Then open Unit 2 Test Q1 until the long rectangle appears.

*Fix (recommended, both parts):*
1. **Test Q1, Q3 and Module Q6 ask about the drawn parts, not "what can make it."**
   - Prompt: "Look at the line inside. What are the 2 parts?"
   - Explain: "The parts are {label}."
   - This matches Practice "Same parts"' own "What shape are the parts?" (`:561`). Keep the current distractor filter.
2. **Practice wrap-up names what is drawn when the built pair is different from it.** When `rec.drawn === target` and the built pair is not the target's own:
   - wrap-up: "{built pair} make it too. This one has {target's parts}.", for example "2 triangles make it too. This one has 2 rectangles.";
   - so the screen never says "2 triangles make this rectangle" under 2 drawn rectangles.

*Alternative (worse):*
- Also drop every wrong button whose pair fills the outline (`buildMatch(kind, …)`).
- For the 2:1 rectangles, only "A square and a triangle" and "A rectangle and a triangle" would be left. The answer would then be the only "2 same shapes" button, which a guesser can spot (the C1-11 problem).

**C3-02 · Minor · Layers 3/7 · The build accepts pairs its own story rules out, and the wrap-up then says something untrue about the student's build.**

*Evidence (script, 20,000 problems each):*
- **"Same parts"**: the story is "Both parts are the same shape."
  - 59.5% of the build targets also accept a square and a rectangle: the 2:1 and 4:1 rectangles.
  - A student who builds that gets "You made it! A square and a rectangle make it too."
  - The story's claim is then contradicted by the accepted answer.
- **"Different parts"**: the story is "2 different shapes make it."
  - On the 3:1 rectangle (33.8% of problems), 2 triangles and 2 rectangles are accepted.
  - The wrap-up is fixed text, "2 different shapes make this rectangle." (`:713`). It follows a build with 2 of the same shape.
  - The "different-combo" star can be earned on this target without joining 2 different shapes.
- The accept table itself is right (C2-01). The problem is only that the story and wrap-up don't match it.

*Fix (pick one; I recommend (a) since it keeps the round 2 decision "every true fit counts"):*
- **(a)** Make the story not rule pairs out, and make the wrap-up name the build:
  - "Same parts" story: "Look at this {target}. You will build it." The current wrap-up already drops "Both parts are the same shape." for a mixed pair.
  - "Different parts" wrap-up uses the built pair: "{pair} make this {target}. It has N outside sides."
- **(b)** Keep the stories and turn a true but off-story pair into a teaching try, not a plain wrong. For example: "These 2 fit too! Now use 2 different shapes."
  - This keeps "Different parts" about different shapes, but it is a scored wrong try for a true build, so it is **the user's call**.

**C3-03 · Minor · Layers 4/7 · Show me on a build step says "You made it!" / "You built the tower!" to a student who didn't build.**
- *Evidence:*
  - The engine's Show me panel prints the step's `explain` (`StepProblem.tsx:606–608`).
  - The build's explain is `BuiltLine`. With no build (`rec.pair` null), it says "You made it!" (`ComposingShapes.tsx:475–478`).
  - The Towers build's explain is "You built the tower!" (`:962`).
  - The panel then says "The answer is Made." / "…Built."
  - A stuck first-timer hears praise for something they didn't do. That blurs "Show me is learning" and is the kind of untrue announcement the honest-stars rule avoids.
  - The Towers line predates round 2. The build's line is in round 2's new `BuiltLine`.
- *Fix:*
  - `BuiltLine`: when `rec.pair` is null, say "{target's parts} make it." (or nothing).
  - Towers: make the explain "This is the tower." or the order line.
  - If the engine allows, also hide "The answer is …" for custom steps.

**C3-04 · Polish · Layer 3 · The Explore sandbox's "House" says "Not yet" to a rectangle and a triangle, which Practice accepts.**
- *Evidence:*
  - `madeWith` (`:251–252`) matches only the made shapes' own pairs, so House means a square and a triangle only.
  - Practice's house accepts a rectangle body too (`:446`, square-is-a-rectangle rule).
  - A student who tries it in Explore hears "Not yet," then is told "You made it!" for the same pair in Practice.
- *Fix:* have the sandbox use `buildMatch` against one target per name (rectangle: the 2:1; square; house; tall house), so it accepts what Practice accepts.

### Unit 3: Halves and Fourths

**C3-05 · Polish · Layer 5 · The Yes-case miss ("1 of 2" / "1 of 4", one part ringed) shows a part, not that the parts are the same size.**
- The fixer noted this too.
- The builder rule (the first wrong tap changes the picture) is met, and Show me / the Watch "match" tab teach the idea. So this is Polish.
- *Fix (optional, after this round):* on the Yes miss, slide a copy of part 1 onto part 2, as the CutMatchPlayer does. For the two squares, lay the small square on the triangle's outline.

---

## 5. Persona walkthrough highlights

- **The behind 2nd grader, from Practice to Test:**
  - Builds the long rectangle with 2 triangles and hears "2 triangles make this rectangle."
  - Three minutes later, Test Q1 shows the same rectangle (2 rectangles drawn) and asks which 2 shapes make it. They tap 2 triangles and lose the point (C3-01).
- **The guesser, "Different parts", long rectangle:**
  - Drops 2 triangles in and hears "You made it! 2 triangles make it too."
  - The wrap-up then says "2 different shapes make this rectangle," and the star still counts (C3-02).
- **The first-timer, Practice Towers:**
  - Hears "Which solid is on top?" and the buttons are read after it.
  - The new Watch tab named the long box "a rectangular prism," alone on screen, so the word is no longer new here. C2-02 works as intended.

## 6. What's working well

- **The build's accept table is geometrically right** for every target and tray pair (0 wrong rejects, 0 wrong accepts). The picture keeps the target's outline and shows the student's own parts where a drawing exists.
- **The prism is introduced the right way:** alone on screen, said by voice, then joined by the cone. The sandbox opens on it.
- **"2 ways" is now 50/50,** with a typed count that varies (2 / 3 / 4) and the ghost outline on a miss.
- **Every two-button "same size?" miss now changes the picture,** in the Yes case too.
- **No typed answer appears early in any Practice kind** (corrected sweep: 0 in 12 kinds).
- **The claim wrap-ups are true and short,** and every Check prompt is still fully heard (the question, then the buttons).
- **Module Test and Unit 2 Test:** 0 sittings with a repeated question and answer. The answer splits are even (re-run of `mg4r1/sim.tsx`).

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. **One truth across Practice and Test** (from MG4 Unit 2; all grades, labs with builders or "many ways" ideas): "When Practice accepts more than one answer (for example, several pairs fill one outline), every Test question on the same picture must either accept them all or ask about what is drawn ('What are the parts?'), never 'What can make it?'. The generator check compares each Test's wrong buttons with the Practice accept table (target 0)."
2. **Feedback names what the student did** (from MG4 Unit 2 build; all grades): "A wrap-up or explain after an open-ended step (build, place, draw) is built from the student's own answer, and a Show me never says 'You made it' or 'You built it'."

## 8. What I could not check

- **No live-app pass:** Playwright isn't available, and the lab needs a login. Not seen on screen:
  - the build tray and boxes at iPad portrait size (820 × 1180);
  - the TowerPlayer's prism-alone step;
  - the "1 of n" line under the rings.
- **Speech on a real iPad:** "ay" for letter labels (E1-09), "rectangular prism", and the Check's question-then-buttons reading.
- **C2-40** (balls preset on the corners) stays open, per Mr. Lee.
