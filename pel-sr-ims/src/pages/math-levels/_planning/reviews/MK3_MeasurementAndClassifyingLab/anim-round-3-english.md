# MK3 Measuring & Classifying: Explore moving pictures, English review, round 3 (final re-review)

- **Lab:** MK3 Measurement and Classifying (`MK3/MeasurementAndClassifyingLab`, shell `MK3_MeasurementAndClassifyingLab.tsx`)
- **Round:** animation round 3 (re-review of `anim-round-2-merged.md` / `anim-round-2-fixes.md`)
- **Date:** 2026-12-02
- **Grade assessed:** Kindergarten (non-readers, iPad, audio-first; captions spoken, only the newest number of a
  count). No grade below K, so every line is judged as heard against `grade-K.md` (8 words or fewer, one idea).
- **Scope:** the round-2 changes: `units/DescribingHowObjectsAreMeasured.tsx` (`useLookCount`, `LookCountSay`),
  `units/ComparingTwoObjectsDirectly.tsx` (rods key line, Now-you-try line, `RODS`),
  `units/ClassifyingAndCountingByCategory.tsx` (`BY_COLOR`), `diagrams/MovingPictures.tsx` (count number size),
  `shared/anim/ExploreCarousel.tsx` and `player.tsx` (pair tap, reduced motion, Look-here restart, Watch first),
  `vocabulary.md`. Shell: no text change.
- **Script:** `node scripts/english-check.cjs --grade K <shell> <lab folder> --all`: 284 strings, the same 13 flags
  as rounds 1 and 2 (all older text, already reviewed). Nothing new is flagged. JSX captions counted by hand: 0 over
  8 words.

## 0. Status of round 2's English items

| ID | Round-2 issue | New text / behavior | Status |
|---|---|---|---|
| E2-10 | Unit 1 Look-here count said "Count the blocks" 3 times; last number never said as a count | `LookCountSay` (`DescribingHowObjectsAreMeasured.tsx:253–265`): "Count the blocks." shown silently for the 1.2 s lead-in (a plain `<p>`, no `StepSay`); then each number spoken alone via `speak="1."` … `"6."`, the last one too; one step later the line. Heard on u1-blocks: "Look here. Count the blocks." · "1." "2." "3." "4." "5." "6." · "6 blocks. It is long." (short thing: "1." "2." "2 blocks. It is short."). On u1-same: "Look here. See the flat scale." · "1." "2." "3." "4." · "The hammer is as heavy as 4 blocks." `vocabulary.md:62` matches. | **Fixed** (one small gap on u1-same, E3-13) |
| E2-11 | "This rod goes past" in a still line | "Slide the rods together. Count the extras. The longer rod goes past." (`ComparingTwoObjectsDirectly.tsx:210`; 4 + 3 + 5 words; no rod name, no relative clause) | **Fixed** |
| E2-12 | "Line them up." a third name for the slide | "Slide them together. Then count the extra blocks." (`:294`) | **Fixed** (an older edge case shows up more now, E3-14) |

Round-2 items: Fixed 3 · Not fixed 0 · Fixed but caused a new problem 0.

## What a child hears (simulated from the code)

**Look-here count (Unit 1).** `useLookCount` waits for the Look-here line to finish (any non-caption reading, up to
6 s), then the picture and `LookCountSay` mount together with the same `useCountAlong` clock, so the number on the
block and the spoken number change at the same moment (1 per second at normal speed). The lead-in caption is a
plain `<p>`, so `StepSay` mounts only at "1": nothing is spoken twice and no "Count the blocks. 1." The final line has
no `speak`, so `spokenCaption` reads it whole (it does not start with the previous caption). The numbers are short
(well under the 1 s step), so none is cut by the next.

**The pair (left talks, then the right restarts and talks).** Unchanged from round 2 apart from the new words
below; read again from `ExploreCarousel.tsx` `onSideFinished`: when the left's pass ends the left starts over
quietly, `turn` goes to the right and `R.bump()` restarts it, so the right's first caption is heard from the start.
A tap anywhere inside the pair no longer hushes the other side (C2-16), so replaying the left can't silence the
right's turn. Opening the Check (Watch first, C2-21) speaks nothing by itself (`WatchFirstGate` only reads its note
on a tap), so it doesn't cut into the right's turn.

| Unit | Left picture (talks first) | then the right picture (restarts, then talks) |
|---|---|---|
| 1 | "A brick and some blocks." · "Put them on." · "The brick goes down." · "The brick is heavier." | "A feather and some blocks." · "Put them on." · "The feather goes up." · "The feather is lighter." |
| 2 | "Rod A and Rod B." · "Slide them together." · "Look at the extras." · "Count the extras. 1." · "2." · "This rod goes past. It is longer." | "3 blue blocks. 3 orange blocks. The scale is flat." · "Add 1 orange block." · "Add 1 more." · "This side goes down." · "It is heavier." |
| 3 | "Watch me sort. We sort by color." · "Red." "Yellow." "Red." "Red." "Yellow." "Red." "Yellow." "Red." (8 landings, all spoken; the 3rd "Red." is a red circle) · "Count the red ones. 1." … "5." · "Count the yellow ones. 1." "2." "3." · "Red has more." | "Watch me sort. We sort by shape." · "Triangle." "Circle." "Triangle." "Circle." "Triangle." · "Count the circles. 1." "2." · "Count the triangles. 1." "2." "3." · "The triangles have more." |

Unit 3: circles now land in both color groups (red circle, two yellow circles), and the voice says only the color
word as each lands, so the words a child hears ("Red." on a circle, "Yellow." on a circle) carry the rule without
any extra sentence. Counts (5 and 3) and "Red has more." still match the pictures and the still line.

