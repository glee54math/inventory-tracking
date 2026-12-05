# MG5 Place Value to 1000: Units 1–2 on the step player, English check (round 2)

- **Date:** 2026-12-04
- **Grade assessed:** 2nd (MG5; 2.NBT.1 Unit 1, 2.NBT.2 Unit 2). Text a student may read alone was also held to the 1st-grade limits.
- **Scope:** re-review after `u12-round-1-fixes.md`. Every round-1 English fix, and all new or changed student text from either reviewer's fixes: Build 342 / 304 count steps and the new work line, the "10 tens make 100" tab, the Unit 1 and Unit 2 Look-here lines, Unit 1 Check Q2 (758), Unit 2 Check Q1 / Q2 (Sam, Mia 598 → 600) / Q3 show lines, and `vocabulary.md`. `shared/anim/StepFramePlayer.tsx`: the diff adds no student text (only props, timing and comments; the place chart under a Build step is `data-tts-skip`, so it stays silent).
- **How it was checked:** `git diff` and code read (`diagrams/MovingPictures.tsx` `buildFrames`, `tenTensFrames`, `crossOneFrames`, `crossTensFrames`, `hundredsFrames`; `units/HundredsTensOnes.tsx`; `units/CountingAndSkipCounting.tsx`; `diagrams/pvColors.tsx` `pv`). Screenshots `u12-screenshots/r1-u1-342-hundreds-end-1280.png`, `r1-u1-q2-lookhere-1280.png`, `r1-u1-q2-lookjump-after-1280.png`. Script: `node scripts/english-check.cjs --grade 2` on the 3 files: **162 strings, 0% over 12 words**, 8 flags, all the same old false "fixed preposition" flag on unchanged Practice lines ("The N is in the N place."). Not findings.
- **Voice facts used:** a step's caption and work line are read as one run. A Look-here line is spoken while the picture holds the step *before* the target (new `cued`), then the target step plays and is read. A Check show-it (`ShowPlay`) is silent; only the Check's show line is read, and since round 1 the picture starts moving with the line.
- **IDs:** old `U12E1-nn` kept; new ones are `U12E2-11` on.

## 0. Status of round-1 English fixes

| ID | Status | Notes |
|---|---|---|
| U12E1-01 (Major) | **Fixed** | `MovingPictures.tsx:268-305`: "Count by 100s: 100, 200, 300." / "Count on from 300 by 10s: 310, 320, 330, 340." / "Count on from 340: 341, 342." (304: "Count on from 300: 301, 302, 303, 304."). Look-here lines `HundredsTensOnes.tsx:40-42` name the pieces ("342 has 3 big squares."). Screenshot `r1-u1-q2-lookjump-after-1280.png` matches. "Count the hundreds:" is gone from the lab. |
| U12E1-02 | **Fixed** | `tenTensFrames` caption "10 tens make 1 hundred. 1 hundred is 100." with the `Quiet` work line; "10 hundreds = 1000" `Quiet` (`:370-371`, `:528`). |
| U12E1-03 | **Fixed** | `HundredsTensOnes.tsx:48` "Look here. All 10 sticks move to make 1 hundred." |
| U12E1-04 | **Fixed** | `crossOneFrames` step 4, Q1 nudge and show line all say "a new hundred". No student line in Unit 2 still says "make a hundred". (A code comment at `CountingAndSkipCounting.tsx:98` still quotes the old words; not student text.) |
| U12E1-05 | **Fixed** | `CountingAndSkipCounting.tsx:162` "Watch: 490 and 1 more ten. 10 tens make a new hundred. 500." matches the 4-step picture. |
| U12E1-06 | **Fixed** | `:38` "Look here. 299 has 9 tens. 1 more makes 10 tens." Small follow-up in U12E2-16. |
| U12E1-07 | **Fixed, 3 stale references** | Rows added as asked. Three small stale bits: U12E2-19. |
| U12E1-08 | **Fixed** | "1 more ten." violet, "Now there are 10 tens." colored by `pv`. |
| U12E1-09 | **Fixed** | `:41` "Look here. Count by 10s from 300." Heard: "… Count by tens from 300. 310." |
| U12E1-10 | **Fixed, but a small new problem** | `:44` "Look here. See the new cube in 299." is now spoken while the `cued` picture still shows 299 with no new cube (U12E2-15). |

