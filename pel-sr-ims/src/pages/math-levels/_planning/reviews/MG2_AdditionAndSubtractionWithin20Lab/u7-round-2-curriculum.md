# MG2 "Add, Take Away, and Make 10", Unit 7 "Adding Ones to a Number": curriculum review, round 2 (re-review)

- **Lab:** MG2 `AdditionAndSubtractionWithin20Lab` (shown as "Add, Take Away, and Make 10"), **Unit 7 only**: `units/AddingTwoDigitOneDigit.tsx`, `units/AddingTwoDigitOneDigitTest.tsx`, Unit 7's 5 items in `units/ModuleTest.tsx`, `diagrams/BaseTenBlocks.tsx` (`FillTenPlayer`, `WayIcon`, `AddNinePicture`), `diagrams/blockTiming.ts`, `units/placeValueWords.ts`. Also the shared `CustomStep.noHint` (`shared/engine/types.ts`, `shared/engine/StepProblem.tsx`) and the shell's mastery lines.
- **Round:** 2 (re-review of `u7-round-1-merged.md` and `u7-round-1-fixes.md`). **Date:** 2026-11-29.
- **Grade band assessed:** K–1. The students are Kindergarteners and 1st graders seeing this for the first time, plus 2nd graders who are behind. They work alone on an iPad, most can't read yet, and they rely on the voice.
- **Standard:** 1.NBT.4. I used the official CA CCSS wording, as in round 1.
- **Evidence:** the code, read line by line, and a 200,000-problem scratch simulation of the Practice generators in the scratchpad. It copies the step and picture logic: every bucket × both ways, checking step counts and whether the total shows up before the last step. I also reasoned through the Test pools by hand.
- **Not checked visually:** a headless browser shows a blank page for every level in this app, so I took **no screenshots** and nothing here is a visual check (section 8).

---

## 0. Status of round 1's fixes

