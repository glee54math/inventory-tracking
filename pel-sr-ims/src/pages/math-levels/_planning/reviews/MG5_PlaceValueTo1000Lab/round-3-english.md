# MG5 Place Value to 1000: Round 3 English check (2026-12-03, final round)

- **Lab:** MG5 Place Value to 1000 (`MG5/MG5_PlaceValueTo1000Lab.tsx` + `MG5/PlaceValueTo1000Lab/`)
- **Round:** 3, re-review of the round-2 fixes, plus a skim of the whole lab. This is the last round, so severities are strict.
- **Grade assessed:** 2 (`grade-2.md`). Text a student reads alone is held to the **grade-1** limits, because the audience includes behind students and English learners. Read-aloud is on.
- **Inputs:** `round-2-english.md`, `round-2-merged.md` ([away] rows treated as approved), `round-2-fixes.md` and its spoken script (`scratchpad/r2script.txt`, 2 draws per bucket and 1 per Test question), `vocabulary.md`.
- **Script:** `node scripts/english-check.cjs --grade 2 … --all` found 307 strings. Tasks and feedback are 0% over the 12-word limit. It raised 9 flags and none is a real problem:
  - 1 is the home block, which the script joins into one 14-word "sentence".
  - 6 are "fixed preposition" on "in the tens place".
  - 1 is "passive" on "200 + 50 + 3 is expanded form." The script sees only the gaps in the JSX.
  - 1 is a CSS string.
- **Voice:** checked in code against `mathSpeech.ts` ("10s" is read "tens", "☐" is read "blank", "=" is read "equals") and `KCheck.tsx`. KCheck reads each step's praise aloud. An answered step's prompt, chip and praise stay on screen, but only the live step's feedback is read on its own (`KCheck.tsx:472, :514–523`).
- Paths are relative to `src/pages/math-levels/MG5/PlaceValueTo1000Lab/` unless they say otherwise.

## 0. Status of last round's English fixes

| ID | Sev | Status | Note |
|---|---|---|---|
| E2-27 | Major | **Fixed** | Check Q4 step 2: the praise is "Yes! The open side faces 421." The show-it is "2 tens. 1 ten. 421 has more tens. The open side faces 421." (`units/ComparingNumbers.tsx:272–273`). Neither says "greater than", so step 3 ("Read it") is no longer answered out loud. |
| E2-28 | Major | **Fixed** | Every skip count's first question names the count, for example "Count by tens. What comes after 790?" (`units/CountingAndSkipCounting.tsx:352–363`). "Is the count right?" by 10s asks "Count by tens. What comes after 190?" (`:464–471`). Counts by 1s keep "What comes after 199?". No other "What comes after N?" is left in a skip-count setting. Two *statements* still use "After 190 comes 200." in a by-10s count (E3-41, Polish). |
| E2-29 | Polish | Skip (as agreed) | No change. Watch for it in the pilot. |
| E2-30 | Minor | Skip (as agreed) | "☐ tens" when the answer is 1 is now in Practice too (`frameStep`). It is the same decision, so I don't re-report it. |
| E2-31 | Minor | **Fixed** | No spoken brackets are left. The pattern is "Count the big squares next to 299. How many hundreds?", and the hint is "A big square is 1 hundred. Count the big squares." (`ComparingNumbers.tsx:155, :168, :201, :214, :479–482`). |
| E2-32 | Minor | **Fixed** | The claim Yes/No explain is "No. 789 has 7 hundreds. 913 has 9 hundreds." (`:646`). It gives no comparison before the sign step. |
| E2-33 | Minor | **Fixed** | `WorthLine` always names the place: "The digit 3 is in the hundreds place. It is worth 300." (`units/HundredsTensOnes.tsx:314–330`). So 331's two 3s can be told apart by ear. Side effect: the C2-26 trim removed the "215 has 3 digits: 2, 1 and 5." line. *Digit* is now taught in Explore only through "The digit 1 is in …", with the colored number right above it, plus the Key Idea. That is enough. *Digit* is a grade-1 word in `grade-2.md`, and the example makes its meaning clear. |
| E2-34 | Minor | **Fixed** (merged wording) | "The place of a digit tells its worth. In 342, the 4 is worth 40." (`:723`). Here *worth* is a noun, which is less plain than "is worth". The example right after it carries the meaning, so no change. |
| E2-35 | Polish | **Fixed** | "Greater means bigger." is now at the first use of *greater*: in the 512 / 498 sign frame (`diagrams/MovingPictures.tsx:528`) and in the line under the picture (`ComparingNumbers.tsx:320`). |
| E2-36 | Polish | **Fixed as decided** | The sign buttons are read "is greater than / is equal to / is less than" in the Check, Practice, the Tests and the Module Test (`ComparingNumbers.tsx:44–61`, `ComparingNumbersTest.tsx:38–58`). "=" inside a number sentence is still read "equals". The [away] decision (a) accepted that, and it is noted in `vocabulary.md`. |
| E2-37 | Polish | **Fixed** | "253 = 200 + 50 + 3. 200 + 50 + 3 is expanded form." (`units/ReadingWritingNumbers.tsx:320, :574`). |
| E1-03 | Minor | Skip (deferred to shared KCheck) | No change. |

