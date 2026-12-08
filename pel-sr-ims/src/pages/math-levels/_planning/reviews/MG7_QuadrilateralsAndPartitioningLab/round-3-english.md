# MG7 Quadrilaterals & Equal Parts: English check, round 3 (final, re-review)

- **Lab:** MG7 Quadrilaterals & Equal Parts (code names `MG7/MG7_QuadrilateralsAndPartitioningLab.tsx`, `MG7/QuadrilateralsAndPartitioningLab/`).
- **Round:** 3 (final), re-review. **Date:** 2026-12-06. **Reviewer:** math-lab-english-checker.
- **Grade assessed:** 3rd (3.G.1, 3.G.2). Text a student reads alone was checked against **grade-2.md** (12 words); spoken text against grade-3.md (15 words). Read aloud is on; iPad keyboard.
- **Inputs:** `round-2-merged.md` (17 items, all Fix; 2 lead's calls), `round-2-fixes.md` (17 Fixed + 3 follow-on fixes), my `round-2-english.md`, `screenshots/round-2/`, `vocabulary.md`, Mr. Lee's standing rules (MEMORY.md).
- **How I checked:** I read every changed block the fixer listed (the `EVERY` lists in Practice and the Unit 1 Test, `scenes1.tsx` corner frames and rings, `scenes3.tsx` captions and hint frames, `tools.tsx` ring sort, the Unit 2 and Unit 3 Practice steps, the three Tests, the Module Test, `testKit.ts`), ran the script at grade 3 and grade 2, and looked at round 2 screenshots. The lab folder is untracked, so there is no git diff.
- **Mr. Lee is away.** Choices are marked **Lead's call**.

## 0. Status of round 2's English fixes

| ID | Was | Status | Notes |
|---|---|---|---|
| E2-32 | "How many square corners must a … have?" with answer 0 | **Fixed, but caused a new problem** | Option A landed. Every follow-up now asks a positive count. "must" is used in the questions and the fact lines. `vocabulary.md` row corrected. New: two of the new items state the same fact in different words, so one follow-up's fact line can give away the next one's answer. See **E3-44** (Minor). |
| E2-33 | "Every square has what a rectangle must have." | **Fixed, but caused a new problem (Polish)** | All 8 `why` lines are in (`AttributesOfQuadrilaterals.tsx:653-765`). None states its follow-up's count. Lines 3 and 4 were reworded by the lead to "A quadrilateral **needs** the same number." That brings back the must / needs pair. See **E3-46**. |
| E2-34 | "the big ring", "not the same length" | **Fixed** | `scenes1.tsx:370`, `tools.tsx:100`. |
| E2-35 | Look-here "Lay one side on the next" | **Fixed** | `DrawingNonExamples.tsx:27`. |
| E2-36 | "1 square corners." in Test explains | **Fixed** | `sqText` in `AttributesOfQuadrilateralsTest.tsx:22` and `DrawingNonExamplesTest.tsx:26`; all 6 explains use it. The same slip exists in a Practice explain for blue squares: see **E3-45**. |
| E2-37 | "The whole has …" | **Fixed** | Check Q4 show-it and praise, Watch work back, Practice work back wrap-up all say "The whole rectangle has …". |
| E2-38 | "Do not go by how it looks." | **Fixed** | `scenes3.tsx:363`. |
| E2-39 | "Neither?" | **Fixed** | `DrawingNonExamples.tsx:424`. |
| E2-40 | "Are they all the same?" | **Fixed** | `PartitioningEqualAreas.tsx:578`. |
| E2-41 | Hidden caption that could be false | **Fixed** | Singular / plural for one or more orange parts (`scenes3.tsx:96-107`). |
| E2-42 | "Lay copies" next to "Make n parts" | **Fixed** | Show me, Look here and Check Q4 show-it all say "Make … parts like the blue one". |
| E2-43 | Unit 2 goal 15 words | **Fixed** | 13 words by the script's count. |

**Tally: 12 round 2 findings → 10 Fixed, 0 Not fixed, 2 Fixed but caused a new problem (E2-32 → E3-44 Minor; E2-33 → E3-46 Polish).**

New or changed curriculum text I also checked (all read fine unless listed): the 8 follow-ups and fact lines; the long-rectangle follow-up hint "Look at this long rectangle. Count its short sides."; the tint captions; "Count the blue squares, row by row. Keep counting." (see E3-45 for a 1-square part); stacked caption fractions ("Each part is ¼ of the area.", "¼ = 1 fourth"); the not-equal fallback "They are not equal parts."; the empty-rings frame; the Look-here label "Watch: Work back from 1 fourth"; "The corner checker is on each corner. Count where it fits." (see E3-47).

## 1. Verdict

**Ready, with small wording fixes.** Round 2's English fixes worked: no Blocker, no Major. The "must have 0" problem is gone and every Yes / No Show me now says what decides it.

There are **2 new Minors** and **2 Polish** items, all generated-text slips at low frequency:
- In about 3% of Practice "Every one?" problems, the first follow-up's fact line ("Every square has 4 square corners.") stays on screen above a second follow-up that asks the same thing ("How many square corners must a square have?").
- In about 3% of Practice "Equal parts?" problems, the blue part is 1 square, and the explain reads "1 blue squares."

## 2. Scorecard

Script at `--grade 3`: 399 strings, **0 over 15 words**, 36 flags. I read every flag; they are the same known kinds as round 2 (20 "whole" with an object or as a picture label, 8 "1 + plural" where N is never 1, 5 adjective "passives", 3 echo-question statements). At `--grade 2`: 3 strings over 12 words (home screen 15, Unit 1 Key Idea 14, Unit 2 goal 13), all unchanged since round 2 and spoken by the voice.

| Part | Length (% over 15 / over 12) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | Strong (0% / 1) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 What Makes a Quadrilateral | Strong (0% / 1) | Strong | OK (E3-44, E3-46) | Strong | Strong | Strong |
| Unit 1 Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 2 Draw One That Is None of the 3 Kinds | Strong (0% / 1) | Strong | OK (E3-47) | Strong | Strong | Strong |
| Unit 2 Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 3 Equal Areas and Unit Fractions | Strong (0%) | OK (E3-45) | Strong | Strong | Strong | Strong |
| Unit 3 Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Module Test | Strong | Strong | Strong | Strong | Strong | Strong |

## 3. All findings (new in round 3)

Severity counts: **Blocker 0 · Major 0 · Minor 2 · Polish 2** (4 new findings).

### Unit 1: What Makes a Quadrilateral

**E3-44 · Minor · A fact line on screen gives the next follow-up's answer**
- **Where:** Practice "Every one?", `AttributesOfQuadrilaterals.tsx:651-663` (item 1, follow-up :654) and `:719-731` (item 6, follow-up :724); the pair-drawing rule at `:773-777`.
- **Click path:** Unit 1 → Practice → "Every one?" (or Mixed). Answer part 1 (Yes / No + follow-up); its explain stays on screen above part 2.
- **Text:**
  - Item 1 follow-up: "How many square corners does every square have?" Fact / explain: "Every square has 4 square corners."
  - Item 6 follow-up: "How many square corners must a square have?" Fact / explain: "A square must have 4 square corners."
- **Why:** these two items ask the same fact in different words. `draw()` keeps a pair apart only when the `follow` object or the `fact` string is identical, and these differ. When one comes first, its explain ("Every square has 4 square corners.") is on screen while the other asks for that number. About 1 in 32 "Every one?" problems (item 1 then 6, or 6 then 1: 1/64 each).
- **Breaks:** checklist §3 "Giveaways" (a finished step's explain must not state the next step's answer); "Praise and explain giveaways".
- **Rewrite:** no new words. Add a `topic` to each `EVERY` item and keep two items with the same topic apart in `draw()`. Items 1 and 6 share a topic (square: square corners); items 5 and 7 share one (rectangle: square corners; already kept apart by their identical fact). Example: `topic: "square-corners"` on items 1 and 6, then filter `e.topic !== not?.topic`.
- **How often:** about 3% of "Every one?" problems; Practice only (the Tests show no explain during the sitting).

**E3-46 · Polish · "needs" next to "must" in two Show me lines**
- **Where:** `AttributesOfQuadrilaterals.tsx:690` and `:704` (items 3 and 4, the Yes / No Show me).
- **Text:** "Count the sides of this rectangle. A quadrilateral needs the same number." / "… of this rhombus. …"
- **Why:** round 2 (E2-32) settled on "must" as the one word for a kind's rule; the story, hint, other 6 Show me lines, and the fact lines all say "must". "Needs" is a second word for the same idea on the same screen. "The same number" also leaves out what is counted.
- **Breaks:** english-learners.md (one word per idea).
- **Rewrite (keeps the count out, as the lead wanted):**
  - "Count the sides of this rectangle. A quadrilateral must have that many sides."
  - "Count the sides of this rhombus. A quadrilateral must have that many sides."

### Unit 2: Draw One That Is None of the 3 Kinds (and Unit 1 count steps)

**E3-47 · Polish · "Count where it fits."**
- **Where:**
  - `scenes1.tsx:97`, the new `cornersAll` caption: "The corner checker is on each corner. Count where it fits."
  - Hints and nudges with the same last sentence: `AttributesOfQuadrilaterals.tsx:213` (Check nudge), `:477` (rectangle count step); `DrawingNonExamples.tsx:306` (Draw one) and `:515` (look-alike count step): "Look at the corner checker. Check every corner. Count where it fits."
- **Why:** "where" has no noun. A student can count places, marks or checkers. The count step asks for corners, so say corners. (In "Turned or look-alike" with a rhombus, the side strip's ✓ marks are also on the hint picture: see Out of my lane.)
- **Breaks:** grade-2.md / grade-3.md "say what you count"; traps §5 (small words that carry the math).
- **Rewrite:**
  - Caption: "The corner checker is on each corner. Count the corners where it fits."
  - Hint: "Look at the corner checker. Count the corners where it fits."

### Unit 3: Equal Areas and Unit Fractions

**E3-45 · Minor · "1 blue squares." when the blue part is 1 square**
- **Where:** Practice "Equal parts?", `PartitioningEqualAreas.tsx:593` (explain `${sizes[blue]} blue squares.`). Also the hint frame `scenes3.tsx:109-120` and the count caption.
- **Click path:** Unit 3 → Practice → "Equal parts?" (No draws), with a whole from `ODD_UNEVEN` (`PartitioningEqualAreas.tsx:400-416`).
- **Why:** two `ODD_UNEVEN` wholes have a 1-square part that can be blue (map 2: parts 2, 3, 1; map 3: parts 3, 1, 2, 2; the 1-square part is never a fair share, so it is allowed). Then:
  - the explain reads "1 blue squares.";
  - the hint frame numbers nothing (`upTo` = 0) but still says "Count the blue squares, row by row. Keep counting.";
  - the blue caption reads "Count the blue squares: 1."
- **How often:** about 3% of "Equal parts?" problems (No 50% × `ODD_UNEVEN` 20% × map 2 or 3 two-thirds × that part blue about half). The Unit 3 Test's uneven wholes never have a 1-square part.
- **Breaks:** checklist "Generated plurals"; builder "Generated sentences must be grammatical".
- **Rewrite (Lead's call between A and B):**
  - **A (text only):** explain `${s} blue ${s === 1 ? "square" : "squares"}.`; hint caption when `upTo === 0`: "Count the blue square."; blue caption singular for 1: "Count the blue square: 1."
  - **B (recommended, simpler):** never make a 1-square part blue (filter `z > 1` in `can`). Every sentence stays as it is, and a 1-square "part" is an odd thing to judge anyway.

## 4. What's working well

- The "Every one?" set now reads as one system: the question, the hint, the Show me and the fact line all say "must", and every Show me names the deciding fact without its number.
- Every Test explain with a count has a singular case.
- The fractions in captions and work lines are stacked and spoken "one fourth"; no slash text is left in this lab's captions.
- The new hint lines are short (the longest new one is 11 words) and say what to look at.
- No new later-grade words, no passive, no new idioms.

## 5. Out of my lane (for the curriculum checker)

- **Side-strip ✓ marks on the corner-count hint picture.** In Unit 2 "Turned or look-alike" with a rhombus (`order: ["strip", "corners"]`), the hint picture for "How many square corners does it have?" shows the side strip's ✓ marks along with the checker's ✗ marks (`screenshots/round-2/prac-u2-count-hint-1180.png`: 4 ✓ and 4 ✗ on a rhombus whose answer is 0). A student counting ✓ marks gets 4.
- **Unit 1 Test: the same follow-up twice.** Items 5 and 7 have the same follow-up ("How many square corners must a rectangle have?"). Both are No items, and the Test's two "every" slots can draw both in one sitting (about 3% of sittings).
- **Follow-up answers are 4 in 7 of 8 items** (known cost of the lead's call; Option B in `round-2-merged.md`).

## 6. Guideline gaps (proposed text; not edited)

- **`checklist.md` → Giveaways, add:** "Two items in a pool that ask the same fact in different words ('does every square have' / 'must a square have') count as the same item when a problem draws two; key them by topic, not by text (from MG7 Quadrilaterals round 3, 2026-12-06; all grades)."
- **`checklist.md` → Generated sentences, add:** "Check counts at the smallest value a picture can produce, including a 1-square part from a hand-made map list (from MG7 Quadrilaterals round 3, 2026-12-06; all grades)."

## 7. What I could not check

- **Real iOS speech.** I did not run a browser harness this round; the fixer logged speech for the "Every one?" help ladder and "one fourth".
- **Generators.** I did not run the brute force. E3-44 and E3-45 come from reading the pools and the draw rules; the frequencies are worked by hand.
- **Real students.**
