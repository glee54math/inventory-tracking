# MK3 Measuring & Classifying: Explore moving pictures, English review, round 2 (re-review)

- **Lab:** MK3 Measurement and Classifying (`MK3/MeasurementAndClassifyingLab`, shell `MK3_MeasurementAndClassifyingLab.tsx`)
- **Round:** animation round 2 (re-review of `anim-round-1-merged.md` / `anim-round-1-fixes.md`)
- **Date:** 2026-12-02
- **Grade assessed:** Kindergarten (non-readers, iPad, audio-first). No grade below K, so every line is judged as
  heard against `grade-K.md` (spoken sentence 8 words or fewer, one idea).
- **Scope:** every new or changed student line from both reviewers' fixes: the captions in
  `diagrams/MovingPictures.tsx`; the `say` key lines and Look-here lines in the three unit files; the new Unit 1
  Look-here count (`useLookCount` / `LookCountSay`); the shared pair voice queue (`shared/anim/ExploreCarousel.tsx`,
  `player.tsx`, `voice.tsx`); and `vocabulary.md`. The shell changed only `watchFirst` (no text). The diagram diffs
  (`BalanceScale.tsx`, `LengthBars.tsx`) add no text.
- **Script:** `node scripts/english-check.cjs --grade K <shell> <lab folder> --all`: 284 strings, the same 13 flags
  as round 1, all older text that went through rounds 1–3. Nothing new is flagged. The script does not read JSX
  captions, so every caption was counted by hand (0 over 8 words per sentence).

## 0. Status of round 1's English items

| ID | Round-1 issue | New text | Status |
|---|---|---|---|
| E1-01 | "Line up the starts." vs "Slide them together." | Caption step 1: "Slide them together." (`MovingPictures.tsx:183`) | **Fixed** |
| E1-02 | Relative clause in the rods key line | "Slide them together. Count the extras. This rod goes past. It is longer." (`ComparingTwoObjectsDirectly.tsx:210`) | **Fixed, but caused a new problem** (E2-11: "This rod" is in a still line with nothing to point at) |
| E1-03 | "3 orange" / "Add 1 orange." heard as the fruit | "3 blue blocks. 3 orange blocks. The scale is flat." / "Add 1 orange block." (`MovingPictures.tsx:128`, `:131`) | **Fixed** |
| E1-04 | Two "Yellow." landings silent | `StepSay` keyed per landing (`MovingPictures.tsx:347`); the pair uses mode "always", so a same word twice is spoken twice | **Fixed** (read from the code; see §7) |
| E1-05 | No shape picture on the Watch box names | Circle / triangle icon before "Circles" / "Triangles" (`MovingPictures.tsx:315–319`) | **Fixed** |
| E1-06 | "Sort." alone | "Sort by color. Count each group. Red has more." | **Fixed** |
| E1-07 | "Count the red." | "Count the red ones. 1." / "Count the yellow ones. 1." | **Fixed** |
| E1-08 | Scale lines said twice | Heavy key line: "This is a scale. The heavy side goes down." The optional Now-you-try change was not taken; fine. | **Fixed** |
| E1-09 | Vocabulary list out of date | Rows 57–60 and 88 updated | **Fixed** (one row describes the count slightly wrong, folded into E2-10) |

All 9 round-1 items: Fixed 8, Fixed but caused a new problem 1, Not fixed 0.

## What a child hears (simulated from the code)

`spokenCaption` (`voice.tsx:95`) says only the newest number of a growing count, and "X: 1" as "X. 1.".

**The pair queue** (`ExploreCarousel.tsx:173–191`): both pictures autoplay. Only the left talks first (`turn = 0`);
the right moves and shows its captions silently. When the left ends its pass, the left starts over silently, the
turn passes to the right, and the right is restarted (`R.bump()`), so its first caption is heard from the start.
The left's SpeakSteps turns off first (its effect runs before the right's new caption), so the right's first
caption is not skipped under the left's last one. After the right's pass, both loop quietly. A tap outside a
side hushes that side (its own `rootRef`), so a tap on the left's Play hushes the right until its own Play.

