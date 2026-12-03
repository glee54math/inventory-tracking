# MG5 Place Value to 1000 — Round 1 English check (2026-12-03)

- **Lab:** MG5 Place Value to 1000 (`MG5/MG5_PlaceValueTo1000Lab.tsx` + `MG5/PlaceValueTo1000Lab/`)
- **Round:** 1 (full review, first round)
- **Grade assessed:** 2 (`grade-2.md`); read-alone text held to the **grade-1** limits (`grade-1.md`), because the audience includes students who are behind, and English learners.
- **Read-aloud:** yes. Every word is spoken, so I checked the voice path in code (`shared/tts/mathSpeech.ts`, `shared/tts/reading.ts`, `KCheck.tsx`, `StepProblem.tsx`).
- **Earlier labs' words:** `LAB_NEEDS` = MG1 Place Value to 120 + MG2 Add/Subtract Within 20. I checked both vocabulary lists. This lab has no `vocabulary.md` yet (see E1-26).
- **Script:** `node scripts/english-check.cjs --grade 2 … --all`: 279 strings, 0% over the 12-word limit, 3 flags (2 harmless, 1 a CSS string). The real problems below come from the voice, untaught words and generated grammar, which the script can't see.
- Paths below are relative to `src/pages/math-levels/MG5/PlaceValueTo1000Lab/` unless they say otherwise.

## 1. Verdict