**Totals: 9 Fixed (including E2-36 as decided) · 0 Not fixed · 0 Fixed but caused a new problem · 3 Skip left alone (E2-29, E2-30, E1-03).**

**New text from the curriculum fixes.** I read all of it, and all of it is at grade level. Each line below says where it led to a new finding:
- C2-19, digit-by-digit stories: works. One spoken side effect in `numToExpanded` (E3-39).
- C2-20, the checkCount rewrite: reads well. Its Show me has the by-10s "After 190 comes 200." (E3-41).
- C2-21, the U1 Look here lines: "The 3 is in the hundreds place." is said right after the 3 in 735 was worth 30 (E3-38).
- C2-22, the place frame in Practice: step 1's frame prints step 2's answer (E3-40). "they" in a diagnose has no clear referent (E3-44).
- C2-23, C2-24, C2-25, C2-26, C2-27 and C2-28: clean.

## 1. Verdict

**Ready on English: no Blocker and no Major.** Both round-2 Majors are fixed, and the new text is short, active and spoken correctly:
- the "Count by tens." prompts
- the checkCount rewrite
- the Look here lines
- the place-frame Practice
- the worth and digit lines
- "is equal to" on the sign buttons

Three Minors remain, each a one-line fix:
- One U1 Look here line says "The 3 is in the hundreds place" right after the student learned that the 3 in 735 is worth 30.
- One U3 prompt is read as "Write four, seven, one in parts."
- The new no-picture place frame prints step 2's answer in step 1.

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Hundreds, Tens, Ones | Strong (0%) | Strong (E3-44) | Strong | n/a | OK (E3-38) | Strong (Now you try is 3 lines now) |
| Unit 2 Counting | Strong (0%) | Strong | Strong | Strong | Strong (E3-41) | Strong |
| Unit 3 Three ways | Strong (0%) | Strong | Strong | n/a | OK (E3-39, E1-03 deferred, E2-29 skip) | Strong |
| Unit 4 Comparing | Strong (0%) | Strong (E3-43) | Strong | Strong | Strong | OK (Check Q2 is 3 short sentences) |
| Tests / Module Test | Strong (0%) | OK (E3-42) | Strong | Strong | Strong | Strong |

## 3. New findings

Counts: **Blocker 0 · Major 0 · Minor 3 · Polish 4** (E3-38 to E3-44).

---

### Unit 1: Hundreds, Tens, and Ones

