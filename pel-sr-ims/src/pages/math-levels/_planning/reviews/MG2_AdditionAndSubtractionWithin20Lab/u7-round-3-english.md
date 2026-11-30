# MG2 "Add, Take Away, and Make 10": Unit 7 English re-review, round 3 (final)

- **Lab:** MG2 "Add, Take Away, and Make 10" (ids `AdditionAndSubtractionWithin20Lab`). **Scope:** Unit 7 "Adding Ones to a Number" (`units/AddingTwoDigitOneDigit.tsx`, `units/AddingTwoDigitOneDigitTest.tsx`, Unit 7's 5 Module Test items, the captions and labels in `diagrams/BaseTenBlocks.tsx`), the shell home line, Unit 1's changed small-number-first Test item (`units/CountingOnAndBackTest.tsx:81–92`), and the Unit 7 section of `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`.
- **Round:** 3 (re-review, final). **Date:** 2026-11-29.
- **Grade assessed:** 1st, K–1 early-learner band (everything read aloud). Text a child might read alone is held to **grade-K.md**.
- **Inputs:** `u7-round-1-*.md`, `u7-round-2-english.md`, `u7-round-2-curriculum.md`, `u7-round-2-merged.md` (user decision honored: Key Idea "Keep the bigger number whole. Fill its ten if you can. Then add the rest."; step 1 prompt "How many more does 36 need to make 40?" kept the same in every bucket), `u7-round-2-fixes.md`.
- **Assumption (unchanged):** `FillTenPlayer` captions and step strips are `aria-hidden` and never spoken (`BaseTenBlocks.tsx:883, :888`). I read them as on-screen text.

## Method

- `node scripts/english-check.cjs --grade 1` on the shell, the Unit 7 unit and Test files, `BaseTenBlocks.tsx` and `CountingOnAndBackTest.tsx`: 172 strings, 13 flags. **0% over the limit** in task and after-answer text (median longest sentence 5 and 4 words). All 13 flags are known: 6 × *whole* ("keep … whole", user-approved); 3 × "times"/"numbers" in Unit 1 lines this round didn't touch; "10 of them" (always after 10 or more ones); "→" in the silent strip; the shell hero block (decided in round 1). One new flag: "How many of the N are left?" with N = 1 (E3-01).
- **Real values:** the **shipped** unit, Unit 7 Test and Unit 1 Test files were bundled with esbuild into the scratchpad (not the repo). 3,000 Practice problems per bucket per way, with the way picked through the real `WayPick` `onPick`. For each problem I printed every prompt, hint, Show me, done line, answer and named message (every value 0–999 into each `diagnose`), and the wrap-up. 1,871 distinct problems. I read the edge cases in full: 39 + 1, 11 + 9, 36 + 4 (land on a ten, both ways); 86 + 2, 81 + 1 (no new ten, both ways); 19 + 2, 54 + 9 (new ten, both ways); 9 + 65 (smaller first, both ways). The captions in `fillTenScenes` I read by hand at the same values.
- **Plurals and agreement:** right at every value ("1 box is empty", "1 fills the ten", "1 is the rest", "The 1 goes in", "81 has 1 one", "1 is not enough", "39 needs 1. Does the 1 go in?"). The one odd line is "How many of the 1 are left?" (E3-01).

---

## 0. Status of round 2's English fixes

| ID | Status | Notes |
|---|---|---|
| E2-01 total on screen early (land on a ten, Fill the ten) | **Fixed** | Done line is "36 needs 4 more." The `filled` scene's caption is "10!" with no strip; strip 1 "36 + 4 = 40" shows only at `end`. "make 40" in the step 1 prompt and gap caption stays, by the merged decision (same words in every bucket). Not re-reported. |
| E2-02 "4 is 4 and how many more?" | **Fixed** | Now "How many of the 4 are left?", hint "36 needs 4. Do all 4 go in?", Show me "The 4 fill the ten. 0 are left.", done line "0 are left." Two small leftovers: the N = 1 form (E3-01) and the silent caption "4 is 4 and 0." during this step's Show me (E3-02). |
| E2-03 Key Idea | **Fixed** (user wording) | "Keep the bigger number whole. Fill its ten if you can. Then add the rest." on the Key Idea (`:679`) and the Fill-the-ten Explore line (`:272`). *bigger*, not *big*. True on the 34 + 5 tab. |
| E2-04 no new ten, done line | **Fixed, but caused a new problem** (Polish) | "86 needs 4 more. 2 is not enough." then "So 86 + 2 = ?" reads well. The new named message for typing 90 ("The ten is not full. The tens stay the same.") also fires on the **Ones first** path, which never talks about filling a ten (E3-03). |
| E2-05 "20 and 0 is 20" | **Fixed** | "4 tens and 0 ones is 40." in Practice (`:531`) and the Explore end caption (`BaseTenBlocks.tsx:524`). |
| E2-06 "from" vs "of" | **Fixed** | "2 of the 5 fill the ten." / "1 of the 9 fills the ten." in captions and hints. |
| E2-07 CFU Q5 "2" twice | **Fixed** | "Watch: start with 58. 2 of the 4 fill the ten. 60. 2 more is 62." |
| E2-08 "That is the ones." | **Fixed** | "24 has 4 ones. Count the empty boxes." / "81 has 1 one. Count the empty boxes." |
| E2-09 "That is the ten." / "after 60" | **Fixed** | "That is 60. Add the rest too." / "You added all 9 to 60. Add just the rest." |
| E2-10 smaller first, keep vs start | **Fixed** | Fill-the-ten done line "Keep 65 whole. It is bigger." The spoken Show me on that path still says "Start with the bigger number: 65." (E3-04, Polish). |
| E2-11 hero "make ten" | **Fixed** in code | "Count on, make 10, solve stories, and learn what = means. Then add ones to a number like 38." The vocabulary list still quotes the old line (E3-05). |
| E2-12 vocabulary rows | **Partly fixed** | The Unit 7 rows match the code. The "Shell / all units" paragraph still quotes "make ten" at `:85` (E3-05). |

**Totals:** 9 Fixed · 1 Fixed, but caused a new problem · 1 Fixed in code (list behind) · 1 Partly fixed · 0 Not fixed.

---

## 1. Verdict

**Ready. No Blocker, Major or Minor findings remain.** Every round-2 English fix landed, and the land-on-a-ten path now reads in order without showing 40 before "So 36 + 4 = ?". What's left is 5 Polish items: one odd generated sentence ("How many of the 1 are left?"), one silent caption that still uses the old step-2 wording, one named message that borrows Fill-the-ten words on the Ones-first path, one keep/start mismatch in a Show me, and the vocabulary list's shell line.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| U7 Explore + Key Idea | Strong (0%) | Strong | Strong | n/a | Strong | OK (smaller-first tab shows "Start with …" and "Keep … whole" together: E3-04) |
| U7 CFU | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| U7 Practice | Strong (0%) | Strong (one odd N = 1 line: E3-01) | Strong (E3-03 Ones-first message) | n/a | Strong | Strong (no early total) |
| U7 Challenge | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| U7 Test | Strong (0%) | Strong | Strong | n/a (no stories) | Strong | Strong |
| Module Test (U7 items + changed U1 item) | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Shell home line | Strong | Strong | Strong | n/a | Strong | Strong |

## 3. Findings

**Counts:** Blocker 0 · Major 0 · Minor 0 · Polish 5.

### Unit 7 Practice

**E3-01 · Polish · "How many of the 1 are left?" (adding 1, landing on a ten)**
- **Where:** `AddingTwoDigitOneDigit.tsx:449` (step 2 prompt, `rest === 0`). Only when the kept number ends in 9 and 1 is added (39 + 1, 89 + 1): about 1 problem in 9 of the land-on-a-ten bucket, Fill the ten path. The fixer flagged it (round-2 fixes §6 item 2).
- **Real text (39 + 1):** "How many more does 39 need to make 40?" ✓ 1 → "**How many of the 1 are left?**" → "So 39 + 1 = ?"
- It is grammatical, but "of the 1 are" sounds wrong to the ear, and a listener may hear "of the one" as *the ones* (the place). The hint already has a singular form ("39 needs 1. Does the 1 go in?").
- **Breaks:** checklist §2 "Real values" (singular/plural after a generated number); english-learners.md (patterns that sound natural when spoken).
- **Rewrite (`n.add === 1` only; 2–9 keep "How many of the 4 are left?"):**
  - Prompt: `The 1 goes in the ten. How many are left?` (5 + 4 words). This states the action the picture is about to show, not the answer (0 still has to be worked out), and it uses the hop caption's own words ("The 1 goes in.").
  - Hint and named message for typing 1: `${n.big} needs 1. Look at the empty box.` ("39 needs 1. Look at the empty box."), since "Does the 1 go in?" now repeats the prompt.
  - Show me and done line unchanged ("The 1 fills the ten. 0 are left." / "0 are left.").
  - (Other option, the fixer's or curriculum's call: draw land-on-a-ten from ones 1–8, so 1 is never the number added in this bucket. 39 + 1 is still fair in the Unit Test.)

**E3-03 · Polish · Ones first, no new ten: "The ten is not full." uses Fill-the-ten words**
- **Where:** `totalDiagnose`, `AddingTwoDigitOneDigit.tsx:405`. Fires on both ways when the child types the next ten (86 + 2, typed 90).
- **Real text, Ones first:** "6 ones and 2 ones. How many ones?" ✓ 8 (done line "6 + 2 = 8.") → "So 86 + 2 = ?" → typed 90 → "**The ten is not full. The tens stay the same.**"
- On the Ones-first path the child never heard "fill the ten" or "the ten is not full"; that path's words are "No new ten this time" (its own step 1 Show me and the Explore line). *The ten* here could be heard as one of the tens sticks.
- **Breaks:** english-learners.md "Several words for one idea" (one path, one set of words).
- **Rewrite:** keep the line for Fill the ten. For Ones first: `No new ten this time. The tens stay the same.` (5 + 4 words, both lines already taught on this path).

**E3-04 · Polish · Smaller first, Fill the ten: the Show me says "Start with" after "Which number do you keep whole?"**
- **Where:** `AddingTwoDigitOneDigit.tsx:577` (Show me, the same for both ways); caption `BaseTenBlocks.tsx:482` (both ways); Explore line `:268` under the 5 + 38 tab, which shows beside the Fill-the-ten key line "Keep the bigger number whole. …".
- **Real text (9 + 65, Fill the ten):** "9 + 65. Which number do you keep whole?" → Show me (spoken) "**Start with the bigger number: 65.**" → done line "Keep 65 whole. It is bigger."
- Round 2 fixed the done line (E2-10); the spoken Show me between them still switches verbs.
- **Breaks:** english-learners.md (one pattern per step).
- **Rewrite:** Show me on the Fill path: `Keep the bigger number whole: ${n.big}.` ("Keep the bigger number whole: 65."). Ones first keeps "Start with the bigger number: 65." The silent swap caption and the Explore line may stay as they are (the Explore tab plays both ways), or follow the same rule if `way` is at hand.

### Picture captions (silent)

**E3-02 · Polish · "4 is 4 and 0." caption during step 2's Show me (land on a ten)**
- **Where:** `BaseTenBlocks.tsx:495` (`split` scene, `say: \`${add} is ${take} and ${rest}.\``). When `rest === 0` it reads "4 is 4 and 0." (36 + 4), "1 is 1 and 0." (39 + 1), "7 is 7 and 0." (CFU Q4 show-it, 53 + 7). It shows during the land-on-a-ten step 2 Show me (`gap` → `filled`), on the Explore 36 + 4 Fill-the-ten tab, and in CFU Q4's show-it.
- Step 2 now asks "How many of the 4 are left?" and the voice says "The 4 fill the ten. 0 are left.", so the caption is the one place the old "4 is 4 and …" sentence is left. A child who reads sees a third way of saying it. (The Break apart box's "4 = 4 + 0" with the dashed "0" spot is the picture's form and can stay.)
- **Breaks:** english-learners.md (one pattern per step); checklist §3 "Text vs. picture".
- **Rewrite (`rest === 0` only):** `All ${add} go in.` ("All 4 go in."; `add === 1`: "The 1 goes in."). The next captions then read "The 4 fill the ten." → "10!", which match the spoken Show me. It also matches the hint "Do all 4 go in?".

### Vocabulary list

**E3-05 · Polish · Shell line and rows to follow the fixes**
- `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`, "Shell / all units": change `Home "Count on, make ten, solve stories, …" (:85)` to `Home "Count on, make 10, solve stories, and learn what = means. Then add ones to a number like 38." (:89)`.
- Unit 7, after E3-01 to E3-04 are applied:
  - Row "How many of the 4 are left? / 0 are left.": add "(adding 1: 'The 1 goes in the ten. How many are left?')" and the caption "All 4 go in."
  - Row "86 needs 4 more. 2 is not enough. / The ten is not full. …": add "Ones first says 'No new ten this time. The tens stay the same.'"
  - Row "Start with the bigger number: 38. / Which number do you keep whole? …": note that the Fill-the-ten Show me says "Keep the bigger number whole: 65."

---

## 4. What's working well

- **The land-on-a-ten path reads in order now.** 36 + 4, Fill the ten: "How many more does 36 need to make 40?" → "36 needs 4 more." → "How many of the 4 are left?" → "0 are left." → "So 36 + 4 = ?". Nothing above the last box says 40 except the agreed "make 40". The Ones-first path ends "4 tens and 0 ones is 40.", the same as Fill the ten.
- **The no-new-ten path says why.** "86 needs 4 more. 2 is not enough." makes the "So" in "So 86 + 2 = ?" true. All 8 words are taught.
- **The Key Idea is true on every tab** with the user's "if you can", and it says *bigger*, like Units 1 and 2.
- **The named messages use the child's own numbers** and never state the answer: "54 has 4 ones. Count the empty boxes.", "That is 60. Add the rest too.", "You added all 9 to 60. Add just the rest.", "Keep the 8 tens too."
- **"of" everywhere** ("6 of the 9 fill the ten.", "2 of the 4 fill the ten."), so the hint, the caption and the CFU show-it say the same thing.
- **Unit 1's changed Test item** ("What is 6 + 13?", hint "Start at the bigger number.") is 4 words, uses Unit 1's own phrase, and draws only small 5–9 + teen 10–15 (totals ≤ 20). Unit 1 says "Start **at**" (counting on from a number) and Unit 7 says "Start **with**" (keeping a number); both are in the Module Test, but each fits its own picture, so no finding.
- **The shell home line** now writes "make 10", like the lab name and Units 2 and 5.
- **The Challenge** hint "Take 1 cube off the new ten." names the picture's top cube (6 words, all taught).

## 5. Out of my lane (for the curriculum checker)

- Land on a ten, Fill the ten: step 2's answer is always 0 once step 1 finds the gap equals the number added. That's a design choice from round 2 (same step count for both ways); the English is now fine.
- E3-01's other option (draw land-on-a-ten ones 1–8 only) is a pool change, not a wording change.
- Not yet seen on a real screen (fixer §5): the "10!" hold, the Challenge stick's fade and orange "9", and the new end captions.

## 6. Guideline gaps (proposed; not edited)

- **checklist.md §2 "Real values"**, add: "A generated '… of the N …' or 'all N' with N = 1 ('How many of the 1 are left?') sounds wrong even when it parses. Give N = 1 its own sentence ('The 1 goes in. How many are left?'). (From MG2 Unit 7 round 3, 2026-11-29; all grades.)"
- **checklist.md §3 "Switches"**, add: "When a step's wording changes for one case (e.g. rest = 0), change the silent caption that plays during that step's Show me too. (From MG2 Unit 7 round 3, 2026-11-29; K–2.)"
- **checklist.md §3 "Mode-dependent lines"**, add: "A named message shared by two ways must use words both ways teach, or be split by way. (From MG2 Unit 7 round 3, 2026-11-29; all grades.)"

## 7. What I could not check

- Real iOS Safari speech. I read the `mathSpeech.ts` rules and the read-aloud markup instead.
- The pictures on a real screen. Captions and strips were read as text at the edge values only.
- Real students.

The scratch bundle and script are in the session scratchpad, not the repo.
