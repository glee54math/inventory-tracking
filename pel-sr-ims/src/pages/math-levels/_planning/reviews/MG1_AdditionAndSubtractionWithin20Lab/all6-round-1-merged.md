# MG1 Addition & Subtraction Within 20 — cycle "all6", round 1, merged fix list

- **Lab:** MG1 AdditionAndSubtractionWithin20Lab, all 6 units + Tests + Module Test
- **Round:** 1 (only round requested by the user: "one round of review for all 6 units")
- **Date:** 2026-11-28
- **Inputs:** `all6-round-1-curriculum.md` (0 Blocker · 6 Major · 7 Minor · 2 Polish), `all6-round-1-english.md` (0 Blocker · 2 Major · 18 Minor · 13 Polish)
- **Decisions:** 44 Fix · 3 Skip · 3 Ask user (answered below)
- **User context:** "I noticed that Unit 1 doesn't really have any animation based learning, but I'm open to whatever the review suggests." → the Unit 1 redesign (curriculum report §4a) is approved as **Fix**.

## User answers (2026-11-28)

| Question | Answer | Effect |
|---|---|---|
| Unit 1 count back: limit take-away? | **Take away 2–5 only** | C1-04 Fix as written; Unit 3's "Count back {change}" hint for big take-aways switches to the shorter way (`takeAwayHelp`), like Units 4–6 (E1 out-of-lane #3) |
| Ten-frame squares "spots" vs "boxes"? | **Keep "boxes"** | E1-03 Skip (only the U4 Test "Fill in both boxes." → "Type both numbers." stays as a Fix, and Unit 2's "A box can hide a number." line is NOT added) |
| Missing part: Unit 3 counts on, Unit 4 takes away — match? | **Leave both** | E1 out-of-lane #1 Skip |

## Fix list (Major → Polish)

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C1-01 + C1-02 + C1-03 + C1-07 + C1-08 + C1-09 + C1-10 | Major | `units/CountingOnAndBack.tsx` (Explore :151–266, CFU :52–128, Practice :277–291, Test) | Unit 1 has no moving model: one colour, no equation, no loop; "start at the bigger number" only in text; help pictures are still; number line tiny, tags overlap arcs; Start colour varies; bigger number always green on the pick step | **Fix** | Build the redesign exactly as in curriculum report **§4a (A–F)**: new `diagrams/CountAnimations.tsx` with `HopLine` (big, frog, numbered hop arcs, start tag below the line) and `CountOnBackPlayer` (equation above, 🔒 Start / + Count on or − Take away role boxes, swap beat when the smaller number is first, numbered hops into the frame + frog in step, 10! badge, Start→End; count back with ✕ counters flying to Take away numbered 1..n beside landing ticks). Explore loops (`run="loop"`, defaults 6 + 3 and 11 − 4, 🔄 Swap button, 🐸 One hop control); CFU show-its play once (`run="once"`), done = `"end"`; Practice Show me plays once with `showMeHoldMs` from `playMs` (remove `holdFor`); Test shows `run="start"` only. Colours: Start green, counted/taken part orange, End purple everywhere in Unit 1. Pick step colours by written position until answered. Look-here spots per §4a C (no spot shows a CFU answer; `cob-back-rule` request uses 11 − 5). Keep all five CFU questions and answers. Verify at 820 px portrait + landscape. |
| C1-04 (+ E1 out-of-lane #3) | Major | `logic.ts` / Unit 1 Practice `countBackCross`; Unit 1 Test `countBackCrossNumberQuestion`, `countBackHowManyTimesChoiceQuestion`, `countBackSayNumbersQuestion`; Unit 3 `takeFromResult` hint | Count back up to 9 is the slow way | **Fix** (user: 2–5) | All Unit 1 count-back take-aways 2–5; `countBackCross` = start 11–15, take 2–5, result < 10. Same limits in the three Test generators (and any Module Test pool using them). Unit 3 Take From result hint: when the change is > 5, use the shorter way from `takeAwayHelp` instead of "Count back {change}". |
| C1-05 | Major | `shared/components/NumberPad.tsx` (shared, all labs) | First tap on a step's Check is lost when the floating pad closes (page shrinks, scroll jumps) | **Fix** | Keep the page height stable while the pad closes: defer unmount past the click (e.g. close on the next frame / after `click`), or keep a spacer of the pad's height until the next frame. Re-test "tap step Check once with the pad open near the page bottom" in MK1, MG1, MG2 (touch emulation). Must not change pad placement rules. |
| C1-06 | Major | `units/MakingTenAndDecomposing.tsx:339, :387–415` | Unit 2 Explore "Get to 10 first" and "Same total" are still pictures | **Fix** | "Get to 10 first": `GetToTenPlayer run="loop"` keyed by the numbers (add loop support if needed), bond/strip below. "Same total": ➡️/⬅️ buttons play one counter hopping between parts while the total stays (reuse `SameTotalPlayer` hop). `mt-sub` must still ring the moving picture. |
| E1-16 | Major | `diagrams/StoryAnimations.tsx:134, :247, :294` | Unit 3 change box tagged "+ Add"/"− Take away", but questions ask about "the change" | **Fix** | Tag the box **"Change"**, with "+ 3" / "− 3" inside it; missing state "Change — missing!"; FrogStory tag "Change: + 3" / "Change: − 3". |
| E1-26 | Major | `units/FluencyFactsWithin20.tsx:704–722` | New "Why" step: answer 10 already on screen in previous explain; "8 + 2 make" | **Fix** | Step 1 explain "Yes! Add 8 + 2 first."; step 2 prompt "Why add 8 + 2 first? 8 and 2 make ☐."; explain "8 and 2 make 10. That is why you add them first."; Show me "8 + 2 = 10. 8 and 2 make 10."; wrap-up "4 + 8 + 2 = 14. You made 10 first." |
| C1-11 | Minor | `MakingTenAndDecomposing.tsx:303` | Making-ten loop has no equation above | **Fix** | Pass `sum` / put `Equation a + b = ?` above `KeepBreakFrames`. |
| C1-12 | Minor | `units/ModuleTest.tsx` | Coverage gaps | **Fix** | U5: swap `orderDoesNotMatterQuestion` or `factsWithin10AddNumberQuestion` → `factsWithin20SubNumberQuestion`; U4: `compareBiggerUnknownNumberQuestion` → `compareSmallerUnknownNumberQuestion`; U1: `countBackSimpleNumberQuestion` → `countOnSmallFirstNumberQuestion`. Total 30, pass 28 unchanged. |
| C1-14 | Minor | shared read-aloud toolbar / Explore panel | Toolbar covers CFU Q1 picture on first load | **Fix** | Bottom padding on the MG1 Explore panel equal to the toolbar height (MG1 stylesheet only; don't change the shared toolbar). |
| C1-16 | Minor | `PutTogetherCompareWordProblems.tsx:737` | Challenge `fewerAddChallenge` 1st-miss picture shows both full rows (carried) | **Fix** | 1st miss: known row + dashed "?" row, as `CompareLoop mode="more"` starts. |
| E1-01 | Minor | Unit 2 `:354`, `:546` (+ optional "Make a ten") | Several names for make 10 / get to 10 | **Fix** | "land on 10" → "get to 10" (both lines). "Make a ten" → "Make 10" in Unit 2 Practice/Test and Unit 5 Test. |
| E1-02 | Minor | `MakingTenAndDecomposing.tsx:326` | "what is left" vs "the rest" | **Fix** | "Fill the ten first. Then add the rest." |
| E1-03 (part) | Minor | `PutTogetherCompareWordProblemsTest.tsx:239` | "Fill in both boxes." | **Fix** | "Type both numbers." (rest of E1-03 Skip — user keeps "boxes") |
| E1-04 | Polish | Units 3–4 hints/nudges | "Start at" vs "Start with" | **Fix** | "Start at {n}" for a number you count from; "Start with the total / the bigger number" only when no number. |
| E1-05 | Minor | `CountingOnAndBack.tsx:26` | LOOK.many "Count how many more" | **Fix** | "Look here. Count on one at a time." (re-check against new Unit 1 spots) |
| E1-06 | Minor | `CountingOnAndBack.tsx:241` | "You kept going" before anything happened | **Fix** | Fold into redesign: only after the student's own hops: "You did not go back to 1. You kept counting from {start}." |
| E1-07 | Polish | `:236` | End-of-line lines | **Fix** | At 20: "You are on 20. That is the end of the line." At 0: "You are on 0. You can't count back." (if those controls remain) |
| E1-08 | Polish | `:339–340` | "stop" vs "land" | **Fix** | "Where did you land?" / "You said 11, 10, 9. You landed on 9." |
| E1-09 | Polish | `:475` | Key Idea mixed | **Fix** | "Start at the bigger number. Then count on." |
| E1-10 | Minor | Unit 2 `:323`, `PartPartWhole.tsx:165` | "whole" (hole) for the bond top | **Fix** | "The top is the total. The two circles are its parts." aria "Number bond: total N, parts N and N". Keep "Keep … whole". |
| E1-11 | Minor | Unit 2 `:556` | "Take the rest away from 10" | **Fix** | "Start at 10. Take away the rest." |
| E1-12 | Minor | `MakingTenAndDecomposingTest.tsx:138` | "= ?" mid-prompt | **Fix** | "Get to 10 first. 13 − 5 = ?" |
| E1-13 | Polish | Unit 2 `:552`, Test `:117` | Echo question | **Fix** | "3 and how many more make 5?" / "5 − 3 = 2. Take away 2 more." |
| E1-14 | Polish | Unit 2 `:641` | "over" both directions | **Fix** | When the first number grows: "Move {k} back: …" |
| E1-15 | Polish | Unit 2 Test `:162`, `:190` | Wrong number "got bigger" | **Fix** | "{a1} got bigger. So the box gets smaller." / "{a1} got {k} bigger. The total stays the same." |
| E1-17 | Minor | Unit 3 `:188–190`, Test `:69, :139`, LOOK.story `:36` | "Start" noun + verb | **Fix** | "End missing? Add the change to the start." / "Start missing? Go back from the end. Take away 3." (Take From: "Add back 3.") / Test "Begin at the start. Add the change." / LOOK "Look here. Begin at the start. Add more." |
| E1-18 | Minor | Unit 3 `:298` | "It went up" at change 0 | **Fix** | Set the change stepper minimum to 1 (simplest; keeps Add/Take meaning). |
| E1-19 | Minor | Unit 3 Test `:241` | Two questions in one prompt | **Fix** | Drop "How many buttons does Nora have left?" |
| E1-20 | Minor | Unit 3 `:618` | Key Idea about words | **Fix** | "Think about what happens. Did it go up or down?" |
| E1-21 | Polish | Unit 3 Test `:120, :185` | "the ones" | **Fix** | "take away the 4 he got" / "add back the 3 she lost" |
| E1-22 | Minor | Unit 4 `:419`, Test `:19` | "plain" heard "plane" | **Fix** | "star / heart" stickers; "red / blue" ribbons |
| E1-23 | Minor | Unit 4 `:459` | Put together/take away hint on compare | **Fix** | Compare buckets + Challenge: "Look at the two rows. Who has more?" |
| E1-24 | Minor | Unit 4 `:252` | "Count the extras" at equal | **Fix** | diff 0: "Match them up. Are there extras?" |
| E1-25 | Polish | Unit 4 prompts | Two prompts for one step | **Fix** | "Which one matches the story?" for both |
| E1-27 | Polish | Unit 5 `:313`, `:609` | Incomplete lines | **Fix** | "5 + 0 = 5. Adding 0 keeps the number the same." / "Add to take away. 8 + ☐ = 12. What number goes in the box?" |
| E1-28 | Minor | Unit 6 `:857`, Test `:180` | "Is it really true?" leans false | **Fix** | "Add it up. Are both sides the same?" |
| E1-29 | Minor | Unit 6 `:479` | "Show the fourth number" | **Fix** | "👀 Show the hidden number" (stepper "Fourth" stays) |
| E1-30 | Polish | Unit 6 | Three phrasings | **Fix** | "can come first" everywhere; Explore "The total can come first. Tap Flip." |
| E1-31 | Polish | Unit 6 `:645, :702` | Two patterns | **Fix** | "What goes with 6 to make 11?" |
| E1-32 | Polish | Shell `:464` | "Click again" | **Fix** | "Tap again to clear all stars" |
| C1-13 | Polish | Unit 1 Test `startFromKnownChoiceQuestion` | Weak distractor | **Fix** | Three buttons: a, the other addend, 1. |
| E1-33 | Minor | `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` | Out of date | **Fix** | Update for this week's buttons/steps and this round's fixes (incl. new Unit 1 model words). |
| tryMe follow-up | — | `tryMe.ts` | New Unit 1 controls | **Fix** | Make sure the new Unit 1 / Unit 2 buttons get the try-me look; Unit 1's old "➕ Count one more" label goes away with the redesign. |

## Skipped

| ID | Reason |
|---|---|
| E1-03 (rest) | User keeps "boxes" for ten-frame squares. |
| E1 out-of-lane #1 (Unit 3 counts on, Unit 4 takes away for a missing part) | User: leave both. |
| E1 out-of-lane #2 (Unit 5 "Why" step always 10) | User already accepted this ("the question will always have the same answer… fine"). |

## Still open (carried, not this round)

- (a) Unit 4 "down to 10": should the crossed-at-once ones count?
- (c) Long Show me holds — partly addressed by 0.6× speed; Unit 1's redesign must use `playMs`.

## Proposed rule / guideline changes (wait for Stage 6 approval)

Builder (curriculum):
1. Every Explore mode a CFU "Look here" points to plays the same moving picture as that question's show-it (K–5; MG1 all6 U1–U2).
2. Count back only for take-aways 2–5; bigger ones go to the "to take away, you can add" unit (K–2; MG1 all6 U1). *(Consistent with the user's answer above.)*
3. K–1 number line drawn big: ticks ≥ 18 px, hop numbers above arcs, tags below the line, paired with counters in role boxes (K–1; MG1 all6 U1).
4. Verification: with the floating pad open near the page bottom, the step's Check grades on the first tap (all labs with the number pad).

English (guidelines):
1. checklist.md Giveaways: a done step's explain stays on screen — don't state the next step's answer in it (all grades; MG1 U5).
2. checklist.md "Picture tags vs. answer words": a teaching picture's box tag uses the same word the questions ask for (K–2, ask whether to widen; MG1 U3).
3. math-language-traps.md §2: check adjectives in story pools ("plain" → "plane") (K–3; MG1 U4).
4. ~~"spots" vs "box"~~ — declined by the user's answer.
