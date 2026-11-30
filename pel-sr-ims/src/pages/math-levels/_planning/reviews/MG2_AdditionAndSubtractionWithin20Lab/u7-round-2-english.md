# MG2 "Add, Take Away, and Make 10": Unit 7 English re-review, round 2

- **Lab:** MG2 "Add, Take Away, and Make 10" (ids still `AdditionAndSubtractionWithin20Lab`). **Scope:** Unit 7 "Adding Ones to a Number": `units/AddingTwoDigitOneDigit.tsx`, `units/AddingTwoDigitOneDigitTest.tsx`, Unit 7's 5 items in `units/ModuleTest.tsx`, `diagrams/BaseTenBlocks.tsx` (`FillTenPlayer`, `WayIcon`, `AddNinePicture`), `units/placeValueWords.ts`. Also the new lab name (shell rail, "← Back to …", `utils/levelSubsections.ts:382`), the shell's "You did it!" lines, and the Unit 7 section of `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`.
- **Round:** 2 (re-review). **Date:** 2026-11-29.
- **Grade assessed:** 1st, K–1 early-learner band (K and 1st graders seeing it for the first time, plus 2nd graders who are behind; alone on an iPad; mostly non-readers; everything read aloud). Text a child might read alone is held to **grade-K.md**.
- **Inputs:** `u7-round-1-english.md`, `u7-round-1-curriculum.md`, `u7-round-1-merged.md` (user decisions honored: both ways with a "Pick a way" step; "fill the ten" now in Unit 7; the cutoff phrase "10 or more ones"; the new name), `u7-round-1-fixes.md`.
- **Assumption:** picture captions (`FillTenPlayer` `say`, the step strips) are `aria-hidden` and never spoken, as in Units 2–6 (u456 round 1). I read them as on-screen text a reader might see, not as voice.

## Method

- `node scripts/english-check.cjs --grade 1` on the shell, the Unit 7 unit and Test files, `BaseTenBlocks.tsx`, `placeValueWords.ts` and `levelSubsections.ts`: 139 strings, 8 flags, **0% over the limit** in task, after-answer and other text (median longest sentence 5 words). The flags are all known: 5 × *whole* in "keep … whole" (user-approved), "10 of them" (always after 10 or more ones), "→" in the silent strip, and the shell hero (12 words across several elements, decided in round 1).
- **Real values:** a scratchpad script bundled the **shipped** unit and Test files with esbuild (not a copy). It made 4,000 Practice problems per bucket per way, picked the way through the real `WayPick` callback, and printed every prompt, hint, Show me, explain, wrap-up and named-mistake message (every value 0–999 fed to each `diagnose`). It also made 2,000 Challenge problems and 3,000 draws of every Unit Test generator. I read the `FillTenPlayer` caption templates by hand at the edges (0 ones, adding 1, landing on a ten, 9 + 9).
- **Plurals and agreement:** all correct at every value ("1 one", "1 box is empty", "1 fills the ten", "1 is the rest", "1 ten and 1 more ten is 2 tens"). No "1 ones", "1 tens", "1 boxes" or "The 1 fill".
- **Done-step display:** a finished step stays on screen with its prompt, its answer chip and its explain line (`shared/engine/StepProblem.tsx:574–586`). I checked every later step against what is already on screen.

---

## 0. Status of round 1's English fixes