| Unit | Left picture (talks first) | then the right picture (restarts, then talks) |
|---|---|---|
| 1 | "A brick and some blocks." · "Put them on." · "The brick goes down." · "The brick is heavier." | "A feather and some blocks." · "Put them on." · "The feather goes up." · "The feather is lighter." |
| 2 | "Rod A and Rod B." · "Slide them together." · "Look at the extras." · "Count the extras. 1." · "2." · "This rod goes past. It is longer." | "3 blue blocks. 3 orange blocks. The scale is flat." · "Add 1 orange block." · "Add 1 more." · "This side goes down." · "It is heavier." |
| 3 | "Watch me sort. We sort by color." · "Red." "Yellow." "Red." "Yellow." "Red." "Red." "Yellow." "Red." (all 8 spoken) · "Count the red ones. 1." "2." "3." "4." "5." · "Count the yellow ones. 1." "2." "3." · "Red has more." | "Watch me sort. We sort by shape." · "Triangle." "Circle." "Triangle." "Circle." "Triangle." · "Count the circles. 1." "2." · "Count the triangles. 1." "2." "3." · "The triangles have more." |

The two pictures never talk over each other, and the order makes sense as a listener: one whole idea, then the
other. Each "This …" caption has its own noun ("This rod" on the rods, "This side" on the scale), so a child can
tell which picture is talking even though both move. The box names show "Red (5)" / "Yellow (3)" at the moment
the voice says the last number, matching the unit's own bins.

**Look here plays** (Look-here line first, then that side with its voice):
- u1-down: "Look here. See which side goes down." → the brick from the start.
- u1-up (new, Q1/Q5 twins): "Look here. See which side goes up." → the feather from the start. Same pattern as
  u1-down; 6 words.
- u1-blocks (new): "Look here. Count the blocks." → "Count the blocks." → "Count the blocks. 1." → "2." … "5." →
  "6 blocks. It is long." (short thing: "Count the blocks. 1." → "2 blocks. It is short."). See E2-10.
- u1-same (new): "Look here. See the flat scale." → "Count the blocks." → "Count the blocks. 1." → "2." → "3." →
  "The hammer is as heavy as 4 blocks." See E2-10.
- u2-rods: "Look here. Which rod goes past?" → "This rod goes past. It is longer." (question, then its answer
  with the ring: good).
- u2-extras: "Look here. Count the extra blocks." → "Look at the extras." → "Count the extras. 1." → "2." → "This
  rod goes past. It is longer."
- u2-slide: "Look here. Slide them together." → "Rod A and Rod B." → "Slide them together." … (the same words
  as the line: good).
- u2-scale: "Look here. Watch the scale." → "Add 1 orange block." → "Add 1 more." → "This side goes down." → "It is
  heavier."
- u3-color / u3-shape: "Look here. Look at the color / shape." → the sort from "Watch me sort."
- u3-count: "Look here. Count each one once." → "Count the red ones. 1." …

## 1. Verdict

**Ready, with two small fixes.** Every round-1 English item is fixed, every new caption is short, present-tense K
English, and the new pair queue gives a clean, turn-by-turn listening order. No Blockers or Majors. The two
Minors: the new Look-here count in Unit 1 says "Count the blocks" three times in a row and, on the flat scale,
never says the last number as a count; and the Unit 2 rods key line now says "This rod goes past" in still text
that Read all and the yellow Look-here highlight read when no rod is ringed.

