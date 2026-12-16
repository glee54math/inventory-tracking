# MG8 Factors, Multiples & Patterns: English review, round 1

- **Lab:** MG8 Factors, Multiples & Patterns (`FactorsMultiplesAndPatternsLab`), rebuilt 2026-12-13
- **Round:** 1 (first full review). **Date:** 2026-12-13
- **Grade assessed:** 4 (`grade-4.md`). Text a student reads alone was also held to `grade-3.md`. Read-aloud is on, so spoken text counts too.
- **Kept on purpose (Mr. Lee's decisions, not flagged):** "left over" and R (2B); the words factor, factor pair and product are taught and asked (4B); the list wording from 6A ("9 is already a partner of 8. You've reached the other half.").
- **Not reviewed:** `units/*Old.tsx`, `units/cfu.tsx` and `diagrams/FactorRainbow.tsx` (not listed).
- **Script:** `node scripts/english-check.cjs --grade 4 …` found 520 strings and flagged 36, mostly "left over". No sentence was over 18 words with "N" in place of numbers. With real numbers, Maya's lists go over (E1-23).
- **Voice:** I ran `speakableText()` on samples of every symbol the lab uses (scratch script).

## 1. Verdict

**Not ready.** Sentences are short and the grammar is mostly grade 4. Three things block it:
1. **Two questions with more than one true answer.** "Every even number has which factor?" (1 is also true). "Which odd number is that?" (any bigger odd number also fits the words).
2. **The voice says nothing for ✓, ✗ and 🛑.** The list's main direction is heard as "Tap, or." and the hint "Count the ✓ lines" is heard as "Count the lines."
3. **Answers given away early.** In Unit 1 and in Maya's Practice, the Yes / No explain line stays on screen and names the next blank's answer.

Also: "term" is never taught. Unit 3's stop rule says "the square" in a lab whose arrays are made of squares. And "partner" means two different things.

**Counts:** 2 Blocker · 9 Major · 15 Minor · 6 Polish (32 findings). Findings are numbered in the order I found them, so the numbers jump around below, where they are grouped by unit.

## 2. Scorecard

| Part | Length (% over 18 words) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | OK | n/a | Strong | Strong |
| Unit 1 Multiples | Strong (0%) | OK | OK | OK | OK | OK |
| Unit 2 Factor Pairs | OK (0%; Maya lists run 19–25 words with real numbers) | OK | Weak ("partner", "square pair") | OK | Weak (✓ ✗ 🛑 silent) | OK (lists up to 22 steps) |
| Unit 3 Prime or Composite | Strong (0%) | OK (neither/nor) | Weak ("the square"; two meanings of prime) | Weak (two Blockers) | Weak | OK |
| Unit 4 Number & Shape Patterns | Strong (0%) | OK | Weak ("term" untaught, "adds") | OK | OK ("…" dropped) | OK |
| Module Test | Strong (0%) | OK | Same as the units | Has E1-01 and E1-02 | Weak (whole-list prompt) | OK |

## 3. All findings

### Whole lab / shared kit (fmKit.tsx, fmScenes.tsx)

**E1-03 · Major · The voice drops ✓, ✗ and 🛑**
- **Where:** every list step's pick prompt, `fmKit.tsx:109` "Tap ✓, ✗ or 🛑.", heard "Tap, or.". Show me lines, `fmKit.tsx:102`: "8 × 9 = 72. Tap ✓." is heard "… Tap.". Count hint, `fmKit.tsx:139`: "Count the ✓ lines." is heard **"Count the lines."**, which gives the wrong count. All-factors hint, `fmKit.tsx:151`: "Write both numbers of each ✓ line." is heard "each line". Test whole list, `FactorPairsTest.tsx:20`: "On each line tap ✓, ✗ or 🛑. On a ✓ line, type the partner." is heard "On each line tap, or. On a line, type the partner.". Unit 2 Check Q3 Show me, `FactorPairs.tsx:170`: heard "3, 6, 7.". It happens on every list line in Units 2–3 and on every Test whole list.
- **Breaks:** checklist §3 "How it sounds"; traps §8; grade-4 "Watch for".
- **Rewrite:** best fixed once in shared code. Add `"✓": "check"`, `"✗": "cross"`, `"🛑": "stop"` to `SYMBOLS` in `shared/tts/mathSpeech.ts`, so the voice says the same words as `PICK_SAY`. If that is not wanted, write the words: "Tap check ✓, cross ✗ or stop 🛑." and "Count the check ✓ lines." Check that no other lab uses these signs as silent decoration first.

**E1-08 · Major · The groups sentence and picture at 0 and 1**
- **Where:** `fmScenes.tsx:220` "`${rest} is ${more} groups of ${k}`", `:223`, `:225`, `:228`; and `Multiples.tsx:355`, the Past-the-times-table "not a multiple" fill-in.
- **Real values:** 85 and 8 gives "5 is 0 groups of 8, and 5 left over." and "85 = 10 groups of 8 + 0 groups of 8 + 5.". 90 and 8 gives "10 is 1 groups of 8, and 2 left over." and "90 = 10 groups + 1 groups + 2". The fill-in "85 = 10 groups of 8 + ☐ groups of 8 + ☐" has 0 as its answer, and the next hint says "Add the groups: 10 + 0."
- **How often:** about 55% of "not a multiple" Past draws have 0 more groups (every 9 draw from 91 to 98, 7 of 17 for 8, 6 of 25 for 7). "1 groups" shows up in about a third of the rest, and on 77/7, 88/8, 99/9 and 33/3 (Ben).
- **Breaks:** checklist "Templates at 0 as well as 1"; "Generated plurals".
- **Rewrite:** with 1, write "1 group of 8". With 0, drop the middle part: "85 = 10 groups of 8 + 5." The fill-in becomes "85 = 10 groups of 8 + ☐". The caption becomes "5 is less than 8. 5 is left over." The hint becomes "10 groups of 8 is 80. What is left over?"

**E1-10 · Major · The Test whole list never says which blanks stay empty, and calls them "boxes"**
- **Where:** `fmKit.tsx:197` (every line has a partner blank with `blankOk`), `fmKit.tsx:205` note "Leave any extra boxes empty.", `FactorPairsTest.tsx:20`. Screenshot `u2-test-wholelist-1180x820.png`: "Try 4. ✓ ✗ 🛑 4 × ☐ = 54". A careful student fills "4 × ☐ = 54" on a ✗ line, or "8 × ☐ = 54" on the stop line.
- **Breaks:** checklist "A blank that may stay empty says so"; grade-4 "☐ is 'the blank', never 'the box'".
- **Rewrite:** prompt: "Find every factor pair of 54. On each line, tap ✓, ✗ or 🛑. On a ✓ line, type the partner. Leave the other blanks empty." Note: "Leave any extra blanks empty."

**E1-11 · Minor · Sentences that end in "…" sound cut off**
- **Where:** `Multiples`/U4 Check Q1 "5 + 3. Odd plus odd is…" and "6 + 3. Even plus odd is…" (`NumberShapePatterns.tsx:93, 115`); `:329` "After the 1st term, the terms are…"; `:381` "Odd + even is…"; `:453, :456` "So the 12th term is…"; `:455` "Adding 5 each time…"; `PrimeComposite.tsx:266` "So 51 is…"; `NumberShapePatternsTest.tsx:40`; `FactorPairs.tsx:179` "Count them: 1, 40, 2, 20, …". The voice says "Odd plus odd is" and stops.
- **Breaks:** checklist (MG8 Multiplicative Comparison) "The voice drops '→' and '…'".
- **Rewrite:** ask a question. "5 + 3. Is odd + odd odd or even?" "After the 1st term, are the terms odd or even?" "So is 51 prime or composite?" "So is the 12th term odd or even?" "When you add 5 each time, what happens?" "Count them: 1, 40, 2, 20, and so on."

**E1-12 · Minor · "and on" is not English; say "and so on"**
- **Where:** `fmScenes.tsx:397` "Try 1, 2, 3, and on, in order."; `FactorPairs.tsx:155, 301` "Try 1, 2, 3, and on, one line at a time." (the story on every list problem, see screenshot `u2-list-tapped`); `PrimeComposite.tsx:302` "Try 3, 7, 9, and on"; `NumberShapePatterns.tsx:216` "4, 8, 12, and on."
- **Breaks:** english-learners.md (fixed phrases); grade-4 "Watch for".
- **Rewrite:** "Try 1, 2, 3 and so on, in order. Write one line for each number."

**E1-13 · Minor · "the number times itself" doesn't say which number, and one Look here line stops mid-sentence**
- **Where:** `FactorPairs.tsx:30` LOOK.stop say "Look here. Stop when the number times itself is past." (it ends on "past"); `:320, :371`; Key Idea `:394` "Stop when the number times itself is past the product."; `PrimeComposite.tsx:277, 302`. "The number" can mean 36 (the number we are finding pairs of).
- **Breaks:** traps §5 (small words carrying meaning); grade-4 Limits (each fact in its own sentence).
- **Rewrite:** "Stop when the number you try, times itself, is past 36." Look here: "Look here. Stop when the number you try, times itself, is past 36." Key Idea: "Try 1, 2, 3 in order. Stop when the number you try, times itself, is past the product."

**E1-19 · Minor · The prime list's even line: the prompt names 🛑, and the line has two names**
- **Where:** `fmKit.tsx:109`. The pick prompt "Tap ✓, ✗ or 🛑." also shows on the "Even and past 2?" line, which has only ✓ and ✗ (`EVEN_SIGNS`). The Watch calls that line "Even?" (`fmScenes.tsx:382`). The board calls it "Even and past 2?" (`fmKit.tsx:98`).
- **Breaks:** checklist "Lead-ins name only what is on screen"; "A taught cue keeps its words".
- **Rewrite:** even line prompt: "Tap ✓ or ✗." Watch label: "Even and past 2?"

**E1-26 · Minor · A wrong-answer line points to a picture that may not be there**
- **Where:** `fmKit.tsx:473` rPair: "Not yet. Look at the picture or the hint." Practice draws often start with no picture.
- **Breaks:** checklist "Lead-ins name only what is on screen".
- **Rewrite:** "Not yet. How many full groups? What is left over?"

### Unit 1: Multiples

**E1-04 · Major · Yes / No explain lines name the next blank's answer**
- **Where:** done steps keep their explain on screen (`StepProblem.tsx:698`). Each of these gives the answer away:
  - `Multiples.tsx:317` "Is it a multiple?". Yes: "Yes! 4 × 7 = 28." sits above "4 × ☐ = 28". No: "Right! 30 ÷ 4 has 2 left over." sits above "30 ÷ 4 = 7 R ☐".
  - `:333` "Close, or right on?": "Yes! 4 × 7 = 28." / "… but 2 are left over."
  - `:348` Past the times table, No: "Right! 5 are left over." sits above "75 = 10 groups of 7 + ☐ groups of 7 + ☐" and the R blank.
  - `FactorPairs.tsx:321` "Did Maya find them all?", No: "Right! Maya missed 4 and 15." sits above "Find the missing pair. ☐ × ☐ = 60".
- **How often:** every draw of these four Practice kinds (about half of all Unit 1 Practice).
- **Breaks:** checklist "Praise and explain giveaways"; "Reasons in a multi-box question name no later answer".
- **Rewrite:** Yes: "Yes! We land on 28." No: "Right! We hop over 30." Past, No: "Right! Something is left over." Maya, No: "Right! One pair is missing."

**E1-21 · Minor · Echo phrasing and "hops" on a chart**
- **Where:** `Multiples.tsx:174` "21 is how much more." (also `:353`, and `PrimeComposite.tsx:196` "9 is how much more."). `Multiples.tsx:96` "Count the hops: 9 is the first one, 90 is which one?" and `:273` "Count the hops from 3." both sit over the number chart, where nothing hops.
- **Breaks:** checklist script "echo questions"; checklist "Text vs. picture".
- **Rewrite:** "21 is the part past 70. How many groups of 7 is 21?" "Count the 9s you landed on. 9 is the 1st one. Which one is 90?" "Count the multiples you landed on."

**E1-22 · Minor · "No dot is left over" with no dots on screen**
- **Where:** `Multiples.tsx:225–227` Check Q4. The picture (`oddEvenMultFrames`) shows colored numbers, not dots.
- **Breaks:** checklist "Text vs. picture".
- **Rewrite:** "6 = 3 pairs. Nothing is left over." / "Watch: 6 is 3 pairs. 6 is even."

**E1-25 · Minor · A Check's Show me names the next step's answer** (also Units 3)
- **Where:** `Multiples.tsx:164` "21 more is 3 groups of 7." (the next blank is 3); `PrimeComposite.tsx:147` "5 × 5 = 25 is past 23." (the next blank is 25; also an equation used as the subject of a sentence); `PrimeComposite.tsx:186` "9 more is 3 groups of 3." (the next blank is 3).
- **Breaks:** checklist "Praise and explain giveaways".
- **Rewrite:** "Watch: 10 groups of 7 is 70. The rest is groups of 7 too. Nothing is left over." "Watch: 23 is odd. 3 is not a factor. Then we stop." "Watch: 10 groups of 3 is 30. The rest is groups of 3 too. Nothing is left over."

**E1-27 · Polish · "even" in the goal of a lab about even numbers**
- **Where:** `Multiples.tsx:401` "Tell if a number is a multiple, even past the times table."
- **Rewrite:** "Tell if a number is a multiple. Do it past the times table too."

**E1-28 · Polish · "right on" is slang**
- **Where:** `Multiples.tsx:338, 416` title "Close, or right on?"
- **Rewrite:** "Close, or a multiple?" (or "Land on it, or close?").

### Unit 2: Factor Pairs

**E1-05 · Major · Maya's Show me says 7 is ✗, then says stop at 7**
- **Where:** `FactorPairs.tsx:170` Check Q3: "Watch: 3 ✗, 6 ✗, 7 ✗. Then 7 × 7 = 49 is past 40. Stop." In the list for 40, 7 is the stop line, not a ✗ line. The voice says "3, 6, 7." The sentence uses an equation as its subject. It also names 49, which is the next blank's answer ("Why stop after 6? 7 × 7 = ☐").
- **Breaks:** checklist "Text vs. picture"; "Equations in sentences"; "Praise and explain giveaways".
- **Rewrite:** "Watch: 3 is not a factor. 6 is not a factor. Then we try 7, and stop. Maya has every pair."

**E1-14 · Major · Needs Mr. Lee's decision · "partner" means two things**
- **Where:** MG5 Even/Odd and MG7 Multiplication Foundations taught "partner" as a dot's partner ("no partner" means odd). Unit 4 keeps that meaning (`NumberShapePatterns.tsx:27, 99, 119`, `fmScenes.tsx:528`). Unit 2 gives it a new meaning, the other factor: `fmKit.tsx:89` "9 is already a partner of 8", `FactorPairsTest.tsx:20` "type the partner", `:35` "What is its partner?". No line teaches the new meaning. A Module Test sitting has both.
- **Breaks:** checklist "A word keeps the meaning a needed lab taught (MG5: pair = 2 counters); give a new meaning a new word". There is a precedent: MG7 Multiplication Foundations E1-05 changed "pair" to "two numbers".
- **Options:** (a) Keep 6A's word, and add one linking line in the 36 Watch: "In 3 × 12 = 36, 12 is the partner of 3. They make a factor pair." Unit 4 keeps "no partner" for dots. (b) Use "the other factor" in Unit 2: "9 is already the other factor of 8. You've reached the other half." / "type the other factor". I lean toward (a) because 6A chose the word.

**E1-07 · Major (Unit 3 too) · "square" for the stop**
- **Where:** `PrimeComposite.tsx:30` Look here "Try odd numbers in order. Stop at the square."; Key Idea `:380` "Stop at the square."; `FactorPairs.tsx:325` hint "A square pair like 6 and 6 gives just 1." In this lab, "square" already means the squares in every array ("18 squares in 3 equal rows"), and the vocabulary list avoids "square number".
- **Breaks:** traps §1 (double meanings); checklist "Untaught words"; "One meaning".
- **Rewrite:** "Stop when the number you try, times itself, is past 51." Hint: "Each pair gives 2 factors. A pair like 6 and 6, a number times itself, gives just 1."

**E1-18 · Minor · "97 has 1 factor pairs."**
- **Where:** `fmKit.tsx:140`. The count step's explain and Show me ("Watch: 97 has 1 factor pairs.") have no singular. The "near 100" kind draws 97 one time in 10. The board line itself is right.
- **Breaks:** checklist "Generated plurals".
- **Rewrite:** use `plural(c, "factor pair", "factor pairs")` in both strings.

**E1-23 · Minor · Maya's list runs past 18 words**
- **Where:** `FactorPairs.tsx:319`, `FactorPairsTest.tsx:48`. Example: "Maya listed the factor pairs of 60: 1 and 60, 2 and 30, 3 and 20, 4 and 15, 5 and 12." is 22 words, and up to 25 with 6 pairs.
- **Breaks:** grade-4 Limits (18 words).
- **Rewrite:** "Maya listed the factor pairs of 60. Here is her list: 1 and 60, 2 and 30, 3 and 20, 4 and 15, 5 and 12. Did she find them all?" Showing her list as lines on the board would be better still.

### Unit 3: Prime or Composite

**E1-01 · Blocker · "Every even number has which factor?" (1 is also right)**
- **Where:** `PrimeCompositeTest.tsx:107`, the follow-up to "Ben says every even number past 2 is composite." It is used in Practice "1 and 2" and on the Unit 3 Test and Module Test (oneTwoQ, one claim in 6). The answer is 2 only. A student who types 1 is right and is marked wrong.
- **Breaks:** checklist "One true filling"; Blocker scale.
- **Rewrite:** "Every even number has a factor besides 1 and itself. Which number is that? ☐" (answer 2). Or accept 2 only after "2 = 1 × 2. 20 = ☐ × 10."

**E1-02 · Blocker · "Which odd number is that?" has many true answers**
- **Where:** `PrimeComposite.tsx:304` (Practice "Is Ben right?") and `PrimeCompositeTest.tsx:129` (Test, no hint): "To check 53, we stop when a number times itself is past 53. Which odd number is that? ☐" (answer 9). 11, 13, 15 and so on also "times itself is past 53". In Practice, only the hint says "first".
- **Breaks:** checklist "One true filling"; Blocker scale.
- **Rewrite:** "To check 53, we try 3, 5, 7 and so on. At which number do we stop? ☐" Or: "We stop at the first odd number that, times itself, is past 53. Which number is it? ☐"

**E1-09 · Major · The definition of prime also fits 1, and there are two definitions**
- **Where:** "A prime has just one factor pair" (`PrimeComposite.tsx:26, 76, 325`; Key Idea `:379`; `fmScenes.tsx:416`). The same lab says 1 = 1 × 1 and "How many factor pairs does 1 have?" has the answer 1 (`PrimeCompositeTest.tsx:105`). By the lab's own words, 1 is prime. A second definition shows at `PrimeCompositeTest.tsx:104`: "A prime has 2 factors, 1 and itself."
- **Breaks:** english-learners.md (one way of saying one idea); grade-4 "Watch for" ("Prime" also means "best", so the definition has to do the work).
- **Rewrite:** use one definition everywhere. "A prime has just one factor pair: 1 and itself. 1 and itself must be different numbers." Or, simpler, "A prime has exactly 2 factors: 1 and itself." Then 7 Watch: "7 has just 2 factors, 1 and 7. 7 is prime." Hint: "A prime has exactly 2 factors. 1 has just 1 factor." Choosing the "factor pair" or "2 factors" wording needs Mr. Lee's nod, because the Watch frames are built on factor pairs.

**E1-15 · Minor · "neither … nor"**
- **Where:** `PrimeCompositeTest.tsx:105, 109` ("Ben says 1 is neither prime nor composite. Is Ben right?"; it is the claim the student must judge); `PrimeComposite.tsx:120` praise.
- **Breaks:** grade-4 Grammar ("neither/nor (5th)", keep rare).
- **Rewrite:** "Ben says 1 is not prime and not composite." (the Watch's own words) / "Yes! 1 is not prime and not composite. It is neither."

**E1-17 · Minor · Sieve wording**
- **Where:** `fmKit.tsx:407` "Cross out the multiples of 2. Some are crossed out from before." This is false on the 2 step (nothing is crossed out yet), and it is passive. `PrimeComposite.tsx:368` "How many numbers from 11 to 30 are left? They are the primes." puts the question first, and "left" can mean the left side. The title "Sieve" (`:369, :393`) is never said in the Watch.
- **Breaks:** checklist "Text vs. picture"; grade-3/4 Grammar (passive); checklist §4 "question last"; "Untaught words … Check titles too".
- **Rewrite:** 2 step: "Cross out the multiples of 2." Later steps: "Cross out the multiples of 3. Some numbers are already crossed out." Count: "The numbers that are not crossed out are the primes. How many are there from 11 to 30?" Watch first frame: "This is a sieve. It keeps the primes." (or retitle "Cross out to find primes").

**E1-20 · Minor · The hint skips 5**
- **Where:** `PrimeComposite.tsx:302` "51 is odd. Try 3, 7, 9, and on, in order." Everywhere else the lab says "try 3, 5, 7".
- **Breaks:** checklist "A taught cue keeps its words".
- **Rewrite:** "51 is odd. Try 3, 5, 7 and so on, in order. Stop when the number you try, times itself, is past 51."

**E1-29 · Polish · Perfect tense and an idiom**
- **Where:** `PrimeComposite.tsx:242` "You have solved 20 problems." Shell `MG8_FactorsMultiplesAndPatternsLab.tsx:102` "Tell prime from composite." ("You've reached the other half." is Mr. Lee's 6A wording, so it stays.)
- **Breaks:** grade-4 Grammar (perfect tenses rare).
- **Rewrite:** "You solved 20 problems. Can you still find the primes up to 20?" / "Tell if a number is prime or composite."

**E1-31 · Polish · Fragments in Key Ideas and hints**
- **Where:** `PrimeComposite.tsx:341, 380` "Even and past 2 is composite."; `FactorPairs.tsx:393` "3 × 4 = 12: 3 and 4 are factors, a factor pair. 12 is the product."
- **Rewrite:** "A number that is even and past 2 is composite." / "3 × 4 = 12. 3 and 4 are factors. They are a factor pair. 12 is the product."

### Unit 4: Number and Shape Patterns

**E1-06 · Major (close to Blocker) · "term" is never taught**
- **Where:** the first use is the Watch caption "The terms go odd, even, odd, even, odd." (`fmScenes.tsx:530`), with no line saying what a term is. Every Check, Practice and Test item then depends on it: "Is the 10th term odd or even?", "Sam says 50 is a term.", "The 6th term is ☐", "Write the next two terms." No earlier lab's vocabulary list has it. The vocabulary list says it is taught by "Start at 1. Add 3.", but that frame doesn't name it. "Rule" and "pattern" are new grade-4 words too, and they are only shown.
- **Breaks:** checklist "Untaught words"; grade-4 "New math words per screen, each defined by a picture or example".
- **Rewrite:** add one Watch line when the first numbers appear: "Start at 1. Add 3. This is the rule. Each number we get is a term: 1, 4, 7, 10, 13. 1 is the 1st term. 4 is the 2nd term." Update vocabulary.md.

**E1-16 · Minor · "adds" used as a noun**
- **Where:** `NumberShapePatterns.tsx:31` "Stage 10 is the first stage plus 9 adds."; `:176` "Stage 4 has 3 adds of 2 after Stage 1."; `:198, :410, :412` ("Stage 1 is not an add. Count the adds after it."); Key Idea `:486`; `fmScenes.tsx:627` "then 9 adds of 3".
- **Breaks:** english-learners.md (a verb used as a noun); grade-4 "Watch for".
- **Rewrite:** "Stage 10 is Stage 1, then 9 more groups of 3 tiles." / "Stage 4 has Stage 1, then 3 more groups of 2." / "Stage 1 is the start. Count the stages after it." / "Stage 10 = 4 + 9 × 3: 9 stages add 3 tiles each."

**E1-24 · Minor · Small Unit 4 wordings**
- **Where:**
  - `NumberShapePatterns.tsx:363` "Right! A term breaks it." is an idiom. Write "Right! One term does not fit."
  - `:454` "Way 2: use the pattern. 4 is odd or even?" uses statement word order. Write "Way 2: use the pattern. Is 4 odd or even?"
  - `:339 / :494` Title "Double, then add" shows on "Double it, then subtract 1" draws (3 of 9 rules). Write "Double, then add or subtract". The checklist says a title asks what its story asks.
- **Breaks:** english-learners.md; checklist "Titles and stories".

**E1-30 · Polish · Generated-text polish**
- **Where:**
  - `NumberShapePatterns.tsx:383` explain starts lowercase ("odd + even is odd."). The Test explains "even." / "odd." do the same.
  - `FactorPairs.tsx:362` wrap-up when the two factors are equal: "25 is a multiple of 5 and of 5.". Write "25 is a multiple of 5." when a = b.
  - `Multiples.tsx:322` story "16 and 3." gives the listener nothing (screenshot `u1-practice-k1`). Write "Is 16 a multiple of 3?" or drop the story.

**E1-32 · Polish · The question isn't last in the Compare ways story**
- **Where:** `NumberShapePatterns.tsx:475` "Start at 4. Add 3. Is the 12th term odd or even? Do it two ways."
- **Rewrite:** "Start at 4. Add 3. Find out two ways: is the 12th term odd or even?"
## 4. What's working well
- Every sentence is under 18 words, and most are 5–8. Facts go one per sentence, as grade 4 asks.
- The R wording follows the rules: "7 R 2" is said "7 remainder 2", and there is never an "R 0" (`rPair`, `qr`).
- Letters for unknowns never come up. ☐ is said "blank", and "the blank" is used (except E1-10).
- Singular forms are mostly handled ("1 row of 4", "group"/"groups" in the fill-ins, "is"/"are left over").
- Claim names hold one role each (Sam, Maya, Ben). Every Yes / No has a follow-up, and "Right!" praises a right No.
- The pick buttons speak words ("check, a new pair", "cross, not a factor", "stop"; P / C / N say "prime", "composite", "neither").
- 4B words are taught with a picture and asked right away. "6 is a factor of 24, and 24 is a multiple of 6. They say the same thing." is a strong line.

## 5. Out of my lane (for the curriculum checker)
- Module Test: the comment says 5 per unit, but Unit 3 gives 4 questions and Unit 4 gives 6 (`ModuleTest.tsx:108–119`).
- Sieve Practice ranges start at 11, so the "keep the prime itself" move from the Watch is never practiced.
- The Test whole list's stop line shows "8 × ☐ = 54" as if it had a partner. That may teach that every line needs one.
- List problems near 100 run up to 22 steps (the build report notes this too).
- Practice "Is Sam right?" (Unit 1) hints list 2k / 3k, which is the next step's answer. Strong hints are allowed in Practice; I only note it.

## 6. Guideline gaps (proposed, not edited)
- **checklist.md, "How it sounds":** "Emoji and signs used as answers or directions (✓, ✗, 🛑, ○) are silent in `speakableText`. Any prompt, hint or Show me that names one must also say its word ('check', 'cross', 'stop'), or the sign must be in SYMBOLS (from MG8 Factors E1-03; all grades)."
- **grade-4.md, Math words → New in 4th:** add "term (in a pattern): taught with a line like 'Each number we get is a term.' before any 'nth term' question (4.OA.5; MG8 Factors E1-06)."
- **grade-4.md, Watch for:** "One definition of prime per lab, and it must leave out 1: 'exactly 2 factors, 1 and itself' (MG8 Factors E1-09; grade 4 up)."
- **checklist.md, "One true filling":** add "a 'which number' question about a stopping point says 'first' ('the first odd number whose …'), and 'which factor' questions rule out 1 (MG8 Factors E1-01, E1-02)."

## 7. What I could not check
- Real iOS speech (I used `speakableText()`, which is what the app's voice gets).
- Whether a board problem (the list) briefly shows a pick step's explain after the tap. Board problems hide done steps (screenshot `u2-list-tapped`), so I didn't report the pick explains ("8 × 9 = 72.") as giveaways. Worth one look in the app.
- Every generated draw. I checked templates by reading the code and working out the number ranges by hand (frequencies in E1-08 come from the draw ranges in `fmLogic.ts`). I didn't run 600-draw sweeps.
- Real students.
