# MG5 Place Value to 1000: round 1 merged fix list (2026-12-03)

- Inputs: `round-1-curriculum.md` (0 B · 3 M · 7 Mi · 6 P + C1-13..18), `round-1-english.md` (0 B · 8 M · 13 Mi · 5 P).
- Mr. Lee is away. "Ask user" items were **decided while Mr. Lee was away** from the saved rules → marked **[away]**.
- Constraint (unchanged): no edits under `MG2/`, shared files (`shared/*`), LAB_STATUS, glossary, rule files; do not touch the Even/Odd lab files. A needed shared change goes on the "to move to shared later" list.
- Totals: Fix 41 · Skip 5. Majors 11 (all Fix).
- Detail for each item is in the source report under the same ID; the agreed change below wins where they differ.

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C1-01 + builder #4 | Major | U1 Test `tensInQuestion`, `onesZeroQuestion`; U3 Check Q2 `ReadingWritingNumbers.tsx:134`; U4 `ComparingNumbers.tsx:139,152,185,198`, `placeCountStep:440`; Module Test | "How many tens are in 340?" is wrong once 14 tens = 140 is taught | Fix **[away]** (MG5 only; MG1 later) | Use the 2.NBT.1 frame: "340 = 3 hundreds, 4 tens and ☐ ones." / "506 = 5 hundreds, ☐ tens and 6 ones." / with blocks "How many sticks (tens) are there?". No "How many X are in N?" left in MG5. Note MG1's same wording for Mr. Lee. |
| C1-02 | Major | U2 Practice checkCount `CountingAndSkipCounting.tsx:400-436` | Story prints the typed answer when the count is right | Fix | Typed step asks one past the shown numbers in both cases ("What comes after 200?" → seq[2] + step); keep the "1100" diagnose in the wrong case. |
| C1-03 + C1-10 | Major | U4 Practice claim `:580-621`; placeCountStep prompts | Claim has no typed step; place counts are color copies | Fix **[away]** | Claim: typed count of the deciding place first (per C1-01 frame), then Yes/No, then sign. In the **prompt line only**, the two numbers' digits are plain (picture and story stay colored). |
| E1-01 | Major | U2 goal, tab labels, "Count by" picker; U3 "Count them by 1s"; U2 Test; U4 "two 9s" | Voice says "5 s" | Fix (local) | Use the lab's `BySkip` / `data-tts-say` spoken overrides everywhere a count-by word appears ("ones, twos, fives, tens, hundreds", "two nines"). Shared mathSpeech map → to move later. |
| E1-02 | Major | `WordsColored` `MovingPictures.tsx:329-356` | Hyphen read as a pause | Fix | Wrap in `<span data-tts-say={numberWords(n)}>`. |
| E1-04 | Major | U1 Check Q2, Practice digitWorth, Test | *worth* untaught | Fix | Build 342 gets a frame "The 4 is worth 40." (and "The 3 is worth 300."); Now you try line "The 1 is worth 10." style; vocabulary. |
| E1-05 | Major | U1 Check prompt + Practice regroup | "went into" | Fix | "10 tens made the hundred." |
| E1-06 + E1-07 + E1-25 | Major | U1 Test, Module Test; Practice Show me `HundredsTensOnes.tsx:501,516`; is/are lines | "1 hundreds", "1 tens are 10" | Fix | Move plain `hundredsW/tensW/onesW` to `logic.ts` (no color), use in every Test string; "1 ten is 10"; *are* with plural, *is* with 1. |
| E1-08 + E1-03 | Major | U3 Check Q3, 4 Practice buckets, 3 U3 Test items, 2 Module Test items | "Which words say 706?" answerable by ear | Fix **[away]** | Voice says the digits one at a time: `data-tts-say="Which words say 7, 0, 6?"`; screen keeps "706". Choices-not-read (E1-03) is a shared KCheck gap → to move later; with this change it is no longer a giveaway. |
| E1-09 | Major | U4 Test "Read it"; U4 Check Q4 picture | Voice reads the sign → gives the answer | Fix | Sign silent: `<span data-tts-say="this sign">`; Test prompt becomes JSX. |
| E1-23 + E1-22 | Major | U1 Key Idea, Practice title, U4 title, Check reasons, U3 Test hint; "big digits" | *digit* untaught; "big digits" vs "big squares" | Fix | Teach once in U1 Explore: "215 has 3 digits: 2, 1 and 5." (caption + key idea); add to vocabulary; replace "big digits" per E1-22's rewrite. |
| C1-04 | Minor | U2 Check Q4 `:168,:179` | Nudge counts to the answer | Fix | "Start at 33. Count on 5. 34, 35 …" (stop after 2); full count stays in show-it. |
| C1-05 | Minor | Shell `:115` | Star rule misstated | Fix | "Solve each kind of problem 2 times with no help. Only Mixed problems give stars." |
| C1-06 + E1-16 | Minor | U2 goal `:452` | Leaves out 2s | Fix | "Count to 1000 by 1s. Count by 2s, 5s, 10s and 100s." (spoken via BySkip). |
| C1-07 | Minor | U2 Test `skip100ChoiceQuestion` vs Practice | Test asks by 100s from 347; Practice never does | Fix | Add 100 to `offsetStart` pool (start 101–599 not a multiple of 100, end ≤ 999); hint "Count on 100. Only the hundreds change." |
| C1-08 | Minor | U4 formCompare `:527-533` | Almost always decided by hundreds | Fix | Pick from pairDiffHundreds/Tens/Ones; random which one is in words. |
| C1-09 | Minor | U3 253 example + Key Idea | "expanded form" never named | Fix **[away]** | Name it once: "253 = 200 + 50 + 3. This way is called expanded form." Questions keep "parts". Vocabulary. |
| C1-11 + E1-26 | Minor | `_planning/Grade-2/PlaceValueTo1000Lab/` | No vocabulary.md | Fix | Write in MG1's format with the words both reports list (big square/stick/cube, hundred, digit, place, worth, No tens, parts, expanded form, count by, skip-count, greater/less/equal, open side, point; MG1 words reused). |
| C1-12 | Minor | `buildFrames` `MovingPictures.tsx:128` | Flats before "10 tens make 100" | Fix | First flat frame caption: "A big square is 10 tens. 100." |
| C1-13 | Polish | U1 Test `tensToNumberQuestion` | 2 choices when T = 20 | Fix | Second distractor when L = 0 (e.g. 2000 or H×100 + 10). |
| C1-14 | Polish | Module Test by-100s | Always 700, 800, 900 | Fix | Randomize the start 300–700, end ≤ 1000. |
| C1-15 | Polish | U2 Now you try "Start at" | 1-step stepper over 0–996 | Fix | Preset starts (47, 195, 290, 594) and/or step by the count-by amount. |
| C1-16 | Polish | `compareFrames` `:452` | No ones / equal branch | Fix | Add both branches. |
| C1-17 | Polish | U4 Q2/Q4 2-button follow-ups | Can try both | Skip | Follows real typed work; acceptable (as MG1 U4, MG2 U5). |
| C1-18 | Polish | Violet jobs | Answer box tone | Skip **[away]** | Keep violet for rings/hops (MG1 convention); answer-box tone is shared KCheck. |
| E1-10 | Minor | `HundredsTensOnes.tsx:561` | "20 tens … and some more" | Fix | L = 0 branch: "10 tens make 1 hundred. 20 tens make 2 hundreds." |
| E1-11 | Minor | Echo questions | "10 tens make how many?" | Fix | Per E1-11's rewrites (question word first). |
| E1-12 | Minor | U2 offset reasons | 3 sentences + hidden clause | Fix | "This count starts at 23, not 0. Add 5 to 33." |
| E1-13 | Minor | U2/U4 claim praise | "Yes! He is not right." | Fix | "Good! Sam made a mistake. After 199 comes 200." / "Good! Mia made a mistake. 299 is less than 301." |
| E1-14 | Minor | U2 wrap-up `:439` | Verb changes | Fix | "{name} should count {seq}. Not {shown[2]}." |
| E1-15 | Minor | U2 Now you try note `:292` | Untrue for 100s | Fix | Mode-specific note per E1-15 (100s: "You passed a new hundred. One more big square."). |
| E1-17 | Polish | Practice label `:468` | "&" silent | Fix | "Counting and Skip-Counting". |
| E1-18 | Minor | `partsSentence` hint `:406-409` | Contradicts at zero | Fix | Per E1-18 rewrite. |
| E1-19 | Polish | U3 Check Q2 praise `:143` | Idiom | Fix | "Yes! 0 tens. The 0 shows there are no tens." |
| E1-20 | Minor | U4 goal `:633` | Bare signs spoken | Fix | "Which number is greater? Show it with a sign." |
| E1-21 | Minor | U4 Explore/Key Idea | *greater* replaces MG1's *bigger* | Fix | One line in the signs example + key idea: "Greater means bigger." |
| E1-24 | Minor | U4 `:353` | Relative clause | Fix | "Now you try. Make two numbers. Then tap a sign to put between them." |
| E-lane: 3-digit KCheck box | — | `KCheck.tsx:388` (shared) | 4-digit mistakes can't be typed | Skip (shared) | To move to shared later (allow 4 digits); leave the reasons in place. |
| E-lane: U3 Q3 follow-up pictures | Minor | U3 Check Q3 follow-ups | Blocks show the typed answer | Fix | Follow-up steps show no blocks for the number being typed (plain or hidden until answered). |
| E-lane: U2 Q2 twin look | Minor | U2 Check Q2 twin follow-up | No Look here | Fix | Add `look` like the first question's follow-up. |
| E-lane: U4 Test hint | — | U4 Test | Hint not shown in Tests | Skip | No effect today. |