Curriculum fixes with new text, checked: U12C1-01 work line (U12E2-17), U12C1-02 Check Q2 758 (prompt, `why`, show, praise, follow-up: fine; color only, U12E2-14), Mia 598 / 599 / 5100 (fine; show line, U12E2-11).

## 1. Verdict

No Blockers and no Majors. Every round-1 English fix landed, and every new line is 12 words or fewer, plain, and in the present tense. What is left is Minor: the Sam and Mia show lines skip steps their pictures show (one of them says "200" while the picture is still on 199), the open timing item from the fixer (a long show line says the answer before its picture gets there: an Ask-user call), and three stale bits in `vocabulary.md`. The rest is Polish (colors, Look-here wording).

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 1 Watch (Build 342, Build 304, 10 tens) | Strong (0% over) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Check (Look here, Q2 758) | Strong (0%) | Strong | Strong | n/a | Strong | OK (Polish U12E2-17) |
| Unit 2 Watch (299→300, by 10s, by 100s, by 5s) | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 2 Check (Look here, show-its, Sam / Mia) | Strong (0%) | Strong | Strong | n/a | OK (U12E2-11, -12) | Strong |
| vocabulary.md | n/a | n/a | OK (U12E2-19) | n/a | n/a | n/a |

## 3. Findings

### Unit 2: Counting and Skip-Counting

**U12E2-11 · Minor · Sam / Mia show lines skip steps their pictures show; the "What comes after 199 / 599?" show line says the answer at the picture's first step**
- **Where:**
  - `units/CountingAndSkipCounting.tsx:107` (Sam "Is he right?" show), `:121` (Mia twin show). Picture: `crossOneFrames(1 / 5)` `to={ONE.newHundred}` = "199." → "1 more." → "10 ones make a ten." → "10 tens make a new hundred.".
  - `:145` (Sam "What comes after 199?" show), `:131` (Mia "What comes after 599?" show). Picture: the full `crossOneFrames` (5 steps, ending "200!" / "600!").
  - App: Explore → Unit 2 → Check → Q2 "Sam counts 198, 199, 1100. Is he right?" → pick Yes 3 times (show-it); then "What comes after 199?" → 3 wrong answers. Mia is the twin (after a miss on Sam). How often: every 3rd miss on Q2 or its follow-up (the most-missed Unit 2 Check item: it is the trap question).
