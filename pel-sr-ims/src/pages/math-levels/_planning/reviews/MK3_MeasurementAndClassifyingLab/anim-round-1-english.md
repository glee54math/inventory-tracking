# MK3 Measuring & Classifying: Explore moving pictures, English review, round 1

- **Lab:** MK3 Measurement and Classifying (`MK3/MeasurementAndClassifyingLab`, shell `MK3_MeasurementAndClassifyingLab.tsx`)
- **Round:** animation round 1 (new Explore "Watch" pictures, built 2026-12-02; see `anim-round-0-build.md`)
- **Date:** 2026-12-02
- **Grade assessed:** Kindergarten (non-readers, iPad, audio-first). Next-younger file: none below K, so every
  line is judged as heard, against `grade-K.md` limits (spoken sentence 8 words or fewer, one idea).
- **Scope:** the spoken captions in `diagrams/MovingPictures.tsx`; the new `say` lines under each Watch
  picture (read by the speaker and "Read all", and used as the Look-here key line); the "Now you try." heading
  and the older Explore text under it; the CFU "Look here" lines that now open the Watch pictures. The diff
  changed no CFU, Practice or Test text and no shell text (the shell only gained `watchFirst`), so those were
  not re-reviewed.
- **Approved text:** Mr. Lee approved the mockup captions (`AllLabs_ExploreAnimations/mockups/mk3-mk4/project/Main.dc.html`,
  MK3 section): "A rock and a block." / "Put the rock on." / "The rock goes down." / "The rock is heavier.";
  "Rod A and Rod B." / "Line up the starts." / "Look at the extras." / "1." "2." / "Rod A is longer.";
  sort "... 4 red. 3 green. Red has more." Findings that would change approved wording are marked
  **Needs the user's decision**.

## How the captions were simulated

`StepSay` speaks `spokenCaption(text, prev)` (`shared/anim/voice.tsx:95`): a count that grows by one number is
spoken as the new number only, and "X: 1" is spoken "X. 1.". A caption whose text is the same as the one
before it is **not spoken again** (`voice.tsx:167`). What a student hears, in order:

| Picture | Spoken, step by step |
|---|---|
| Unit 1, brick (left) | "A brick and some blocks." · "Put them on." · "The brick goes down." · "The brick is heavier." |
| Unit 1, feather (right) | "A feather and some blocks." · "Put them on." · "The feather goes up." · "The feather is lighter." |
| Unit 2, rods (left) | "Rod A and Rod B." · "Line up the starts." · "Look at the extras." · "Count the extras. 1." · "2." · "Rod A is longer." |
| Unit 2, scale (right) | "3 blue. 3 orange. The scale is flat." · "Add 1 orange." · "Add 1 more." · "The orange side goes down." · "The orange side is heavier." |
| Unit 3, by color (left) | "Watch me sort. We sort by color." · "Red." · "Yellow." · *(silent: Yellow again)* · "Red." · "Yellow." · "Red." · "Yellow." · *(silent: Yellow again)* · "Count the red. 1." · "2." · "3." · "Count the yellow. 1." · "2." · "3." · "4." · "5." · "Yellow has more." |
| Unit 3, by shape (right) | "Watch me sort. We sort by shape." · "Triangle." · "Circle." · "Triangle." · "Circle." · "Triangle." · "Count the circles. 1." · "2." · "Count the triangles. 1." · "2." · "3." · "The triangles have more." |

Every caption is 8 words or fewer, present tense, one idea. The count captions say only the newest number,
as asked.

## 1. Verdict

