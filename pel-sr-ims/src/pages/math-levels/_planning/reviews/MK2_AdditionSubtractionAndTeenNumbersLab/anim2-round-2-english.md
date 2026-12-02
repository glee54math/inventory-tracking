# MK2 Units 2, 3, 5 Explore moving pictures: English review, round 2 (re-review)

- **Lab:** MK2 Addition, Subtraction and Teen Numbers (Units 2, 3, 5 moving pictures, plus every line changed by the round 1 fixes)
- **Round:** 2 (anim2) · **Date:** 2026-12-02
- **Grade assessed:** Kindergarten (non-readers, iPad, audio-first). No younger grade file, so K limits apply to everything: spoken sentences of 8 words or fewer, one idea, nothing the child must read.
- **Inputs:** `anim2-round-1-merged.md` (Mr. Lee: Two colors counts on everywhere + a new carousel example; Who has more? rows start apart and slide on "Line them up."), `anim2-round-1-fixes.md`, my `anim2-round-1-english.md`.
- **Code read:** `MK2/.../diagrams/StoryPlayers.tsx`, `diagrams/SplitGroup.tsx` (numbering), `units/WordProblemsWithin10.tsx`, `units/WordProblemsWithin10Test.tsx`, `units/DecomposingNumbers.tsx`, `units/FastFactsWithin5.tsx`, `shared/anim/voice.tsx`, `shared/anim/timing.ts` (`useSteps` `startAt`), `shared/anim/PartsPlayers.tsx` (`TakeOutPlayer`), `shared/anim/ExploreCarousel.tsx` (`lookFrom`), `_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md`.
- **How the voice was checked:** I copied the kit's `spokenCaption` rule (voice.tsx:95) into a scratch script, rebuilt each player's step list from the code (including the before caption, `speak` overrides and the `lookFrom` start), dropped repeats as StepSay does, and ran every spoken line through the real `speakableText` (mathSpeech.ts, bundled with esbuild).
- **Script pass:** `node scripts/english-check.cjs --grade K` on the 5 changed files: 174 strings, **0% over the length limit** (median longest sentence 4 words). 11 flags, all older lines not changed this round: "How many in all?" / "Count on to the number in all." (in all is taught, vocabulary.md line 5), "Whose row is longer?" (kept in earlier rounds), and "1 points" candidates that are all guarded by `count()`.

## What the child hears now (simulated)

| Example | Heard, in order |
|---|---|
| Unit 2 · More come | "6 birds." "2 more come." "Start at 6. Count on." "7." "8." "6 plus 2 equals 8." |
| Unit 2 · More come, **Look here** (`lookFrom: 2`) | "6 birds." "2 more come." "Start at 6. Count on." "7." "8." "6 plus 2 equals 8." |
| Unit 2 · Some go | "9 dots." "Take away 3." "Count the dots left. 1." "2." … "6." "9 minus 3 equals 6. 6 are left." |
| Unit 2 · **Two colors** (new) | "6 blue. 3 orange." "Start at 6. Count on." "7." "8." "9." "6 plus 3 equals 9." |
| Unit 2 · Who has more? | "Zoe has 7. Ben has 4." "Line them up." "1." "2." "3." "4." "Look at the extras. Zoe has more." |
| Unit 3 · 8 (and its Look here, `lookFrom: 1`) | "8 is 7 and 1." "Move one dot." "8 is 6 and 2." "Move one dot." "8 is 5 and 3." "Many ways make 8!" |
| Unit 3 · 4 | "4 is 3 and 1." "Move one dot." "4 is 2 and 2." "Move one dot." "4 is 1 and 3." "Many ways make 4!" |
| Unit 5 · Add | "2 plus 1." "Start at 2. Count on." "3." "2 plus 1 equals 3." |
| Unit 5 · Take away (now 3 − 2) | "3 dots." "Take away 2." "Count the dots left. 1." "3 minus 2 equals 1. 1 is left." |

Every count says only the newest number. Every caption is 1 to 6 words. "Line them up." is said once.

## 0. Status of last round's English fixes