| ID(s) | Status | Note |
|---|---|---|
| C1-01 + E1-10 (both ways, no count-by-ones) | **Fixed** | `wayStepsFor` (:388) builds Fill the ten (Unit 2's words) and Ones first (Unit 5's make-10). No hint, Show me, CFU show-it or Explore scene counts the added cubes one at a time. |
| C1-02 + C1-12 (ones in a ten-frame) | **Fixed** | `FillTenPlayer`: ones in a frame, top row first, empty boxes visible, hops, "10!", the full frame slides into a stick, leftovers start a new frame. It is a new component rather than a prop on the old one, which is fine. |
| C1-03 (title answers "new ten?") | **Fixed** | One title, "Add ones" (:579). The wrap-up is the only place that says whether a new ten formed. |
| C1-04 (smaller number first) | **Fixed** | Required bucket `smallFirst`, a typed "which number do you keep whole / start with" step, the 🔄 box swap, CFU Q5, Unit Test Q10 and a Module Test item. |
| C1-05 (role colors) | **Fixed** | Green = kept, orange = fills the ten, violet = the rest. A counter never changes color (`colorOf`, :685). The new stick is green with an orange edge. |
| C1-06 + C1-13 (autoplay, "?" equation, tags) | **Fixed** | ▶️ Play / ⏹️ Stop carousel through 4 problems × 2 ways, "38 + 5 = ?" in role colors, 🔒 Keep / ✂️ Break apart, step strips. The CFU show-its use the same player. |
| C1-07 + E1-04 (total via tens and ones) | **Fixed** | "4 tens is 40. 40 and 3 is 43." Counting by tens is only the first-miss hint. |
| C1-08 + E1-01 + E1-03 (one cutoff phrase) | **Fixed** | `onesLine` (:33). The silent banner is gone. ("10 or more ones" is now only in Test hints, which the Test never shows. No conflicting phrase is left anywhere.) |
| C1-09 (land on a ten) | **Fixed, but caused a new problem** | The bucket, the CFU item and the zero-frame all work. On the **Fill the ten** path, though, the whole answer is printed before the total step (C2-01). |
| C1-10 (Test repeats) | **Fixed** | Every generator has its own pool (by tens, by odd/even ones, or by how much is added), so the pools can't overlap. Unit 7's part of the Module Test is disjoint too. |
| C1-11 + E1-06 (why item) | **Fixed** | Replaced by the typed `gapToNextTenQuestion`. |
| E1-02 + Look here resets Explore | **Fixed** | Look here lines name the picture. `useLookHereRequest` opens the right tab and way, plays it once and holds the end. Each CFU item's spot teaches that item, and no spot shows that item's answer. |
| E1-05 | **Fixed** | :403. Test Q9 too (Test hints aren't shown). |
| E1-07 | **Fixed** | Shell :360, :367. |
| E1-08 | **Fixed** | :405. |
| E1-09 | **Fixed** | No count-along is left. |
| E1-11 | **Fixed** | `vocabulary.md` title, Unit 7 rows and avoided words. |
| Decision 2 (Challenge "add 9") | **Fixed, but caused a new problem** | It is optional, out of Mixed, stars and the Tests, and has no retry lock, like Unit 4's. But the picture takes back one of the *kept* number's cubes and never shows 9 (C2-03). |
| Decision 3 (name) | **Fixed** | `levelSubsections.ts:382`, rail brand, "← Back to …", glossary, LAB_STATUS, vocabulary. The only places the old name is left are code comments. |
| Module Test (Unit 7's 5 items) | **Fixed** | No new ten, new ten, land on a ten, smaller first (typed), the forgot-the-new-ten choice. 35 items, pass at 32. |

**Totals:** 20 Fix rows. **18 Fixed · 0 Not fixed · 2 Fixed, but caused a new problem** (C1-09 → C2-01; Decision 2 → C2-03). The Skip rows (C1-14, the Test pass mark) were not re-reported.

**Shared engine (`CustomStep.noHint`): safe.** The change is `!st.hint && !(step.kind === "custom" && step.noHint)` (StepProblem.tsx:658), plus an optional field. Only MG2 Unit 7's pick step sets it (repo-wide grep). Every other step in every lab leaves the field unset, so its "Show hint" button behaves exactly as before. The Unit Test engine shows no hints at all (`UnitTest.tsx:72`), so the field means nothing there. The pick step never calls `onWrong` and has no hint or Show me, so it can't cost a star, can't trigger "Try one like it", and isn't counted as a guess in `isSolvedAlone`.

## 1. Verdict

**Ready after one fix.** The "both ways" design works. It keeps one picture, one equation and one unknown, and the hints, Look here pointers and Show me all follow the way the student picked. The CFU checks each way, and the stars stay honest. The one real problem is in the required land-on-a-ten bucket. When a student picks **Fill the ten**, the screen shows "36 + 4 = 40" three times before it asks "So 36 + 4 = ?": in the done step, in the strip and in the caption. So that step is pure copying (C2-01).

## 2. Top changes

1. **C2-01:** On the land-on-a-ten + Fill the ten path, don't print the total before the last step. Change the step-1 line, hold back the strip and caption, and reword step 2.
2. **C2-02:** Make the Key Idea / Explore line true for 34 + 5. *Needs the user's decision* (it is the user's wording).
3. **C2-03:** Challenge picture: take the 1 back from the added ten, not from the kept number.
4. **C2-04:** Close the 0.57% Module Test repeat between Units 1 and 5.
5. **C2-05:** Ones first, land on a ten: end with "4 tens and 0 ones is 40", the same sentence Fill the ten uses.

**Counts (new findings):** Blocker 0 · Major 1 · Minor 3 · Polish 1.

## 3. Scorecard

| Unit | 1 Standards & sequence | 2 Audience | 3 Learning arc | 4 Getting unstuck | 5 Pictures & models | 6 Math accuracy | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 7 Adding Ones to a Number | Strong | OK | Strong | Strong | OK (C2-01, C2-03) | Strong | **Weak**: land on a ten + Fill the ten earns a star with a copied total (C2-01) | Not checked (no browser) |

## 4. All findings (Unit 7)

### C2-01 · Major · Layers 5, 7: Land on a ten, Fill the ten: the whole answer is on screen before "So 36 + 4 = ?"
- **Who it hurts:**
  - The guesser, in the required `landOnTen` bucket, on the Fill the ten path. They type 4 (counting the empty boxes), then 0, then copy 40. They get a clean solve and a star without ever adding 36 + 4.
  - The first-timer is also shown "36 + 4 = 40" before being asked what 36 + 4 is.
- **Evidence:** In `landOnTen`, `take = gap = add` and `rest = 0` (`fillTenParts`, BaseTenBlocks.tsx:429). The total shows up in all three places below:
  1. **Step 1's done line** is `${n.big} + ${gap} = ${tenUp}.` (AddingTwoDigitOneDigit.tsx:419). For a land-on-a-ten problem that is "36 + 4 = 40.", the problem with its answer. The done step stays on screen above the total step (StepProblem.tsx:575–586).
  2. **The picture before the total step** is the `filled` milestone (stops are start, start, gap, filled, end). At that scene `strips: 1` (BaseTenBlocks.tsx:497), and `stripFor(fill, 0)` draws `big + take = tenUp`, which is "36 + 4 = 40" (:899).
  3. **The same scene's caption** is `${big} + ${take} = ${tenUp}!`, "36 + 4 = 40!" (:497). It is shown because `quiet` is off after the pick (:594).
  - Scratch simulation, 50,000 land-on-a-ten problems per way: Fill the ten showed the total before the last step in **100%** of them (line 1 and the strip). Ones first: 0%. The other 3 buckets × 2 ways: 0%.
  - The builder rule says a stuck picture that prints the answer is Major: "copying it earns a clean solve."
  - This also covers the fixer's flags (a) and (b):
    - (a) Step 1's prompt "How many more does 36 need to make 40?" names 40.
    - (b) Step 2 "4 is 4 and how many more?" (answer 0) is a strange question to hear.
- **Fix (agreed change):**
  1. **Step 1 done line:** when `rest === 0`, the explain becomes `${n.big} needs ${gap} more.` ("36 needs 4 more."). The other buckets keep "38 + 2 = 40.", which is not their answer and is good teaching.
  2. **Picture:** in `fillTenScenes`, when `rest === 0`:
     - The `filled` scene gets `strips: 0` and the caption "10!".
     - Strip 1 ("36 + 4 = 40") appears only at `end` (it already has `strips: 1` there).
     - So the total step's picture shows a full frame and "10!", but not the equation.
  3. **Step 2 prompt** when `rest === 0`: "The 4 go in the empty boxes. How many are left?" (answer 0). That is the "0 ones" idea this bucket is for. Keep the current hint and Show me. The English checker should word-check it.
  4. **Keep "make 40" in step 1's prompt.** It is the same wording in every bucket, so it doesn't tell the student which kind of problem this is. Seeing that "36 needs 4" and "36 + 4" are the same thing *is* the idea being taught. If the user wants 40 out of the prompt, change it to "…need to fill its ten?" **in every bucket**, CFU Q2 and Test Q7 together. Never change it in land-on-a-ten alone: different words for one bucket would give that bucket away.
  5. Add a simulation check: for every bucket × way, no earlier prompt, done line, strip or caption shows the total before the last step. The target is 0.

### C2-02 · Minor · Layer 3: "Fill its ten" isn't true for problems with no new ten (fixer's flag c)
- **Who it hurts:** The behind 2nd grader, who reads the line and watches the 34 + 5 tab. The line says "Fill its ten" while the picture says "The ten is not full."
- **Evidence:**
  - The Key Idea and the Explore line under Fill the ten both say "Keep the big number whole. Fill its ten. Then add the rest." (:660, :272).
  - In the 34 + 5 tab (`PROBLEMS[0]`) and in every `noRegroup` problem, 5 can't fill 34's ten. The scene ends "The ten is not full. 34 + 5 = 39." (BaseTenBlocks.tsx:504).
  - Builder rule: "The Key Idea is true for every problem in the unit." (The second line, "Or add the ones first. 10 ones make a new ten.", is a general fact and is true.)
- **Fix: Needs the user's decision** (it is the user's wording). Options:
  - **(A, recommended)** "Keep the big number whole. Fill its ten if you can. Then add the rest." Two short, known words, and it is true for 34 + 5.
  - **(B)** Keep the Key Idea. Under the Fill the ten tab, show a numbers-specific line only for no-new-ten numbers: "Keep 34 whole. 5 can't fill its ten."
  - **(C)** Keep it as it is and accept the small mismatch.