**E3-38 · Minor · Look here: "The 3 is in the hundreds place" right after "the 3 is worth 30" (U1 Check Q2)**
- **Where:** `units/HundredsTensOnes.tsx:30–31` (`LOOK.worthT`, `LOOK.worthH`), used by Check Q2 (`:153`) and its follow-up (`:172`).
- **Exact text:**
  - The step asks "In 735, what is the 3 worth?" and then "What is the 7 worth?".
  - On the 2nd miss of the 7 step, the voice says "Look here. The 3 is in the hundreds place. It is worth 300."
  - It means the 3 in 342, the Explore number. But the student has just been told "The 3 is in the tens place. 3 tens are 30." about 735.
  - `worthT` has a milder version of the same problem: "The 4 is in the tens place." while 735 has no 4.
- **Why:** by ear, "the 3" points back to the 3 the student just worked on. The line seems to say the opposite of the last answer. 342 is on screen at the Explore spot, but the voice never names it. This only happens on a 2nd miss, so it is Minor.
- **Breaks:** english-learners.md (a pronoun or "the N" must point to one thing); traps §8 (what the voice says must stand alone).
- **Rewrite:** name the number:
  - `worthT`: "Look here. In 342, the 4 is in the tens place. It is worth 40."
  - `worthH`: "Look here. In 342, the 3 is in the hundreds place. It is worth 300."
  - Both are 10–11 words, and neither gives Q2's answer.

**E3-40 · Minor · No-picture place frame: step 1's frame prints step 2's answer**
- **Where:** `frameProblem` (`units/HundredsTensOnes.tsx:666–692`) with `frameStep` (`:477–506`). This is half of the zeroTens and zeroOnes draws.
- **Exact text** (from the spoken script):
  - step 1 "250 = 2 hundreds, ☐ tens and **0 ones**."
  - step 2 "250 = 2 hundreds, 5 tens and ☐ ones."
  - The same happens with zeroTens: step 1 "109 = 1 hundred, ☐ tens and **9 ones**.", then step 2 asks "☐ ones".
- **Why:** step 1's prompt stays on screen above step 2 and holds step 2's answer, word for word, in the same place. The fixer kept step 1's *explain* from giving it away ("4 tens." only), but the *prompt* itself does. Any two one-blank frames of the same number print each other's answers. The number (250) is also on screen, so the student could read the digit there anyway, and this is Minor, not Major. Still, step 2 can be copied without finding the ones place, so step 2 doesn't check the skill.
- **Breaks:** checklist §3 Giveaways ("A finished step's … line stays on screen, so it must not state the next step's answer").
- **Rewrite (pick one; the curriculum side should agree):**
  - (a) One frame per problem, on the zero place, which is the bucket's point. Then a worth step for the other place: "What is the 5 worth?"
  - (b) Keep two steps, but make the frame in step 2 the only one with a printed place: step 1 "250 = 2 hundreds, ☐ tens and ☐ ones." as a two-blank sentence step, the way `partsSentence` does it.
  - My lean is (a). It is shorter and practices *worth* too.

**E3-44 · Polish · "40 is what they are worth." when there is no picture**
- **Where:** the `frameStep` diagnose (`:499`): "{40} is what they are worth. How many tens?" In the no-picture problem the blocks are not on screen until this miss, so *they* has nothing to point back to. The same pattern is in `countStep` (`:443`) and Check Q1 (`:83, :94`), but those have blocks on screen, so they are fine.
- **Breaks:** grade-2.md Grammar (a "what …" clause is a hidden question); english-learners.md (a clear referent).
- **Rewrite:** `${v} is what the ${place} are worth. How many ${place}?` gives "40 is what the tens are worth. How many tens?".

---

### Unit 3: Reading and Writing Numbers Three Ways

