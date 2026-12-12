# MG8 Multiplicative Comparison & Word Problems: round 2 curriculum review

- **Lab:** `MG8_MultiplicativeComparisonAndWordProblemsLab` (Times As Many; Times As Many or More Than?; Multistep Word Problems; Remainders in Stories; Module Test)
- **Round:** 2 (re-review of the round 1 fixes)
- **Date:** 2026-12-12
- **Grade band assessed:** 4th grade and up (readers). The student is any age, working at grade 4 level, alone on an iPad with read-aloud and the iPad keyboard.
- **Standards:** 4.OA.1, 4.OA.2 and 4.OA.3, from the condensed reference (`CCSS_K8_STANDARDS_REFERENCE.md`).
- **Mr. Lee's picks that win:**
  - answers.json (1A 2A 3A 4A 5C 6C 7B 8A 9A 10A 11A 12A, notes u1–u4).
  - His division rules: never "R 0"; Tests show answer boxes only; R only in bare equations.
  - The Lead's calls L1–L6 in `round-1-merged.md`.
- **What I read:**
  - `round-0-build.md`, `round-1-merged.md`, `round-1-fixes.md` and my own `round-1-curriculum.md`.
  - Every changed file: the shell, mcKit, mcLogic, msStories, remStories, mcScenes, the four units, their Tests and the Module Test.
  - The shared CSS block added for L6.
  - I did not read the parallel English review. I ignored the MG8 Division files and the shared engine, which another agent is editing.
- **How I checked:**
  - **Brute force (real generators, bundled with esbuild):**
    - 2,000 draws per Practice kind: ask and hint pictures, answer spread, Yes/No share, right-claim copies.
    - 1,500 draws per kind: every step's Show me (range, one-frame, later answers in its frames, captions and work lines).
    - 5,000 sittings per Unit Test and 10,000 for the Module Test (20,000 for the fact-repeat and shortcut checks).
    - 20,000 "about right" draws.
  - **Browser:** a temporary harness at 820×1180 with touch on. I answered wrong on purpose and opened Show me. Screenshots are in `screenshots/round-2/`. The harness is deleted.

## 0. Status of last round's fixes

Every round 1 curriculum finding was marked **Fix** (no Skips).