## Proposed rule / guideline changes (wait for Stage 6)
Curriculum: 3 builder rules in `round-1-curriculum.md` §7 (see there; tag source MG5 Place Value).
Plus: "Ask place questions with the standard's frame (340 = 3 hundreds, 4 tens and ☐ ones), never 'How many tens are in 340?', once a lab teaches regrouping." (from C1-01; grades 2+).
English: 4 lines in `round-1-english.md` §6 (count-by voice, hyphen voice, sign voice, digit/worth/greater teaching).

## To move to shared later (after the MG2 review)
- mathSpeech: 0s–9s, 1s, 2s, 5s, 100s spoken words (E1-01).
- KCheck: read pick choices with the question (E1-03); allow 4-digit typing (lane item).
- From the build: hundreds tone (green `qh`), flat + bundling players, see `round-0-build.md`.

## Fixer "Needs decision" answers (2026-12-03, decided while Mr. Lee was away) [away]
1. "We call this expanded form." (active voice; grade 2 has no passive) — accepted.
2. Explore tab names spelled out ("By hundreds to 1000", "By fives from 47") until the shared voice map is in; revisit then — accepted.
3. For Mr. Lee: MG1 still asks "How many tens are in 36?" (`MG1/PlaceValueTo120Lab/units/TensAndOnes.tsx:61, :117`) — left for him.
