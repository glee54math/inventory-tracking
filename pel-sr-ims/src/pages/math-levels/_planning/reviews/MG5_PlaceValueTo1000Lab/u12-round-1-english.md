# MG5 Place Value to 1000: Units 1–2 on the step player, English check (round 1)

- **Date:** 2026-12-04
- **Grade assessed:** 2nd (MG5; 2.NBT.1 for Unit 1, 2.NBT.2 for Unit 2). Text a student may read alone was also held to the 1st-grade limits.
- **Scope:** only the new or changed student text from `u12-round-0-build.md`: Units 1 and 2 Watch step captions and work lines (as shown and as spoken), the new and rewritten "Look here" lines (each heard with the step it jumps to), and the Unit 2 Check show-its and show lines now played with `ShowPlay`. Practice, Key Ideas and Tests did not change; I read them only to check that the Watch uses the same words.
- **How it was checked:** code read (`diagrams/MovingPictures.tsx` `buildFrames`, `tenTensFrames`, `crossOneFrames`, `crossTensFrames`, `hundredsFrames`, `hopFrames`; `units/HundredsTensOnes.tsx`; `units/CountingAndSkipCounting.tsx`; `diagrams/pvColors.tsx` `pv` / `BySkip`; `shared/tts/mathSpeech.ts`: "10s" is read "tens", "100s" "hundreds"). Screenshots `u12-screenshots/u1-pair-end-1280.png`, `u2-pair-end-1280.png`. Script: `node scripts/english-check.cjs --grade 2` on the 3 files: 156 strings, **0% over 12 words**, 8 flags, all the false "fixed preposition" flag on unchanged Practice lines ("The N is in the N place."). Not findings.
- **Voice facts used (from step rounds 1–2):** a step's caption and work line are read as one run; the chart under a Build picture (`line`) is skipped by the voice. A "Look here" line is spoken, then the player jumps to its step and reads it. In a Check, the voice reads only the show line while a `ShowPlay` picture plays (no voice of its own).
- **IDs:** `U12E1-nn`.

## 1. Verdict

No Blockers, one Major. Every new line is short (none over 12 words) and plain, and the counts now start at the known number and end on the answer. The Major is in Unit 1: the hundreds step says "Count the hundreds: 100, 200, 300." Everywhere else in the unit, "count the big squares" means 1, 2, 3, and the Check asks "How many hundreds?" (answer 4, not 400). The Look here for that exact question lands on this step, so a student who typed 400 hears the 100, 200, 300 count again. The rest are Minor: two work lines that repeat their caption word for word, "a hundred" / "a new hundred" used for the same step in Unit 2, one show line that doesn't match its picture, two Look-here lines with awkward phrasing, and a stale `vocabulary.md`.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 1 Watch (Build 342, Build 304, 10 tens) | Strong (0% over) | Strong | Weak ("count the hundreds", U12E1-01) | n/a | OK (repeat, U12E1-02) | Strong |
| Unit 1 Check: Look here | Strong (0%) | OK (U12E1-03) | OK (U12E1-01) | n/a | Strong | Strong |
| Unit 2 Watch (299→300, by 10s, by 100s, by 5s) | Strong (0%) | Strong | OK ("a hundred" / "a new hundred", U12E1-04) | n/a | OK (repeat, U12E1-02) | Strong |
| Unit 2 Check: Look here + show-its | Strong (0%) | OK (U12E1-06) | OK (U12E1-04) | n/a | OK (U12E1-05) | Strong |
| vocabulary.md | n/a | n/a | Weak (out of date, U12E1-07) | n/a | n/a | n/a |

## 3. Findings

### Unit 1: Hundreds, Tens, and Ones

