# MG8 Multiplicative Comparison & Word Problems: round 1 curriculum review

- **Lab:** `MG8_MultiplicativeComparisonAndWordProblemsLab` (the rebuilt lab from 2026-12-12: Times As Many, Times As Many or More Than?, Multistep Word Problems, Remainders in Stories, and the Module Test)
- **Round:** 1 (full review)
- **Date:** 2026-12-12
- **Grade band assessed:** 4th grade and up (readers). The audience is a student of any age working at grade 4 level, alone on an iPad with read-aloud on and the iPad keyboard. It is their first time with "times as many", with letters for unknowns, and with remainders in stories.
- **Standards:** 4.OA.1, 4.OA.2, 4.OA.3. I used the condensed reference plus the official CA CCSS wording for 4.OA.1 ("35 is 5 times as many as 7 and 7 times as many as 5") and 4.OA.2 ("distinguishing multiplicative comparison from additive comparison").
- **Mr. Lee's picks that win:** answers.json (1A 2A 3A 4A 5C 6C 7B 8A 9A 10A 11A 12A, notes u1–u4) and his division rules of 2026-12-12: no "R 0" and no R box when nothing is left over; Tests show answer boxes only; R only in bare equations.
- **How I checked:**
  - I read the plan, the vocabulary, the build report, the shell, every new unit file, the Test files, mcKit, mcLogic, msStories, remStories and mcScenes.
  - I ran a brute-force script: 2,000 draws per Practice kind and 5,000 sittings per Unit Test (10,000 for the Module Test). It read the visible text of every step's picture before the step was answered (the ask picture) and after a miss (the hint picture).
  - A second script checked repeated facts across 20,000 sittings per Test.
  - I rendered real Practice problems and the Unit 1 Check in a temporary harness at 820×1180 with touch on, and answered wrong on purpose. Screenshots are in `screenshots/round-1/`. The harness is deleted.

## 1. Verdict

**Ready after fixes.** The design is strong: the bar model is clear, every equation is written with signs the student taps, there are written steps, Compare ways, and remainders built from the groups sentence. But several pictures and follow-ups hand the student the number they are asked for. In Practice for "how many times", three-step stories and add-first box stories, the picture prints the answer to the step on screen. After every right "Is it right?" claim, the follow-up asks the number the claim already printed. Both are Major because a student can earn a clean solve without doing the math.

## 2. Top 5 changes

1. **Stop pictures from printing the step's answer** (C1-01). This happens in "How many times?" (k is drawn on the picture, 100% of draws), Three steps (the picture shows "n = 132" over the Answer line, 100%), Add first with boxes (the picture shows the total over the Answer line, all box draws), and One equation (after any miss, the picture shows the product over Step 1).
2. **After a right claim, ask for real work, not the claim's number** (C1-02). This affects Unit 1, Unit 2 and Unit 4, in Practice and in Tests. Today 100% of right claims are followed by a copy.
3. **Teach and point to "how much more / how much longer" (finding the difference)** in Unit 2's Watch (C1-03). The Check, Practice and Test ask for it, but its "Look here" opens the adding example.
4. **Hide Practice titles in Mixed** that name the decision the step tests (C1-04). Unit 2's "Times as many" / "More than" and Unit 4's "Full groups" / "Groups needed" / "Left over" / "None left over" all do this.
5. **Make the Watch and Check numbers differ, and stop Check replays from showing the next box's answer** (C1-05, C1-06). Unit 4 Check Q4 has the same answers as the Watch and the Key Idea (4 / 5 / 3). The Unit 1 Check Q4 claim "4 times as many as 8 is 12" matches the Watch's "4 times as many is 12".

## 3. Scorecard