| ID | Was | Status | Checked at |
|---|---|---|---|
| E1-01 | "Line them up." spoken twice | **Fixed.** Pair steps speak `"1."`, `"2."` … (shown caption keeps "Line them up: 1, 2"). Heard: "Line them up." "1." "2." "3." "4." | StoryPlayers.tsx:388 |
| E1-02 | "Line them up." over rows already lined up | **Fixed** (Mr. Lee's option 1). Ben's row starts spread to Zoe's length (`spreadX`) and slides into line on step 0, "Line them up.", so the words are now true. Before caption "Zoe has 7. Ben has 4." over the spread rows. | StoryPlayers.tsx:329–336, 341–346 |
| E1-03 | More come Look-here skipped "2 more come." | **Fixed.** `lookFrom: 2`; the play now says "6 birds." (before caption) "2 more come." then counts on. | WordProblemsWithin10.tsx:185 |
| E1-04 | U5 Look here "Some go away." | **Fixed.** "Look here. Count the dots left." (same as Unit 2's take-away Look here). | FastFactsWithin5.tsx:42 |
| E1-05 | U3 8 key line "There are many ways." | **Fixed.** "… 8 is 6 and 2. Many ways make 8!" | DecomposingNumbers.tsx:203 |
| E1-06 | Key lines out of play order | **Fixed.** "Start at 2. Count on. 2 + 1 = 3." · "3 dots. Take away 2. 3 − 2 = 1." · "9 dots. Take away 3. 9 − 3 = 6. 6 are left." All follow the play. | FastFactsWithin5.tsx:182, 190; WordProblemsWithin10.tsx:193 |
| E1-07 | "1 orange dots" (aria-label) | **Fixed.** `dots()` in the aria-label and the before caption (`noun ?? dots(a)`). | StoryPlayers.tsx:49, 128, 179 |

**7 of 7 Fixed, 0 Not fixed, 0 caused a new problem.**

Curriculum fixes with new English, also checked:

| ID | New text | English verdict |
|---|---|---|
| C1-01 (decision 1) | CFU 3 "A jar has marbles. 4 are blue. 3 are orange. How many in all?"; nudge "Start at the 4 blue marbles. Count on."; show-it "Watch and listen: start at 4. Count on: 5, 6, 7."; praise "Yes! 4 + 3 = 7 marbles."; Look here "Look here. Start at the blue dots. Count on."; try-it "Start at {a}. Count on. {a} + {b} = {t}."; Practice hint "Start at {a}. Count on." + Show me "Start at {a}. Count on: …"; Test hint "Start at {a}. Count on."; new carousel example; Key Idea | Good overall; same pattern as Unit 1 and "More come". Four small items: E2-08 (Key Idea), E2-09 (carousel "6 blue."), E2-10 (CFU 3 why line). |
| C1-02 | Missing part hint "Start at {a}. Count on to {total}."; Show me "Start at {a}. Count on: …. That is {b} orange."; try-it "Start at {b}. Count on to {a}. {a} − {b} = {left}." | Good. One wording item: E2-11. |
| C1-06 | U3 try-it spot "Count the orange dots. 9 is 2 and 7." (orange numbered 1…7) | Good; numbers are not Check 1's (7 is 4 and 3). The Look-here line that points here now names the same action differently: E2-12. |
| C1-08 | U5 take-away 3 − 2 | Good (see table above). |
| C1-03 / C1-04 | Colored caption numbers and names; rows chunked by 5 | No English change; captions read the same. |

## 1. Verdict

**Ready.** No Blocker or Major. Every round 1 English item is fixed, and the new Two colors text uses the same short count-on pattern as "More come". What's left is one Minor (the Unit 2 Key Idea asks an either/or question that hides an "if") and five Polish items that line up the wording of one idea across Explore, CFU and Practice.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 2 carousel (More come, Some go, Two colors, Who has more?) | Strong (0% over) | Strong | Strong | Strong | Strong | OK |
| Unit 2 CFU 3, try-its, Practice, Test, Key Idea (changed lines) | Strong (0% over) | OK (E2-08) | Strong | Strong | Strong | OK |
| Unit 3 carousel + try-it spot | Strong (0% over) | Strong | Strong | n/a | Strong | OK (E2-12) |
| Unit 5 carousel + Look here | Strong (0% over) | Strong | Strong | n/a | Strong | OK |
| StoryPlayers.tsx | Strong (0% over) | Strong | Strong | n/a | Strong | OK |

## 3. Findings

### Unit 2: Story problems

**E2-08 · Minor · Key Idea asks "More come, or two colors?" as a hidden "if"**
- **Where:** `units/WordProblemsWithin10.tsx:638` (`keyIdea`). App: MK2 → Unit 2 → the Key Idea box (read aloud).
- **Text:** "Listen to the story. Look at the picture. More come, or two colors? Start at the blue. Count on."
- **Why it's hard:** The child hears an either/or question with no answer slot, then an order. What it means is "*If* more come, or *if* there are two colors, start at the blue." That is an if/then in disguise (grade-K.md → Grammar: not yet *if / then*). A child may try to answer "two colors!" and miss the rule. "The blue" with no noun is also new here; everywhere else says "the blue dots".
- **Breaks:** grade-K.md → Grammar "not yet: if / then"; english-learners.md → same pattern every time ("Start at the blue dots. Count on." is the Look-here line).
- **Rewrite** (keeps the count-on rule, 4 sentences of 3–5 words): "Listen to the story. Look at the picture. To add, start at the blue dots. Count on."
  Or, if "to add" feels like a second hidden "if": "Listen to the story. Look at the picture. Start at the blue dots. Count on." ("Add" is already taught in this unit's "Add, or take away?" step.)

**E2-09 · Polish · The Two colors carousel says "6 blue. 3 orange." Everywhere else says "4 are blue. 3 are orange."**
- **Where:** `diagrams/StoryPlayers.tsx:125` (step 0 / before caption, `kind === "together"`), key line `units/WordProblemsWithin10.tsx:200`. App: MK2 → Unit 2 → Explore → Watch → "Two colors" (also the CFU 3 Look-here play).
- **Text:** "6 blue. 3 orange."
- **Compare:** CFU 3 "4 are blue. 3 are orange."; try-it `nIs(a) blue. nIs(b) orange.`; Practice `${nIs(a)} blue. ${nIs(b)} orange.`; Test "… 4 are blue. 3 are orange. How many in all?"
- **Breaks:** english-learners.md → the same sentence pattern every time (the Look here sends the child from CFU 3's "4 are blue" to this play).
- **Rewrite:** caption `` <>{A(a)} {a === 1 ? "is" : "are"} blue. {B(b)} {b === 1 ? "is" : "are"} orange.</> `` → "6 are blue. 3 are orange." (6 words); key line "6 are blue. 3 are orange. Start at 6. Count on. 6 + 3 = 9." Update the vocabulary.md line 35 quote to match.

**E2-10 · Polish · CFU 3 wrong-answer line "Count on the 3 orange too."**
- **Where:** `units/WordProblemsWithin10.tsx:111` (`why[4]`). App: MK2 → Unit 2 → Check 3 (marbles) → type 4.
- **Text:** "That is the blue. Count on the 3 orange too."
- **Why:** "Count on" + an object is the everyday phrase "count on (someone)" = rely on. And "the 3 orange" leaves out its noun. The other wrong-answer line (`why[3]`) already uses the lab's pattern.
- **Breaks:** english-learners.md → phrasal verbs (one meaning per lab); same pattern every time.
- **Rewrite:** "That is the blue. Start at 4. Count on." (does not state 7; matches `why[3]` and the nudge).

**E2-11 · Polish · Missing-part Show me ends "That is 4 orange."**
- **Where:** `units/WordProblemsWithin10.tsx:523` (Practice `putTogetherAddend`, Show me). App: MK2 → Unit 2 → Practice → a "The rest are orange" story → "How many are orange?" → Show me.
- **Text:** "Start at 3. Count on: 4, 5, 6, 7. That is 4 orange."
- **Why:** "That is 4 orange" is not a sentence pattern the lab uses; the story the child just heard says "3 are blue. The rest are orange." and the question asks "How many are orange?". (It is Show me, so stating the answer is allowed.)
- **Rewrite:** `That is` → use `nIs(b)`: "Start at 3. Count on: 4, 5, 6, 7. 4 are orange." (b = 1: "1 is orange.")
- **Related (optional):** the try-it line `WordProblemsWithin10.tsx:324` "Start at 3. Count on to 7. 7 − 3 = 4." could add "4 are orange." at the end, so the child hears what the 4 is. Not required.

### Unit 3: Break apart

**E2-12 · Polish · Look here says "Count the other part." The spot it lights says "Count the orange dots."**
- **Where:** `units/DecomposingNumbers.tsx:33` (`LOOK.split.say`), spot `DecomposingNumbers.tsx:266–273`. App: MK2 → Unit 3 → Check 1 ("7 is 4 and how many more?") → miss once → Look here.
- **Text heard:** "Look here. Count the other part." then the lit spot shows "Count the orange dots. 9 is 2 and 7." with the orange dots numbered (new in C1-06).
- **Why:** two names for one action in one moment; the Check's own nudge also says "Count the orange dots." "The other part" asks the child to work out which part is "other".
- **Breaks:** english-learners.md → one wording per idea.
- **Rewrite:** "Look here. Count the orange dots."

**E2-13 · Polish · The "4" key line has no ending line; the "8" one does**
- **Where:** `units/DecomposingNumbers.tsx:209`. App: MK2 → Unit 3 → Explore → Watch → "4".
- **Text:** "4 is 3 and 1. 4 is 2 and 2. 4 is 1 and 3." (The play's last caption is "Many ways make 4!"; the 8 line now ends "Many ways make 8!" after E1-05.)
- **Rewrite:** "4 is 3 and 1. 4 is 2 and 2. 4 is 1 and 3. Many ways make 4!"

### Unit 5: Fast facts
No new findings. "Look here. Count the dots left." lands on a play that says "Count the dots left. 1." "3 dots. Take away 2. 3 − 2 = 1." matches the play.

### Checked and kept
- Who has more?: before "Zoe has 7. Ben has 4." over spread rows → "Line them up." as they slide → "1." … "4." → "Look at the extras. Zoe has more." All true to the picture now.
- Two colors Look here = More come Look here ("Look here. Start at the blue dots. Count on."): one line for one strategy, good.
- Test hint `Start at ${a}. Count on.` (WordProblemsWithin10Test.tsx:73): matches Practice. Missing-part Test hint "Count on to the number in all." is older, unchanged, and fine for a Test (little scaffolding).
- Generated lines at the edges: a = 1 gives "1 is blue." and "Start at 1. Count on." (grammatical); b = 1 gives "Start at 5. Count on: 6." (one number).
- No carousel or try-it number matches a Check answer (U2: 5, 4, 7, Mia, Ana; U3 Check 1: 3; U5: 5 − 2, 4 − 1).

## 4. What's working well
- Count-on now sounds the same in all four Unit 2 places a child meets it (carousel, Look here, CFU, Practice) and in Units 1, 4 and 5.
- The spoken caption rule works on every new step: no repeated lines, only the newest number in counts.
- The Look-here plays start where they should and always say the line that brings in the counted dots.
- "Line them up." is now true when it is said.

## 5. Out of my lane
- **Two colors: the orange dots look like they "come".** In `JoinStoryPlayer` the orange dots are placed `inside` only when `!before && s.inside` (StoryPlayers.tsx:195–197). For `together`, the before frame (the poster before Play, and the start of every replay) draws the 3 orange dots outside the box, past the stage width (`stageW = boxW + 18`, `outsideX = boxW + 26`, line 169–170), and they slide in as the voice says "6 blue. 3 orange." That is the "More come" motion on a story that is supposed to be already together. Suggest `inside = kind === "together" || (!before && s.inside)`. Not seen in a browser; read from the code.
- Unit 5 "Now you try" take-away still opens on 4 − 3 (fixer's note), in the Check's 4 − 1 family.

## 6. Guideline gaps
- **english-learners.md, "What hurts" → phrasal verbs, add:** "*Count on* is a math phrase in K–1. Don't give it an object ('Count on the 3 orange'): that is the everyday *count on* = rely on. Say 'Start at 4. Count on.' (from MK2 anim2, 2026-12-02; K–2)"
- **grade-K.md, Grammar "Not yet", add:** "An either/or question used as a rule ('More come, or two colors? Start at the blue.') is an *if* in disguise. Say the action only. (from MK2 anim2, 2026-12-02; K–1)"
- My round 1 proposals (checklist.md Voice row; Look-here starts row) are still waiting for Mr. Lee.

## 7. What I could not check
- Real iPad speech and timing, including whether the before caption is heard before a Look-here jump to `lookFrom`.
- The Two colors before frame in a real browser (the Out-of-my-lane item is from the code).
- Real Kindergarten listeners.