**U12E1-01 · Major · "Count the hundreds: 100, 200, 300." means "count by 100s", but in this unit "count the big squares" and "How many hundreds?" mean "count the pieces"**
- **Where:** `diagrams/MovingPictures.tsx:210` (hundreds step), `:223` (tens step), `:236` (ones step) in `buildFrames`. App: Explore → Unit 1 → Watch → "Build 342" step 2 (and "Build 304" step 2); screenshot `u12-screenshots/u1-pair-end-1280.png`. The Check Q1 Look here (`units/HundredsTensOnes.tsx:36`, `LOOK.build`) lands on this step after the 2nd miss on "How many hundreds?" (461 blocks, answer 4). The tens and ones Look here lines (`:37`, `:38`) land on the next two steps. How often: every Watch play (both pair examples) and every 2nd miss on Check Q1 steps 1–3.
- **Text, as shown and spoken:** step 2 "Count the hundreds: 100, 200, 300." + work "3 hundreds". Spoken with the Look here: "Look here. In 342, each big square is 1 hundred. Count the hundreds: 100, 200, 300. 3 hundreds."
- **Problem:**
  1. In this unit, "Count the …" always means "count the pieces 1, 2, 3": the Check nudge "Count the big squares." (`HundredsTensOnes.tsx:94`), the Check show line "Watch: 1, 2, 3, 4 big squares. 4 hundreds." (`:96`), and the Practice Show me "Count the big squares: 1, 2, 3. That is 3 hundreds." (`:457`). The Watch now uses the same verb for a count by value. "How many hundreds?" then has two answers the student has heard: 3 (pieces) and 300 (the count). The Check already expects the 400 mistake (`why` 400: "400 is what they are worth."), and the Look here for that question replays the 100, 200, 300 count. The work line "3 hundreds" fixes it only at the very end.
  2. "Count on the tens from 300" puts the object between "count on" and "from". MG1–MG2 always say "Count on from 109." (`MG2 … CountingOnAndBack.tsx`, `AddToTakeFromWordProblems.tsx:540`). "Count on the tens" can also be heard as "count on" meaning "rely on" (english-learners.md: phrasal verbs).
  3. The Look-here lines "each big square is 1 hundred" / "each stick is 1 ten" / "each cube is 1 one" repeat the 1st-miss nudge ("A big square is 1 hundred.") almost word for word. They don't help the student link "3 big squares" to "3 hundreds", which is what the question asks.
- **Breaks:** english-learners.md "Several words for one idea / one word for two ideas in the same unit"; traps §1 (double meanings); checklist §3 "Text vs. picture" and "Look here + step read" (step round 1 proposal).
- **Rewrite:** use the skip-count words Unit 2 teaches for a count by value, and the MG2 order "Count on from N":
  - `:210` step 2: "Count by <BySkip n={100}/>: 100, 200, 300." (spoken "Count by hundreds: 100, 200, 300. 3 hundreds.")
  - `:223` step 3: "Count on from 300 by <BySkip n={10}/>: 310, 320, 330, 340." (9 words; spoken "Count on from 300 by tens: … 4 tens.") Keep the place color on "10s" if wanted (`QA`).
  - `:236` step 4: "Count on from 340: 341, 342." (spoken "… 2 ones."). For 304: "Count on from 300: 301, 302, 303, 304."
  - Look here (`HundredsTensOnes.tsx:36-38`), naming the example and what to count; the step then says the place word:
    - `build`: "Look here. 342 has 3 big squares." → heard "… Count by hundreds: 100, 200, 300. 3 hundreds."
    - `buildT`: "Look here. 342 has 4 sticks." → "… Count on from 300 by tens: 310, 320, 330, 340. 4 tens."
    - `buildO`: "Look here. 342 has 2 cubes." → "… Count on from 340: 341, 342. 2 ones."
  - Update the code comment at `MovingPictures.tsx:180` and the build report's step list to match.

**U12E1-03 · Minor · "It takes 10 sticks to make the hundred." (idiom, and "the hundred" before it exists)**
- **Where:** `units/HundredsTensOnes.tsx:43` `LOOK.tenTensPush`. Check Q4 step 3 "10 tens made the hundred. How many tens are left?" (14 tens), 2nd miss; jumps to Explore → Unit 1 → Watch → "10 tens make 100" step 3 "Push them together."
- **Heard:** "Look here. It takes 10 sticks to make the hundred. Push them together."
- **Problem:** "It takes … to …" is an empty-subject idiom (english-learners.md "What hurts"). "The hundred" points at a big square the picture hasn't made yet (it comes in at the next step). "Goes into" is on the lab's avoid list, so don't use that either.
- **Rewrite:** "Look here. All 10 sticks move to make 1 hundred." (9 words). Heard: "Look here. All 10 sticks move to make 1 hundred. Push them together."

### Unit 1 and Unit 2