**E3-39 · Minor · "Write 4, 7, 1 in parts." is heard as three numbers (numToExpanded)**
- **Where:** `partsSentence(n, quiet = true)` (`units/ReadingWritingNumbers.tsx:438–456`), used only by `numToExpanded` (`:550`). This came from the C2-19 fix.
- **Exact text** (screen / voice):
  - prompt "Write 471 in parts." is spoken "Write 4, 7, 1 in parts."
  - Show me "471 = 400 + 70 + 1" is spoken "4, 7, 1 equals 400 plus 70 plus 1"
  - explain, same as the Show me
- **Why:** the digit-by-digit voice was meant for the story and for "Which words say …?". In "Write 4, 7, 1 in parts", a listener hears a list of three numbers to split up. A student who leans on the voice may try to write 4, 7 and 1 as parts. The explain line is worse: "four, seven, one equals four hundred plus seventy plus one" sounds like 4 + 7 + 1. On screen it is right, so it is Minor.
- **Breaks:** traps §8 (what the voice says must mean the same as the screen); checklist §3 Voice.
- **Rewrite:** in quiet mode, read the number as "this number", which was round 1's option (b). The story has just said "Look at 4, 7, 1.":
  - `const N = quiet ? <span data-tts-say="this number"><Digits n={n} /></span> : <Digits n={n} />;`
  - prompt "Write this number in parts."
  - Show me / explain "This number equals 400 plus 70 plus 1." That is a bit stiff but true. Or say only the parts: `data-tts-say` on the whole explain, "It is 400 + 70 + 1."
  - Note: the parts the student typed ("400 + 70 + 1") are then read before "Which words say …?". That is the student's own work, so it is the same accepted case as `expandedToNum` (C2-19). No change.

---

### Unit 2: Counting and Skip-Counting to 1000

**E3-41 · Polish · "After 190 comes 200." stated in a by-10s count**
- **Where:**
  - Practice "Is the count right?" Yes/No Show me "After 190 comes 200. Ben said 1100." (`units/CountingAndSkipCounting.tsx:494`) when `step` is 10.
  - Check Q3 praise "Yes! After 490 comes 500." (`:146`), which follows "Count by tens: 470, 480, 490, ☐".
- **Why:** E2-28 fixed the *questions*. These are *statements*, said with the by-10s count on screen, so no student loses a point. But they model the exact phrase the lab now avoids. By 1s, the next number after 190 is 191.
- **Breaks:** traps §1 (an everyday phrase with a fixed meaning); english-learners.md (one pattern each time).
- **Rewrite:** use the "and 10 more" pattern the lab uses everywhere else:
  - Show me: `step === 1 ? \`After ${seq[1]} comes ${seq[2]}.\` : \`${seq[1]} and 10 more is ${seq[2]}.\`` + ` ${name} said ${said}.`
  - Check Q3 praise: "Yes! 490 and 10 more is 500."

---

### Unit 4: Comparing Three-Digit Numbers

**E3-43 · Polish · "4 is the hundreds." in place-count reasons**
- **Where:**
  - Check Q3 why: "4 is the hundreds. Count the sticks." and "6 is the ones in 456." (`units/ComparingNumbers.tsx:208, :219`)
  - Practice `placeCountStep` diagnose: "{h} is the hundreds. / {o} is the ones. / {t} is the tens." (`:488–490`)
- **Why:** "4 is the hundreds" is a loose way of saying it. Everywhere else the lab uses "The 4 is in the hundreds place." (U1, U3, the `frameStep` diagnose). That second pattern is clearer and is the one being taught.
- **Breaks:** english-learners.md (same sentence pattern every time).
- **Rewrite:**
  - "The 4 is in the hundreds place. Count the sticks."
  - Practice: `` `The ${h} is in the hundreds place. Count the ${piece}.` `` (7–8 words).

---

### Tests and Module Test