## 2. Scorecard (new and changed text only)

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 1 Watch + Look-here count | Strong (0% over) | Strong | Strong ("as heavy as" matches CFU Q3) | n/a | OK (E2-10) | Strong |
| Unit 2 Watch | Strong (0% over) | OK ("This rod" in a still line, E2-11) | Strong (one name: "slide them together") | n/a | Strong | Strong |
| Unit 3 Watch | Strong (0% over) | Strong | Strong (shape icons) | n/a | Strong (every landing spoken) | OK (the color sort is ~18 captions, ~25 s before the right side talks) |
| Shared pair queue | n/a | n/a | n/a | n/a | Strong (no overlap; right restarts for its turn) | OK |
| Shell | no text change | | | | | |

## 3. Findings

### Unit 1: Long and Heavy

**E2-10 · Minor** (voice, new text)
- **Where:** `units/DescribingHowObjectsAreMeasured.tsx:247–254` (`LookCountSay`) with `:221–242`
  (`useLookCount`), used at `:315–319` (u1-blocks) and `:344` (u1-same); `shared/anim/voice.tsx:106`.
  `vocabulary.md:88`.
- **How often:** every 2nd miss on CFU Q4's twin (u1-blocks) and Q3's twin (u1-same). App path: Unit 1 → Check →
  miss Q3 or Q4 twice → Look here.
- **Text / spoken:**
  1. The caption starts as "Count the blocks." (spoken) and 1.2 s later becomes "Count the blocks: 1", which
     `spokenCaption` says as "Count the blocks. 1." (the prefix rule only trims ", N"). With the Look-here line
     just before, the child hears "Look here. Count the blocks." · "Count the blocks." · "Count the blocks. 1."
     The middle one may also be cut off mid-word by the third (same scope may cut its own caption).
  2. When the count reaches the total, the caption jumps straight to the line, so the last number is never said
     as a count. On the flat scale the child hears "1." "2." "3." "The hammer is as heavy as 4 blocks." The CFU
     show-it it points to says "1, 2, 3, 4, 5. The rock is as heavy as 5 blocks." (`:118`), so the Look-here
     breaks that pattern. (On u1-blocks "…5." "6 blocks. It is long." is natural, but the same code serves both.)
  3. `vocabulary.md:88` says "1 … 6. 6 blocks." which is not what is spoken.
- **Breaks:** grade-K.md "say only what is new" / one idea per caption (builder → Spoken step captions, E2-16:
  "Count them: 1" → only the new number); K counting: the last number named is the count (cardinality), so it
  should be heard as the last count word.
- **Rewrite / fix:**
  - Show nothing (or "Count the blocks." silently) during the 1.2 s lead-in: the Look-here line just said it. Give
    the step-1 caption `speak="1."`, so the voice says "Look here. Count the blocks." · "1." · "2." …
  - Hold the full count one step before the line: caption "Count the blocks: 1, 2, 3, 4" (spoken "4."), then the
    line. Heard: "1." "2." "3." "4." "The hammer is as heavy as 4 blocks." and "…5." "6." "6 blocks. It is long."
  - Update `vocabulary.md:88` to the spoken text.

### Unit 2: Which Is Longer? Which Is Heavier?

**E2-11 · Minor** (new problem from the E1-02 / C1-01 fix)
- **Where:** `units/ComparingTwoObjectsDirectly.tsx:210`, the `say` line under the rods picture. It is read by Read
  all and is the yellow Look-here key line for u2-rods, u2-extras and u2-slide.
