# MG2 "Add, Take Away, and Make 10", Unit 7 "Adding Ones to a Number": curriculum review, round 3 (final re-review)

- **Lab:** MG2 `AdditionAndSubtractionWithin20Lab` (shown as "Add, Take Away, and Make 10"). **Scope:** Unit 7 (`units/AddingTwoDigitOneDigit.tsx`, `units/AddingTwoDigitOneDigitTest.tsx`, Unit 7's 5 items in `units/ModuleTest.tsx`, `diagrams/BaseTenBlocks.tsx` including `FillTenPlayer` and `AddNinePicture`), plus round 2's change to Unit 1's `units/CountingOnAndBackTest.tsx` (the typed smaller-number-first item).
- **Round:** 3 (re-review of `u7-round-2-merged.md` and `u7-round-2-fixes.md`). **Date:** 2026-11-29.
- **Grade band assessed:** K–1. The students are Kindergarteners and 1st graders seeing this for the first time, plus behind 2nd graders. They work alone on an iPad, most can't read, and they rely on the voice.
- **Standard:** 1.NBT.4 (official CA CCSS wording, as in rounds 1–2).
- **User decisions honored:** the Key Idea wording ("Keep the bigger number whole. Fill its ten if you can. Then add the rest."), and keeping "make 40" in step 1's prompt in every bucket (round 2 merged list). I did not re-report either.
- **Evidence:**
  - The changed code, read line by line.
  - A scratch simulation in the scratchpad (not the repo), 25,000 Practice problems per bucket per way (200,000 in all). It copies the step text and the picture's scene list, strips and captions from the current files.
  - A 200,000-sitting check of the two Unit 1 count-on items.
  - `git diff` of the shared engine: unchanged since round 2.
- **Not checked visually:** a headless browser shows a blank page for every level in this app. I took **no screenshots**, and nothing in this report is a visual check (section 8).

---

## 0. Status of round 2's fixes

| ID(s) | Status | Note |
|---|---|---|
| C2-01 + E2-01 + E2-02 (land on a ten, Fill the ten: the total shown early) | **Fixed, but caused a new problem (C3-01, Minor)** | Step 1's done line is now "36 needs 4 more." (:423). The `filled` scene has no strip and its caption is "10!". Strip 1 appears only at `end` (BaseTenBlocks.tsx:499, :503). The step 1 prompt is the same in every bucket. **Simulation:** 0 of 200,000 problems show the total before the last step. That counts every bucket × way, every prompt, done line, hint, Show me line, strip, caption and solved flag up to the last step, including earlier steps' Show me slices. The only exception is the agreed "make 40" target: it is in the step 1 prompt and the gap caption in 100% of land-on-a-ten / Fill the ten problems, by decision. **New problem:** the new step 2 question, "How many of the 4 are left?", is asked while all 4 counters still sit in the Break apart box (C3-01). |
| E2-04 (no new ten, Fill the ten) | **Fixed** | The done line is "86 needs 4 more. 2 is not enough." (:423). Typing the next ten gets "The ten is not full. The tens stay the same." (:405). That message can't match the right answer or another named message. |
| C2-03 (Challenge picture) | **Fixed** | The +10 is drawn as 10 stacked orange cubes (BaseTenBlocks.tsx:983–991). At stage 2 the top orange cube fades to 30% (a 1 s fade in Show me) and gets the ✕, and an orange "9" sits under the stick (:1001–1009). The green sticks and the green ones frame are never touched. Before step 2 is answered the picture stays at stage 1 (`Math.min(2, done)`, :643), so the "9" and the ✕ appear only in Show me or after the answer. Step 2's first-miss ring is on the top cube (`"top"`, :1012). The hint is "Take 1 cube off the new ten." (:660). |
| C2-04 (Unit 1 / Unit 5 repeat) | **Fixed** | `countOnSmallFirstNumberQuestion` (CountingOnAndBackTest.tsx:81–92) uses big 10–15 and small 5 to min(9, 20 − big): 20 facts, totals 15–20, written small first ("What is 6 + 13?"). The fixer's cap at 9 is right: "10 + 10" isn't smaller-first. See the next section for the range check. |
| C2-05 + E2-05 ("40 and 0 is 40") | **Fixed** | Ones first ends "4 tens and 0 ones is 40." in both the caption (BaseTenBlocks.tsx:524) and Show me (:531), the same sentence Fill the ten uses. |
| E2-06 ("of", not "from") | **Fixed** | BaseTenBlocks.tsx:490. |
| E2-07 (CFU Q5 show-it) | **Fixed** | :146. |
| E2-08 ("That is the ones.") | **Fixed** | :102, :427. Grammar holds for 1 one. |
| E2-09 ("That is the ten.") | **Fixed** | :408–409. Both messages only fire when some ones are left over (`rest > 0`), so they never match the answer. |
| E2-10 ("Keep 65 whole.") | **Fixed** | :579. Ones first keeps "Start with 65." |
| E2-11 (home line) | **Fixed** | Shell :89. |
| E2-12 (vocabulary rows) | **Fixed** | `vocabulary.md` rows 145, 147–149, 158, 165 match the code. |
| C2-02 + E2-03 (Key Idea, user wording) | **Fixed** | :272 and :679. Now true for 34 + 5. |

**Totals:** 13 Fix rows. **12 Fixed · 0 Not fixed · 1 Fixed, but caused a new problem** (C2-01 → C3-01, Minor).

### The checks the caller asked for

- **0-leak claim (land on a ten): holds.** My own port of the step and scene logic gave 0 of 25,000 per bucket × way. The only exception is the agreed "make 40" target phrase, which is in the step 1 prompt in 100% of land-on-a-ten / Fill the ten problems. It is shown again in the gap caption, and that caption replays in step 2's Show me. Before the total step, the picture is the full frame with "10!", no strip, a "?" in the equation, and "36" (not "40") in the Keep box. Step 3's own Show me says "40!" and "4 tens and 0 ones is 40". That is help on the asked step, which is allowed.
- **Equal step counts: hold.** Every problem has the same number of steps both ways (0 differences in 200,000):
  - no new ten: 3
  - new ten: 4
  - land on a ten: 4
  - smaller first: 5

  `smallFirst` always draws a new ten with some left over (ones 2–9, added 11 − ones to 9), so it never mixes with the land-on-a-ten branch. The last answer is always the total.
- **Challenge picture: 9 visible, green untouched.** Confirmed in the code (row C2-03 above). It still needs a look on a real screen: the fade on a 30%-opaque cube under an ✕ at iPad size.
- **Unit 1 range (big 10–15, small 5..min(9, 20 − big)): fits Unit 1 and collides with nothing.**
  - *Taught:* Unit 1 Practice's `countOnSmallFirst` bucket draws big 5–17 and small 1–9 with totals ≤ 20 (CountingOnAndBack.tsx:518–528). Every one of the 20 new facts is a problem Practice can give, and the Key Idea "Start at the bigger number. Then count on." covers it.
  - *Harder?* Counting on 5–9 from a teen is a little harder than the old mix, but the item was already marked "hard", and Practice does the same counts.
  - *No identical prompts in the Unit 1 Test:* the order-rule choice uses small 2–4; the small-first choice uses big 6–9; the count-on item is written big first with its own wording ("13 + 6. Count on from 13…").
  - *No identical prompts in the Module Test:* Unit 5's facts and the order item use single digits only. Unit 7's items all total 21 or more.
  - *One old, unchanged overlap:* the count-on item and this item draw the same pair in opposite orders ("13 + 6" and "6 + 13") in about 1.1% of sittings, in both the Unit 1 Test and the Module Test. It was 1.1% before the change too, so the fix did not cause it (C3-03, Polish).
- **Fixer's notes:**
  - "How many of the 1 are left?" (39 + 1, 1 in 9 land-on-a-ten problems on the Fill the ten path) is folded into C3-01.
  - The silent "4 is 4 and 0." caption is C3-02.

## 1. Verdict

**Ready for students, after one small wording fix that I recommend but that isn't required.** All 13 round-2 fixes are in. The 0-leak claim holds everywhere except the agreed "make 40". The step counts match both ways, the Challenge now draws 9 as "10 take 1", and the Unit 1 item fits Unit 1.

The one new problem is the land-on-a-ten step 2 question. It asks "How many of the 4 are left?" while the picture still shows all 4 counters sitting in the Break apart box. A literal first-timer types 4 (C3-01). The named hint catches it, so nobody gets stuck. A real-screen pass is still needed before Unit 7 is called done.

## 2. Top changes

1. **C3-01:** Say the action before the question in land-on-a-ten step 2 ("The 4 go in the empty boxes. How many are left?"). The English checker picks the words, including the 1 case.
2. **C3-02:** Make the silent "split" caption on land-on-a-ten match the voice ("All 4 go in. 0 are left.").
3. **C3-03 (optional):** Keep the Unit 1 count-on item from drawing the same pair as the typed small-first item.

**Counts (new findings):** Blocker 0 · Major 0 · Minor 1 · Polish 2.

## 3. Scorecard

| Unit | 1 Standards & sequence | 2 Audience | 3 Learning arc | 4 Getting unstuck | 5 Pictures & models | 6 Math accuracy | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 7 Adding Ones to a Number | Strong | OK (C3-01) | Strong | Strong | Strong | Strong | Strong (one known gap, by decision: "make 40" on land-on-a-ten, Fill the ten; see section 5) | Not checked (no browser) |
| 1 Test item only | Strong | Strong | Strong | n/a | n/a | Strong | Strong | n/a |

## 4. All findings

### Unit 7

#### C3-01 · Minor · Layers 2, 4: "How many of the 4 are left?" is asked while all 4 are still in the Break apart box
- **Who it hurts:**
  - The first-timer who can't read, on a land-on-a-ten problem after picking Fill the ten.
  - They hear "How many of the 4 are left?" and look at the picture. All 4 orange counters are still in the Break apart box, so the literal answer is 4.
  - The behind 2nd grader reads it the same way.
- **Evidence:**
  - Step 2's picture is the `gap` stop (stops: start, start, gap, filled, end). In `fillTenScenes` the added counters stay in the Break apart box (`at: "X"`) until the hops, which come after the `split` scene (BaseTenBlocks.tsx:449, :493–496).
  - The prompt is `How many of the ${n.add} are left?` (AddingTwoDigitOneDigit.tsx:449), answer 0. It asks about a move that hasn't happened yet on screen.
  - The rest > 0 version, "5 is 2 and how many more?", doesn't have this problem, because it splits the number rather than asking what is left after a move.
  - Typing 4 does get the named message "36 needs 4. Do all 4 go in?" (:455), and Show me plays the hops and "0 are left". So the student gets unstuck, but the first try is lost to the wording, not to the math. That costs the star and triggers a retry.
  - With 39 + 1 (1 in 9 of these problems) it reads "How many of the 1 are left?", which is harder still to hear.
  - Round 2's recommended wording put the action first ("The 4 go in the empty boxes. How many are left?"). The merged list kept only the question.
- **Fix:** In the `rest === 0` branch (:448–456), put the action in the prompt before the question. For example:
  - "The 4 go in the empty boxes. How many are left?"
  - for 1: "The 1 goes in the empty box. How many are left?"

  Keep the hint, the named message and the Show me. The English checker owns the exact words. Update `vocabulary.md` row 148 to match.
- **Layer:** 2 (audience), 4 (getting unstuck).

#### C3-02 · Polish · Layer 5: the silent caption says "4 is 4 and 0." while the voice says "The 4 fill the ten. 0 are left."
- **Who it hurts:** The behind 2nd grader who reads the caption during step 2's Show me. It also shows in the Explore 36 + 4 Fill the ten tab and in CFU Q4's show-it (53 + 7: "7 is 7 and 0.").
- **Evidence:** The `split` scene's caption is `${add} is ${take} and ${rest}.` for every new-ten problem (BaseTenBlocks.tsx:495). With nothing left over, that reads "4 is 4 and 0." It is shown because `quiet` is off after the pick. The Break apart box's "4 = 4 + 0" is the picture's own form and is fine.
- **Fix:** When `rest === 0`, make the `split` caption "All 4 go in. 0 are left." (for 1: "The 1 goes in. 0 are left."). That matches the hint ("Do all 4 go in?") and the Show me line. Keep the rest > 0 caption as it is.
- **Layer:** 5.

### Unit 1 Test (round 2's change)

#### C3-03 · Polish · Layer 7: the count-on item and the typed small-first item draw the same pair in opposite orders in about 1.1% of sittings (old overlap, not caused by the fix)
- **Who it hurts:** A student who solved "13 + 6. Count on from 13." and then sees "What is 6 + 13?" can copy 19. The skill checked (start at the bigger number) is still shown, so the harm is small.
- **Evidence:**
  - `countOnLargerNumberQuestion` (CountingOnAndBackTest.tsx:21–35) draws a 5–17 and b 1–9, with a ≥ b and a total ≤ 20.
  - All 20 of the new item's facts are in that pool.
  - My 200,000-sitting check found the same pair in **1.14%** of sittings. The old range gave **1.12%**.
  - Both items are in the Unit 1 Test and in the Module Test.
  - The builder's "no repeated questions" rule counts identical prompts, and these differ, so this is not a rule break.
- **Fix (optional):** In `countOnLargerNumberQuestion`, redraw when a is 10–15 and b is 5 or more (the new item's pool). The rule check stays at 0, and the same-pair overlap drops to 0.
- **Layer:** 7.

## 5. Persona walkthrough highlights

- **The guesser, land on a ten (36 + 4), picks Fill the ten.**
  - Step 1: "How many more does 36 need to make 40?" They count the 4 numbered empty boxes and type 4. The done line is "36 needs 4 more."
  - Step 2: "How many of the 4 are left?" They see 4 counters in the Break apart box and type 4. The ring goes on the Break apart box with "36 needs 4. Do all 4 go in?". They type 0, but the star is gone (C3-01).
  - Step 3: "So 36 + 4 = ?" The picture is a full frame with "10!", no strip, and "36" in the Keep box. The total isn't printed anywhere new.
  - Step 1's prompt still says "make 40", so a student who connects the two can type 40. That is the trade-off the curriculum and the user accepted in round 2 (same prompt in every bucket). The CFU (Q4, "53 + 7 = ?"), the Ones first path and both Tests (`regroupRoundTenQuestion`, "What is 36 + 4?") still check landing on a ten honestly, so mastery of this case doesn't rest on this path.
- **The first-timer, Challenge "45 + 9".**
  - At stage 1 they see 4 green sticks, 10 orange cubes stacked into a ten, and 5 green ones.
  - They type 55. "Take 1 back" rings the top orange cube.
  - Show me fades that cube, puts an ✕ on it and shows a small orange "9" under the 9 cubes that are left. The green 45 is never touched, so the color story is now right: you added one too many of the orange, and you take one orange back.
- **The behind 2nd grader, Unit 1 Test "What is 6 + 13?".**
  - They have practiced exactly this kind of problem (Practice's small-first bucket reaches teens with 5–9 to count on).
  - The hint and Show me don't show in the Test, which is right.
  - Starting at 13 and counting 6 is clearly the shorter count, so the item still checks the "start at the bigger number" idea.

## 6. What's working well

- **No early answers.** In every bucket and both ways, nothing before the last step prints the total, apart from the agreed "make 40". The picture holds back the strip and the "= 40" caption until the end, and the Keep box keeps showing 36 until the end.
- **Both ways stay in step.** The step counts match in every problem, so the engine's step list never jumps when the student picks a way.
- **The no-new-ten line now teaches.** "86 needs 4 more. 2 is not enough." states the decision the student just made, and typing 90 gets a named message that says why it's wrong.
- **One end sentence for landing on a ten:** "4 tens and 0 ones is 40", the same in both ways, in the caption and Show me.
- **The Challenge picture now models 9 as 10 take 1** on the added ten, which keeps the role colors honest.
- **The Unit 1 item** now lives in its own number pool (teens, 5–9 to count on). No identical prompt is possible in the Unit 1 Test or the Module Test.

## 7. Rule gaps (proposed for `math-lab-builder.md`; don't edit until Stage 6)

1. *(Source: MG2 Unit 7 round 3, C3-01. Scope: K–1, maybe all grades: the user to decide.)* "A question about what happens after a move ('How many are left?') says the move first when the picture hasn't shown it yet. The question must have one answer when read against the picture on screen."
2. *(Source: MG2 Unit 7 round 3, C3-03. Scope: all grades.)* Add to "No repeated questions": "…and two questions in one sitting may not ask the same pair in the other order ('13 + 6' and '6 + 13') unless that turnaround is the skill being checked."

## 8. What I could not check

- **Anything visual or audible on a real screen.** Headless browser screenshots show a blank page for every level in this app, so nobody has yet seen:
  - the Challenge's stacked orange cubes, the fade, the ✕ and the "9" at iPad 820×1180
  - the "10!" hold on land-on-a-ten, and the end strip appearing only at the end
  - the number pad's place beside the picture
  - reduced motion and dark mode
  - the spoken order of the pick prompt and its repeats

  These need a real browser or iPad pass before Unit 7 is called done.
- I re-checked the 0-leak claim with my own copy of the logic in the scratchpad, not the real bundled files (the fixer bundled the real files). The two agree.
- Real students: whether K first-timers hear "left" as "still in the box" (C3-01) is my judgment from the picture, not something I observed.