**E3-42 · Polish · Explain lines start with a lowercase number word**
- **Where:** `units/ReadingWritingNumbersTest.tsx:42` (wordToNum) and `:86` (zeroWordToNum). Both are also used in the Module Test (#11).
- **Exact text:** "six hundred twenty-nine is 629." This is shown on the Test review screen.
- **Why:** a sentence that starts lowercase is harder to spot as a sentence start for an early reader. The other Test explains use the "629 is six hundred twenty-nine." order.
- **Breaks:** grade-1.md / grade-2.md (decodable, conventional print).
- **Rewrite:** `` `${n} is ${numberWords(n)}.` `` matches lines 34, 78 and 112.

## 4. What's working well

- **"Count by tens. What comes after 790?"** removes the "201 or 210?" trap without adding length. Counts by 1s stay short.
- **The checkCount rewrite reads like a small story.** It goes "Ben counts by tens: 180, 190, …" → "Count by tens. What comes after 190?" → "Ben said 1100. Is he right?" → "No. Ben made a mistake.". Every line is 8 words or fewer, and the pronouns match the names.
- **The worth line names the place every time.** "The digit 1 is in the tens place. It is worth 10." With 0: "There are no tens." It reads correctly at every stepper value I traced: 0, 1, a repeated digit, and the hundreds at 1.
- **No spoken brackets, and nothing gives the next answer away.** Check Q4's praise, the claim explain and the `equal` story were all fixed without longer sentences.
- **"is equal to" is used the same way** on every sign button. "Greater means bigger." comes at the first *greater*.
- **The new Look here lines are all short (7–11 words) and active:**
  - "Watch 1 more cube come in."
  - "4 hundreds are 400. That is the first part."
  - "The words say the hundreds, then the tens, then the ones."
- **`vocabulary.md` matches the code**, including the bracket row under "Words this lab avoids".

## 5. Out of my lane (for the curriculum checker)

- **U4 `equal` Practice:** the story shows "800 + 30 + 5" next to "eight hundred thirty-five". The typed step ("Write 'eight hundred thirty-five' as a number.") can be done from the parts instead of the words. This is the agreed C2-25 design, noted only.
- **U1 blocks problems (zeroTens):** the problem asks "How many tens?" at step 1 and again as the frame at the end. The fixer noted this too.
- **U4 two-number pictures:** 6 or more big squares wrap to a second row at `sm` size. This can affect "Count the big squares next to 635" (fixer §6).

## 6. Guideline gaps (proposed text; not edited)

- **`checklist.md` §3 Giveaways, add:** "**A finished step's prompt counts too.** Two one-blank frames of the same number print each other's answers ('250 = 2 hundreds, ☐ tens and 0 ones.' above '… 5 tens and ☐ ones.'). Use one frame per problem, or blank every asked place at once. (from MG5 Place Value U1 Practice, 2026-12-03; all grades)"
- **`math-language-traps.md` §8, add:** "**Digit-by-digit voice is for naming the number, not for using it.** 'Look at 4, 7, 1.' is fine. 'Write 4, 7, 1 in parts.' and '4, 7, 1 = 400 + 70 + 1' sound like three numbers. After the first mention, say 'this number'. (from MG5 Place Value U3, 2026-12-03; K–5 read-aloud labs)"
- **`english-learners.md`, add:** "**A Look here line that points at a different example must name it** ('In 342, the 3 is …'). The student hears 'the 3' as the 3 in the question on screen. (from MG5 Place Value U1 Check, 2026-12-03; all grades)"

## 7. What I could not check

- Real iOS speech for "this sign", "is equal to" on the buttons, "…" after a count (I assumed a pause), and the digit-by-digit "7, 0, 6".
- I didn't run the generators myself. I read the fixer's spoken script (`scratchpad/r2script.txt`) and the 10,000-draw brute force (`scratchpad/brute2-final.out`), and I traced the changed templates by hand at their edge values (the worth line at 0, 1 and repeated digits; the frame at k = 0 and 1; checkCount at step 1 and step 10; the `equal` story).
- Screen sizes, the number pad, and how the Look here lines line up with the frames.
- Real students.