### C2-03 · Minor · Layer 5: Challenge "Adding 9": the 1 is taken back from the kept number, and 9 is never shown
- **Who it hurts:** The first-timer who reads color.
  - Green means "the number you keep whole," but the ✕ lands on one of 45's own green cubes.
  - The idea "9 is 1 less than 10" is never drawn. The student sees 45, then 55, then 54, but nothing that is 9.
- **Evidence:**
  - `AddNinePicture` stage 2 marks `k === ones - 1` in the kept number's frame (BaseTenBlocks.tsx:992), which is a green cube.
  - The added ten is drawn as a solid orange stick (:977).
  - Show me says "55 take away 1 is 54. So 45 + 9 = 54." (AddingTwoDigitOneDigit.tsx:642).
  - The math is right, but the picture's story ("you added one too many, take it back") is told on the wrong group.
- **Fix:**
  - Draw the orange "+10" stick as 10 stacked cubes.
  - On "Take 1 back", the top orange cube fades and gets the ✕. A small orange "9" appears under what is left of the stick, and the green 45 is untouched.
  - Step 2's hint becomes "Take 1 cube off the new ten." (the English checker to word-check).
  - It is optional and outside stars, so Minor.

### C2-04 · Minor · Layer 7: About 0.6% of Module Test sittings repeat a question between Unit 1 and Unit 5 (fixer's flag d; this was already there, and Unit 7 isn't involved)
- **Evidence:**
  - `countOnSmallFirstNumberQuestion` (CountingOnAndBackTest.tsx:77) draws big 6–17, small 1–9, writes `small + big` and requires small < big.
  - `factsWithin20AddNumberQuestion` (FluencyFactsWithin20Test.tsx:75) draws both numbers from 2–9 with sums 11–20, in either order.
  - Both can print, for example, "What is 4 + 9?". The fixer measured 0.57% of 100,000 sittings. The builder's target is 0.