- **Text (shown = spoken):** "Watch: 199 and 1 more. 10 tens make a new hundred. Not 1100." / "Watch: 199 and 1 more. 200." (Mia: 599 / 5100 / 600).
- **Problem:** the first line says nothing over the picture's "10 ones make a ten." step, so the voice says "10 tens make a new hundred" while the picture shows ones stacking (same kind as U12E1-05). The second line is 2 short sentences over a 5-step picture: the voice says "200." while the picture is still on "199." / "1 more." and is silent for the rest. Q1's show line (`:74`) already has the full pattern.
- **Breaks:** checklist §3 "Text vs. picture"; step round 2 "Show line vs. picture".
- **Rewrite** (every sentence ≤ 6 words; same words as the picture's captions):
  - `:107` → `pv("Watch: 199 and 1 more. 10 ones make a ten. 10 tens make a new hundred. Not 1100.")`
  - `:121` → `pv("Watch: 599 and 1 more. 10 ones make a ten. 10 tens make a new hundred. Not 5100.")`
  - `:145` → `pv("Watch: 199 and 1 more. 10 ones make a ten. 10 tens make a new hundred. 200!")`
  - `:131` → `pv("Watch: 599 and 1 more. 10 ones make a ten. 10 tens make a new hundred. 600!")`
  - The last two still say the answer a little ahead of the picture; see U12E2-12.

**U12E2-12 · Minor · Ask user · A long show line says the answer before the picture reaches it (fixer's open item)**
- **Where:** `CountingAndSkipCounting.tsx:74` (Q1 "Count by 1s: 397, 398, 399, ☐", show line "… 10 tens make a new hundred. 400!"), and after U12E2-11 also `:131`, `:145`. The fixer measured it on Q1 (`u12-round-1-fixes.md` §6). Click path: Explore → Unit 2 → Check → Q1 → 3 wrong answers. How often: every 3rd miss on these 3 steps.
- **Problem:** the show line takes about 6–7 s to say; the 5-step picture takes longer (beats 1.6 + 2.2 + 2.2 + 2.6 after the first step). So the student hears "400!" while the picture is still on "10 tens make a new hundred.": the voice gives the answer before the picture shows it. The words are fine; it is the pairing.
- **Options (needs Mr. Lee):**
  - **(a) Recommended:** the show-it reads its own step captions (as a Watch step does), and the Check's show line becomes just "Watch." Then caption = spoken line, and the number is said as it appears. It changes Check show lines in Units 1–4 and MG5 Extending (the fixer's option b).
  - (b) Keep the voice off in the show-it, and end the show line one step early: "Watch: 399 and 1 more. 10 ones make a ten. 10 tens make a new hundred." The picture's last caption "400!" shows the answer silently. Cheaper, but the answer is never heard.
  - (c) Leave it: the gap is one step, and the picture does land on 400.

**U12E2-13 · Polish · Q3 follow-up: "500 and 1 more ten." (nudge) vs "500 and 10 more." (show)**
- **Where:** `CountingAndSkipCounting.tsx:171` (nudge) and `:173` (show). Check Q3 step 2 "Count by 10s: 470, 480, 490, 500, ☐".
- **Rewrite:** `:173` → `pv("Watch: 500 and 1 more ten. 510.")` (same words as its nudge and as the Q3 show line "490 and 1 more ten").

**U12E2-15 · Polish · "See the new cube in 299." is said before the cube is there**
- **Where:** `CountingAndSkipCounting.tsx:44` `LOOK.oneMore`; used by Check Q1 step 2 "What comes after 400?" (2nd miss); lands on "299 to 300" step 2 "1 more.". Since round 1 the picture holds step 1 (299, no new cube) while this line is spoken (`cued`), and the cube comes in only as "1 more." is read.
- **Rewrite:** "Look here. Watch 1 new cube come in." (Heard: "Look here. Watch 1 new cube come in. 1 more. 299 plus 1.")

**U12E2-16 · Polish · Look-here lines for crossing a hundred: same pattern, and "1 more" of what**
- **Where:** `CountingAndSkipCounting.tsx:38` `LOOK.crossOne` (4 Check steps) and `:39` `LOOK.crossTens` (Q3 step 1).
- **Text:** "Look here. 299 has 9 tens. 1 more makes 10 tens." / "Look here. In 290, 9 sticks and 1 more make 10 sticks."
- **Problem:** "1 more" next to "9 tens" can be heard as 1 more ten (the by-10s example right beside it says "1 more ten"). The by-10s line still has the "In 290, …" opener that round 1 removed from the by-1s line.
- **Rewrite:** `:38` "Look here. 299 has 9 tens. 1 more cube makes 10 tens." (11 words). `:39` "Look here. 290 has 9 sticks. 1 more makes 10 sticks." (10 words).

### Unit 1: Hundreds, Tens, and Ones

**U12E2-14 · Polish · Color match: the asked digit and its worth are colored in the prompt but not in the Check Q2 feedback; Build steps 3–5 leave the start number black**
- **Where:**
  - `HundredsTensOnes.tsx:167` (`why`), `:168` (show), `:181` (follow-up nudge), `:182` (follow-up `why`). Screenshot `r1-u1-q2-lookhere-1280.png`: prompt "the **5**" blue, feedback "The 5 is not in the hundreds place." with a plain 5.
  - `MovingPictures.tsx:284` ("Count on from 300 by 10s:"), `:301` ("Count on from 340:"), `:308` (step 5 "… 342."). Screenshot `r1-u1-q2-lookjump-after-1280.png`: 300, 340 and 342 black, while step 1's "342" is in place colors and "300" under the 3rd big square is green.
- **Rewrite (colors only, same words):** add `{ nums: { 5: "a", 50: "a" } }` to `:167` and `:168`; `{ nums: { 7: "h" } }` to `:181` and `:182`, and `{ nums: { 7: "h", 700: "h" } }` to `:183`. In `buildFrames`, write `<QH>{h * 100}</QH>` at `:284`, `<Digits n={h * 100 + t * 10} />` at `:301`, and `<Digits n={n} />` for the number in step 5 (`:308`).

**U12E2-17 · Polish · The hundreds step's work line ends on "10 tens", right before the student goes back to "How many hundreds?"**
- **Where:** `MovingPictures.tsx:274` (work "3 hundreds. A big square is 10 tens.", from U12C1-01), heard after the Check Q1 Look here: "Look here. 342 has 3 big squares. Count by hundreds: 100, 200, 300. 3 hundreds. A big square is 10 tens." Q1's 1st-miss nudge (`HundredsTensOnes.tsx:99`) says "A big square is 1 hundred." Click path: Explore → Unit 1 → Check Q1 (461 blocks) → 2 wrong answers → Look here.
- **Problem:** the last number heard is "10", and Q1 has no `why` for 10. Two "A big square is …" facts (1 hundred / 10 tens) in one unit are both true and fine for grade 2; only the order and the missing `why` matter.
- **Rewrite:** keep the work line (curriculum's call) and add a `why` at `HundredsTensOnes.tsx:100`: `10: pv("A big square is 10 tens. How many big squares?")` (8 words).

**U12E2-18 · Polish · Inverted word order in Q1 praise (unchanged text, seen while skimming)**
- **Where:** `CountingAndSkipCounting.tsx:75` "Yes! After 399 comes 400."
- **Rewrite:** "Yes! 400 comes after 399." (subject first; english-learners.md "subject–verb–object").

### Lab files

**U12E2-19 · Minor · `vocabulary.md`: three stale bits**
- **Where:** `_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md`
  - line 22 (place row): "Check Q2 'The 3 is in the tens place.'" → "Check Q2 (758) 'The 5 is in the tens place.'"
  - line 17 (tens make hundreds row): `HundredsTensOnes.tsx:213–224` → `HundredsTensOnes.tsx:237–250`
  - line 32 (count by row): `CountingAndSkipCounting.tsx:34` → `CountingAndSkipCounting.tsx:48` (`countPrompt`)
- Also add any row the fixer changes for U12E2-11 / -16 (the "a new hundred" row quotes the Look-here line).

## 4. What's working well
- "Count the hundreds:" is gone. Counts by value say "Count by 100s" / "Count on from N", the MG2 order, and each count starts at the known number and ends on the answer.
- Look-here lines name the example and the pieces ("342 has 3 big squares.", "342 has 4 sticks.") and never say the step's own words or the Check's answer. The 758 Look-here lines land on "The 4 is worth 40." / "The 3 is worth 300.", neither of which is the answer (50, 700).
- "a new hundred" is now the one phrase for crossing a hundred across the Watch, the Check and Practice Show me. Unit 1 keeps "1 hundred" where no count crosses a hundred: that difference is on purpose and reads fine.
- Repeat-only work lines are silent (`Quiet`), so caption and spoken run match with no echo.
- Mia's 598 / 599 / 5100 twin reads exactly like Sam's, with "she" / "her" right throughout; "That is Mia's mistake." keeps the pronoun clear.
- Check Q2 758: "Each ten is 10." / "Look at its place." / "5 tens are 50." are short, and the wrong-answer lines don't state the answer.

## 5. Out of my lane
- Unit 1 Q4 "What number do 10 tens make?" still matches the tab's own example (fixer kept it on purpose; it is the fact itself).
- The `cued` hold makes the Build hundreds Look here speak "342 has 3 big squares." over an empty picture (step 1 has no blocks). The squares come in as the step is read, so it works, but the Look-here box briefly frames nothing.

## 6. Guideline gaps (proposed, not edited)
- **checklist.md §3 "Look here + step read"**, add (from MG5 Place Value Units 1–2 round 2, 2026-12-04; all grades with step players that use `cued`): "The Look-here line is heard while the picture still shows the step before. Don't say 'See the …' about a piece that only arrives in the step."
- **checklist.md §3 "Show line vs. picture"**, add (same source; K–5): "A show line has one sentence per picture step, in the same words, and says the answer last. A 2-sentence line over a 5-step picture says the answer too early."

## 7. What I could not check
- The real iPad voice: the show-line vs picture timing in U12E2-12 is estimated from the code's beats and word counts, not heard.
- The live app (login-gated): read order from code and the fixer's screenshots.
- No real students.

## Counts
Blocker 0 · Major 0 · Minor 3 (U12E2-11, U12E2-12 Ask user, U12E2-19) · Polish 6 (U12E2-13, -14, -15, -16, -17, -18).
Round-1 English fixes: 10 checked: 8 Fixed, 1 Fixed with stale references (U12E1-07 → U12E2-19), 1 Fixed but caused a small new problem (U12E1-10 → U12E2-15). Not fixed: 0.