| Unit | Standards | Audience | Learning arc | Getting unstuck | Pictures | Math | Mastery | Device |
|---|---|---|---|---|---|---|---|---|
| 1 Times As Many | Strong | Strong | OK | OK | OK | Strong | **Weak** (right-claim copies; readEq's typed step is a copy) | OK |
| 2 Times or More | OK | Strong | **Weak** (difference never taught; Look here points to adding) | OK | **Weak** (the k tag is drawn on the asked frame) | Strong | **Weak** (titles name the operation; Story A is always "times") | OK |
| 3 Multistep | Strong | Strong | OK | OK | **Weak** (Answer-line pictures print n) | Strong | OK | OK |
| 4 Remainders | Strong | Strong | **Weak** (Check Q4 has the Watch's numbers) | OK | OK | Strong | **Weak** (titles; right-claim copies) | OK |
| Module Test | Strong | n/a | OK | n/a | n/a | Strong | OK (repeated facts in ~8% of sittings) | n/a |

## 4. All findings

### Whole lab

**C1-01 · Major · Pictures print the answer of the step being asked (Layer 5 and the review checklist "No answer before its step")**
- **Who it hurts:** the procedure-follower, and anyone who has missed once (the words-first pictures in Units 3–4 appear after a miss and then stay).
- **Evidence:** brute force over 2,000 draws per kind, reading the visible marks of each step's ask picture:
  - Unit 2 "How many times?", step "k = ☐": **2000/2000**. The ask frame is `at.count`, which draws the blue "k" tag and the skip-count labels. Plan in `TimesOrMore.tsx` howManyTimesProblem: `{ ask: at.count, … }`; frame in `mcScenes.tsx` layAlongFrames (`kk` mark). Screenshot `screenshots/round-1/u2-howmanytimes-step2-ask-shows-k.png`: the picture shows "6" next to six 5-blocks while the box asks k = ☐.
  - Unit 3 "Three steps", Answer line: **2000/2000**. The ask frame `at.sum` prints "n = 132". Screenshot `u3-three-steps-answer-line-ask.png`. Step 3's line is "P1 + P2 = n", so the Answer line is where the sum is first worked out.
  - Unit 3 "Add first" box stories, Answer line: **802/2000** (all box draws). The ask frame `at.allBoxes` draws the total under the bracket ("78"). Step 2 is "k × t = n", so the Answer is the first time the product is worked out.
  - Unit 3 "One equation", Step 1 (k × e = ☐): **1325/2000** (every groups draw). The ask frame `at.eq` draws the product (e.g. "126") over the bar. This picture is words-first, so it shows after any miss, which makes the answer copyable after one try.
- **Fix:**
  - howManyTimes: step 2 `ask: at.lay` (half laid, no k tag), Show me `from: at.count`.
  - threeSteps: Answer `ask: at.second` (both products, no sum), Show me `from: at.sum`.
  - addFirst boxes: Answer `ask: at.brackets`, `from: at.allBoxes`.
  - packsFrames: add a frame before the product appears (blocks, no total), and use it as Step 1's ask.
  - Re-run the ask-picture brute force afterwards. Target: 0.

**C1-02 · Major · After a right claim, the follow-up asks the number the claim printed (checklist "A right claim's follow-up asks real work")**
- **Who it hurts:** the guesser. Tapping Yes and copying the claim's number earns a clean solve about half the time.
- **Evidence:** brute force, "right-claim follow-up copies":
  - Unit 1 Practice "Is it right?": 1037/1037.
  - Unit 4 Practice "Is it right?": 979/979.
  - Unit 1 Test Q5 and Q9: 5000/5000 right claims.
  - Unit 2 Test Q8: 1259/1259.
  - Unit 4 Test Q7: 2486/2486.
  - Module Test: about 72% of all right-claim follow-ups.
  - Code: `TimesAsMany.tsx` claimTimesProblem (the follow-up "k times as many as one = ☐"), `TimesAsManyTest.tsx` claimQ, `TimesOrMoreTest.tsx` claimQ, `RemaindersInStories.tsx` claimProblem (`questionStep(kind…)`), `RemaindersInStoriesTest.tsx` claimQ.
- **Fix:** keep the follow-up equal length for Yes and No (checklist "Right and wrong claims have the same number of steps"), but ask for something the claim did not say:
  - Unit 1: right claim → "k times as many as one is ☐ more than one".
  - Unit 2 Test: → "How many [unit] longer is the [long]?"
  - Unit 4: a "needed" claim → "How many are left over?"; a "full" claim → "How many [boxes] do we need for every [one]?"
  - Wrong claims keep today's follow-up.

**C1-04 · Major · Practice titles name the decision the step tests, and Mixed shows them (checklist "Titles … never print what a step asks"; "Mixed shows one title for every kind")**
- **Who it hurts:** the procedure-follower in Mixed (the only mode that gives stars). In Unit 2 the title says whether to multiply or add ("Times as many" / "More than"), and "Find the smaller amount" says divide. In Unit 4, "Full groups" / "Groups needed" / "Left over" / "None left over" tell which answer the question wants, and the unit's whole goal is "the question decides the answer".
- **Evidence:** `TimesOrMore.tsx` problem titles; `RemaindersInStories.tsx` `storyProblem(kind, bucket, title)`. The title prints above the story (`StepProblem.tsx:656`). Screenshot `u2-howmanytimes-step1.png` shows the "How many times?" title over the story.
- **Fix:** in both units, give every kind one title (Unit 2 "Compare the amounts", Unit 4 "Remainder story"). Keep the Segmented labels as they are.

### Unit 1 · Times As Many

**C1-06 · Major · Check Q4's "Look here" opens a Watch example that supports the wrong Yes**
- **Who it hurts:** the first-timer who misses Q4 and taps Look here.
- **Evidence:**
  - The claim is "Ana says 4 times as many as 8 is 12." (`TimesAsMany.tsx:127`).
  - LOOK.more opens the "Not more" tab, built from `notMoreFrames(3, 4, "Mia")`. Its captions say "4 × 3 = **12**" and end "4 times as many is **12**. 4 more is 7." That is the claim's own words and number, about a different start (3).
  - Checklist: "A Look here doesn't answer the question with another number."
- **Fix:** change the Check numbers so 12 is not in the Watch. For example, "Ana says 5 times as many as 9 is 14" (answer 45, trap 14 = 5 more), then update `why` and `showText` to match.

**C1-05 (part a) · Major · Check Q4's right-tap replay and its show-it play to the frame that prints the follow-up's answer**
- **Evidence:**
  - `showPicture={checkPic(nm.frames, { …, to: nm.at.end })}` (`TimesAsMany.tsx:129`). `KCheck.tsx` PickCheck plays `showPicture` on a right tap (`replay`). The `at.times`/`at.end` frames draw the "32" bracket and the caption "4 × 8 = 32".
  - The follow-up then asks "4 times as many as 8 = ☐" (32).
  - With reduced motion on, the harness showed only the end state, so this comes from the code, not from a screenshot.
- **Fix:** end the Yes/No show-it on `nm.at.more` with the times bracket showing "?". Or use a frame with the 4 blocks and no total (checklist "A Yes/No replay ends on the decision").

**C1-07 · Minor · "Read the equation" Practice: the only typed step can be done by elimination**
- **Evidence:** `readEqProblem`. The prompt prints "N = k × one", and step 2 asks "N is also ☐ times as many as k". The answer is the one remaining number, so a pick (1/3 chance) plus the leftover number gives a clean solve.
- **Fix:** make step 2 ask the student to produce something: "Write it as an equation: ☐ = ☐ × ☐" for the turned reading (k blocks first, graded with the turned rule). Or hide the equation once the pick is right and ask "☐ is one times as many as k".

**C1-08 · Minor · Unit 1 Test repeats a fact turned around in about 9% of sittings** (checklist "Test no-repeat is keyed by the fact, not the words")
- **Evidence:** 20,000 sittings. For example, "Jo has 4 coins. Kai has 5 times as many" and "Kim has 5 marbles. Ben has 4 times as many" in the same sitting. `tagQ` keys `${k}×${one}`, which depends on order. Unit 4: about 7% (the same n ÷ d twice, e.g. "22 ÷ 3" in two stories; its questions carry no fact key). Module Test: about 8%. Unit 2: about 1%. Unit 3: 0%.
- **Fix:** tag with the sorted pair (`[min, max]`). In Unit 4, tag each question with `div${n}/${d}`.

### Unit 2 · Times As Many or More Than?

**C1-03 · Major · "How much more / how much longer" (finding the difference) is asked but never shown, and its Look here opens the adding example**
- **Who it hurts:** the student with a gap. Additive comparison with the difference unknown is the second half of 4.OA.2's "distinguish".
- **Evidence:**
  - Check Q2 part 2 ("How much more does the book cost?" 12) and Q3 part 2 ("How many inches longer?" 18) point to `LOOK.more`. That Watch is "Ty 6, Zoe 3 more: 6 + 3 = n" (adding).
  - Practice "True statements" step 2 asks it. Test Q5 (`howMuchMoreQ`) asks it.
  - No Watch frame subtracts.
- **Fix:** add 2 frames to the end of the "How many times as long?" tab. Show the part of the hose past one rope in green with "40 − 8 = 32. The hose is 32 feet longer." and the line "5 times as long, 32 feet longer". Give it its own look target (`u2-longer`). Point Q2 part 2, Q3 part 2 and the statements Check to it.

**C1-09 · Major · Twin stories: Story A is always "times as many" and Story B is always "more"**
- **Who it hurts:** the procedure-follower. "A = multiply, B = add" works every time, in the Check, in Practice (`twinsProblem`) and in the Test (`twinsQ`). It decides the picture pick and both signs without reading.
- **Fix:** randomize which story is times (about 50%). Ask "Which picture is Story A?" and grade the signs to match.

**C1-10 · Minor · The multi-select is always 2 true statements in the same 5 shapes**
- **Evidence:** `lengthStatements`. The Check prompt also says "Pick the **2** true statements". Here the student has just typed both numbers, so the step only checks recognition.
- **Fix (optional):**
  - Sometimes use 1 or 3 true statements: add a true "The [short] is [d] [unit] shorter than the [long]." and a true "[k] [short]s fit along the [long]."
  - Keep "Pick every true statement" everywhere, including the Check.
  - Mr. Lee's u2 note asked for 5 options with 2 right, so this **needs the user's decision**.

### Unit 3 · Multistep Word Problems

**C1-11 · Minor · The first rounding box in "Is it about right?" is 20 in 62% of draws** (checklist "Spreads, more paths": estimate and rounding)
- **Evidence:** brute force, `aboutRightProblem` step 0 box 1: 20 = 62.1%. `drawAbout` uses e from 12–29, so the rounded value is nearly always 10, 20 or 30.
- **Fix:** draw e from 12–48 with k × e ≤ 225, so 10 / 20 / 30 / 40 / 50 come up about evenly. Keep each answer under 40%.

**C1-12 · Minor · "About right" wrong claims: fewer slip kinds than 10A, and each kind always goes one way**
- **Evidence:** `drawAbout` uses only "sign" and (in + stories) "noMult". Mr. Lee's 10A listed "stopped after step 1, added instead of took away, a place slip". In + stories every wrong claim is below the estimate. In − stories every wrong claim is above it.
- **Fix:** add a "stopped after step 1" slip (k × e: above in − stories, below in + stories) and a place slip (±100 or a tens digit swapped). Check that wrong claims fall about half above and half below within each story kind.

**C1-13 · Minor · Compare ways: Way 1's all-box brackets never show their numbers (note u3)**
- **Evidence:** after Way 1 Step 2 is right, the picture moves straight to Way 2's ask (`at.start`), so the student never sees every bracket labeled. The u3 note says the 20s appear once "4 × 20 = 80" is right.
- **Fix:** set Way 1 Step 2's `done` to `at.allBoxes`. Start Way 2 from a frame with the brackets cleared but the boxes still drawn.

**C1-14 · Polish · Unit 3 Test asks two plain box stories** (Q3 `boxesQ` and Q9 `compareQ`, both from `drawBoxes`)
- **Fix:** make Q9 a "take away, then share" story or a three-step story, so Q3 is not repeated in a new form.

### Unit 4 · Remainders in Stories

**C1-05 (part b) · Major · Check Q4 uses the Watch's numbers, and its replay and wrong-pick lines print the follow-up's answer**
- **Evidence:**
  - Check Q4 is 23 cookies in bags of 5: full 4, needed 5, left 3. The Watch "Three questions" (27 kids in vans of 6) has the same three answers: 4, 5, 3. The Key Idea on the same page says "Full vans: 4. Vans needed: 4 + 1 = 5. Kids left over: 3." Q4 asks "Which question has the answer 5?" and its Look here opens that Watch (checklist "Watch and Check differ in every in-between answer").
  - The follow-up then asks "How many bags are full?" (4). The `why` for "full" says "4 bags are full", the `showText` says "4 full bags", and the right-tap replay plays to `cookies.at.left` (4 full bags drawn).
- **Fix:**
  - Use 26 cookies in bags of 4: full 6, needed 7, left 2. Ask "Which question has the answer 7?", then "How many cookies are left over?" (2).
  - Wrong-pick lines name only the mix-up ("That counts only the full bags.").
  - End the replay before the full bags are counted.

**C1-05 (part c) · Major · Check Q3's replay and wrong-tap line print the follow-up's answer**
- **Evidence:** "Ty says they need 7 boats" (No). The `why` "7 boats hold 28 people. 1 person has no boat.", the `showText` "1 person is left over", and the replay `to: boats.at.left` all show 1. The next box is "29 = 7 groups of 4 + ☐ left over" (1).
- **Fix:** end the replay at `boats.at.full` (7 boats with the extra person not yet counted). Change the `why` to "7 boats are full. Does everyone have a seat?"

**C1-15 · Minor · Show me on "Is it right?" and "Which question?" prints the follow-up's answer** (checklist "Replays, Show me and notes stop before the next box")
- **Evidence:** in claimProblem, the Yes/No showMe for "needed" ends "…: q + 1". In whichQuestionProblem, the pick's showMe lists "Full: q. Needed: q + 1. Left over: r." The next box asks one of these.
- **Fix:** the Show me states only the decision ("The left over need a box too, so Ty is not right."). Drop the number that the next box asks for.

**C1-16 · Polish · The bare division Test prompt says whether there is a remainder** ("Write the answer and the remainder." vs "Write the answer.", `remStories.tsx` divideTestStep)
- This follows Mr. Lee's no-R-box rule, and the one-box layout says the same thing anyway, so it is low impact. Use one prompt for both: "Divide. Write the answer."

### Shell / styles

**C1-17 · Polish · Lab-only `.choice` rules in the lab stylesheet** (`MG8_MultiplicativeComparisonAndWordProblemsLab_styles.css:363–371`, `.mb-compare-pick .choice.on`)
- The same block is copied in MG7 Multiplying Bigger Numbers and MG8 Dividing Bigger Numbers. Move it to `lab-base.css` once.

**Device notes (not separate findings):**
- On first visit, the "Turn on sound" banner sits over the lower page. In the round-0 screenshot of "How many times?" it covers the step's prompt line. It is shared behavior and goes away once tapped.
- Watch-pair pictures run at about 75% size (the builder's open item). On iPad portrait the block numbers are small but readable (`u1-explore-top.png`).

## 5. Persona walkthrough highlights

- **The procedure-follower, Unit 2 Mixed:**
  - Reads the title "More than" and taps +.
  - Reads "Times as many" and taps ×.
  - On "How many times?" types the blue number drawn at the end of the blocks.
  - On twins, taps × for A and + for B.
  - Five of six kinds can be cleanly solved without telling times from more (C1-01, C1-04, C1-09).
- **The guesser, Unit 1 or Unit 4 "Is it right?":** taps Yes (right 50%), then types the number printed in the claim. That is a clean solve and a star step without any multiplying or dividing (C1-02).
- **The first-timer with a gap, Unit 2 Check Q2 part 2:** types 18 for "how much more" (15 + 3), misses, and taps Look here. It opens "3 more: 6 + 3", which teaches adding, the opposite of what they need. After the 2nd miss Show me says "15 − 3 = 12", but no picture ever showed a difference (C1-03).

## 6. What's working well

- **One bar model for the whole lab.** MG7's bags turn into blocks, then bars, with role colors (blue times, orange one amount, violet total, green piece, red slash) used the same way in captions and boxes.
- **Every equation is written.** The student taps the sign. A turned × is caught with a named reason, and a turned + is accepted (note u3 is followed in `addAccept` and `eqDiagnose`).
- **The groups sentence builds R** ("27 = 4 groups of 6 + 3 left over" → "4 R 3"). No "R 0" and no R box with nothing left over: the brute force found 0 cases.
- **Written steps (9A) and two-line add-first (7B)** keep each step visible without ( ). Compare ways hides Way 1's numbers while Way 2 is worked.
- **Measured and clean:**
  - Yes/No is about 50% in every Practice kind and every Test slot.
  - No Test answer is printed in another question of the sitting.
  - No typed box in any Practice kind is above 31%, except the rounding box (C1-11).
  - Every Practice draw has a typed step.
- The help ladder, retry debt (with `makeUnlike`), `recordSolve` stars, the CFU gate, the practice glow and `ExploreArea` are all in the shell.

## 7. Rule gaps (proposed lines for `math-lab-builder.md`)

1. *(from MG8 Comparison C1-01; all grades)* "**The ask frame of a step is the frame BEFORE its answer appears.** For a step that first works out a number (a count of blocks, a sum, a product on the Answer line), the plan's `ask` frame must not draw that number: no tag, no skip count reaching it, no bracket label. Brute-force each kind's ask and hint frames (the visible text marks) against each step's new answer, excluding numbers printed in the story or answered earlier. Target: 0."
2. *(from MG8 Comparison C1-04; all grades)* "**When the unit's skill is choosing the operation or the question, every kind's Practice title is the same** (e.g. "Compare the amounts", "Remainder story"). The Segmented labels may differ."
3. *(from MG8 Comparison C1-09; all grades)* "**Twin or paired stories change places.** A paired-story item never puts the same kind in the same slot every time (Story A is times as many about half the time)."
4. *(from MG8 Comparison C1-03; grades 1–5 comparison)* "**Both additive questions are taught when comparisons are taught.** If a Check or Test asks 'how much more / longer', a Watch step shows the difference on the bars (the extra piece, then subtraction), and that part's Look here points to it."

## 8. What I could not check

- Real iPad speech, the iPad keyboard and touch. The harness ran with sound off and reduced motion on, so the Check replays (C1-05) come from the code, not from screenshots.
- Dark mode.
- A full Unit 2–4 Check walk in the browser (I read those in the code). I walked the Unit 1 Check to Q4 (`u1-check-q1-to-q4.png`).
- Real students.