**Ready, with small fixes.** The new captions are short, present-tense K English and match the pictures. No
Blockers or Majors. The biggest item: Unit 2 now calls one action three things on the same screen ("Line up
the starts." in the picture, "Slide them together." in the Look-here line and button), and its key line uses
a relative clause ("The one that goes past is longer."). Also, two of the eight "Yellow." landings in the
Unit 3 sort are silent because the kit doesn't repeat a caption.

## 2. Scorecard

The script (`scripts/english-check.cjs --grade K`) does not read the JSX captions in `MovingPictures.tsx`;
caption lengths were counted by hand (0 of 25 over 8 words). The script's 13 flags are all older text that
went through rounds 1–3; none is in the new code.

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 1 Watch (scale drop) | Strong (0% over) | Strong | Strong | n/a | Strong | OK (say lines repeat the Now-you-try line) |
| Unit 2 Watch (rods, scale add) | Strong (0% over) | OK (relative clause in key line) | OK (3 names for "slide together"; "orange" alone) | n/a | OK | Strong |
| Unit 3 Watch (sort) | Strong (0% over) | Strong | OK (shape bins have no shape picture) | n/a | OK (2 silent landings) | Strong |
| Older Now-you-try text | Strong (3% over, older) | Strong | Strong | n/a | Strong | OK |
| Shell | no text change | | | | | |

## 3. All findings

### Unit 2: Which Is Longer? Which Is Heavier?

**E1-01 · Minor · Needs the user's decision** (approved mockup wording)
- **Where:** `diagrams/MovingPictures.tsx:177` (rods caption, step 1); `units/ComparingTwoObjectsDirectly.tsx:208`
  (key line "Line up the starts. …"). Against `ComparingTwoObjectsDirectly.tsx:26` (Look here u2-slide),
  `:113` / `:126` (CFU show-it), `:279`, `:284` (Now-you-try line and button), `:400` (Practice hint).
- **Text:** "Line up the starts." Elsewhere in the same unit: "Look here. Slide them together." / button
  "Slide together" / "Watch: slide them to start together." / "Slide them together first." / "Slide them
  together. Which goes past?"
- **When it happens:** on every Unit 2 visit (the carousel autoplays), and on every 2nd miss of CFU Q3 and
  Q4's twins: the Look-here voice says "Slide them together.", then the picture's voice says "Rod A and
  Rod B. Line up the starts." for the same motion.
- **Breaks:** english-learners.md → "Several words for one idea in the same unit"; README idea 5 (use a word
  the same way every time). "the starts" is also a new noun form (plural "start") for K; the vocabulary list
  has "same start" and "line them up", not "line up the starts".
- **Rewrite:** caption "Slide them together." (matches the button, the Look-here line, the CFU and the
  Practice hint; "them" points at the two rods just named and shown). Key line: see E1-02.

**E1-02 · Minor**
- **Where:** `units/ComparingTwoObjectsDirectly.tsx:208`, the `say` line under the rods picture. It is also the
  Look-here key line (yellow) for u2-rods, u2-extras and u2-slide.
- **Text:** "Line up the starts. Count the extras. The one that goes past is longer."
- **Breaks:** grade-K.md → Grammar "not yet" (two clauses in one sentence); traps §6.4 (relative clause).
  "The one" also asks the child to hold an unnamed rod in mind.
- **Rewrite:** "Slide them together. Count the extras. Rod A goes past. Rod A is longer." This is the
  Now-you-try line's own pattern (`:279` "Rod A goes past. Rod A is longer."), and the picture shows Rod A
  longer. From the English side, keep "Rod A is longer." in the last caption too (the builder asked): a named,
  colored rod is easier to hear than "the one" or "it". The twin's answer is Rod B, so it gives nothing away
  (the curriculum reviewer owns that call).

**E1-03 · Minor**
- **Where:** `diagrams/MovingPictures.tsx:127` and `:130` (scale-add captions).
- **Text:** "3 blue. 3 orange. The scale is flat." / "Add 1 orange."
- **Spoken:** the color is not heard, so "Add 1 orange." sounds like "add one orange" (the fruit), and
  "3 orange" like "3 oranges" with a slip.
- **Breaks:** traps §1 (an everyday word heard in another sense) and §2 (the voice can't show the color);
  english-learners.md (a K English learner knows *orange* as the fruit first).
- **Rewrite:** "3 blue blocks. 3 orange blocks. The scale is flat." (3 sentences, 3–4 words each) and
  "Add 1 orange block." ("Add 1 more." can stay.)

### Unit 3: Sort and Count

**E1-04 · Minor** (voice)
- **Where:** `units/ClassifyingAndCountingByCategory.tsx:231–240` (`BY_COLOR` order) with `shared/anim/voice.tsx:167`.
- **Text:** the landing captions "Red." "Yellow." "Yellow." … "Yellow." "Yellow."
- **Spoken:** the 3rd and 8th landings are silent: the caption text doesn't change, so `StepSay` doesn't
  speak it. The child sees a yellow thing fly with no word, twice in each play.
- **When it happens:** every play of the color example (autoplay, Play, Look here u3-color).
- **Breaks:** grade-K.md "Every word a student needs must be spoken"; builder → Spoken step captions (each
  step's idea is heard). With 3 red and 5 yellow, two yellows in a row can't be avoided by reordering.
- **Rewrite / fix:** make each landing a new caption so the same word is spoken again, e.g. key the caption
  by step (`<StepSay key={i}>` or `speak` set per step), or reorder to Yellow, Red, Yellow, Red, Yellow, Red,
  Yellow, Yellow so only one repeat is left and give that one the fix. The shape example alternates and is fine.
  (See Guideline gaps: the kit's "two captions in a row never say the same words" doesn't fit a sort.)

**E1-05 · Minor**
- **Where:** `diagrams/MovingPictures.tsx:319–321` (SortPlayer box names) with `units/ClassifyingAndCountingByCategory.tsx:293–294`
  (`{ label: "Circles" … }`, `{ label: "Triangles" … }`).
- **Text:** box names "Circles", "Triangles" (and "Count the circles", "The triangles have more.").
- **Breaks:** this lab's vocabulary rule (`vocabulary.md` Unit 3, C1-36): shape names come in MK4, so in MK3
  "a shape picture beside each bin name, button and … prompt" carries them. The Now-you-try bins have that
  icon (`SortedBins`, `icon: SHAPE_OF[label]`); the Watch boxes don't. The spoken "Triangle." as each one
  lands helps, but the box name is on screen before anything lands.
- **Rewrite / fix:** put the same small shape icon before "Circles" and "Triangles" in the Watch boxes (as
  `SortedBins` does). No word change.

**E1-06 · Polish**
- **Where:** `units/ClassifyingAndCountingByCategory.tsx:263` (say line under the color example).
- **Text:** "Sort. Count each group. Yellow has more."
- **Breaks:** "Sort." alone doesn't say how; the shape example's line says "Sort by shape." (one pattern per
  idea, english-learners.md).
- **Rewrite:** "Sort by color. Count each group. Yellow has more."

**E1-07 · Polish**
- **Where:** `units/ClassifyingAndCountingByCategory.tsx:271–272` (`countName: "the red"`, `"the yellow"`).
- **Text / spoken:** "Count the red. 1." / "Count the yellow. 1."
- **Breaks:** a color word used as a noun ("the red") is harder by ear than a thing; the shape example says
  "the circles".
- **Rewrite:** `countName: "the red ones"` / `"the yellow ones"` → "Count the red ones. 1." (5 words; "ones"
  is not a place-value word in this lab, traps §1 note is for tens-and-ones labs only).

### Unit 1: Long and Heavy

**E1-08 · Polish**
- **Where:** `units/DescribingHowObjectsAreMeasured.tsx:191` and `:197` (say lines under the two scale pictures)
  and `:263` (Now-you-try "This is a scale. The heavy side goes down. The light side goes up.").
- **Text:** "The heavy side goes down." / "The light side goes up." then, lower on the same screen, the same two
  sentences again after "This is a scale."
- **Breaks:** checklist §5 screen load: "Read all" reads both lines twice; and the Watch talks about a "side"
  before the screen says "This is a scale." (the captions themselves never say "scale", which is fine).
- **Rewrite:** heavy say line "This is a scale. The heavy side goes down." (7 words, two sentences); light
  say line unchanged. Optional: the Now-you-try line becomes "Tap a pair. Which side goes down?" (only if the
  curriculum reviewer agrees; the u1-big and u1-same Look-here keys sit in that line).

### Vocabulary list

**E1-09 · Polish**
- **Where:** `_planning/Grade-K/MeasurementAndClassifyingLab/vocabulary.md:53–61` (new section).
- **Issue:** the section lists the captions but not the key lines under the pictures ("The one that goes past
  is longer.", "Sort. Count each group.", "Add blocks. The heavy side goes down."), the spoken shape words
  ("Circle." "Triangle."), or that "the starts" is a new noun form beside "same start" / "slide together" /
  "line them up". Update it after E1-01–E1-07 are decided, so the board shows one word per idea.

## 4. What's working well

- Every caption is one short present-tense idea (median 4 words, longest 7); no *if*, no passive, no
  true/false.
- Comparatives always have a reference on screen: the brick and feather are heavier / lighter than the
  blocks beside them (grade-K.md "Long/short and heavy/light need something to compare to").
- The count captions say only the newest number ("Count the extras. 1." then "2."), and the counts match the
  CFU's "Count the extras: 1, 2." pattern (`labParts.tsx:120`).
- No left / right anywhere; sides are named by color ("The orange side goes down."), as the lab decided.
- Colored words match the picture (Rod A / Rod B, blue / orange, red / yellow).
- "Now you try." is a clear 3-word bridge to the old controls.
- No answer is given away: the Watch things (brick, feather), rods (8 and 6) and counts (3, 5, 2, 3) are not
  any CFU item.
- "Put them on." points back to the line just before it, but both things are on screen and named a moment
  earlier; acceptable at K.

## 5. Out of my lane

- Look here u1-down plays the brick from its start; "The brick goes down." comes about 3–4 s in plus speech.
  Probably inside the ~5 s rule; the curriculum reviewer should time it on the iPad.
- Look here u2-rods opens on "Rod A is longer." while the CFU twin's answer is Rod B: the builder asked
  whether to drop the rod name; that is a learning call (my English view is in E1-02).
- The pair's labels ("🧱 heavy", "🪶 light", "Rods", "Scale", "By color", "By shape") are not drawn when a pair
  has only two examples, so they are unused; fine, but don't rely on them for meaning.

## 6. Guideline gaps

- **Repeated captions in a sort or count of like things.** The kit rule "Two captions in a row never say the
  same words" (builder → Spoken step captions, round 2) makes a sort with two same-group items in a row go
  silent. Proposed sentence for `math-lab-builder.md` → Spoken step captions: "When each step names the group
  a thing goes to ('Red.' 'Yellow.'), every step is spoken, even the same word twice in a row: key the
  caption by step (from MK3 Unit 3 Watch, 2026-12-02; all labs with spoken captions)."
- **Color words alone as nouns.** Proposed for `math-language-traps.md` §2: "A color word with no noun
  ('Add 1 orange.', '3 orange') is heard as the fruit or as a plural slip. In spoken text, say the thing:
  'Add 1 orange block.' (from MK3 Unit 2 Watch, 2026-12-02; K–2)."

## 7. What I could not check

- Real iPad / iOS speech: how "Rod A" is said ("ay" vs "uh"; older text, unchanged), and whether the pause
  between "Count the extras." and "1." sounds natural.
- The pictures on screen (arrow direction for "goes up", box-name wrapping, the pair layout on a narrow
  screen): not rendered.
- The silent repeat in E1-04 is from reading `voice.tsx`; not heard in a browser.
- Real students.

**Counts:** Blocker 0 · Major 0 · Minor 5 (E1-01 to E1-05) · Polish 4 (E1-06 to E1-09).
