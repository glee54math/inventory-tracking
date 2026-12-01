# MG1 Place Value to 120: Explore animations, English check, round 1 (2026-12-01)

**Reviewer:** math-lab-english-checker
**Grade assessed:** 1st (audience: K/1st first-timers + behind 2nd graders, iPad, audio-first). The next-younger file, **grade-K.md**, was used for text a student might read alone (the captions).
**Scope:** only the new Explore animation text from `anim-round-0-build.md`: tab lines (spoken), step captions (shown, not spoken), tab and group labels, Play/Stop, number sentences, and the changed "Look here" lines in Unit 4. The rest of the lab was not re-reviewed.
**Files read:** `diagrams/MovingPictures.tsx`, the four unit files (diff only), `shared/anim/ExploreCarousel.tsx`, `shared/tts/mathSpeech.ts`, `units/words.ts`, `vocabulary.md`, and MG2's caption style (`MG2/.../diagrams/BaseTenBlocks.tsx` step `say` lines, `AnimKit.tsx`).

## 1. Verdict

**The new text is ready, with small fixes.** There are no Blocker or Major findings. Every line is short (10 words or fewer), uses words this lab or an earlier one already teaches, and keeps singular and plural right ("1 ten", "1 stick"). Unit 4's row words match the CFU hints exactly. The biggest problem is a small one: Unit 3's second tab line starts with a question ("Same tens?") that the caption and Practice say as a statement.

## 2. Scorecard (new animation text only)

| Unit | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| 1 Counting to 120 (Watch) | Strong (0% over) | Strong | Strong | n/a | OK (E1-02) | Strong |
| 2 Tens and Ones (Build a number) | Strong (0% over) | Strong | Strong | n/a | Strong | Strong |
| 3 Comparing (Compare) | Strong (0% over) | OK (E1-01) | OK (E1-04) | n/a | OK (E1-01) | Strong |
| 4 Ten More, Ten Less (Watch) | Strong (0% over) | Strong | Strong | n/a | Strong | Strong |
| All units: captions not spoken | n/a | n/a | n/a | n/a | OK (E1-03) | OK |

The scripted pass (`node scripts/english-check.cjs --grade 1 … --all`) flagged nothing in the new lines. Its only `MovingPictures.tsx` hit was the CSS keyframes string, which is not student text.

## 3. Findings

### Unit 3: Comparing Numbers

**E1-01 · Minor · A question in the middle of a spoken line, and different from the caption and Practice**
- **Where:** `units/ComparingTwoDigitNumbers.tsx:143`, Explore → Compare → tab "42 and 45" (the read-aloud tab line).
- **Text:** "Same tens? Match the ones. 45 has more ones. 42 < 45." (spoken: "Same tens? Match the ones. 45 has more ones. 42 is less than 45.")
- **Problem:**
  - The voice says "Same tens?" with a question sound, and then nobody answers it. A K/1 listener may think they are being asked something.
  - The caption for the same step says "Same tens. Look at the ones." (`diagrams/MovingPictures.tsx:257`), and the Practice hint says "The tens are the same. Look at the ones." (`ComparingTwoDigitNumbers.tsx:385`). That makes three ways to say one idea.
- **Breaks:** traps §2/§8 (a "?" mid-line); english-learners.md → Synonyms (one idea, one wording).
- **Rewrite:** "Same tens. Look at the ones. 45 has more ones. 42 < 45."

### Unit 1: Counting to 120

**E1-02 · Minor · "past 100: 101" can run together when spoken**
- **Where:** `units/CountingTo120.tsx:244`, Explore → Watch → tab "Past 100".
- **Text:** "Keep counting past 100: 101, 102." Spoken: "Keep counting past one hundred one hundred one, one hundred two." Many voices make only a short pause at a colon.
- **Problem:** a listener can hear "past one hundred one". The line also leaves out the move this picture shows, from 100 to the next row (the caption says "101. Next row.").
- **Breaks:** traps §2 (spoken numbers running together); grade-1.md → "Watch for" (say it the way the picture shows it).
- **Rewrite:** "After 100, go to the next row. 101, 102." This matches the "Next row" tab: "After 30, go to the next row."

### All units

**E1-03 · Minor · Needs the user's decision: the step captions are shown but never spoken**
- **Where:** `diagrams/MovingPictures.tsx:63–69` (`Caption`, `aria-hidden`), used by all five players. The build report explains why (`anim-round-0-build.md`, "Decisions and notes"). MG2 works the same way (`AnimKit.tsx:330`).
- **Problem:** a non-reader hears only the tab line. Some captions carry the key words, and the tab line doesn't say them:
  - "63 is bigger."
  - "The open side faces the bigger number." This is also the CFU's wrong-answer reason, at `:61`.
  - "No cubes. 0 ones."
  - "3 tens are left: 10, 20, 30."

  No answer depends on these lines, so this is not a Blocker. But grade-K.md says that for these students the voice carries the teaching.
- **Breaks:** grade-K.md → "What they can read" (assume no reading alone); grade-1.md (keep the voice primary).
- **Options:**
  - (a) Keep as is (MG2 parity). Make sure every tab line holds its example's key sentence. Only Unit 3's 36/63 tab is missing it. It could become "Match the tens. 63 has more tens. The open side faces 63. 36 < 63." (four short sentences, each 6 words or fewer).
  - (b) Speak each caption as it appears when auto-read is on. That would need a shared change in `shared/anim` and MG2 too.