**U12E1-02 · Minor · Two work lines repeat their caption word for word**
- **Where:**
  - `diagrams/MovingPictures.tsx:302` (`tenTensFrames` step 4). Explore → Unit 1 → Watch → "10 tens make 100", step 4. The Check Q4 step 2 Look here (`LOOK.tenTensMake`, "Look here. 10 sticks become 1 big square.") lands on it.
  - `:443` (`hundredsFrames` step 4). Explore → Unit 2 → Watch → "By hundreds to 1000", step 4.
- **Spoken:** "10 tens make 1 hundred. 10 tens equals 1 hundred equals 100." With its Look here, the student hears the same idea three times in a row. "10 hundreds make 1000. 10 hundreds equals 1000." is an exact repeat.
- **Breaks:** step round 1 decision 3 (a work line that only repeats the caption is `Quiet`); grade-2.md Limits.
- **Rewrite:**
  - `:302`: caption "10 tens make 1 hundred. 1 hundred is 100." with the work line `"10 tens = 1 hundred = 100"` wrapped in `Quiet` (still shown). Spoken: "10 tens make 1 hundred. 1 hundred is 100."
  - `:443`: keep the caption "10 hundreds make 1000." and wrap the work line "10 hundreds = 1000" in `Quiet`.

### Unit 2: Counting and Skip-Counting