| ID | Finding (short) | Status | Evidence |
|---|---|---|---|
| C1-01 | Pictures printed the asked step's answer | **Fixed** | Ask-picture leaks are 0 in every Practice kind, and so are hint-picture leaks. The number-line scale ticks are the only exception (see C2-11). |
| C1-02 | Right-claim follow-ups asked the claim's own number | **Fixed, but caused a new problem** | Copies are 0 in Practice (1,048 + 967 right claims) and in every Test, including the Module Test (17,454). But Unit 1's new follow-up asks "how much more", which Unit 1 never teaches (C2-01). |
| C1-03 | "How much more / longer" never taught | **Fixed** | The rope/hose tab gained `diff` and `both` frames and the Look here target `u2-longer`. Check Q2/Q3 follow-ups and the statements Check point there. The Key Idea names the method. |
| C1-04 | Practice titles named the decision | **Fixed** | Mixed now shows "Story" (shell line 220). Polish note: C2-14. |
| C1-05 a | Unit 1 Check Q4 replay showed the follow-up's answer | **Fixed** | Q4 is now "5 times as many as 9 is 14". `hideTimes` keeps the times bracket "?" until `end`. The replay stops at `more`. |
| C1-05 b | Unit 4 Check Q4 used the Watch's numbers | **Fixed** | It is now 26 cookies in bags of 4 (6 / 7 / 2). The wrong-pick lines name only the mix-up, and the replay stops at `full`. But the same three answers are in Check Q1 (C2-09). |
| C1-05 c | Unit 4 Check Q3 replay showed 1 left over | **Fixed** | The replay stops at `full`. The `why` asks "Does everyone have a seat?" |
| C1-06 | Unit 1 Q4 Look here supported the wrong Yes | **Fixed** | 12 no longer appears in the Check. |
| C1-07 | Read the equation: typed step by elimination | **Fixed** | A 3rd step asks the student to write the turned equation. Typing the printed equation instead gets the turned-× reason. |
| C1-08 | Unit Tests repeated a turned fact | **Fixed** | Repeated facts per sitting: Units 1, 2 and 4 0.0%. Unit 3 0.1% and the Module Test 1.1% are only my loose key (e.g. "2 packs of 22" beside "… of 11"), not the same fact twice. |
| C1-09 | Twins: Story A was always "times" | **Fixed** | Story A is "times" in 50.5% of Practice draws. The Test draws 50/50. The Check's Story A is now "more". |
| C1-10 | Statements always the same 5 shapes (L2) | **Fixed** | Each draw has one true "times" statement (2 forms), one true additive statement (2 forms), and 3 of 5 traps in shuffled order. |
| C1-11 | First rounding box was 20 in 62% | **Fixed** | Top answers are now 30 = 23.8% (box 1) and 20 = 26.6% (box 2). |
| C1-12 | "About right" slips too few, one-sided | **Partly fixed** | Wrong claims are above the estimate 50.3% of the time, and four slip kinds exist. But 76.1% of wrong claims are the "±100" place slip, and the "stopped after step 1" slip is only 1.3% (C2-08). |
| C1-13 | Compare ways: brackets never showed their numbers | **Fixed, but caused a new problem** | Way 2 now starts on `allBoxes`, so every bracket shows its sum. That frame also prints Way 1's total under the long bracket while Way 2 is worked (100%; C2-02). |
| C1-14 | Unit 3 Test asked two box stories | **Fixed, but caused a new problem** (Polish) | Q9 is now `threeQ`, the same generator as Q5 (C2-12). |
| C1-15 | Show me printed the next box's answer | **Fixed** | No later answer appears in any Practice Show me (frames, captions or work lines). The only hits are 32 of 4,500 "about right" Show mes, where a scale tick happens to equal a later answer (C2-11). |
| C1-16 | Bare division prompt told whether there is an R | **Fixed** | One prompt: "Divide. Write the answer." |
| C1-17 | Lab-only `.choice` rules (L6) | **Fixed** | `.lab-base .mb-compare-pick` is in lab-base.css (2562–2575) with the same values as the MG7 and MG8 Division copies, and the lab block is removed. It is additive, so no other lab looks different. |

**Totals:** 13 Fixed, 1 Partly fixed, 3 Fixed but caused a new problem, 0 Not fixed.

**Round 1 fixer's "worth a look" list:**

| Item | My call |
|---|---|
| Number-line ticks equal an asked number (~40%) | Confirmed at 41.6% of draws: the rounded first number 17.2%, the rounded second number 8.4%, the estimate 16.5%. These are fixed scale ticks (every 50 or 100), so they don't round the number for the student. **Polish** (C2-11). |
| Slash over "16" | Confirmed (`pics-u2check-compare-share-about.png`, third row). The number is still readable. **Polish** (C2-13). |
| Unit 1 Test "more than" item | Adding "k more" is a skill from earlier grades. It is shown in Unit 1's "Not more" Watch and is the trap in Check Q4, but no Unit 1 Practice bucket asks for it. **Polish** (C2-10). The bigger problem is the new "☐ more than" follow-up (C2-01). |
| Test "Now check. 4 × 18 = ☐" printed computation | Confirmed, and it is wider than the Test: it is in the Check, Practice and the Test (C2-03, **Minor**). |
| 75% of wrong "about right" claims are off by 100 | Confirmed at 76.1% (C2-08, **Minor**). |

## 1. Verdict

**Ready after fixes.**
- **What round 1 fixed:** the round 1 leaks are gone. No ask, hint or Show me picture prints an answer, and right claims ask real work.
- **The one Major:** the fix for C1-02 put an untaught skill into Unit 1. After a right "Is it right?" claim, the follow-up asks "9 times as many as 4 is ☐ more than 4". That is finding a difference, which Unit 1 never shows. Its Show me picture only shows the product.
  - It is in every Unit 1 Test sitting and in half of Unit 1's claim problems.