- **Fix:** Give the Unit 1 item teen-only numbers. Make it big 10–15 and small 5 to (20 − big), so it says "6 + 13". It can then never match Unit 5's 2–9 facts. It also stays apart from `countOnOrderRuleQuestion` (small 2–4) and `countOnSmallFirstChoiceQuestion` (big 6–9) in the Unit 1 test. Re-run the 100,000-sitting check (target 0). This is outside Unit 7's files, so the fixer should note it as a Unit 1 Test change.

### C2-05 · Polish · Layer 5: Ones first, land on a ten, ends with "40 and 0 is 40"
- **Evidence:**
  - The Ones first end caption and Show me are `${tensW} is ${tenUp}. ${tenUp} and ${rest} is ${total}.` (BaseTenBlocks.tsx:522; AddingTwoDigitOneDigit.tsx:512), which gives "4 tens is 40. 40 and 0 is 40."
  - Fill the ten ends the same picture with "4 tens and 0 ones is 40." (:501, :447).
  - Two sentences for one end state, and "40 and 0" sounds like a mistake.
- **Fix:** When the ones left are 0, Ones first says "4 tens and 0 ones is 40." in both the caption and Show me.

## 5. Persona walkthrough highlights

- **The first-timer who can't read, Practice, "Pick a way".**
  - They hear "Pick a way: Fill the ten, or Ones first." and see two big buttons, each with the same small picture as the Explore tabs. They tap whichever is bigger or first.
  - Nothing can go wrong. There is no "Show hint" (noHint), and no wrong answer, star cost or retry. The next step's picture and voice carry on in the way they picked.
  - If they wait with sound on, the prompt repeats every 8 s, 3 times at most.
  - With sound off nothing repeats, but the buttons are still the only thing to tap. This is clear enough for K–1.