**Not ready. 8 Major findings, 0 Blockers.** The sentences are short and plain (no sentence over the limit, one question at a time, the same piece names every time). The problems are in three places:
- **What the voice says.** Number words split by colors get a pause in the middle ("two hundred forty, two"). The digit plurals "5s", "1s", "100s" and "9s" aren't handled. A few items are answered by ear because the voice reads the number or the sign aloud.
- **Two words no earlier lab taught:** *worth* and *digit*.
- **Generated grammar:** "1 hundreds, 0 tens and 1 ones" in the Unit 1 Test.

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | OK | Strong |
| Unit 1 Hundreds, Tens, Ones | Strong (0%) | Weak (E1-05, E1-06, E1-07) | Weak (*worth*, *digit*) | n/a | OK | Strong |
| Unit 2 Counting | Strong (0%) | OK | OK | Strong ("Sam counts…" claims, fine for 2nd) | Weak (E1-01) | Strong |
| Unit 3 Three ways | Strong (0%) | OK | OK (*digit*) | n/a | Weak (E1-02, E1-08) | Strong |
| Unit 4 Comparing | Strong (0%) | OK | OK (*greater* not linked to MG1's *bigger*) | Strong | Weak (E1-02, E1-09, E1-01 "two 9s") | OK (Check Q2 is 3 sentences) |
| Module Test | Strong (0%) | Weak (gets E1-06) | OK | n/a | Weak (gets E1-08) | Strong |

## 3. All findings

Severity counts: **Blocker 0 · Major 8 · Minor 13 · Polish 5** (26 findings). IDs are numbered in the order written, so they are not grouped strictly by unit.

---

### Shell / all units

**E1-01 · Major · Voice: "1s", "2s", "5s", "100s", "9s" are read as a digit plus "s"**
- **Where (plain text, not through `BySkip`):**
  - Unit 2 goal "Count to 1000 by 1s. Skip-count by 5s, 10s and 100s." (`units/CountingAndSkipCounting.tsx:452`, spoken on the unit page and the home path card).
  - Explore tab labels "By 5s from 47" (`:230`) and "By 100s to 1000" (`:223`). Read All reads these, because the carousel's control row is `data-readaloud-part`.
  - "Count by" picker "1s / 2s / 5s / 100s" (`:246–250`).
  - Unit 3 Check reason "Cubes are ones. Count them by 1s." (`units/ReadingWritingNumbers.tsx:71`).
  - Unit 2 Test "Sam counts by 1s: 398, 399, 3100. Is Sam right?" (`units/CountingAndSkipCountingTest.tsx`, `checkCountQuestion`).
  - Unit 4 "299 has two 9s." / "498 has two 9s. It is still less." (`units/ComparingNumbers.tsx:139, :169, :172, :302, :303, :639`).
- **Why it's a problem:** `mathSpeech.ts` turns only "10s"–"90s" into words (`DECADES`, `:72`). "5s" goes to the device voice as-is. The builder saw it read as "5 s" (round-0 report), and that is why `BySkip` exists. Where `BySkip` is used, it is right ("Count by fives").
- **Breaks:** traps §8 (symbols and text the voice must say; "30s" → "thirties").
- **Rewrite:** one shared fix covers every place. Add `"1s": "ones", "2s": "twos", "5s": "fives", "100s": "hundreds"` and the digit plurals `"0s"…"9s"` ("nines" etc.) to `DECADES` in `shared/tts/mathSpeech.ts`. The round-0 report already lists this as "to move to shared later". If you'd rather not touch shared code this round, use `<BySkip>` in the 4 Unit 2 places. In Unit 4, write "299 has two nines." The 9s are visible in the number itself.

**E1-02 · Major · Voice: number words in color are read with a pause at the hyphen ("two hundred forty, two")**
- **Where:** `WordsColored` (`diagrams/MovingPictures.tsx:329–356`) puts "forty", "-" and "two" in separate spans. `reading.ts` tokenizes each text node on its own. A lone "-" with no number before it becomes a pause (`mathSpeech.ts:180–183`), so the reader hears "two hundred forty, two". It is spoken wherever `WordsColored` sits inside a `ReadAloud`:
  - Unit 3 Explore "Words: two hundred seventy-nine" (`units/ReadingWritingNumbers.tsx:365`).
  - Unit 3 Key Idea (`:529`).
  - Unit 3 Check Q4 picture "five hundred forty-two" (`:233`). Its wrong-answer keys already expect 5042 and 50042, the mistake this pause invites.
  - Unit 3 Check Q3 and Q4 praise.
  - Unit 3 Practice Show me, explain and wrap-up (`:438–444`, `:500`).
  - Unit 4 Check Q4 picture and praise (`units/ComparingNumbers.tsx:233, :239`).
  - Unit 4 Practice is not affected: its `formProblem` uses plain strings.
- **Why it matters:** this unit teaches number names. A pause between "forty" and "two" sounds like two numbers (240, 2).
- **Breaks:** traps §8; checklist §3 Voice.
- **Rewrite:** in `WordsColored`, wrap the result in `<span data-tts-say={numberWords(n)}>…</span>`, the same way `Digits` already uses `data-tts-say`. The colors stay and the voice reads "forty-two" in one piece. (The `ThreeWaysPlayer` captions already pass a plain `speak` string, so they are fine.)

**E1-03 · Minor · Voice: word-only choices in the Check are not read with the question**
- **Where:**
  - Unit 3 Check Q3 choices "seven hundred six / seven hundred sixty" (`units/ReadingWritingNumbers.tsx:160–163`, twin `:181–184`).
  - Unit 4 Check Q4 step "greater than / less than" (`units/ComparingNumbers.tsx:266–269`).
  - Unit 2 and Unit 4 "Yes / No" choices (sight words, low risk).
- **Why:** `KCheck` reads only the question (`QuestionHead`, `FollowStep` prompt). The buttons have no `alsoRead`. Practice and Tests do read their choices (`StepProblem.tsx:624`).
- **Breaks:** checklist §3 Voice ("Word-only answer buttons must be spoken", all grades, from MK3).
- **Rewrite:** give `PickCheck` and `FollowStep` option groups to the question's `ReadAloud` as `alsoRead` (shared `KCheck.tsx`). **Do this together with E1-08**, or Unit 3 Q3 becomes a sound-matching item.

---

### Unit 1 — Hundreds, Tens, and Ones

**E1-04 · Major · Untaught word: "worth"**
- **Where it's needed to answer:**
  - Check Q2 "In 735, what is the 3 worth?" and "What is the 7 worth?" (`units/HundredsTensOnes.tsx:123, :151`).
  - Practice `digitWorth` bucket "In 342, what is the 4 worth?" (`:472`, title `:476`).
  - Unit 1 Test "In 735, what is the 3 worth?" (`tensWorthQuestion`, `hundredsWorthQuestion`) and Module Test (`hundredsWorthQuestion`).
- **Where it's taught:** only in the Key Idea text ("In 342, the 4 is worth 40.", `:610`). No Unit 1 Explore picture or caption says *worth*. Build 342 says "3 hundreds, 4 tens, 2 ones. 342.", and Now you try says "215 = 200 + 10 + 5". The Check's "Look here" for Q2 points at Build 342, which never says the word. Neither MG1 nor MG2 lists *worth*. Unit 3's "Write what each part is worth" comes later.
- **Breaks:** checklist §3 "Untaught words"; grade-1.md "General rule"; README idea 5 (a math word is taught with a picture, not assumed).
- **Rewrite:** teach it where the Check points:
  - Add a last caption to the Build player: "The 4 is worth 40." (with 40 in blue). In `buildFrames` this is a frame after `:133`, for the tens digit when t > 0.
  - Under the Now-you-try "215 = 200 + 10 + 5" line (`:342–344`), add one colored line: "The 2 is worth 200. The 1 is worth 10. The 5 is worth 5."

**E1-05 · Major · Phrasal verb "went into" in a prompt**
- **Where:**
  - Check Q4 step 3 "10 tens went into the hundred. How many tens are left?" (`units/HundredsTensOnes.tsx:224`).
  - Practice regroup prompt "20 tens went into the hundreds. How many tens are left?" (`:568`).
  - Show me "17 tens. 10 went into hundreds. 7 tens are left." (`:570`).
  - Diagnose "10 of the tens went into hundreds. Count the rest." (`:574`).
- **Why:** *go into* is named in english-learners.md as a phrasal verb to avoid (its meaning isn't in the words, and later it means *divide*). The same Check already says it plainly elsewhere: "10 of the tens made the hundred." (`:229`) and "10 made the hundred." (`:230`).
- **Breaks:** english-learners.md → "What hurts" (phrasal verbs, *go into*); synonyms (two ways to say one thing in one unit).
- **Rewrite:**
  - `:224`: "10 tens made the hundred. How many tens are left?"
  - `:568`: `${H*10} tens made ${H === 1 ? "the hundred" : "the hundreds"}. How many tens are left?`
  - `:570`: `${T} tens. ${H*10} made ${H === 1 ? "the hundred" : "the hundreds"}. ${tensW(L)} ${L === 1 ? "is" : "are"} left.` (This also fixes "went into hundreds" when there is just 1 hundred.)
  - `:574`: `${H*10} of the tens made ${H === 1 ? "the hundred" : "the hundreds"}. Count the rest.`

**E1-06 · Major · Generated grammar: "1 hundreds", "1 tens", "1 ones" in the Unit 1 Test and Module Test**
- **Where** (`units/HundredsTensOnesTest.tsx`; each digit comes from `nz()` = 1–9, so a 1 is common):
  - **Prompt:** `partsZeroTensQuestion` "1 hundreds, 0 tens and 1 ones. What number is it?"
  - **Explains:**
    - `blocksNumberQuestion`: "1 hundreds, 1 tens and 1 ones is 111."
    - `blocksZeroTensQuestion`: "1 hundreds, 0 tens and 3 ones is 103."
    - `tensInQuestion` and `onesZeroQuestion`: "… is 1 hundreds, 1 tens …"
    - `tensWorthQuestion`: "1 tens are 10."
    - `hundredsWorthQuestion`: "1 hundreds are 100."
  - Three of these are in the Module Test.
- **Breaks:** checklist §3 "Generated plurals" (grammar wins; never "1 ones").
- **Rewrite:** move the plain-string helpers `hundredsW / tensW / onesW` (`diagrams/pvColors.tsx:127–129`) into `logic.ts`, which Tests may import (they carry no color), and use them in every Test string. For example: `${hundredsW(h)}, ${tensW(0)} and ${onesW(o)}. What number is it?` → "1 hundred, 0 tens and 1 one. What number is it?". For "N tens are X", use `${tensW(t)} ${t === 1 ? "is" : "are"} ${t*10}.`

**E1-07 · Minor · Generated grammar: "1 ten are 10" / "1 hundred are 100" in Practice Show me**
- **Where:** `digitWorthProblem` Show me, both steps (`units/HundredsTensOnes.tsx:501, :516`). The digits are 1–9, so about a third of these problems have a 1.
- **Breaks:** checklist §3 "Generated plurals".
- **Rewrite:** `${tensW(t)} ${t === 1 ? "is" : "are"} ${t * 10}.` and the same for hundreds.

**E1-08** is under Unit 3 (it covers both units).

**E1-09** is under Unit 4.

**E1-10 · Minor · False statement when no tens are left: "20 tens make 2 hundreds and some more."**
- **Where:** regroup step 1 explain (`units/HundredsTensOnes.tsx:561`). T = 20 (L = 0) is in range (11–29).
- **Breaks:** checklist §3 "Text vs. picture" (the sentence must be true at every value).
- **Rewrite:** `L === 0 ? "10 tens make 1 hundred. 20 tens make 2 hundreds." : …(as now)`.

**E1-11 · Minor · Echo questions (the question word in the middle)**
- **Where:**
  - Check Q4 prompt "10 tens make how many?" (`units/HundredsTensOnes.tsx:202`).
  - Unit 1 Test / Module "17 tens is what number?" (`HundredsTensOnesTest.tsx`, `tensToNumberQuestion`).
  - Unit 3 nudges "5 hundreds is how much?" (`units/ReadingWritingNumbers.tsx:110`) and "4 tens is how much?" (`:253`).
- **Breaks:** english-learners.md → echo questions.
- **Rewrite:**
  - "What number do 10 tens make?"
  - "What number is 17 tens?"
  - "What are 5 hundreds worth?"
  - "What are 4 tens worth?"

---

### Unit 2 — Counting and Skip-Counting to 1000

(Voice: E1-01.)

**E1-12 · Minor · A 3-sentence wrong-answer reason with a hidden relative clause**
- **Where:**
  - Check Q4: 35 → "35 is a number we say by 5s from 0. This count starts at 23. Add 5 to 33." (`units/CountingAndSkipCounting.tsx:169`).
  - Step 2: 40 → "40 is a number we say by 5s from 0. Add 5 to 38." (`:180`).
- **Breaks:** grade-2.md Limits (feedback: 1 short sentence); Grammar "not yet" (relative clauses: "a number [that] we say"); also E1-01 ("5s").
- **Rewrite:** "This count starts at 23, not 0. Add 5 to 33." and "This count starts at 23, not 0. Add 5 to 38."

**E1-13 · Minor · "Yes! He is not right." (praise that says yes and no at once)**
- **Where:**
  - Unit 2 Check Q2 "Yes! He is not right. After 199 comes 200." (`:90`) and twin "Yes! She is not right." (`:103`).
  - Unit 4 Check Q2 "Yes! Mia is not right. 299 is less than 301." (`units/ComparingNumbers.tsx:173`).
- **Why:** the student tapped **No**. "Yes!" followed by "not right" makes a 2nd grader re-check what they tapped.
- **Breaks:** grade-2.md Limits (feedback); english-learners.md (plain praise).
- **Rewrite:** "Good! Sam made a mistake. After 199 comes 200." / "Good! Mia made a mistake. 299 is less than 301."

**E1-14 · Minor · The verb changes in the Practice "Is the count right?" wrap-up**
- **Where:** story "Sam counts by 1s: 198, 199, 1100." → wrap-up "Sam should say 198, 199, 200. He wrote 1100." (`units/CountingAndSkipCounting.tsx:439`). The same problem uses three verbs (*counts / say / wrote*).
- **Breaks:** english-learners.md (one word per idea; the same pattern every time).
- **Rewrite:** `${name} should count ${seq.join(", ")}. Not ${shown[2]}.`

**E1-15 · Minor · An Explore line that is true in only some modes**
- **Where:** Now you try note "You passed a new hundred. 10 tens make a new hundred." (`:292`). It shows for **every** "Count by" choice. With **100s** (594, 694, 794 …) no tens are bundled, so "10 tens make a new hundred" doesn't describe what happened.
- **Related:** Practice hint "Count on 100 from 900. You pass a new hundred." (`:336`) is said on every by-100s step (each one passes a hundred), including the step to 1000.
- **Breaks:** checklist §3 "Mode-dependent lines".
- **Rewrite:**
  - Explore: `skip === 100 ? "You passed a new hundred." : "You passed a new hundred. 10 tens make a new hundred."`
  - Practice: drop the second sentence when `step === 100`. At 1000 say "Count on 100 from 900. 10 hundreds make 1000."

**E1-16 · Polish · The goal leaves out 2s; "skip-count" is never said in Explore**
- **Where:** goal (`:452`) lists 1s, 5s, 10s and 100s. Practice and Now you try count by 2s too. *Skip-count* appears only in the title, goal and Practice label. Every prompt says "Count by …", so no answer depends on it.
- **Rewrite:** "Count to 1000 by 1s. Count by 2s, 5s, 10s and 100s." (with E1-01's voice fix).

**E1-17 · Polish · "&" is silent**
- **Where:** Practice type label "Counting & Skip-Counting" (`:468`). The voice drops "&" (`mathSpeech.ts:188`) and reads "Counting Skip-Counting".
- **Rewrite:** "Counting and Skip-Counting".

---

### Unit 3 — Reading and Writing Numbers Three Ways

(Voice: E1-02, E1-03.)

**E1-08 · Major · Needs the user's decision · "Which words say 706?" is answered by ear**
- **Where:**
  - Unit 3 Check Q3 and twin (`units/ReadingWritingNumbers.tsx:155, :176`).
  - Practice `wordsChoice` (`:432`), used in 4 of 5 buckets (numToWord, numToExpanded, expandedToNum, zeroPlace).
  - Unit 3 Test `numToWordQuestion`, `zeroPlaceholderWordQuestion`, `teenWordQuestion`.
  - Module Test (2 of these).
- **Why:** `Digits` reads its number aloud (`data-tts-say="706"`), so the voice asks "Which words say seven hundred six?". In Practice and Tests the choices are read too, so the student only has to pick the one that sounds like the question. The zero mistake this item exists to catch ("four hundred zero three") never gets tested.
  - The same thing is milder in Unit 1 "In 735, what is the 3 worth?" (heard as "…thirty-five"). I'd leave that one.
- **Breaks:** checklist §3 "Giveaways" (the answer stated by the prompt, here by its voice).
- **Options:**
  - **(a, recommended)** Have the voice say the digits one at a time in these prompts only: `data-tts-say="7, 0, 6"` ("Which words say 7, 0, 6?"). The student still has to turn digits into a number name. Text on screen doesn't change.
  - (b) Say "this number" in place of the number (`data-tts-say="this number"`). The student must read the numeral. This is harder for behind readers, but it is the 2.NBT.3 skill.
  - (c) Keep it as is and accept the giveaway.
- Whichever you choose, apply it to all 7 places. E1-03 (reading choices aloud in the Check) should follow this decision.

**E1-18 · Minor · Practice hint contradicts itself when a place is 0**
- **Where:** `partsSentence` hint for 403 is "Write each part: the hundreds, then the tens, then the ones. No tens. Nothing to add for the tens." (`units/ReadingWritingNumbers.tsx:406–409`).
- **Breaks:** checklist §3 "Switches" (the hint must fit this number).
- **Rewrite:** when there are no tens: "Write the hundreds part, then the ones part. No tens, so no tens part." When there are no ones: "Write the hundreds part, then the tens part. No ones, so no ones part." Otherwise keep the current hint.

**E1-19 · Polish · "The 0 holds the tens place." is an idiom**
- **Where:** Check Q2 praise (`:143`). Unit 1 says the same idea plainly: "The 0 shows there are no tens." (`units/HundredsTensOnes.tsx:192`).
- **Breaks:** english-learners.md (same pattern every time).
- **Rewrite:** "Yes! 0 tens. The 0 shows there are no tens."

---

### Unit 4 — Comparing Three-Digit Numbers

(Voice: E1-01 "two 9s", E1-02, E1-03.)

**E1-09 · Major · The voice reads the sign aloud in the "Read it" items**
- **Where:**
  - Unit 4 Test `readSignQuestion`: the prompt is `${a} ${symbol} ${b}. Read it: ${a} is ___ ${b}.` (`units/ComparingNumbersTest.tsx`). The voice reads it as "**512 is greater than 498.** Read it: 512 is blank 498."
  - Unit 4 Check Q4 step 3: the picture is a `ReadAloud` of "421 > 412" (`units/ComparingNumbers.tsx:270`). Its speaker icon or Read All says "421 is greater than 412" before the student picks "greater than / less than".
- **Breaks:** checklist §3 "Giveaways"; traps §8 (signs are spoken as their full phrase).
- **Rewrite:** keep the sign on screen but make it silent: `<span data-tts-say="this sign">&gt;</span>`. The Test prompt then reads "512, this sign, 498. Read it: 512 is blank 498." (The Test step prompt needs to be JSX for this; the Unit 2 Test's `countText` already passes JSX.) In the Check picture, put the same span in place of `<QC>&gt;</QC>`.

**E1-20 · Minor · Bare signs inside a sentence: the goal**
- **Where:** Unit 4 goal "Compare two numbers with >, = and <." (`units/ComparingNumbers.tsx:633`), spoken on the unit page as "Compare two numbers with is greater than, equals and is less than."
- **Breaks:** traps §8 ("No bare signs inside a sentence", user-approved).
- **Rewrite:** "Compare two numbers. Tap the sign that shows which is greater." Or, simpler: "Which number is greater? Show it with a sign."
- **Related, Polish:** the Practice sign Show me says it twice: "612 is greater than 389: 612 > 389." is heard as "…is greater than 389: 612 is greater than 389." (`:477`). Use just "612 is greater than 389."

**E1-21 · Minor · *Greater* takes over from MG1's *bigger* with no link**
- **Where:** the MG1 vocabulary list makes *bigger* the one word for the larger number. There, *greater* appears only inside the spoken sign name ("the open side faces the **bigger** number"). This lab uses *greater* everywhere ("The open side faces the greater number", "Which number is greater?" in the Unit 4 Test). It also mixes in "The ones are bigger in 456" (`:218`) and "smaller" (`diagrams/MovingPictures.tsx:495`, approved wording).
- **Breaks:** README idea 5 / english-learners.md (one word per idea; add a new word with a link).
- **Rewrite:**
  - Add one bridge line, where *greater* first appears: the Signs player's first caption (`diagrams/MovingPictures.tsx:493`) and the Unit 4 Key Idea. "512 is greater than 498. Greater means bigger."
  - `:218`: "456 has more ones, but look at the tens first."

**E1-22 · Minor · "big digits" next to "big squares"**
- **Where:**
  - Check Q1 reason "389 has big digits, but only 3 hundreds. Count the big squares." (`:80`) and twin (`:93`).
  - Q2 reason "9 is a tens or ones digit. Count the big squares." (`:146`).
- **Why:** *big* means two things in one sentence (a large digit and the hundreds block). The sentence also leans on *digit* (E1-23).
- **Rewrite:**
  - "389 has an 8 and a 9, but only 3 hundreds. Count the big squares."
  - "The 9s are tens and ones. Count the big squares." (Spoken "nines" with E1-01.)

**E1-23 · Major · Untaught word: "digit"**
- **Where:**
  - Unit 1 Key Idea "A digit's place tells what it is worth." (`units/HundredsTensOnes.tsx:610`).
  - Practice title "What is the digit worth?" (`:476`).
  - Unit 4 title "Comparing Three-Digit Numbers" (`units/ComparingNumbers.tsx:632`).
  - Unit 4 reasons (`:80, :93, :146`) and "Write 1 digit for each place." (`units/ReadingWritingNumbers.tsx:86, :235, :477`; `units/ComparingNumbers.tsx:235`).
  - Unit 3 goal "Write a number with digits, in words and in parts." (`:524`).
  - **Unit 3 Test hint** "What is the tens digit worth?" (`units/ReadingWritingNumbersTest.tsx:42`).
- **Why:** grade-2.md lists *digit* as known, but this lab's prerequisite MG1 **avoids it on purpose** (MG1 vocabulary list, "Words this lab avoids": *digit, two-digit*). No Explore here teaches it with a picture. 2.NBT.1 itself says "the three digits", so this is the lab where it should be taught.
- **Breaks:** checklist §3 "Untaught words".
- **Rewrite:**
  - Teach it once in Unit 1 Explore, on the place chart under Now you try (`:337`): "215 has 3 digits: 2, 1 and 5. Each digit has a place." Then the later uses are fine.
  - If you'd rather not add the word, replace each use: "Write one number in each place." / "What is the 4 worth?" / title "Comparing Numbers to 1000".
  - The Test hint becomes "What are the tens worth?" either way.

**E1-24 · Minor · Relative clause in the Explore instruction**
- **Where:** "Now you try. Make two numbers. Tap the sign that goes between them." (`units/ComparingNumbers.tsx:353`).
- **Breaks:** grade-2.md Grammar "not yet" (relative clauses). Grade-1 limits apply to read-alone text.
- **Rewrite:** "Now you try. Make two numbers. Then tap a sign to put between them."

**E1-25 · Polish · *is* / *are* change from line to line**
- **Where:**
  - "6 hundreds **is** more than 3 hundreds" (`:82`).
  - "5 tens **is** less than 6 tens" (`:217`).
  - "5 hundreds **are** 500" (`units/ReadingWritingNumbers.tsx:112`).
  - "5 hundreds **is** how much?" (`:110`).
  - "14 tens **are** more than 100" (`units/HundredsTensOnes.tsx:240`).
- **Why:** English learners copy the pattern they hear, and this one keeps changing.
- **Rewrite:** use **are** whenever the subject is "N hundreds/tens/ones" (with *is* for 1). For example: "6 hundreds are more than 3 hundreds." (E1-11's rewrites already follow this.)

---

### Vocabulary list

**E1-26 · Polish · No `vocabulary.md` for this lab yet**
- **Where:** `_planning/Grade-2/PlaceValueTo1000Lab/` has only `plan.md`. The labs that come after this one (MG5 Extending Add/Subtract, MG6) list it in `LAB_NEEDS` and will need it.
- **Rewrite:** the builder writes it after round-1 fixes. Words this lab teaches: *big square / stick / cube*, *hundred(s)*, *a new hundred*, *10 tens make 1 hundred*, *worth* (E1-04), *digit* (E1-23), *in parts* (in place of *expanded form*), *No tens / Nothing to add*, *count by 2s / 5s / 100s*, *hop*, *greater than / less than* + "the open side faces the greater number, the point faces the smaller number", *compare*. Words it avoids: *expanded form*, *regroup / bundle*, *rod / flat / unit*, *alligator*.

---

## 4. What's working well

- **Short, plain sentences everywhere.** 0% over the 12-word limit, the median longest sentence is 5 words, and every Check asks one short question at a time.
- **One name per piece, said the same way every time:** big square / stick / cube, "A big square is 1 hundred. A stick is 1 ten. A cube is 1 one."
- **Zero places in plain words:** "No tens. Write 0.", "No tens. Nothing to add.", and 403 is never "400 + 0 + 3".
- **Help that names the real mistake:** "That is not how we write it. 10 tens make a new hundred."; "Count by 10s, not by 1s."; "The tens come before the ones."
- **Voice details already handled:** `Digits` and `BySkip` use `data-tts-say`, there are no `->` arrows, ☐ is said "blank", there is no "decade" or "the 30s", and sign buttons speak "is greater than / is less than".
- **Simple name pool:** Sam, Mia, Ben, Ana and Leo are easy to decode, and the pronouns match.
- **Claims a 2nd grader can follow:** "Sam counts…" / "Mia says…" with a Yes/No and then a typed step. No true/false logic, no word-order traps.
- **Sign wording** (Mr. Lee's decision 4) is short and consistent across Explore, Check, Practice and Test.

## 5. Out of my lane (for the curriculum checker)

- The `KCheck` typing box takes at most 3 digits (`KCheck.tsx:388`), so the reasons written for 3100, 4100, 1608, 5042, 50042 and 40021 can never show. The "1100" mistake can't be typed in the Unit 2 Check.
- In Unit 3 Check Q3, the follow-up steps "Write 'seven hundred sixty' as a number" and "'eight hundred fifty'" show the matching blocks (7 big squares, 6 sticks) while the student types. The picture gives the answer.
- The Unit 2 Check Q2 twin's follow-up step has no `look`. The first question's follow-up has one.
- Unit 4 Test sign questions all use the hint "Look at the hundreds first.", including when the hundreds and tens are the same.

## 6. Guideline gaps (proposed text; not edited)

- **`math-language-traps.md` §8, new bullet:** "**Colored parts of one word.** A number word split into colored spans ('forty' / '-' / 'two') is read with a pause at the hyphen, because each text node is read on its own. Give the wrapper `data-tts-say` with the whole word. (from MG5 Place Value, 2026-12-03; all grades)"
- **`math-language-traps.md` §8, next to "30s" → "thirties":** "Digit plurals (1s, 2s, 5s, 9s, 100s) are not handled by `mathSpeech.ts` (only 10s–90s are). Use `BySkip` or write the word ('two nines'). (from MG5 Place Value, 2026-12-03; all grades)"
- **`checklist.md` §3 Giveaways, add:** "**In read-aloud labs, check what the prompt sounds like.** A numeral is spoken as its number name, so 'Which words say 706?' is answered by ear. A sign in the prompt is spoken as its words, so 'a > b. Read it: a is ___ b' says the answer. (from MG5 Place Value, 2026-12-03; K–5 read-aloud labs)"
- **`grade-2.md` Math words → Known:** add "(but MG1 avoids *digit* on purpose: teach it with a picture before using it, from MG5 Place Value 2026-12-03)". The file lists *digit* as known from earlier grades, and in this app it isn't.

## 7. What I could not check

- **Real iOS/Safari speech:** I didn't hear "5s", "9s", "1100" or "2100", or how long the hyphen pause is (E1-01, E1-02). These come from reading `mathSpeech.ts` and `reading.ts`, not from hearing them. The builder's report says "5 s" was heard.
- **Generators:** I didn't run them in a harness. I traced each template by hand at its smallest and largest values (digits 1 and 9, regroup T = 11/20/29, skip100 from 100 to 600, hundreds 1–8 in "Is the count right?"). E1-06, E1-07 and E1-10 come straight from the code.
- **Screens:** no screenshots. I didn't check the number pad, sizes, or whether `aria-label`s on pictures are reached by any reader.
- Real students.