- **The rest:** small integrity and layout issues (Minor and Polish).

## 2. Top 5 changes

1. **C2-01:** in Unit 1, ask the right-claim follow-up about a Unit 1 skill, or teach the difference in Unit 1 first.
2. **C2-03:** stop printing the computation in the "about right" follow-ups ("Now check. 4 × 18 = ☐", "4 × 48, take away 17" on the picture, "About how much is 7 × 26 + 28?" on the Test).
3. **C2-04:** Unit 2 Test claim: a "1-digit claim → Yes" rule is right 98.8% of the time. Vary how wrong claims are wrong.
4. **C2-05 + C2-06:** picture choices print "4 more" / "4 blocks", which match the story's words. In Practice a wrong picture tap teaches nothing: the picture shows only the start frame.
5. **C2-07:** the boxes picture is cut off on the right for 7 or 8 boxes on an iPad in portrait. That is about 1 in 3 box draws in "Add first" and Compare ways.

## 3. Scorecard

| Unit | Standards | Audience | Learning arc | Getting unstuck | Pictures | Math | Mastery | Device |
|---|---|---|---|---|---|---|---|---|
| 1 Times As Many | Strong | Strong | **Weak** (right-claim follow-up asks a difference that is never taught) | OK (its Show me shows the product, not the difference) | Strong | Strong | OK | OK |
| 2 Times or More | Strong | Strong | Strong (the difference is now taught and pointed to) | OK (wrong picture tap teaches nothing) | OK (picture tags match story words) | Strong | OK (Test claim shortcut 98.8%) | OK |
| 3 Multistep | Strong | Strong | OK | OK | OK (Way 2 shows Way 1's total; "k × e, take away c" on picture) | Strong | OK (printed computation) | **Weak** (boxes cut off at 7–8 boxes) |
| 4 Remainders | Strong | Strong | OK (Check Q4 repeats Q1's answers) | Strong | Strong | Strong | Strong | OK |
| Module Test | Strong | n/a | OK | n/a | n/a | Strong | OK (U1 "more than" follow-up, U2 claim shortcut) | n/a |

## 4. All findings

### Unit 1 · Times As Many

**C2-01 · Major · The right-claim follow-up asks "how much more", which Unit 1 never teaches** (caused by the C1-02 fix; Layer 3 "Nothing is tested that wasn't shown"; Layer 5 "During Show me, does the picture show the step being asked?")
- **Who it hurts:**
  - The first-timer and the student with a gap, in "Is it right?" Practice (Unit 1).
  - Every Unit 1 Test sitting.
  - The Module Test (`claimBigQ`).
- **What happens:**
  - After a right claim ("Ana says 9 times as many as 4 is 36" → Yes), the next box is "9 times as many as 4 is ☐ more than 4" (32).
  - Unit 1's Watch shows times as many, reading the equation, and "4 more is 7" (adding).
  - No Watch step, Check question or Key Idea in Unit 1 finds a difference. That is taught in Unit 2's new "How much longer?" frames.
  - The step's Show me plays the product frames ("9 × 4 = 36"). Only the text line says "36 − 4 = 32", so the picture never shows the part that is "more".
- **Evidence:**
  - `TimesAsMany.tsx:378–383` and `TimesAsManyTest.tsx:67–69`.
  - Brute force: 745 of 745 right claims ask "☐ more than".
  - Unit 1 Test: 100% of sittings have one such item (`claimRight` balances the two claim slots, so each sitting has exactly one right claim).
  - Screenshot `screenshots/round-2/u1-claim-right-followup-more-than-showme.png`.
- **Fix** (keep the claim's two parts the same length for Yes and No):
  - **Option A (recommended):** in Unit 1 only, a right claim's follow-up asks a Unit 1 skill the claim did not print: "Then what is (k + 1) times as many as one? ☐" (one more block). Give it its own Show me frame (one more block drawn), and check that the answer is not 2 × one or a story number.
  - **Option B:** keep "☐ more than". Then:
    - add a frame to Unit 1's "Not more" tab that greens the k − 1 extra blocks ("12 is 9 more than 3"), with its own Look here;
    - add a `diff` frame to `barsFrames` and use it as this step's Show me `to`;
    - add one Check item that asks it.
  - Either way, the Module Test keeps Unit 1's claim (by then Unit 2 has taught the difference).

**C2-10 · Polish · Unit 1 Test Q7 asks "k more than" with no Unit 1 Practice bucket** (`TimesAsManyTest.tsx:93` `timesVsMoreQ`; fixer's worth-a-look list)
- Adding "k more" is a skill from earlier grades, shown in the "Not more" Watch, so the impact is low.
- **Fix:** replace Unit 1's Q7 with a second "other reading" or "which sentence" item. Unit 2 already tests this pair in `twinsQ`.

**C2-16 · Polish · One-frame Show me on equation-writing steps**
- **Where:**
  - "Read the equation" step 3 (`read2` → `read2`, 33% of its Show mes).
  - "Sentence to equation" step 2 (`end` → `end`).
  - Unit 3 "One equation" Answer line (`end` → `end`, 25%).
- The Show me is one still frame plus text. The checklist calls a one-frame Show me a finding. Here the steps are mostly copying the equation into the right order, so it is low impact.
- **Fix:** start these Show mes one frame earlier (`read` → `read2`; `eq` → `end`; `total` → `end`).

### Unit 2 · Times As Many or More Than?

**C2-04 · Minor · Unit 2 Test claim: "a 1-digit claim is right" works 98.8% of the time** (checklist "Shortcuts on claims are measured")
- **Evidence:**
  - `TimesOrMoreTest.tsx:111–131`: a right claim is k (2–9); a wrong claim is always the difference d = short × (k − 1), which is almost always 2-digit.
  - Brute force: the shortcut is right in 98.8% of 20,000 Unit 2 Test sittings, and 98.7% in the Module Test.
- **Who it hurts:** the procedure-follower ("times as long is a small number"), who can say Yes or No without dividing.
- **Fix:**
  - Draw wrong claims from a mix: the difference d (about 40%), k + 1 or k − 1 (a one-off count, about 40%), and the long length ÷ 2 or the short length (about 20%), never equal to k.
  - Re-measure until the 1-digit shortcut is 40–60% and Yes stays 40–60%.

**C2-05 · Minor · Picture choices print the words that decide them** (Layer 2, story/title gives the answer away; checklist "Titles, captions and pictures never print what a step asks")
- **Evidence:**
  - Unit 2 Check Q1 (`TimesOrMore.tsx:51–60`) and Practice "Twin stories" (`:447–451`) show each choice at the `blocks` frame. That frame draws the tag "4 blocks" or "4 more" (`mcScenes.tsx:379`).
  - Story A says "Lu has 4 more", so the student can match the word "more" to the tag without reading the model.
  - Screenshots `pics-u2check-compare-share-about.png` (row 1) and `u2-twins-wrong-tap.png`.
- **Fix:** add a `noTag` option to `barsFrames` (the tag stays at opacity 0) and use it for the picture choices only, so the student tells the two by their shape: equal blocks, or one bar and a short piece. Keep the tag on the solved picture.

**C2-06 · Minor · Twin stories: a wrong picture tap in Practice shows nothing that teaches** (checklist "Practice two-button steps teach")
- **Evidence:**
  - The pick's plan has no `playOnMiss` (`TimesOrMore.tsx:463`). The picture is words-first, so after the miss it shows the `start` frame: Leo's bar and a grey "?".
  - The text hint is good, but the picture shows neither story.
  - Screenshot `u2-twins-wrong-tap.png`.
- **Fix:** `{ ask: fa.at.start, from: fa.at.start, to: fa.at.blocks, playOnMiss: true }`. A wrong tap then plays Story A's bar being built (with C2-05's untagged frame), and the same question stays.

### Unit 3 · Multistep Word Problems

**C2-03 · Minor · The "about right" follow-ups print the computation** (Mr. Lee's grade 3+ rule "No printed computation"; fixer's worth-a-look list)
- **Evidence:**
  - Check Q4 asks "Now check. 4 × 18 = ☐" (`MultistepStories.tsx:134`).
  - Practice "Is it about right?", right claim (49% of draws): "Now check. k × e = ☐" (`:432`).
  - Every Practice "about right" follow-up and Check Q6's follow-up open on `packsFrames(...).at.start`. That frame prints a grey label "4 × 48, take away 17" before any miss (`mcScenes.tsx:746`). Screenshot `u3-about-wrong-claim-followup-ask.png`.
  - Unit 3 Test `aboutQ` (Q6 and Q7, so 100% of sittings) and the Module Test: "Round 26 and 28 to the nearest ten. Keep the 7. About how much is 7 × 26 + 28?" (`MultistepStoriesTest.tsx:67`).
  - The Test also asks the Yes/No before the estimate, the other order from Practice.
- **Fix:**
  - Ask in story words: "Now check. How much do the 4 kids pay, without the bus? $☐" / "How many crayons are in the 4 boxes? ☐".
  - Start the packs picture on a frame without the `story` label (drop the label, or hide it from `start`).
  - In the Test, ask the estimate first as in Practice ("Round 18 and 12 to the nearest ten. Keep the 4. About what is the total? ☐"), then the Yes/No, with no expression printed.

**C2-02 · Minor · Compare ways: Way 1's total shows on the picture while Way 2 is worked** (caused by the C1-13 fix; checklist "Both ways, no copies" and "hide way 1's numbers while way 2 is worked")
- **Evidence:**
  - Way 2 Step 1's ask frame is `at.allBoxes` (`MultistepStories.tsx:363`). That frame draws the long under-bracket with the total ("200") as well as each box's sum.
  - On the board, Way 1's lines show ✓ at the same time.
  - Brute force: the total is on Way 2 Step 1's picture in 100% of draws, and on Steps 2–3 in 0%.
  - Screenshot `u3-compare-way2-step1-ask.png`.
- **Fix:**
  - Add a `boxSums` frame to `boxesFrames` (every bracket shows its sum, the `all` bracket hidden) and use it as Way 2 Step 1's ask. That keeps note u3 (the 20s show).
  - Show the `all` total only in Way 1 Step 2's Show me and done picture, and in `both`.

**C2-07 · Minor · The boxes picture is cut off for 7 or 8 boxes** (Layer 5 "nothing clipped at the edge"; Layer 8)
- **Evidence:**
  - `boxesFrames` is `18 + k × 102 + 10` px wide (742 px for 7 boxes, 844 px for 8).
  - In Practice at 820×1180 the picture box does not shrink it: `.fit-width` measured 752 px in a panel of about 690 px. The last box is cut off, and so is the end of the total bracket.
  - Screenshots `u3-addfirst-boxes-k7-820.png` and `u3-compare-way2-step1-ask.png` (8 boxes).
  - A harness without the Practice wrapper scales it correctly (`u3-boxes-k6-k7-k8-820.png`).
  - k = 7 or 8 is about 33% of `drawBoxes` draws, used by "Add first" boxes (40% of that kind) and every Compare ways problem. With the unit rail showing, 6 boxes may also be cut off.
- **Fix:** in the lab (not the shared engine), size the boxes by k so the picture is at most about 620 px wide (`box = Math.min(102, Math.floor(600 / k))`, splitting `wa` / `wb` in the same ratio). Re-shoot at 820×1180, 1180×820 and 1133×744 with the rail showing.

**C2-08 · Minor · "About right" wrong claims are mostly one slip** (C1-12 partly fixed; checklist "vary how wrong claims are wrong", Mr. Lee 10A)
- **Evidence:** 20,000 wrong draws:
  - place ±100: 76.1%
  - forgot to multiply: 14.5%
  - sign: 8.2%
  - stopped after step 1: 1.3%
- Each kind is filtered for "far" after it is picked, so the place slip almost always survives. The "No" then mostly means "about 100 away", and students rarely see the slips 10A asked for.
- **Fix:**
  - Pick the slip kind first (about 25% each; "forgot to multiply" only in + stories), then redraw the numbers until that slip is far and on the chosen side.
  - Check that each kind is 15–35% and each side 40–60%.

**C2-11 · Polish · Number-line tick labels can equal a rounding box** (fixer's worth-a-look list)
- **Evidence:**
  - On the rounding ask frame (`aboutFrames` `round`), the tick labels (every 50 or 100) equal one of the three boxes in 41.6% of draws.
  - The line's end is set from the estimate (`max = ceil(1.6 × est)`), which hints at its size.
  - It also makes 32 of 4,500 Show mes print a later answer (a tick of 100 or 150).
- These are fixed scale ticks and don't round the number for the student, so the impact is low.
- **Fix:** on the `round` frame (Practice and Check Q3/Q5), draw the axis with only 0 labeled. Show the tick numbers from `est` on. Set the end from the claim and the exact answer, not the estimate.

**C2-12 · Polish · Unit 3 Test Q5 and Q9 are the same kind** (`threeQ` twice; caused by the C1-14 fix; checklist "Two slots from one generator use ranges that don't overlap")
- **Fix:** make Q9 a different story: a share-first story with an Answer box only, or a three-step story with a take-away.

**C2-13 · Polish · The take-away slash covers the share's number** (`shareChangeFrames` `solve` / `end`)
- The red slash sits over the right part of the "16" block (`pics-u2check-compare-share-about.png`, row 3).
- **Fix:** put the share's number left of the slashed part (left-aligned in the block), or draw the slashed piece as its own block after the number.

### Unit 4 · Remainders in Stories

**C2-09 · Minor · Check Q4 has the same three answers as Check Q1** (6 full, 7 needed, 2 left over)
- **Evidence:**
  - Q1 is 50 books, 8 per box: 50 = 6 groups of 8 + 2 left over, 7 boxes needed (`RemaindersInStories.tsx:52–59`).
  - Q4 is 26 cookies, 4 per bag: 6 full, 7 needed, 2 left over (`:50`, `:175`).
  - Q4 asks "Which question has the answer 7?" a few minutes after the student typed 7 as "boxes we need". The pick can be made from memory of Q1's pattern rather than from the question.
- **Fix:**
  - Use 49 cookies, 5 in each bag (9 full, 10 needed, 4 left over). Ask "Which question has the answer 10?" (10 is not in the story), then "How many cookies are left over?" (4).
  - Update `why`, `showText` and `praise`.
  - Keep the new pair out of `drawRem`. Today `drawRem` still keeps out the old 23 ÷ 5 but not 26 ÷ 4 (C2-15).

**C2-15 · Polish · The new Check pair is not kept out of Practice and Test draws** (`mcLogic.ts:246` keeps out 23 ÷ 5, the old Q4, but not 26 ÷ 4)
- **Fix:** keep out whatever pair Q4 ends up using.

### Shell

**C2-14 · Polish · Mixed shows the title "Story" over kinds that are not stories**
- In Mixed, "42 = 6 × 7. The = means the same as." and "☐ is 7 times as many as 8." sit under the title "Story", and the voice reads it.
- **Fix:** use a neutral word for every kind ("Problem"), or show no title in Mixed (shell line 220).

## 5. Persona walkthrough highlights

- **The student with a gap, Unit 1 "Is it right?" (right claim):**
  - Taps Yes. "9 times as many as 4 is ☐ more than 4" appears.
  - Types 36 and gets "That is 9 times as many. How much more than 4 is it?"
  - Types 40 and gets "Take away. Do not add."
  - Opens Show me: the bars build 9 blocks of 4 and stop at "9 × 4 = 36", and the text says "36 − 4 = 32".
  - The idea that 36 is 32 more than 4 (the 8 blocks past the first) is never drawn. On the Unit 1 Test the same item comes with no help (C2-01).
- **The procedure-follower, Unit 2:**
  - On "Which picture is Story A?" reads "4 more" in the story and taps the picture tagged "4 more" (C2-05).
  - On the Unit 2 Test claim, says Yes to any 1-digit claim. That is right 98.8% of the time (C2-04).
- **The first-timer, Unit 3 Compare ways with 8 boxes:**
  - The picture is cut off after box 7 (C2-07).
  - When Way 2 starts, the cut-off picture still shows Way 1's total "200" under the long bracket, while the board hides it with ✓ (C2-02).

## 6. What's working well

- Round 1's leaks are gone:
  - 0 ask-picture and 0 hint-picture leaks in every Practice kind.
  - 0 later answers in any Show me.
  - 0 right-claim copies in Practice and in every Test.
- The new "How much longer?" frames (`diff`, `both`) are a clear model. The long bar's part past one short bar turns green, the copies dim, and "40 − 8 = 32" is read. The Check's "how much more" questions and the statements item now point there.
- Checks stop before the next box:
  - Unit 1 Q4's times bracket stays "?" until the follow-up's Show me.
  - Unit 4 Q3/Q4 replays stop at the full groups.
  - The wrong-pick lines name the mix-up only.
- Spreads and balance:
  - Twin stories swap (50.5%).
  - The statements vary (L2).
  - The rounding boxes spread (top 26.6%).
  - Yes/No is about 50% in every slot.
  - 0 "R 0".
  - 0 repeated facts in the Unit Tests.
- "every" is bold and underlined in Practice and plain in Tests (L1). Division prompts are unified (C1-16).
- The shared CSS move (L6) is additive, with the same values as MG7 and MG8 Division, so no other lab changes.

## 7. Rule gaps (proposed lines for `math-lab-builder.md`)

1. *(from MG8 Comparison C2-01; all grades)* "**A follow-up added to stop a copy asks a skill the unit has already taught.** When a right claim's follow-up is changed to ask 'real work', check that the new question kind has a Watch step, a Show me frame that draws it, and a Check or Practice step in the same unit. If not, pick a different follow-up."
2. *(from MG8 Comparison C2-05; all grades)* "**Picture choices carry no words that match the story.** A 'which picture' choice is drawn without its tag or caption ('4 more', '4 blocks'), so the student picks by the model's shape. The tag returns on the solved picture."
3. *(from MG8 Comparison C2-04 and C2-08; all grades)* "**Pick the wrong-claim kind first, then draw numbers for it.** Each slip kind gets a fixed share (15–35%), and no look-only rule (the claim's digit count, 'about 100 away') decides Yes/No above 60%."
4. *(from MG8 Comparison C2-07; all grades)* "**Wide pictures size themselves to fit about 620 px.** Repeated pieces (boxes, vans, blocks) shrink with their count, so the largest draw fits the Practice picture box at 820×1180 with the rail showing. Don't rely on the picture box to scale it."

## 8. What I could not check

- Real iPad speech and keyboard. The harness ran with reduced motion and sound off, so replays were read from the code and the frame ranges.
- The full Unit 2–4 Checks in the browser. I read them in the code and rendered their pictures as stills.
- Dark mode.
- The real shell with the unit rail at every iPad size (the harness had no rail). C2-07 is likely worse with the rail.
- Real students.

## Counts

- **New findings (round 2):** 0 Blocker · 1 Major · 8 Minor · 7 Polish.
  - Major: C2-01.
  - Minor: C2-02, C2-03, C2-04, C2-05, C2-06, C2-07, C2-08, C2-09.
  - Polish: C2-10, C2-11, C2-12, C2-13, C2-14, C2-15, C2-16.
- **Round 1 fixes:** 13 Fixed · 1 Partly fixed (C1-12) · 3 Fixed but caused a new problem (C1-02 → C2-01, C1-13 → C2-02, C1-14 → C2-12) · 0 Not fixed.