| ID | Status | Notes |
|---|---|---|
| E1-01 cutoff said 3 ways | **Fixed** | "10 or more ones" is the only cutoff. "more than 9", "9 or less" and "Past 10" are gone from Unit 7. Numbers line: "7 and 5 make 12 ones. 10 of them make a new ten." / "… No new ten this time." / "5 ones. No new ten this time." (0 ones). |
| E1-02 "Tap Add" in Look here | **Fixed** | "Look here. Watch the ones." / "Watch the ten fill." / "Add the ones first." / "Start with the bigger number." All name the picture. |
| E1-03 silent banner | **Fixed** | The old banner is gone; the new picture uses the "10!" badge. |
| E1-04 total Show me | **Fixed, but caused a new problem** | "4 tens is 40. 40 and 3 is 43." is good. On a land-on-a-ten problem it reads "2 tens is 20. 20 and 0 is 20." (E2-05). |
| E1-05 "the ones to the ones" | **Fixed** | "Add 5 to the ones, not the tens." / Test "Add 5 to the ones." |
| E1-06 "why" item | **Fixed** | Replaced by the typed "47 + 6. How many more does 47 need to make 50?" |
| E1-07 "mastered" | **Fixed** | "You did it! Now take the test." / "You did it! You passed the test." / "You did it!" |
| E1-08 "Did you make a new ten?" | **Fixed** | "Don't forget the new ten." |
| E1-09 "Count the cubes: 4." | **Fixed** | No count-along is left. |
| E1-10 two names for composing a ten | **Fixed** (by user decision) | "Fill the ten" is now Way 1's name, and "A full ten is a new ten." is the bridge, used as the caption and in Show me. "Make a new ten" stays the one phrase for the stick. |
| E1-11 vocabulary list | **Fixed** | The Unit 7 section is rewritten and the avoided-words rows are added. A few rows need to follow this round's fixes (E2-12). |

**Totals:** 10 Fixed · 1 Fixed, but caused a new problem · 0 Not fixed.

---

## 1. Verdict

**Close to ready. There is one Major, and it is on one path only.** The new text is short, every word is taught, and the generated grammar is right at every value. The two ways use Unit 2's and Unit 5's own sentences, so both feel familiar. The Major: on a **land-on-a-ten problem done the Fill-the-ten way** (36 + 4), the answer 40 is on screen before the last step asks for it. It is in the first prompt, in that step's explain line, and in the picture's caption and strip. Three smaller fixes: the "4 is 4 and how many more?" step (answer 0), a Key Idea line that isn't true for 34 + 5, and a no-new-ten explain line that shows an equation from outside the problem ("34 + 6 = 40", then "So 34 + 5 = ?").

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| U7 Explore + Key Idea | Strong (0%) | Strong | OK ("big" vs "bigger"; "Fill its ten" on the 34 + 5 tab: E2-03) | n/a | Strong | OK (two tabs × five problems, captions silent) |
| U7 CFU | Strong (0%) | Strong | Strong | n/a | OK (Q5 show-it says "2" twice for different things: E2-07) | Strong (one at a time, typed) |
| U7 Practice | Strong (0%) | Strong | Strong | n/a | Strong | **Weak** on land-on-a-ten / Fill the ten (answer shown early: E2-01); OK elsewhere |
| U7 Challenge | Strong (0%) | Strong | Strong ("take 1 back" acted out) | n/a | Strong | Strong |
| U7 Test | Strong (0%) | Strong | Strong | n/a (no stories) | Strong | Strong |
| Module Test (U7 items) | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Shell (name, "You did it!") | Strong | Strong | Strong (all words taught) | n/a | Strong | Strong |

## 3. Findings

**Counts:** Blocker 0 · Major 1 · Minor 3 · Polish 8.

### Unit 7 Practice

**E2-01 · Major · Land on a ten, Fill the ten: the answer is on screen before the last step asks for it**
- **Where:** `AddingTwoDigitOneDigit.tsx:416` (prompt), `:419` (explain), `:439` (the rest step ends at the `"filled"` milestone); the picture's caption `BaseTenBlocks.tsx:497` (`${big} + ${take} = ${tenUp}!`) and strip 1 `:899`. Only in the `landOnTen` bucket with the Fill-the-ten pick (1 bucket × 1 way; about 1 problem in 8).
- **The text a child meets, in order (36 + 4):**
  1. Step 1: "How many more does 36 need to make **40**?" The answer is 4, and the step stays on screen with its explain "**36 + 4 = 40**."
  2. Step 2: "4 is 4 and how many more?" The picture is now at "filled": the caption reads "36 + 4 = 40!" and the strip reads "36 + 4 = 40".
  3. Step 3: "So 36 + 4 = ?"