**U12E1-04 · Minor · "10 tens make a hundred." and "10 tens make a new hundred." for the same step; the Sam/Mia show line doesn't match its picture**
- **Where:** `diagrams/MovingPictures.tsx:341` (`crossOneFrames` step 4: "10 tens make a hundred."). Also `units/CountingAndSkipCounting.tsx:70` (Q1 nudge) and `:72` (Q1 show line), both "10 tens make a hundred.". Compare `crossTensFrames` `:395` "10 tens make a new hundred.", the Sam/Mia show lines `:105` / `:118`, the Check `why` lines, Practice Show me (`:397`, `:495`), and the Key Idea (`:543`), all "a new hundred". App: Explore → Unit 2 → Watch → "299 to 300" step 4 beside "By 10s to 310" step 4 (screenshot `u2-pair-end-1280.png`: the two lists sit side by side with different words). Check Q2 Sam / Mia, 3rd miss: the picture stops on "10 tens make a hundred." while the voice says "10 tens make a new hundred."
- **Problem:** two wordings for one idea on the same screen. `vocabulary.md` lists *a new hundred* as the taught phrase. The Sam/Mia show line and its picture now disagree.
- **Breaks:** english-learners.md "The same sentence pattern every time"; checklist §3 "Text vs. picture".
- **Rewrite:** "10 tens make a new hundred." at `MovingPictures.tsx:341`, and in the Q1 nudge `:70` ("399 and 1 more. 10 ones make a ten. 10 tens make a new hundred.") and show line `:72` ("Watch: 399 and 1 more. 10 ones make a ten. 10 tens make a new hundred. 400!"; no sentence over 6 words). Practice "Show me" (`CrossOnePlayer`) uses the same frames, so it follows. (Unit 1's "10 tens make 1 hundred." can stay: there no hundred is being added to a count.)

**U12E1-05 · Minor · Q3 show line starts at 470 and skips "1 more ten"; the picture starts at 490**
- **Where:** `units/CountingAndSkipCounting.tsx:159` (show line) with the picture at `:156` (`from={crossTensAt(7) - 1}`: "490." → "1 more ten. Now there are 10 tens." → "10 tens make a new hundred." → "500."). Check Q3 "Count by 10s: 470, 480, 490, ☐", 3rd miss; screenshot `u12-screenshots/u2-show-q3-400.png`.
- **Spoken:** "Watch: 470, 480, 490. 10 tens make a new hundred. 500."
- **Problem:** the voice says 470 and 480 while the picture is already on 490, and it says nothing over the "1 more ten" step. Same kind as SE2-03 (show line vs picture). The 1st-miss nudge (`:157`) already uses the right words.
- **Breaks:** checklist §3 "Text vs. picture"; step round 2 proposal "Show line vs. picture".
- **Rewrite:** "Watch: 490 and 1 more ten. 10 tens make a new hundred. 500." (sentences of 6, 6 and 1 words).

**U12E1-06 · Minor · "In 299 and 1 more, the 10 ones made a ten." (odd phrase; lands on the next step)**
- **Where:** `units/CountingAndSkipCounting.tsx:36` `LOOK.crossOne`. Used by Check Q1 step 1 ("Count by 1s: 397, 398, 399, ☐"), Q2 Sam and Mia ("Is he/she right?") and their "What comes after 199 / 299?" steps (2nd miss each). Jumps to Explore → Unit 2 → Watch → "299 to 300" step 4. How often: the most-used Unit 2 Look here (4 Check steps).
- **Heard:** "Look here. In 299 and 1 more, the 10 ones made a ten. 10 tens make a hundred."
- **Problem:** "In 299 and 1 more" reads like a number name, not an example. The example's label is "299 to 300". The line then describes step 3 (listed just above) in the past tense, and the step read next is in the present tense. A listener hears "made a ten … make a hundred" with no link between the two.
- **Breaks:** english-learners.md "Name the example a pointer is about"; grade-2.md (one idea per sentence).
- **Rewrite:** "Look here. 299 has 9 tens. 1 more makes 10 tens." (2 short sentences, 10 words). Heard with the step (after U12E1-04): "Look here. 299 has 9 tens. 1 more makes 10 tens. 10 tens make a new hundred." This uses the same pattern as the by-10s Look here ("In 290, 9 sticks and 1 more make 10 sticks.").

**U12E1-08 · Polish · "1 more ten" is not color-matched to the violet stick**
- **Where:** `diagrams/MovingPictures.tsx:393` (`crossTensFrames`, "1 more ten. Now there are 10 tens."). Explore → Unit 2 → Watch → "By 10s to 310" step 3; Check Q3 show-it; Practice Show me for crossing by 10s. Screenshot `u2-pair-end-1280.png`: "1 more ten" is plain black, "10 tens" blue.
- **Problem:** the 10th stick comes in violet (the piece that moves), but its words are not colored. `pv`'s pattern doesn't match "1 more ten" (it matches "1 ten", not "1 more ten").
- **Breaks:** memory rule "Color match" (part text matches picture colors in Explore/CFU/Practice).
- **Rewrite:** `<><QC>1 more ten.</QC> {pv("Now there are 10 tens.")}</>`. Same words, colors only.

**U12E1-09 · Polish · "In the count by 10s, 300 and 10 more." (a noun "count" and no verb)**
- **Where:** `units/CountingAndSkipCounting.tsx:39` `LOOK.tensAfter`. Check Q3 step 2 "Count by 10s: 470, 480, 490, 500, ☐", 2nd miss; jumps to "By 10s to 310" step 6 "310.".
- **Heard:** "Look here. In the count by 10s, 300 and 10 more. 310."
- **Rewrite:** "Look here. Count by 10s from 300." Heard: "Look here. Count by tens from 300. 310." Uses the prompt's own words, and the step gives the next number.

**U12E1-10 · Polish · "1 more" said twice in a row**
- **Where:** `units/CountingAndSkipCounting.tsx:42` `LOOK.oneMore` (Check Q1 step 2 "What comes after 400?", 2nd miss; lands on "299 to 300" step 2).
- **Heard:** "Look here. In 299, 1 more cube comes in. 1 more. 299 plus 1."
- **Rewrite:** "Look here. See the new cube in 299." Heard: "Look here. See the new cube in 299. 1 more. 299 plus 1."

### Lab files

**U12E1-07 · Minor · `vocabulary.md` is out of date for Units 1–2**
- **Where:** `_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md`, Unit 1 row "big square = 1 hundred" (still says the first flat drops in with "A big square is 10 tens. 100.", which the build removed), row "hundred / hundreds" (cites `HundredsTensOnes.tsx:71`; the Check Q1 prompt is now `:90`), and Unit 2.
- **Rewrite (after U12E1-01 and U12E1-04 are fixed):**
  - "big square = 1 hundred": "Explore Build 342 / 304, step 2: 'Count by 100s: 100, 200, 300.' + '3 hundreds', a running total under each big square (`buildFrames`, 2026-12-04 step player); Now you try key 'A big square is 1 hundred. …'; Key Idea."
  - New Unit 1 row: "Count on from 300 by 10s / Count on from 340 | Build 342 and 304 steps 3–4; each place's count starts at the known number (2026-12-04) | Explore | 'Count on from N' as in MG2; not 'count on the tens'."
  - Unit 2 row "a new hundred": add "'1 more ten. Now there are 10 tens.' (the 10th stick comes in violet), then '10 tens make a new hundred.' in both pair examples (U12E1-04)".
  - Unit 2 row "1000 / 10 hundreds make 1000": "Start at 600. Count by 100s: 700, 800, 900. 1000! 10 hundreds make 1000." (4 steps since 2026-12-04).

## 4. Builder's open questions, English view

| # | Question | English view |
|---|---|---|
| 2 | Start the hundreds step with "A big square is 100."? | **Not needed** if U12E1-01 is fixed: the Look here "342 has 3 big squares." + work line "3 hundreds" + the key above Now you try make the link. If Mr. Lee wants it, use the key's own words "A big square is 1 hundred.", not "… is 100.", so "hundred" stays a place word and 100 stays its worth. |
| 4 | Sam/Mia show lines lost "200," / "300," | **Agree.** "Not 1100." still answers "Is he right?" without saying the next step's answer. Fix the "new" mismatch with the picture (U12E1-04). |
| 5 | Build 342 has 7 steps | Fine for the English: every step is one short sentence, and the two "worth" steps are separate Look-here targets. |
| 6 | By 10s keeps one step per stick | Fine: "280." / "290." are one-word steps, and the three crossing steps each say one thing. |

## 5. What's working well
- Every caption, work line, Look-here line and show line is 12 words or fewer (script: 0% over; median 5–7 words). No passive, no *if*, no relative clauses.
- Counts now start at the known number and end on the answer ("Count on … from 340: 341, 342." / "Start at 600." then "700, 800, 900"). This follows the "start at the known" rule.
- Each place's count and its work line ("3 hundreds", "4 tens", "2 ones") use the place colors, matching the chart and blocks.
- Singular and plural come out right for both Build numbers ("0 tens", "4 ones"); the Practice generators are unchanged.
- The Look-here lines no longer repeat the step they land on (the old "10 tens make a new hundred." twice is gone). The worth lines lost their "It is worth 40." tails, so the student hears "the 4 is in the tens place" and then "The 4 is worth 40." once.
- The first hop now says what a hop does ("47 and 5 more is 52.") and matches the Check show line pattern ("33 and 5 more. 38.").

## 6. Out of my lane
- Check Unit 1 Q4 step 1 "What number do 10 tens make?" is the Explore tab's own example. Its Look here lands on the count that ends "… 90, 100", so the 2nd miss says the answer.
- Check Unit 2 Q2 Mia's "What comes after 299?" uses the same numbers as the Watch "299 to 300". The Look here shows the exact answer.
- Unit 2 Practice "Show me" still plays the old one-caption pictures (builder question 3), so Practice shows one caption at a time while the Watch and Check list every step.

## 7. Guideline gaps (proposed, not edited)
- **math-language-traps.md, new row "count the X" vs "count by X"** (from MG5 Place Value Units 1–2, 2026-12-04; grades 1–3): "'Count the big squares' / 'Count the hundreds' means count the pieces: 1, 2, 3. A count by value says 'Count by 100s: 100, 200, 300.' Don't use 'Count the hundreds:' before a list of 100s in a unit that asks 'How many hundreds?'."
- **checklist.md §3, "Caption and work line"** (step round 1 proposal) add: "If the work line says the caption again word for word ('10 hundreds make 1000.' / '10 hundreds = 1000'), make the work line `Quiet`." (MG5 Units 1–2; all grades with step players.)

## 8. What I could not check
- The real iPad voice and the live app (login-gated): read order taken from code and screenshots, not heard. In particular, whether the blocks in "Count by 100s: 100, 200, 300." land in time with the spoken numbers (builder question 1).
- Whether "Count on from 300 by tens: 310, …" sounds natural at Slow speed (the lead-in timing `countAt(…, 2100)` was set for the old words; the new lead-in is about the same length).
- No real students.

## Counts
Blocker 0 · Major 1 (U12E1-01) · Minor 6 (U12E1-02, -03, -04, -05, -06, -07) · Polish 3 (U12E1-08, -09, -10). Nothing marked "Ask user"; builder question 2 is answered in §4 for Mr. Lee to confirm.