- **The guesser, land on a ten, picks Fill the ten (C2-01).**
  - Counts 4 empty boxes (real work), types 0, then sees "36 + 4 = 40" above the box and under the picture, and types 40.
  - Clean solve and a ⭐ in `landOnTen`, without ever adding. On the Ones first path the same student has to type 10 ones, then 4 tens, then 40, which is honest.
- **The behind 2nd grader, wrong twice on each step (both ways).**
  - Every step's first miss rings the right part of the picture: the empty boxes, the Break apart frame, the ones frame or the sticks. Its hint names the action in that student's way ("Count the empty boxes." / "8 needs 2 more to make 10.").
  - Show me plays only that step's part of that way (`from`/`to` milestones), and "Got it" waits for it to finish.
  - "Try one like it" then draws the same bucket. The student may pick the other way on the retry, which is fine because the retry still has to be solved clean.
  - Nobody gets stuck. The guesser can always pick Fill the ten and never practice Ones first. That is allowed by the user's decision, and the CFU checks each way once (Q2 Fill, Q3 Ones).

## 6. What's working well

- **One concept, one picture, one unknown.** Both ways run on the same sticks-and-frame picture under the same "38 + 5 = ?". The one moment they share, a full frame sliding into a new stick, really is the same moment on screen. The equation's "?" opens only at the end, and the counters never change color.
- **The help follows the way the student picked.** Hints, rings, Show me slices and hold times are all built per way (`plans.fill` / `plans.ones`). Both plans have the same number of steps for every bucket: in the simulation, 0 of 400,000 problems had a different step count. That matters because the engine sizes its step list once, from the first plan.
- **The CFU:** 5 items, one at a time, all typed. It covers no new ten, the Fill the ten step, the Ones first step, land on a ten and smaller first. Each item has a Look here that opens and plays the tab and way that teaches it, and no CFU answer is shown in its own Look here tab.
- **The Tests:**
  - The Unit Test pools are split so no question can repeat. Hints never show in the Test.
  - Every new kind of item (land on a ten, smaller first, the gap item) was practiced first.
  - The Module Test's Unit 7 items are 2-digit totals of 21 or more, so they can't clash with Units 1–6's facts within 20.
- **The no-new-ten case is now decided by the student,** not by the title: "How many more does 34 need to make 40?" gives 6, and the 5 then don't fill it.
- **The shell's "You did it!" lines and the rename** are clean.

## 7. Rule gaps (proposed for `math-lab-builder.md`; don't edit until Stage 6)

1. *(Source: MG2 Unit 7 round 2, C2-01. Scope: all grades.)* Add under the Practice rules: "A finished step's line (`explain`), the strip and the caption that the next step's picture shows must not contain the problem's final answer before the last step, in any bucket. Check every bucket × way with the generator simulation (target 0)." The existing rule covers only the stuck picture. This leak came through a done step's line and a strip, in one bucket only.
2. *(Source: MG2 Unit 7 round 2, C2-01. Scope: all grades.)* "When a problem lets the student pick a way, every bucket uses the same prompt words for the same step, so the wording never tells the student which kind of problem it is."

## 8. What I could not check

- **Anything visual or audible on a real screen.** Headless browser screenshots show a blank page for every level in this app. So nobody has seen:
  - the layout, hop arcs, box swap or strip timing of `FillTenPlayer`
  - the way buttons' icons, at iPad 820×1180
  - where the number pad sits beside the new picture
  - reduced motion or dark mode
  - the spoken order of the pick prompt and its repeats
  - whether "Look here" scrolls to the right tab while the carousel is moving

  These need a real browser or iPad pass before Unit 7 is called done.
- Real students: whether K first-timers understand the two way icons without watching Explore first.
- I didn't re-run the fixer's 100,000-sitting Unit Test check. I checked by reading the code that the 10 pools can't overlap.