- So the step-3 answer is printed twice above it and once in the picture. When it lands on a ten, the "next ten" *is* the total. A child who just copies gets a star the Test won't give. Fixer report section 6 item 1 flagged the prompt; the explain line and the picture make it worse.
- **Breaks:** checklist §3 "Giveaways" ("A finished step's explain line stays on screen, so it must not state the next step's answer", from this lab's Unit 5). Also "A prompt that names the thing it asks about".
- **Rewrite (land on a ten only; the other buckets keep their wording):**
  - Step 1 prompt: `How many more does ${big} need to fill the ten?` ("How many more does 36 need to fill the ten?", 9 words). "Fill the ten" is the way the child just picked, and Unit 2's phrase for the frame. Hint, Show me and diagnose stay as they are ("Count the empty boxes." / "36 has 6 ones. 4 boxes are empty. 36 needs 4 more.").
  - Step 1 explain: `${big} needs ${gap} more.` ("36 needs 4 more."), not "36 + 4 = 40."
  - Step 2 (see E2-02) ends at the `"split"` milestone, not `"filled"`, when `rest === 0`. Then "36 + 4 = 40!" and its strip appear only in step 3's Show me or after step 3 is answered. (The picture change is the fixer's call. The English rule is only that the total must not be on screen before step 3.)
  - Keep CFU Q2 and Test Q7 ("How many more does 24 need to make 30?") as they are. They are not land-on-a-ten items, so the next ten is not the answer.

**E2-02 · Minor · "4 is 4 and how many more?" (answer 0) asks for "more" when there is none**
- **Where:** `AddingTwoDigitOneDigit.tsx:431` (prompt), `:432` (hint "The 4 fill the ten. How many are left?"), `:433` (Show me "The 4 fill the ten. 0 are left."), `:434` (explain "4 is 4 and 0."). Land on a ten, Fill the ten. (Fixer section 6 item 2.)
- "How many more?" assumes there are some. A child who knows the math hears "4 is 4 and …" and stops, because 4 is already 4. The hint then switches to another question ("How many are left?"). That is two different questions for one step.
- **Breaks:** checklist §3 "Loaded questions" ("when the answer can be 0, ask 'Is there a corner?', not 'Find a corner.'" K–1); english-learners.md (one sentence pattern per step).
- **Rewrite (`rest === 0` only; the `rest > 0` form "9 is 6 and how many more?" stays):**
  - Prompt: `How many of the ${add} are left?` ("How many of the 4 are left?", 6 words). *Left* = "still there" is taught in Units 3–4 ("0 are left" is a Unit 4 Show me line). The question doesn't assume an answer above 0.
  - Hint: `${big} needs ${gap}. Do all ${add} go in?` ("36 needs 4. Do all 4 go in?") It points strongly at the answer but doesn't say it.
  - Show me: keep "The 4 fill the ten. 0 are left." (`add === 1`: "The 1 fills the ten. 0 are left.")
  - Explain: `0 are left.`
  - Diagnose (new, optional): for `v === add`: `The ${add} ${fill/fills} the ten. Look at the ✂️ box.`
- **Vocabulary list:** change the row "0 left: '4 is 4 and how many more?'" to the new prompt (E2-12).