**E1-04 · Polish · "Match the tens." narrates what the picture is already doing, as an order**
- **Where:** `diagrams/MovingPictures.tsx:251` and `:259` (captions "Match the tens." / "Match the ones.", once for each pair); tab lines `ComparingTwoDigitNumbers.tsx:142–143`.
- **Problem:**
  - The picture is doing the matching (green bands), but the caption tells the child to do it. The checklist's K–1 rule: "Don't tell the child to do what the picture has already done; say 'Look at…'".
  - *Match* is new in this lab. A child can also hear "match" as "make them the same".
- **Breaks:** checklist §3 "Loaded questions" (K–1 clause); checklist §3 "Untaught words".
- **Rewrite:**
  - Captions: "The tens line up." / "The ones line up."
  - Or keep "Match the tens." only in the tab line, as the strategy, and add *match* to the vocabulary list (see E1-05).

**E1-05 · Polish · Vocabulary list rows**
- **Where:** `_planning/Grade-1/PlaceValueTo120Lab/vocabulary.md`.
- **Problems:**
  - Row 60 lists "The open side faces the bigger number." as new. Row 51 already has it.
  - Row 27's "Start at 27." is not a new word ("Start at" is the Stepper's label).
  - *match* (pair one to one, green band) is the one new word. No row lists it as taught by a picture.
- **Fix:**
  - Add the row "match (the tens / the ones): pair one stick with one stick; the green band shows it | Explore Compare carousel `MovingPictures.tsx:251,259` | Explore".
  - Drop the repeated sign sentence from row 60.

**E1-06 · Polish · Look-here labels with a comma**
- **Where:** `units/TenMoreTenLess.tsx:27–29`. The labels read "Explore: Watch, 10 more", "Explore: Watch, 10 less" and "Explore: Watch, take away tens".
- **Problem:** if the label is shown or spoken, "Watch, 10 more" sounds like a list. MG2's labels name the idea ("Explore: fill the ten", "Explore: count back").
- **Rewrite:** "Explore: watch 10 more", "Explore: watch 10 less", "Explore: watch take away tens". These are optional. The `say` lines are fine and match the CFU hints word for word ("10 less: go up one row." ↔ "For 10 less, go up one row.").

## 4. What's working well

- **Every line is within the grade-1 limits.** The longest spoken line is 7 words per sentence, and each line is one idea.
- **Unit 4 matches the CFU exactly.** These lines agree word for word with the CFU hint "For 10 less, go up one row.", the show line "Go up one row. The ones stay the same.", and the Explore line under the chart:
  - "10 more: go down one row."
  - "10 less: go up one row."
  - "The ones stay the same."
- **Unit 2 bridges words and symbols.** The caption "24 is 2 tens and 4 ones." appears with the written "24 = 2 tens + 4 ones", then "24 = 20 + 4". Words become symbols one step at a time.
- **Singular and plural are handled.** `tensW` / `onesW` give "14 is 1 ten and 4 ones" and "Take away 1 stick." I checked every value used: 24, 14, 70, 46 → 56 / 36, and 5 tens − 2 tens.
- **The voice says the symbols as the lab already does.** "<" is "is less than" and "−" is "minus" (also in the K lists), so "36 < 63" is spoken "36 is less than 63".
- **The style matches MG2's captions.** Like MG2's, they are short and say what is happening right now ("63 has more tens. 63 is bigger." ↔ MG2 "36 needs 4 more to make 40.").
- **The "bigger" rule holds.** The captions say *bigger*, and *greater* is only spoken as the sign's name, as the vocabulary list rule says.
- **No giveaways.** The examples use different numbers from the CFU (27→33, 96→102, 24/14/70, 36/63, 42/45, 46, 50 − 20). The Look-here key lines don't state any CFU answer.

## 5. Out of my lane

- Compare tab "36 and 63": the green bands pair 3 sticks with 3 of 6. The curriculum checker may want to confirm that "63 has more tens" glows the right 3 sticks on an iPad.
- The `<` sign turning from "pointing up" (`MovingPictures.tsx:47–48`) might show a "^"-like shape for a moment. Check on screen that it doesn't look like a different sign.

## 6. Guideline gaps

- **checklist.md §3, new row "Animation captions"** (proposed, from MG1 Explore animations 2026-12-01; K–2):
  > "If a moving picture's step captions are not spoken, its spoken tab line must hold the example's key sentence (the rule or the result). A caption must not be the only place a K–1 student meets a rule they need later."
- **grade-1.md → Watch for** (proposed; K–3):
  > "Spoken number lists after a number ('past 100: 101, 102') can run together. Put the list in its own sentence."

## 7. What I could not check

- **The real iPad voice.** I didn't hear how long it pauses at ":" in E1-02, or whether "Let's" is spoken. The captions are not spoken, so "Let's" doesn't matter today.
- **Whether a tab line is auto-read when the carousel moves to the next tab on its own.** If it isn't, a non-reader hears only the first tab's line. This makes E1-03 more important. It needs a browser check with auto-read on.
- **The Play / Stop labels** ("▶️ Play" / "⏹️ Stop", `shared/anim/player.tsx`). The voice drops the emoji, so they are read as "Play" / "Stop". That's fine, and it isn't new to this lab.