- **Text:** "Slide them together. Count the extras. This rod goes past. It is longer."
- **Problem:** in the moving caption, "This rod goes past." comes with a ring on the longer rod, so "this" has
  something to point at. The still line under the picture has no ring: Read all reads it while the picture may be
  at "Rod A and Rod B.", and u2-slide (from step 0) and u2-extras (from step 2) highlight it before any rod is
  ringed. "This rod" then points at nothing, and "them" names no thing (the line is read alone, not after "Rod A and
  Rod B.").
- **Breaks:** grade-K.md (a pronoun / "this" needs its thing on screen at the moment it is heard); traps §2 (the
  voice can't point).
- **Rewrite:** "Slide the rods together. Count the extras. The longer rod goes past." (4 + 3 + 5 words; no rod
  name, so it still voices no CFU choice, C1-01; no relative clause, E1-02). Keep the moving caption as it is.
  If the "goes past → longer" order matters more to the curriculum reviewer: "Slide the rods together. Count the
  extras. One rod goes past. It is longer."

**E2-12 · Polish** (older text, now next to the new caption)
- **Where:** `units/ComparingTwoObjectsDirectly.tsx:294`, the Now-you-try line before the slide.
- **Text:** "Line them up. Then count the extra blocks."
- **Breaks:** english-learners.md "one word per idea": the Watch above now says "Slide them together." and the
  button below says "Slide together". "Line them up" is a third name on the same screen.
- **Rewrite:** "Slide them together. Then count the extra blocks."

## 4. What's working well

- Every new caption is one short present-tense idea; the longest sentence is "The hammer is as heavy as 4 blocks."
  (8 words, the CFU's own sentence).
- "orange block", "red ones", the shape icons and "Sort by color." clear all of round 1's word-level items.
- The rods now use one name for the move ("Slide them together.") in the caption, the Look-here line, the button
  and the CFU show-it.
- The pair queue: no overlap, the right restarts for its turn so voice and motion line up, and the left/right
  pictures use different nouns ("rod" / "side", "brick" / "feather", "Red." / "Circle."), so a listener can tell
  which picture is talking.
- Every sort landing is now spoken, including "Red." "Red." in a row.
- u2-rods pairs the Look-here question "Which rod goes past?" with the caption that answers it while the rod is
  ringed: a good listen-then-see link.
- The new u1-up line "See which side goes up." is the same pattern as u1-down's.

## 5. Out of my lane

- When the right picture talks ("This side goes down."), the left keeps looping, and its ring ("This rod goes
  past") can appear at the same moment. The talking side's outline is light (45% purple). Curriculum reviewer:
  check on the iPad whether children look at the right picture.
- Unit 3's color sort talks for ~25 s before the shape sort gets its turn; the Check may open (watch first) during
  the right's turn. Pace / attention is a learning call.
- u1-up plays the feather from step 0, so "The feather goes up." comes ~5–6 s after the Look-here line.
- Stale code comment: `DescribingHowObjectsAreMeasured.tsx` `WatchScale` JSDoc still says Q1/Q5's Look here
  "opens the HEAVY example"; since C1-07 it opens the feather. Not student-facing.

## 6. Guideline gaps

- **Look-here count after a "Count …" line.** Proposed for `math-lab-builder.md` → Spoken step captions: "When a
  'Look here' line already says 'Count the …', the picture's count starts with the number alone ('1.'), and the
  last number is said as a count before the summary line ('… 4.' then 'The hammer is as heavy as 4 blocks.')
  (from MK3 Unit 1 Look-here count, 2026-12-02; all labs with spoken counts)."
- **"This" in a still line.** Proposed for `grade-K.md` → Pronouns: "'This …' / 'it' is fine in a moving caption
  shown with a ring or arrow, but not in still text under a picture (Read all, Look-here key lines): name the
  thing (from MK3 Unit 2 Watch, 2026-12-02; K–2)."

## 7. What I could not check

- Real iPad speech: whether the right side's first caption is ever lost at the hand-off (read from the effect
  order, not heard), and whether "Count the blocks." is cut off by "Count the blocks. 1."
- The keyed landing captions (E1-04) and the queue were checked by reading the code, not in a browser.
- The shape icon beside "Triangles (3)" may crowd the name at small widths (not rendered).
- Real students.

**Counts (new findings):** Blocker 0 · Major 0 · Minor 2 (E2-10, E2-11) · Polish 1 (E2-12).
**Round-1 items:** Fixed 8 · Fixed but caused a new problem 1 (E1-02 → E2-11) · Not fixed 0.