**E2-04 · Minor · No new ten, Fill the ten: the explain line shows an equation from outside the problem, then "So …"**
- **Where:** `AddingTwoDigitOneDigit.tsx:419` (explain `${n.big} + ${gap} = ${tenUp}.`), followed by `:459` (`So ${expr(n)} = ?`). Bucket `noRegroup`, Fill the ten (about half of the no-new-ten problems).
- **Real text:** "How many more does 86 need to make 90?" ✓ 4 "**86 + 4 = 90.**" Then "**So 86 + 2 = ?**"
- The finished step says "86 + 4 = 90", which isn't this problem. The next prompt starts with "So", as if 86 + 2 followed from it. Nothing in words says that 2 isn't enough. That is said only in the Show me ("The ten is not full.") if the child asks for it. A child who links "So" to the line above may type 90. There is no named message for 90 in this bucket (`totalDiagnose` only names `tenUp` when `rest > 0`).
- **Breaks:** checklist §3 "Text vs. picture" and "Switches" (one problem's steps reach opposite results, and the wording doesn't say which applies); grade-1 Limits (one idea).
- **Rewrite (no new ten only):**
  - Step 1 explain: `${n.big} needs ${gap} more. ${n.add} is not enough.` ("86 needs 4 more. 2 is not enough.", 4 + 4 words). Use `${n.add} is not enough` for every value; "1 is not enough" reads fine.
  - Total step: keep "So 86 + 2 = ?" (after the new explain, "So" is right) and the hint "The tens stay the same."
  - Named mistake (new) for `v === tenUp`: "The ten is not full. The tens stay the same." This is Show me's own sentence.

### Unit 7 Explore and Key Idea

**E2-03 · Minor · Needs the user's decision (the user's wording) · Key Idea line 1 isn't true for 34 + 5, and says "big" where the lab says "bigger"**
- **Where:** Key Idea `AddingTwoDigitOneDigit.tsx:660` "Keep the big number whole. Fill its ten. Then add the rest."; the same line under Explore's Fill-the-ten tab `:272`, and on the 34 + 5 tab too, where the picture's last caption says "The ten is not full." (Fixer section 6 item 3.)
- On the 34 + 5 tab the child hears "Fill its ten" and then sees the ten *not* fill. The same tab says "No new ten this time" right below. *Big* also differs from every other sentence in the unit and in Units 1–2 ("Start with the bigger number", "Keep the bigger number whole", Unit 2 Key Idea "Keep the bigger number whole."). A child may take "the big number" to mean a different thing.
- **Breaks:** checklist §3 "Mode-dependent lines" (a line shown on every tab must be true on every tab); english-learners.md "Several words for one idea"; builder "The Key Idea must be true for every problem in the unit".
- **Rewrite (recommended, 3 short sentences, all taught words):**
  - Key Idea line 1 and the Explore Fill-the-ten line: "**Keep the bigger number whole. Try to fill its ten. Then add the rest.**" "Try to" makes it true for 34 + 5: you try, the ten isn't full, and there is no rest.
  - Key Idea line 2 stays: "Or add the ones first. 10 ones make a new ten."
  - Another option, if the user wants to keep "Fill its ten.": add a third line, said only on the Fill-the-ten tab of a no-new-ten problem: "The ten is not full? The tens stay the same." It uses the "…? …" pattern this lab already uses ("10 or more ones? Make a new ten.", "Adding 9? Add 10.").
  - Either way, change *big* → *bigger*, and the vocabulary row's note "*big number* here = the 2-digit number".

**E2-05 · Polish · "20 and 0 is 20" when the ones land on a ten (Ones first)**
- **Where:** Practice total Show me `AddingTwoDigitOneDigit.tsx:512` ("2 tens is 20. 20 and 0 is 20."); Explore end caption `BaseTenBlocks.tsx:522` on the 36 + 4 tab ("4 tens is 40. 40 and 0 is 40.").
- The sentence is true but sounds odd, and the Fill-the-ten way already has the clearer form for the same picture.
- **Rewrite:** when `left === 0` (Practice) / `rest === 0` (caption): `${tensW(T)} and 0 ones is ${total}.` ("4 tens and 0 ones is 40."), the same as the Fill-the-ten Show me at `:447` and caption `:501`.

**E2-06 · Polish · "2 from the 5" (caption) vs "2 of the 5" (hint) for the same move**
- **Where:** caption `BaseTenBlocks.tsx:490` (`${take} from the ${add} fill the ten`, Explore and every show-it); Practice hint `AddingTwoDigitOneDigit.tsx:432` (`${take} of the ${add} fill the ten`).
- **Breaks:** english-learners.md (one pattern per idea).
- **Rewrite:** use "of" in both: `${take} of the ${add} ${fills/fill} the ten.` ("2 of the 5 fill the ten." / "1 of the 9 fills the ten.")

