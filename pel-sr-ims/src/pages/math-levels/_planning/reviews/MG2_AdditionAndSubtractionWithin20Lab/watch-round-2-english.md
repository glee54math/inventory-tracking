# MG2 Add, Take Away, and Make 10: Explore "Watch" side by side, English review, round 2

- **Lab:** MG2 `AdditionAndSubtractionWithin20Lab`, Units 1–6, **Explore only**: Watch pair carousels (key `say` lines, tab labels, side titles, spoken `StepSay` captions, including the new `KeepBreakFrames captions`), "Now you try", and the Check "Look here" labels and lines (`LOOK`).
- **Round:** 2 (re-review). Inputs: `watch-round-1-merged.md`, `watch-round-1-fixes.md` (with Mr. Lee's two answers at the end), my `watch-round-1-english.md`.
- **Date:** 2026-12-03
- **Grade assessed:** 1st (grade-1.md); Kindergarten (grade-K.md) for anything read alone. Audio-first, iPad.
- **Assumption (checked again in code):** an example's key `say` line is on screen only (`ReadAloud` with a speaker icon, `ExploreCarousel.tsx:440-444`, `:471-475`); it is spoken only if the student taps the speaker. What plays by itself is the `StepSay` captions. `mathSpeech.ts:54` speaks "=" as "equals".
- **Not a finding by decision:** counts that pass through a Check answer (E1-07 / C1-13, "leave as is").

## 0. Status of round-1 English items

| ID | Sev | Status | What I checked |
|---|---|---|---|
| E1-01 | Major | **Fixed** | `KeepBreakFrames captions` (`diagrams/KeepBreakFrames.tsx:410-428`, `:498`): Watch left now speaks "4 + 7." → "Keep the bigger number whole: 7." → "Break apart 4. Fill the ten first." → "7 + 3 = 10." → "10 + 1 = 11." Now you try "Making ten" is inside `SpeakSteps` (`MakingTenAndDecomposing.tsx:549-551`), so ▶️ Play speaks "9 + 4. Keep 9 whole." etc. (beats 0 and 1 have the same text there; `StepSay` doesn't repeat it, `voice.tsx:167`). All lines ≤ 7 words, no Check answer (6, 1, 15, 2, 4, 14). |
| E1-02 | Minor | **Partly fixed** | The on-screen key line now says it: "4 + 7. 7 is closer to 10. Keep 7 whole. Break apart the 4." (`MakingTenAndDecomposing.tsx:363`). But the *spoken* captions never say "closer to 10"; the student who hears "Look here. Which number is closer to 10?" then hears "Keep the bigger number whole: 7." See **E2-01**. |
| E1-03 | Minor | **Fixed** | "The total is 13. Take away the 6 green. The rest are orange." (`PutTogetherCompareWordProblems.tsx:240-244`); left says "…to find the total." Matches the picture's "Start at the total" and the "Total" box. |
| E1-04 | Minor | **Fixed** | Row 2 left label and title "Get to 10" (`FluencyFactsWithin20.tsx:473`, `:487`), same as `LOOK.takeTen` and Unit 2. |
| E1-05 | Minor | **Fixed** | Same total tab runs 6 + 7 → 5 + 8 → 4 + 9 (`MakingTenAndDecomposing.tsx:408-420`); green gives one to orange, the same way as "➡️ Move one over" (green = `s1 - moved`). |
| E1-06 | Minor | **Fixed (Mr. Lee's wording)**, new gap | Line is now "Lily has 8. Ben has 3. Match them up. How many more? How many fewer?" (`:257`). Both words are on screen. But nothing *spoken* answers in those words: the picture ends "5 extras. The gap is 5." See **E2-02**. |
| E1-07 | Minor | Skip (decision) | Left as is. |
| E1-08 | Polish | **Fixed by removal** | The totals it would color are gone from the lines (C1-15). The new U5 line colors the rest (3) purple like the strip. |
| E1-09 | Polish | **Fixed** | `SideTitle` above each side in U1 (`CountingOnAndBack.tsx:228`, `:247`), U2 (`:373`, `:403`), U3 (`:242`, `:253`), U4 (`:232`, `:248`). The Look-here labels now find their words at the target. |
| E1-10 | Polish | **Fixed** | Past 10: on screen "Then add the rest.", spoken "8 + 5. Make 10 first. Then add the rest." (`FluencyFactsWithin20.tsx:436`). |
| E1-11 | Polish | **Fixed** | Row 1 tab label "Show" (`:362`); "Adding" is now said once. Row 2 has no tabs, so its label "Taking away" is not drawn (`ExploreCarousel.tsx:480`). |
| E1-12 | Polish | **Fixed** | Unit 2 pair tab "Add and take away" (`:355`). |

**Round 1: 9 Fixed (incl. E1-06 as Mr. Lee worded it, E1-08 by removal) · 1 Partly (E1-02) · 0 Not fixed · 1 Skip by decision (E1-07). New problems caused by fixes: 2 (E2-02 from E1-06's new line; E2-03 from C1-04's new Unit 6 line).**

## 1. Verdict

The Watch wording is ready. Every new sentence is short (≤ 10 words, most ≤ 6), uses grade-1 grammar, and the colors and side names match the pictures. Unit 2's left example now talks, which was the one Major. What is left is Minor: the spoken Unit 2 steps don't say "closer to 10" (the word its Look here asks about), the Compare tab asks "how many more / fewer" but the voice only answers "the gap is 5", and Unit 6's new key line writes a false sentence with "=", which the speaker reads as "equals".

**New findings: Blocker 0 · Major 0 · Minor 3 · Polish 3**

## 2. Scorecard (Watch + Now you try + Look here)

`node scripts/english-check.cjs --grade 1` on the six units + `KeepBreakFrames.tsx`: 375 strings, **0% over the limit** in every kind; the 15 flags are all older strings (whole/hole on "keep … whole", "them" in Match them up, "start" in Unit 3, "in all" in a Practice prompt) and were accepted before.

| Unit | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| 1 Counting On and Back | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| 2 Making Ten | Strong (0%) | Strong | Strong | n/a | OK (E2-01) | OK |
| 3 Add To / Take From | Strong (0%) | Strong | Strong | Strong | Strong | OK |
| 4 Put Together / Compare | Strong (0%) | Strong | Strong | Strong | OK (E2-02) | Strong |
| 5 Fast Facts | Strong (0%) | Strong | Strong | n/a | Strong (E2-05 polish) | OK |
| 6 Equal Sign | Strong (0%) | OK (E2-03) | Strong | n/a | OK (E2-03) | Strong |

## 3. Findings

### Unit 2: Making Ten (`units/MakingTenAndDecomposing.tsx`, `diagrams/KeepBreakFrames.tsx`)

**E2-01 · Minor · The spoken steps don't say "closer to 10", the words its Look here asks about** (E1-02 partly fixed)
- **Where:** Watch left, `KeepBreakFrames` caption beat 1 with `smallFirst`, `diagrams/KeepBreakFrames.tsx:420-421`. Look here `LOOK.keep` (`MakingTenAndDecomposing.tsx:38`): say "Look here. Which number is closer to 10?"
- **The text (spoken):** "4 + 7." → "Keep the bigger number whole: 7." → "Break apart 4. Fill the ten first." → … The words "closer to 10" are only in the on-screen key line, which is not spoken.
- **Breaks:** README idea 1 (by ear first); checklist §3 "Text vs. picture" (the Look-here line must match what it opens); merged list C1-01 + E1-01 ("closer to 10" said if the Look here asks it).
- **Rewrite (`KeepBreakFrames.tsx:421`, smallFirst branch only):**
  `` `${big} is closer to 10. Keep ${big} whole.` `` → spoken "7 is closer to 10. Keep 7 whole." (two sentences, 5 and 3 words). It now says the key line's own words. It doesn't name 6 (Q1's answer). `smallFirst` is used only by this Watch example, so nothing else changes. (If Mr. Lee wants "bigger" kept too: "7 is bigger. It is closer to 10. Keep 7 whole.")

**E2-04 · Polish · Key line and caption differ by one word**
- **Where:** key line `MakingTenAndDecomposing.tsx:363` "…Break apart the 4."; spoken caption `KeepBreakFrames.tsx:425` "Break apart 4."
- **Rewrite:** key line `"4 + 7. 7 is closer to 10. Keep 7 whole. Break apart 4."` (tones unchanged). Same words seen and heard (english-learners.md, one phrase per idea).

### Unit 4: Put Together / Compare (`units/PutTogetherCompareWordProblems.tsx`, `diagrams/JoinAnimations.tsx`)

**E2-02 · Minor · The Compare tab asks "How many more? How many fewer?" but the voice answers only "The gap is 5"** (from E1-06's new line)
- **Where:** Compare tab key line `PutTogetherCompareWordProblems.tsx:257` (on screen only). The picture `CompareLoop mode="gap"`, last caption `JoinAnimations.tsx:699`: "5 extras. The gap is 5." Q4 and Q5's Look here (`ptc-diff`) open this tab; Q5 asks "How many fewer…?"
- **The text heard by an audio-first student:** "Look at the two rows. / Match them up. / Count the extras: 1, 2, 3, 4, 5 / 5 extras. The gap is 5." The words *more* and *fewer* are never heard here; the student must link "gap" to "more" and "fewer" alone.
- **Breaks:** traps §4 / grade-1.md "More is not a signal to add" (how many more and how many fewer are the same gap; say both with the picture); README idea 1 (by ear first).
- **Rewrite (keeps Mr. Lee's key line and C1-15: the picture gives the result, the line only asks):** an opt-in prop on `CompareLoop`, e.g. `moreFewer`, used only by the Watch tab (`PutTogetherCompareWordProblems.tsx:264`). With it, the last gap caption (`JoinAnimations.tsx:699`) becomes:
  `<>{diff} {extrasWord(diff)}. <Name r={big} /> has {diff} more. <Name r={small} /> has {diff} fewer.</>`
  → "5 extras. Lily has 5 more. Ben has 5 fewer." (three sentences, ≤ 4 words each; colors from `Name`). 5 is not a Unit 4 Check answer (9, 4, 1, 4, 4). CFU and Now you try "gap" stay as they are.

### Unit 6: Equal Sign (`units/EqualSignAndEquations.tsx`)

**E2-03 · Minor · The new left key line writes a false sentence with "=", and the speaker reads it "6 plus 3 equals 5 plus 3?"** (from C1-04's new example)
- **Where:** Watch left key line `EqualSignAndEquations.tsx:335`: `"6 + 3 = 5 + 3? Add up each side. Are they the same?"`
- **The problem:** the line shows an untrue "=" sentence as its first words, and a tap on its speaker says "6 plus 3 equals 5 plus 3?" (`mathSpeech.ts:54`), stating "equals" for sides that are not equal; the "?" only changes the tone. The picture itself asks it the right way ("Is the first side the same as the other side?", `EqualSides.tsx:95`), and the lab's rule is to say "the same as", never "does not equal".
- **Breaks:** grade-1.md "Rewrites" (Is this true? 7 = 3 + 4, spoken "Is 7 the same as 3 plus 4?"); math-language-traps.md "same / equal" row.
- **Rewrite (line 335):**
  `seqTones("Is 6 + 3 the same as 5 + 3? Add up each side.", [[6, "a"], [3, "a"], [5, "b"], [3, "b"]])`
  Spoken "Is 6 plus 3 the same as 5 plus 3? Add up each side." (8 + 4 words). It still asks, doesn't give the answer, and keeps the colors (first side green, other side orange). The side title "Same on both sides?" stays.

### Unit 5: Fast Facts (`units/FluencyFactsWithin20.tsx`)

**E2-05 · Polish (optional) · The same Keep / Break apart picture speaks different steps in Units 2 and 5**
- **Where:** Unit 2 Watch left speaks five step captions ("Keep … whole", "Break apart 4. Fill the ten first.", "7 + 3 = 10.", "10 + 1 = 11."). Unit 5 row 1 "Past 10" (`:420-436`) speaks one line, "8 + 5. Make 10 first. Then add the rest.", while the hops run.
- **Why it's only Polish:** both are correct and short, and Unit 5's line matches its Look here ("Look here. Make 10 first."). A student who meets the picture again in Unit 5 just hears less.
- **Rewrite, if wanted:** pass `captions` to Unit 5's `KeepBreakFrames` and change the `StepSay` to speak only the opener, or keep the single line. I'd keep it as is unless Mr. Lee wants the steps heard again.

### Several units

**E2-06 · Polish · The tab row has a different name in each unit**
- **Where:** the Segmented label over the Watch tabs: Unit 2 "Watch" (`MakingTenAndDecomposing.tsx:353`), Unit 4 "Example" (`PutTogetherCompareWordProblems.tsx:221`), Unit 5 "Show" (`FluencyFactsWithin20.tsx:362`), Unit 6 "Equal sign" (`EqualSignAndEquations.tsx:326`). Shown only where there is a 3rd tab.
- **Breaks:** english-learners.md (one word per idea).
- **Rewrite:** `label="Show"` in all four (the word the Now you try pickers in Units 1–2 already use). Unit 2 then reads "Show: Add and take away | Same total" over the Watch and "Show: Making ten | …" in Now you try; if that's too close, use "Watch" in all four instead.

## 4. What's working well

- Every new sentence is 10 words or fewer; the new spoken captions are 1–7 words, one action each ("Break apart 4. Fill the ten first.").
- C1-15 reads well: the key lines now ask or give the strategy ("Did it go up or down?", "4 and how many more make 9?", "Then add the 3."), and the voice/picture says the result. No key line states a Check answer.
- Names now match across the screen: "total" in both Unit 4 sides, "Get to 10" for taking away in Units 2 and 5, side titles that repeat the Look-here labels' words.
- Unit 6's "Not the same. 9 is not 8." keeps ≠ out of speech; "= means the same as" is read "equals means the same as", which teaches the word.
- Unit 2's swap caption "Keep the bigger number whole: 7." ties the moving boxes to the strategy name the whole lab uses.

## 5. Out of my lane

- Unit 2 Watch left: the fixes note says the "10 + 1 = 11" strip may show a moment before that caption is said (picture clock vs. voice). Check by ear on an iPad.
- Unit 5: after row 2 starts, four pictures still move at once (C1-08 first half, not done).

## 6. Guideline gaps

- **grade-1.md "Rewrites" table** (source: MG2 Watch round 2, 2026-12-03; K–2): add a row "6 + 3 = 5 + 3? *(a key line that opens with a false = sentence)* | Is 6 + 3 the same as 5 + 3? *(never write or speak a false sentence with = as a statement)*".
- **checklist.md §3, Voice row** (source: MG2 Watch round 2; K–5 animated labs): "A word a Look here asks about (closer to 10, fewer) must be *heard* in what it opens, not only written in the on-screen key line, which plays only on a tap."

## 7. What I could not check

- Real iPad speech and timing (the staged captions wait for speech; I read the code only).
- The browser walk the fixes report still owes (swap, extra-tab tour, narrow widths). Layout, not English.
- Practice, Tests, Module Test and Check question text (out of scope).