Unit 2 rods: Rod B now starts 4 later and sticks out 2 past Rod A before the slide. The first caption ("Rod A and
Rod B.") names no winner, and "Slide them together." comes before any "goes past", so the voice never calls the
sticking-out short rod "past".

## 1. Verdict

**Ready.** All three round-2 English items are fixed, and the new and changed lines are short, present-tense K
English. The pair still talks one picture at a time in a sensible order. No Blockers, Majors or Minors; two Polish
notes (a silent lead-in on the flat-scale count, and an old Now-you-try line that now asks to slide rods already
together).

## 2. Scorecard (new and changed text only)

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 1 Look-here count | Strong (0% over) | Strong | Strong ("as heavy as" = CFU Q3) | n/a | Strong (u1-same lead-in, E3-13) | Strong |
| Unit 2 Watch + Now you try | Strong (0% over) | Strong | Strong (one name: "slide together") | n/a | Strong | OK (E3-14) |
| Unit 3 Watch | Strong (0% over) | Strong | Strong | n/a | Strong | OK (~25 s color sort, unchanged) |
| Shared pair / reduced motion | n/a | n/a | n/a | n/a | Strong | Strong |
| Shell | no text change | | | | | |

## 3. Findings

### Unit 1: Long and Heavy

**E3-13 · Polish** (voice; from the E2-10 fix)
- **Where:** `units/DescribingHowObjectsAreMeasured.tsx:256–260` (`LookCountSay` lead-in), used for u1-same at
  `:351`; the u1-same Look-here line at `:33`. `vocabulary.md:62` ("the Look here line says it").
- **How often:** every 2nd miss on CFU Q3's twin. App path: Unit 1 → Check → miss Q3 (the flat scale) twice → Look
  here.
- **Text / spoken:** shown "Count the blocks." (silent). The Look-here line for this spot is "Look here. See the flat
  scale.", not "Count the blocks.", so the child hears "Look here. See the flat scale." · "1." "2." "3." "4." · "The
  hammer is as heavy as 4 blocks." The word "count" is never heard. The numbers appear on the blocks as they are
  said, so most children will follow; but the silent caption was meant to repeat a spoken line, and here there is
  none.
- **Breaks:** grade-K.md (non-readers: a direction must be heard, not only shown); builder → Spoken step captions.
- **Rewrite:** give `LookCountSay` an optional `leadSay` and pass it for u1-same only, so the lead-in is spoken there:
  "Look here. See the flat scale." · "Count the blocks." · "1." … "4." · "The hammer is as heavy as 4 blocks." Keep
  u1-blocks silent (its Look-here line already says it). Or change the u1-same Look-here line to "Look here. Count
  the blocks." (but "See the flat scale." points at the scale, which the CFU's nudge also names; the first option
  keeps both). Update `vocabulary.md:62` to say which spot is silent.

### Unit 2: Which Is Longer? Which Is Heavier?

**E3-14 · Polish** (older behavior, more visible since E2-12)
- **Where:** `units/ComparingTwoObjectsDirectly.tsx:289–296`, the line under the Slide together button.
- **When:** Now you try with the rods already together and the same length (e.g. Same start, Rod A 8, Rod B 8), or
  with Different start before sliding. In the first case the line reads "Slide them together. Then count the extra
  blocks." while the feedback above says "They are the same." and the Slide together button is greyed. The rods are
  already together and there are no extras.
- **Breaks:** grade-K.md (one idea, true of what is on screen); english-learners.md (a direction the child can't
  follow is confusing).
- **Rewrite:** show the line only when not together (`!together`); when together and equal, show nothing (the
  feedback "They are the same." already says it), or "No extra blocks." Wording stays "Slide them together. Then
  count the extra blocks."

## 4. What's working well

- The Look-here count is now clean: each number heard once, at the moment it appears on its block, and the last
  number is said as a count right before "6 blocks. It is long." / "The hammer is as heavy as 4 blocks." This
  matches the CFU show-it ("1, 2, 3, 4, 5. The rock is as heavy as 5 blocks.").
- "The longer rod goes past." names the thing, so Read all and the yellow Look-here key make sense with no ring.
- One move, one name across Watch caption, still line, Look-here line, button and Now-you-try line: "slide …
  together".
- The color sort carries its rule in single spoken words; no new sentence was needed to show circles in both groups.
- The pair never talks over itself; tapping inside it no longer silences the waiting side.

## 5. Out of my lane

- Rods before the slide: the shorter Rod B sticks out past Rod A (on purpose, C2-24). The still line says "The longer
  rod goes past." Read all may read it while the picture is still at the start, when the short rod is the one
  sticking out. "Slide the rods together" comes first in the same line, so it reads as an order of steps; curriculum
  reviewer may want to watch a child's face here.
- Unit 3's color sort is still ~25 s of talk before the shape sort gets its turn (unchanged; noted in round 2).

## 6. Guideline gaps

- Round 2's proposed rule for a Look-here count should add one clause. Proposed for `math-lab-builder.md` → Spoken
  step captions: "A count's 'Count the …' lead-in is silent only when the Look-here line just said 'Count'; otherwise
  speak it (from MK3 Unit 1 Look-here count, 2026-12-02; all labs with spoken counts)."

## 7. What I could not check

- Real iPad speech: hand-off timing between the left and right sides, and whether a number is ever cut by the next
  at fast speed (read from the code: 800 ms step vs. a one-word utterance).
- Reduced motion: only the after captions are spoken (read from the code, not heard).
- Real students.

**Counts (new findings):** Blocker 0 · Major 0 · Minor 0 · Polish 2 (E3-13, E3-14).
**Round-2 items:** Fixed 3 · Not fixed 0 · Fixed but caused a new problem 0.