**E2-11 · Polish · The hero line writes "make ten" and the new name writes "Make 10"**
- **Where:** shell `MG2_AdditionAndSubtractionWithin20Lab.tsx:89` "Count on, make ten, solve stories, and learn what = means. …"; rail `:433` and `:489`, `levelSubsections.ts:382` "Add, Take Away, and Make 10".
- The voice says them the same way, so this is only for children who read. Units 2 and 5 write "Make 10" (all6 E1-01), so the hero is the one place left that spells it out. The hero sentence itself was decided in round 1 (E1-32); this only changes how one word is written.
- **Rewrite:** "Count on, make 10, solve stories, and learn what = means. Then add ones to a number like 38."
- **The new name itself: no finding.** "Add, Take Away, and Make 10" has 6 words, all taught (*add*, *take away* from MK2; *make 10* from Unit 2). It is spoken as written. "← Back to Add, Take Away, and Make 10" is 8 words.

### Unit 7 CFU

**E2-07 · Polish · Q5 show-it says "2" twice, meaning two different things**
- **Where:** `AddingTwoDigitOneDigit.tsx:146` "Watch: start with 58. 2 fill the ten. 60. 2 more is 62."
- By ear: "2 fill the ten … 2 more". The first 2 is part of the 4, and the second is the rest. A listener can't tell which 2 belongs to what.
- **Rewrite:** "Watch: start with 58. 2 of the 4 fill the ten. 60. 2 more is 62." (This matches E2-06's "of" form.)

**E2-08 · Polish · "That is the ones." (agreement, and which ones?)**
- **Where:** CFU Q2 why `AddingTwoDigitOneDigit.tsx:102` (`4: "That is the ones. Count the empty boxes."`); Practice Fill step 1 diagnose `:422`.
- "That is the ones" mixes singular and plural, and doesn't say whose ones.
- **Rewrite:** CFU `"24 has 4 ones. Count the empty boxes."`; Practice `` `${n.big} has ${onesW(ones)}. Count the empty boxes.` `` ("54 has 4 ones." / "31 has 1 one."). It names the child's own number, not the answer, and it matches the Show me's first sentence.

**E2-09 · Polish · "That is the ten." for 60, and "after 60"**
- **Where:** `totalDiagnose`, `AddingTwoDigitOneDigit.tsx:407` "That is the ten. Add the rest too." (the child typed 60 for 54 + 9); `:408` "You added all 9 after 60. Add just the rest."
- In Units 2 and 5 "That is the ten" fits 10. Here 60 is 6 tens, so "the ten" is unclear. "After 60" is an odd verb choice, since the child added 9 *to* 60.
- **Rewrite:** `` `That is ${tenUp}. Add the rest too.` `` ("That is 60. Add the rest too."; 60 is already in step 1's prompt) and `` `You added all ${n.add} to ${tenUp}. Add just the rest.` ``

**E2-10 · Polish · Smaller first, Fill the ten: the question says "keep whole" and the answer line says "Start with"**
- **Where:** `AddingTwoDigitOneDigit.tsx:556` prompt "9 + 65. Which number do you keep whole?" with explain `:560` "Start with 65. It is bigger." (the same explain for both ways).
- **Rewrite:** for Fill the ten, `` `Keep ${n.big} whole. It is bigger.` ``. For Ones first, keep "Start with 65. It is bigger."

### Vocabulary list

**E2-12 · Polish · Unit 7 rows to follow this round's fixes**
- `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` Unit 7, after the fixes:
  - Row "Keep the big number whole. Fill its ten. …": the final Key Idea wording (E2-03), and drop the *big number* note.
  - Row "5 is 2 and how many more?": change the 0-left note to "How many of the 4 are left? / 0 are left" (E2-02). Point to *left* = still there (Units 3–4).
  - Add "The ten is not full. / 2 is not enough." (Fill the ten, no new ten: Show me, the E2-04 explain and the named mistake).
  - Add "How many more does 36 need to fill the ten?" (land on a ten, E2-01) beside the "make 40" row.
- The rest of the Unit 7 section matches the code. I checked the both-ways phrases, "10 or more ones", "Don't forget the new ten", the box tags, the Look here lines, the Challenge, "Pick a way / Both ways work" and the avoided-words rows.

---

## 4. What's working well

- **Every sentence is 10 words or fewer**, and most are 3–6. Each way keeps one sentence pattern for each step: "How many more does 38 need to make 40?", "5 is 2 and how many more?", "8 ones and 5 ones. How many ones?", "10 of the ones make a new ten. How many tens now?", "So 38 + 5 = ?"
- **Both ways reuse earlier words**, so the unit adds almost no new English: Unit 2's *keep … whole / fill the ten / the rest / empty boxes*, Unit 5's *8 needs 2 more to make 10*, Unit 1's *start with the bigger number*, and MG1's *stick / cube / tens / ones / make a new ten*. "A full ten is a new ten." links the two names in 6 short words.
- **The "Pick a way" step is short and fair.** "Pick a way: Fill the ten, or Ones first." (8 words). Each button is spoken and has its own picture. No answer is wrong, and the done step reads "Both ways work." The re-prompt says the same sentence, not a new one.
- **Plurals and verb agreement are right at every generated value**, including the hard ones ("1 box is empty", "1 of the 2 fills the ten", "1 is the rest", "The 1 goes in").
- **The Challenge** ("What is 45 + 9? Adding 9? Add 10. Take 1 back.") has 3–4 words a sentence. It says *take away* in Show me ("55 take away 1 is 54"). Its mistake messages are statements ("Add 1 ten, not 1 one.", "Take 1 back. Don't add 1.").
- **The Test and Module Test** ask only "What is 38 + 5?" (plus the typed gap item and the two-box item). Hints are one short line, and the smaller-first item says "Start with the bigger number."
- **The shell** "You did it! Now take the test." / "You did it! You passed the test." and the new name all use taught words.

## 5. Out of my lane (for the curriculum checker)

- **Land on a ten, Fill the ten:** once step 1 finds that the gap equals the number added, steps 2 and 3 have nothing left to work out. The fixer may want this path to be 2 steps (gap, then total), if the engine allows a different step count after the pick. (The fixer kept the counts the same on purpose.)
- **Coincidences** (fixer section 6 item 4): when the number added is even and exactly half of it fills the ten, the answer is printed in the prompt. For example, 46 + 8 gives "8 is 4 and how many more?" with answer 4. This is in about 2% of problems. It is a number-pool question, not wording.
- The "Pick a way" re-prompt only plays when sound is on (fixer item 7). With sound off, the two buttons still have their words and pictures, which is fine for readers. Non-readers with sound off get no cue.
- "You've mastered …" is still in the MK1, MG3 and MG4 shells (fixer item 5).

## 6. Guideline gaps (proposed; not edited)

- **checklist.md §3, "Giveaways" row**, add: "When the problem's own numbers make the in-between number equal the answer (36 + 4: 'the next ten' is 40), the in-between prompt, its explain line and the picture's caption must not print it. Ask about the picture instead ('How many more does 36 need to fill the ten?'). (From MG2 Unit 7, 2026-11-29; all grades.)"
- **checklist.md §3, "Loaded questions" row**, add: "A 'how many more?' step whose answer can be 0 ('4 is 4 and how many more?') assumes there are some. For the 0 case, ask 'How many of the 4 are left?' (From MG2 Unit 7, 2026-11-29; K–2.)"

## 7. What I could not check

- Real iOS Safari speech. I read the `mathSpeech.ts` rules and the read-aloud markup instead. "−" in the Challenge prompt "55 − 1 = ?" is spoken by the shared rules; *minus* is known from MG1.
- The picture on a real screen. No browser pass was possible this round, the same as for the fixer. I checked the captions and strips as text only, at the edge values.
- Real students.

The scratch script and its output are in the session scratchpad, not the repo.
