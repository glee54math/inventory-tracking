# MG1 Place Value to 120: Explore animations, English check, round 2 (2026-12-01)

**Reviewer:** math-lab-english-checker (re-review)
**Grade assessed:** 1st (audience: K/1st first-timers + behind 2nd graders, iPad, audio-first). **grade-K.md** was used for text a student might read alone.
**Scope:** every new or changed line from `anim-round-1-fixes.md`:
- the new tabs (34 + 20, 45 and 42, 53 and 53);
- every step caption, **now spoken** (Mr. Lee's decision), checked as speech;
- the "Watch first" note, the new and changed Look here labels and lines, and the try-it buttons;
- a speech-only spot check of the MG2 Units 1–7 captions, which are now spoken for the first time.

**How I checked the speech:** I bundled `shared/tts/mathSpeech.ts` (the same `speakableText` path that `sayText` → `buildChunks` uses) in a scratch script. I printed every MG1 caption sequence as the players produce it (`MovingPictures.tsx` step logic, real values) and what the voice says for each. I also read `shared/anim/voice.tsx`, `watchFirst.tsx`, `ExploreCarousel.tsx`, `timing.ts`, `CfuPointers.tsx` and the MG2 diagram captions. The script pass (`english-check.cjs --grade 1 … --all`) found nothing in the new text. Its only hits were CSS strings and old lines.

## 0. Status of round 1's English fixes

| ID | Status | Notes |
|---|---|---|
| E1-01 "Same tens?" tab line | **Fixed** | The tab is now "45 and 42": "Same tens. Look at the ones. 45 has more ones. 45 > 42." It matches the caption. (The new Look here line has "Same tens?" again: see E2-14, Polish.) |
| E1-02 "past 100: 101" | **Fixed** | "After 100, go to the next row. 101, 102." It is spoken in two sentences, so nothing runs together. |
| E1-03 captions not spoken | **Fixed** (option b, shared) | `StepSay` speaks each caption. Every MG1 caption reads correctly through the voice. The new problems are listed separately (E2-07, E2-10, E2-16). |
| E1-04 "Match the tens." | **Fixed, but caused a new problem** | Captions now say "Look at the tens." / "Look at the ones.", but the voice now says "Look at the ones." twice in a row (E2-07). |
| E1-05 vocabulary rows | **Fixed** | Rows 27, 44, 60 and 74 are updated. The repeated sign sentence is gone, and "match" is gone. Row 60 still lists "Tens come first." (see E2-08). |
| E1-06 Look here labels | **Fixed** | "Explore: 10 more, down one row" and the others. In MG1 (early mode) these labels show only as the button's title / aria-label (`CfuPointers.tsx:121–122`). The student hears the `say` line, which was already right. |

Old findings: **6 checked: 5 Fixed, 0 Not fixed, 1 Fixed but caused a new problem.**

## 1. Verdict

**MG1's new animation text reads and sounds right, with small fixes. One Major finding is in MG2, not MG1.**
- **MG1:** every caption is short, singular and plural are right, and the voice reads the signs correctly: "36 is less than 63", "45 is greater than 42", "46 minus 10 equals 36", "101. Next row." All MG1 findings are Minor or Polish. Most of them are about what the voice says in what order: a repeated line, one phrase with two meanings, a question that doesn't fit the equal pair, and a caption lost under a Look here line.
- **MG2 (Major):** MG2's count-on and count-back captions show a growing list ("8 … 9, 10, 11"). Now that captions are spoken, the voice re-reads the whole list at every hop. The student hears the count start over again and again, and the hops slow down while it talks (E2-16).

## 2. Scorecard (new or changed text only)

| Part | Length | Grammar | Vocabulary | Word problems | Voice (spoken captions) | Screen load |
|---|---|---|---|---|---|---|
| U1 Counting to 120 (Watch) | Strong (0% over) | Strong | Strong | n/a | Strong | Strong |
| U2 Tens and Ones (Build a number) | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| U3 Comparing (Compare) | Strong (0%) | OK (E2-09) | OK (E2-08) | n/a | OK (E2-07, E2-13) | OK (E2-15) |
| U4 Ten More, Ten Less (Watch, 4 tabs) | Strong (0%) | Strong | Strong | n/a | Strong (E2-12 Polish) | Strong |
| Shared: Watch first, Look here plays | Strong | Strong | Strong | n/a | OK (E2-10, E2-11) | OK |
| MG2 Units 1–7 captions (speech only) | not re-checked | not re-checked | not re-checked | n/a | **Weak (E2-16)** | Weak while counting |

## 3. Findings

### MG2 (speech spot check)

**E2-16 · Major · Count-on / count-back captions re-read the whole growing list at every hop**
- **Where:** every MG2 caption built as `{start} … {list(nums(start, j))}` or `Count …: {list(nums(0, j))}`, one step per hop:
  - `CountAnimations.tsx:364–368` (Unit 1 count on / back, `CountOnPlayer`);
  - `JoinAnimations.tsx:310–317` (join count), `:556–562` (count back), `:596–604` ("10 … 11, 12"), `:716–718` (missing part), `:754`, `:763`, `:770` (TakeAway), `:857–860`, `:892`, `:920` (compare extras);
  - `EqualSides.tsx:106–109` (`countSay`), `:136` ("Count them: 1, 2, 3");
  - `KeepBreakFrames.tsx:449` ("10 … 9, 8");
  - `StoryAnimations.tsx:177, 181, 185, 189, 193, 197`.
- **Text:** count on from 8 by 5. The screen shows each line once; the voice reads each one in full:
  - "8 + 5"
  - "Start at 8."
  - "8 … 9" → "8 9"
  - "8 … 9, 10" → "8 9, 10"
  - "8 … 9, 10, 11" → "8 9, 10, 11"
  - "8 9, 10, 11, 12"
  - "8 9, 10, 11, 12, 13"
  - "5 hops. 8 + 5 = 13."

  The Equal Sides box goes "Count them: 1." / "Count them: 1, 2." / "Count them: 1, 2, 3." … The "…" is silent, so "8 9" also runs together.
- **Problem:**
  - The voice starts the count over at every hop. For K/1 listeners this models re-counting from the start, which is the habit counting on is meant to replace.
  - The student hears 20 numbers for 5 hops.
  - `useSteps` / `useRun` wait for each caption to finish (`shared/anim/timing.ts:27–36`, up to 8 s extra per step), so the hops slow down as the list grows, on every carousel play and on the first pass of each loop.
  - MG1's players don't have this problem: they say only the new number ("21", "22"; "28.", "29.").
- **Breaks:** grade-K.md → "Assume no independent reading" (the voice carries the teaching, so it must model the strategy); checklist §5 screen load (how much the student must hear before acting); traps §8 (what the voice must say).
- **Rewrite (rule):** a step that adds one item to a list speaks only the new item; the full list stays on screen.
  - "8 … 9, 10, 11" → spoken "11."
  - "Count them: 1, 2, 3" → spoken "3." (say "Count them." once, on the first box: "Count them. 1.")
  - "10 … 9, 8" → spoken "8."

  This needs a spoken-text override on `StepSay` (e.g. a `speak` prop, used instead of `textContent`). The captions on screen don't change. Mr. Lee's decision said "keep their captions as they are"; this keeps them on screen and only changes what is spoken.

### Unit 3: Comparing Numbers

**E2-07 · Minor · "Look at the ones." spoken twice in a row (from the E1-04 fix)**
- **Where:** `diagrams/MovingPictures.tsx:330` and `:332`, tabs "45 and 42" and "53 and 53".
- **Text (spoken):** "Same tens. Look at the ones." then, as the first cubes pair off, "Look at the ones." The voice skips only an exact repeat of the same caption, and these two differ.
- **Breaks:** checklist §5 (screen load: say each thing once); grade-1.md → "Feedback: a few words".
- **Rewrite:** caption at `:330`: "Same tens." The pairing steps keep "Look at the ones." The tab line keeps "Same tens. Look at the ones." The listener then hears "Same tens." → "Look at the ones." → "45 has more ones. 45 is bigger."

**E2-08 · Minor · "Tens come first." means two different things in this lab**
- **Where:** `diagrams/MovingPictures.tsx:328`, the new step in "36 and 63" (C1-05): "36 has more ones. Tens come first." Also `units/TensAndOnes.tsx:163`, the Unit 2 CFU reason for typing 34 instead of 43: "Tens come first. 4 tens is 40."
- **Problem:**
  - In Unit 2 the phrase means "the tens digit is written first". In Unit 3 it means "look at the tens before the ones". One phrase, two ideas, in one lab.
  - Spoken right after "63 is bigger", "36 has more ones" with no "but" can also sound like 36 is winning something.
- **Breaks:** traps §1 (a word or phrase used in two senses in one lab); english-learners.md → one idea, one wording.
- **Rewrite:** "36 has more ones. But 63 has more tens." (5 + 5 words; "but" is grade-1 grammar). Update `vocabulary.md` row 60 to match.

**E2-09 · Minor · "Which is bigger?" over two equal numbers**
- **Where:** `diagrams/MovingPictures.tsx:318`, tab "53 and 53" (the Look here spot for CFU check 4).
- **Text:** "53 and 53. Which is bigger?" The answer the picture gives is "They are the same."
- **Breaks:** checklist §3 "Loaded questions": don't ask a question whose wording rules out the true answer. Here it is "neither".
- **Rewrite:** for `a === b`: "53 and 53. Is one bigger?" Keep "Which is bigger?" for the other two pairs.

**E2-13 · Polish · "Use =." is spoken "Use equals."**
- **Where:** `diagrams/MovingPictures.tsx:337`.
- **Problem:** a bare sign inside a sentence (traps §8). "Use equals" is understandable but odd to hear.
- **Rewrite:** "Same number. Use the = sign." (spoken "Use the equals sign."). Or drop the sentence: the next caption already says "53 is equal to 53."

**E2-14 · Polish · The new Look here line asks "Same tens?" again**
- **Where:** `units/ComparingTwoDigitNumbers.tsx:33` (`LOOK.ones`, CFU check 2, 71/74): "Look here. Same tens? Look at the ones."
- **Problem:** it sends the student to the "45 and 42" tab, whose line now says "Same tens. Look at the ones." It does match the lab's older rule line (`:190`, "More tens? Bigger number. Same tens? Look at the ones."), so this is a style choice, not an error.
- **Rewrite (optional):** "Look here. Same tens. Look at the ones."

**E2-15 · Polish · Two rows of buttons with the same words**
- **Where:** `units/ComparingTwoDigitNumbers.tsx:145–150` (tabs "36 and 63", "45 and 42", "53 and 53") and `:166–176` (try-it buttons "42 and 45", "36 and 63", "53 and 53"). The fixer noted this too.
- **Problem:** "Read all" and the eye meet "36 and 63" twice, for two different actions (play, or set the steppers). "42 and 45" vs "45 and 42" adds a near-repeat.
- **Rewrite:** give the try-it buttons their own pairs (as C1-16 did for Unit 2's "Show 15 / Show 80"), e.g. "27 and 72", "58 and 54", "40 and 40". Or label them "Try 36 and 63".

### Unit 4: Ten More, Ten Less

**E2-12 · Polish · "3 tens are left: 10, 20, 30."**
- **Where:** `diagrams/MovingPictures.tsx:264`, tab "Take away tens".
- **Text (spoken):** "3 tens are left: 10, 20, 30." The voice makes only a short pause at the colon (same issue as E1-02).
- **Rewrite:** "3 tens are left. 10, 20, 30."

Everything else new in Unit 4 sounds right: "Add 2 tens. Go down two rows." → "44. 1 more stick." → "54. 1 more stick." → "54. The ones stay the same." → "34 plus 20 equals 54." This matches the tab line, "Add 2 tens: go down two rows." The try-it now starts at 23, so it reads "23 + 20 = 43".

### Shared: Look here plays and "Watch first"

**E2-10 · Minor · After a Look here tap, the example's first caption is likely lost under the Look here line**
- **Where:** `shared/anim/voice.tsx:105–107` (a caption is skipped, not queued, when other reading is playing, and the same text is not tried again); `ExploreCarousel.tsx` `useLookHereRequest` → `playOnceAfterScroll` (`player.tsx:17`, 700 ms) + `useSteps` lead (`timing.ts:59`, 900 ms). `afterVoice` waits only for captions, not for the Look here line.
- **Problem:** at the default "slow" speed (rate 0.7), the Look here line takes about 3–4 s. Examples: "Look here. Count the sticks by tens. Then count on the cubes." or "Look here. Same tens? Look at the ones." The example starts after about 1.6 s. So on the one play a CFU sends the student to, the opening caption is likely never spoken. That caption names the numbers: "Let's build 24.", "36 and 63. Which is bigger?", "46 is 4 tens and 6 ones.", "Start at 27." The picture keeps moving under the voice. I worked this out from the code; it needs a device check.
- **Breaks:** grade-K.md → the voice carries every word a student needs; checklist §3 Voice.
- **Fix (either):** start a Look here play when the Look here line ends; or let a skipped caption wait for the other reading to finish (only on step 0 / the before step) instead of being dropped.

**E2-11 · Minor · The "Watch first" note is never spoken unless its speaker is tapped**
- **Where:** `shared/anim/watchFirst.tsx:104–106`: "👀 Watch first. Then show what you know." It is a `ReadAloud` with no `autoPlay`. The greyed Check under it is `inert` with `pointerEvents: none`.
- **Problem:** the words are fine: 2 + 5 words, spoken "Watch first. Then show what you know." In U1 and U4 they tie to the tabs' name "Watch". But a non-reader who scrolls down and taps the grey questions gets no sound and no response. Only the small speaker icon talks.
- **Breaks:** grade-K.md → "Assume no independent reading"; grade-1.md → keep the voice primary.
- **Rewrite / fix:** make a tap anywhere on the greyed Check say the note (without stopping a caption that is playing). Optional wording: "Watch the picture first. Then show what you know." (*picture* is the lab's word; "first" alone doesn't say what to watch in U2 and U3, whose tabs are "Build a number" and "Compare").

## 4. What's working well

- **Every MG1 caption sounds right through the voice.** I printed all 12 sequences:
  - "36 is less than 63", "45 is greater than 42", "53 is equal to 53";
  - "46 minus 10 equals 36", "5 tens minus 2 tens equals 3 tens";
  - "101. Next row.", "No cubes. 0 ones." (zero ones).

  No arrows, ranges, possessives or mid-line "?" are spoken in the captions.
- **Repeats are quiet.** "Look at the tens." is said once while 3–5 pairs light up, because `StepSay` skips an identical caption. Unit 4's "Go down one row" sticks the same way.
- **Counting is modeled right in MG1.** The voice says only the new number each step ("10", "20", "21" … and "28.", "29."). This is the pattern E2-16 asks MG2 to copy.
- **The new 34 + 20 tab** uses the lab's row words ("Go down two rows.") and singular "1 more stick." Its sentence matches the "10 more" tab's.
- **Tab lines hold the key sentence** (E1-03 option a done too). For example, "Look at the tens. 63 has more tens. 36 < 63."
- **The carousel goes quiet after one full pass**, so the voice doesn't talk in a loop (screen load).
- **The new Look here lines** are short and point at the picture: "Look here. Each stick is 10. 5 tens is 50."; "Look here. Watch 70. Count the cubes." None states a CFU answer.

## 5. Out of my lane

- Some MG2 Explore screens have more than one looping picture (fixer's note: "the first to speak wins"). Their captions can be heard mixed together. Worth a look by the curriculum checker on the screen with the most loops.
- "Watch first" doesn't wait in MG2 Units 1–6 (they have no autoplay carousel). The fixer already noted this.

## 6. Guideline gaps (proposed; wait for Mr. Lee)

- **checklist.md §3, Voice row, add** (from MG1/MG2 Explore animations 2026-12-01; K–5):
  > "Spoken step captions: say only what is new in each step. A list that grows step by step ('8 … 9, 10, 11') stays on screen, but the voice says only the newest number. Two captions in a row must not say the same words."
- **checklist.md §3, Loaded questions, add** (from MG1 Unit 3 animations 2026-12-01; K–2):
  > "A caption that asks the picture's question ('Which is bigger?') must allow every answer the example shows. For an equal pair ask 'Is one bigger?'"
- **The round-1 proposal for an "Animation captions" row** (captions not spoken → the tab line holds the key sentence) is now out of date, because captions are spoken. Drop it. Replace it with: "Step captions are spoken (Mr. Lee 2026-12-01). Check them as speech: signs, colons before lists, repeats."

## 7. What I could not check

- **The real iPad voice.** I checked the text the voice is given, not the sound. I couldn't check how long it pauses at ":", whether it says "101" as "one hundred one" or "one hundred and one" (both are fine), or how long "Let's" takes.
- **E2-10 timing on a device:** whether the Look here line really covers the first caption at "slow" speed.
- **iOS autoplay speech:** iOS only speaks after a tap. If the carousel starts talking on its own when a unit opens, before any tap in that session, the first captions may be silent on iPad.
- **MG2 caption grammar and length.** I checked speech problems only, as asked. I did not re-check every MG2 generated value.
