# MK3 Measurement and Classifying: Explore moving pictures, curriculum review round 1

- **Lab:** MK3 Measurement and Classifying (Kindergarten; K.MD.1, K.MD.2, K.MD.3)
- **Round:** 1 of the Explore-animation review (the lab itself already passed review rounds 1–3)
- **Date:** 2026-12-02
- **Grade band assessed:** K–1 (non-readers alone on an iPad, audio-first; every caption is spoken, a count says only the newest number)
- **Scope:** the NEW "Watch" pairs in all 3 units (`diagrams/MovingPictures.tsx`, the `Watch…` functions in the 3 unit files, the `BalanceScale` / `LengthBars` additions, the shell's "Watch first"), plus every CFU "Look here" that now lands on them and the ones that still land on still pictures. Practice, Tests and the Module Test did not change and were not re-reviewed.
- **Assumed:** the approved mockup (`AllLabs_ExploreAnimations/mockups/mk3-mk4/project/Main.dc.html`, MK3 section) has ONE example per unit; the second example in each pair comes from the later "Side-by-side examples" rule, so its content is the builder's choice, not an approved design.
- **Checks run:** `npx tsc --noEmit -p tsconfig.app.json` passes (exit 0). Everything else is from reading the code; nothing was seen on screen or heard.

## 1. Verdict

Ready after fixes. The moving pictures match the mockup and teach the right things, but Unit 2's rods example lost the one thing "line up the starts" is for: the rod that sticks out at the end is also the longer rod, so a student who compares the ends gets it right without lining up. Second, Unit 2's last captions ("Rod A is longer.", "The orange side is heavier.") are played as the "Look here" right after a student has wrongly tapped Rod A / orange, so the voice tells them their wrong answer is right.

## 2. Top 5 changes

1. **C1-02** Unit 2 rods: make Rod B (the shorter one) start 3 blocks later so it sticks out past Rod A before the slide (the old Look-here state, 8 and 6). Then lining up changes the answer, and the trap in CFU Q3 is shown before it is checked.
2. **C1-01** Unit 2: drop the rod/side name from the last captions ("This rod goes past. It is longer." / "This side goes down." "It is heavier."). Answers the builder's open question: **yes, drop it.**
3. **C1-05 / C1-06** Unit 1: the "count the blocks" pointers (Q3 flat scale, Q4 blocks under the train) should count along when "Look here" opens them, the way the CFU's show-it does. Answers the "remaining pointers" question for these two: **yes, make them move.**
4. **C1-07** Unit 1 Q1/Q5 twins: point the twin's "Look here" at the feather (light, goes up) example instead of the brick.
5. **C1-10** Unit 3: draw the sort player like the lab's own bins (same box, "Red (3)" label, shape icons, outlined numbers that can be read on yellow).

## 3. Scorecard (Explore animation scope)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Long and Heavy | OK (weight moves; length still still) | Strong | OK | OK (two count pointers still) | Strong | Strong | OK | OK |
| 2 Which Is Longer? | Strong | Strong | **Weak**: the misaligned-rods trap (CFU Q3) is no longer shown | **Weak**: Look-here voices the wrong pick as right | **Weak**: slide doesn't change the answer | Strong | OK (names echo Q1/Q3/Q5 answers) | OK |
| 3 Sort and Count | Strong | Strong | Strong | OK | OK (different look from the unit's bins) | Strong | OK | Unverified (player is fixed 338 px wide) |

## 4. All findings

### Unit 2 · Which Is Longer? Which Is Heavier?

**C1-01 · Major · Layer 4 (getting unstuck) and 7 (mastery)**
- **Who it hurts:** the first-timer who can't read, on CFU Q1, Q3 and Q5 twins; the guesser up front.
- **What happens:** every two-button CFU here has a twin with the OTHER answer, so the 2nd miss is always a tap on Rod A (Q1, Q3) or the orange side (Q5). That 2nd miss opens "Look here", which plays:
  - Q1 → `u2-rods`, `lookFrom: RODS_LAST` (= the last step only): the only caption played is **"Rod A is longer."** (`ComparingTwoObjectsDirectly.tsx:203`, `MovingPictures.tsx:183`).
  - Q3 → `u2-slide` from the start: ends **"Rod A is longer."**
  - Q5 → `u2-scale` from step 1: **"The orange side goes down." "The orange side is heavier."** (`MovingPictures.tsx:132–134`).
  A student who hears the app, not the picture, has just been told "Rod A" is wrong and now hears "Rod A is longer." The builder is right that it doesn't show the twin's answer, but it does voice the student's wrong pick as the answer. Up front, the same names are the first answers of Q1 (Rod A), Q3 (Rod A) and Q5 (orange), so a guesser who repeats the last name heard passes all three picks without looking.
- **Fix (answers the builder's question: drop the name):**
  - `RodsPlayer` last step: "This rod goes past. It is longer." and ring the longer rod (`LengthBars` `ring: true` on that bar) so the picture names it.
  - `ScaleAddPlayer` step `add+1`: "This side goes down." (the arrow already points); last step: "It is heavier." Keep the opening "3 blue. 3 orange." so the side names are still taught.
  - The tab `say` lines already say it without names ("The one that goes past is longer.", "The heavy side goes down."); keep them.
  - English checker to settle exact words.

**C1-02 · Major · Layer 3 (arc) and 5 (pictures)**
- **Who it hurts:** every persona on CFU Q3 ("They start in different places. Which is longer?") and its twin.
- **What happens:** `RODS = { a: 8, b: 6, offA: 3 }` (`ComparingTwoObjectsDirectly.tsx:189`): Rod A, the longer rod, is also the one that starts later, so before the slide it already sticks out furthest (A ends at 11, B at 6). Lining up the starts changes nothing, so the example never shows WHY you line up. A student who compares the right ends is confirmed. The CFU checks exactly that trap: Q3 is 7 vs 4 with Rod B shifted 5 (B sticks out, A is longer); the twin is 3 vs 6 with Rod A shifted 5 (A sticks out, B is longer). This is a regression: the old `u2-slide` Look-here (removed in this build, see `git diff`) set 8 and 6 with **Rod B** shifted 3, so B stuck out past A before the slide. The mockup has the same non-trap layout, so the build matches it; this is a teaching fix on top.
- **Fix:** give `RodsPlayer` an `offB` (or a `shift: "A" | "B"`) and use Rod A 8, Rod B 6, **Rod B starts 3 later** (B ends at 9, past A's 8). Steps stay: "Rod A and Rod B." → "Line up the starts." (Rod B slides back) → "Look at the extras." → count 1, 2 → C1-01's last line. Numbers stay off the CFU's (7/4, 3/6, 3 extras). Recheck `RODS_LAST` and `lookFrom` values after the change.

**C1-03 · Polish · Layer 3 (pre-existing)**
- CFU Q4 ("How many blocks long is Rod B?", answer 4, offset picture) points to `u2-slide` with "Look here. Slide them together." (`ComparingTwoObjectsDirectly.tsx:142`). The question is about counting one rod's blocks; the spot shows sliding. Before this build it pointed at the Slide button, so not new. Fix: give Q4 its own line "Look here. Count each block once." and point it at `u2-extras` (blocks counted one at a time), or leave it.

**C1-04 · Polish · Layer 5 (the builder's question on rods with no gap after 5)**
- **Keep the rods as one unbroken row.** A length model must have no gaps (the next standard, 1.MD.2, is "no gaps or overlaps"), and the watch only ever counts 2 extras. The chunk-by-5 rule was written for counters, not for length. If a 5s cue is wanted for the sandbox's longer rods (up to 12), shade blocks 6–10 a little darker, or draw a thicker line between block 5 and 6, without adding space. See Rule gaps.

### Unit 1 · Long and Heavy

**C1-05 · Minor · Layer 5 (rule 11: Explore moves like the show-it)**
- CFU Q4 ("How many blocks are under the train?", 7) shows-it with a count-along (`countAlong={m === "show"}`, `DescribingHowObjectsAreMeasured.tsx:122`), but its "Look here" (`u1-blocks`, line 251) opens a still `ObjectOnBlocks` with no counting. The builder rule (Models #11) calls this a gap. The length half of K.MD.1 has no moving picture at all in this unit.
- **Fix (answers "should they move?": yes):** either (a) on the `u1-blocks` Look-here request, play a count-along on the still picture (`ObjectOnBlocks` already has `countAlong`; the default snake has 6 blocks, not the CFU's 7), or (b) add a 3rd tab "Long" to `WatchScale` (snake on blocks, count 1–6, "Many blocks. It is long.") and point `u1-blocks` there. (b) is the side-by-side rule's "3rd tab for a different idea" and covers the length part of the standard. **Needs the user's decision** between (a) and (b).

**C1-06 · Minor · Layer 5 (rule 11)**
- CFU Q3 ("The rock is as heavy as how many blocks?", 5) shows-it by counting the right pan (`countSide`, line 108); its "Look here" (`u1-same`) shows the still hammer-and-4-blocks scale. Fix: on the `u1-same` request, set the example and pass `countSide="right"` once (the prop exists), with the line "The hammer is as heavy as 4 blocks." Or make it a moving tab like C1-05 (b).

**C1-07 · Minor · Layer 4**
- Q1's twin ("Now this side went up. Is it heavy or light?", answer light) and Q5's twin (scarf, light) reach their 2nd miss by tapping **heavy**. Their Look here opens the brick example, which ends "The brick is heavier." A listener hears "heavier" right after tapping "heavy". The twin asks about a side that went UP; the feather example ("The feather goes up. The feather is lighter.") is the example that teaches it, and it uses a different object.
- **Fix:** add a spot on the feather example (e.g. `u1-up`) and give both twins `twin.look` pointing there (KCheck supports `twin.look`, MK1 anim C2-04b). Keep `u1-down` for the first questions. If Mr. Lee prefers not to point at the "light" case, the fallback is to leave it as is (it is not a wrong statement).

**C1-08 · Polish · Layer 5 (the builder's question on "big/small" and "flat scale")**
- `u1-big` (Q2) stays on the still tap-through scale. Its CFU show-it is also a still scale, so rule 11 is met; no change needed. Optional: when a tap-through button is tapped, drop the objects on and tip the beam (`BalanceScale` now has `lift` / `tilt`), so "Big does not mean heavy" is seen happening too.

**C1-09 · Polish · Color-matched words**
- `ScaleDropPlayer` colors the thing's name the left pan's blue, but "some blocks" stays plain while the right pan's blocks are orange (`MovingPictures.tsx:86`, `102`). Color "blocks" orange (tone b) in the first caption.

### Unit 3 · Sort and Count

**C1-10 · Minor · Layer 5 (same model as the unit)**
- `SortPlayer` draws its own bins, not `SortedBins` (used by the CFU, Practice and Test): dashed colored borders instead of the grey filled box, "Red 3" instead of "Red (3)", no shape icon on the Circles/Triangles labels, and count numbers in plain white 12 px text (`MovingPictures.tsx:246–248`). White on the yellow items (`#D4A72C`) is about 2:1 contrast, and those numbers are the count being taught. `SortedBins` draws them with an ink outline (`SortedBins.tsx:127`).
- **Fix:** match `SortedBins`: same bin box and label form "Red (3)", `icon` on shape bins, numbers with the ink outline (`stroke` + `paintOrder="stroke"`, or a text-shadow on the HTML version), and the current count ringed like `SortedBins.tsx:125`.

**C1-11 · Minor · Layer 8 · Unverified**
- `SortPlayer`'s box is a fixed 338 px wide (`groups.length * (BIN_W + 8)`) with items placed at fixed pixel positions; `maxWidth: 100%` shrinks the box but not the items. By the page and panel padding in `lab-base.css`, a pair column on an 820 px iPad is about 320–330 px inside, and about 300 px at 768 px, so the yellow/triangles bin may overflow by 10–40 px into the gap or the next example. Not seen on screen. Fix: draw the player in an SVG with a `viewBox` (it then scales like the scale and rods do), or scale the box to its column. Check with screenshots at the 5 usual sizes.

**C1-12 · Polish · Layer 7**
- The color example ends "Yellow has more." CFU Q1's first answer is yellow (repeating the last word heard passes it), and Q1's twin is reached by tapping yellow, after which Look here (`u3-color`) plays the whole sort ending in "Yellow has more." Weaker than C1-01 ("has more" is not Q1's question), but cheap to fix: swap the color example to 5 red and 3 yellow, ending "Red has more." (counts stay off the CFU's 6 and 4; the twin's answer, red, is not contradicted). Keep the shape example as is: "The triangles have more." names no CFU choice.
- On the "fewer" pointer (`u3-compare`): **keep it on the still match-up.** Q4's show-it is the same still picture with the extras ringed, so rule 11 is met, and "fewer" there uses yellow, which is neither of Q4's answers. Moving "fewer" into the pair would put "circles" or a CFU color in the last caption and recreate C1-12.

**C1-13 · Polish · accuracy of the notes**
- The comment at `ClassifyingAndCountingByCategory.tsx:229–230` and the build report say no example sorts a CFU item. `BY_COLOR` has a red circle (Q5's item, line 235) and `BY_SHAPE` has a red triangle (Q1 twin's item, line 246). Each is sorted by the OTHER rule, so it doesn't give an answer away (it even shows one thing going to different groups under different rules), but the comment should say "no example sorts a Check's item by the same rule".

### Shared kit

**C1-14 · Polish · Layer 5 (shared `ExploreCarousel`, affects MK1 too)**
- The side-by-side rule says the example not playing holds its after picture. In `ExploreCarousel.tsx:178` each example is keyed by `p.run`, and the loop calls `p.bump()` (line 166), so after the first pass both examples remount and the right one shows its BEFORE picture while the left replays. From code, not seen. Fix in the kit (e.g. key the idle example without `run`, or pass it `keepEnd` with a "start at end" state); check MK1's pairs after.

## 5. Persona walkthroughs

- **First-timer, Unit 2 Q1.** Taps Rod B (wrong): "The longer one goes past." The twin appears (2 vs 6). Taps Rod A (wrong again). "Look here. Which rod goes past?" then the Explore picture jumps to its end and says "Rod A is longer." She taps Rod A a third time, gets the show-it, and is left unsure which rod the app wants. (C1-01)
- **Guesser, Unit 2 Q3.** Doesn't look at starts, picks the rod whose end sticks out. The Watch example taught him nothing against that: in it, the rod that sticks out IS longer. He tries it on Q3 (Rod B sticks out, Rod A is longer) and misses, and the Look here replays the same no-trap slide. (C1-02)
- **Behind 2nd grader, Unit 1 Q4.** Counts the train's blocks and gets 6 (skips one). The nudge "Count the blocks under it." then Look here scrolls to a still snake on blocks: no counting happens there, so she sees nothing new until the show-it. (C1-05)

## 6. What's working well

- Each pair teaches a real second case: heavy goes down / light goes up; length vs weight; sort by color vs by shape (with mixed shapes and mixed colors, so the other attribute really competes).
- Captions say what the picture does, in order, about one step a second; counts say only the newest number; "Watch me sort. We sort by color." uses the CFU's own words.
- Same models as the unit for the scale and rods (`BalanceScale`, `LengthBars` with the lab's green/orange rods, not the mockup's blue/orange), and the added `tilt` / `lift` / `extraShown` props leave existing uses unchanged.
- Look-here starts land within about 5 s (`lookFrom` on extras, scale and the first count).
- Numbers stay off the CFU's numbers in every example (8/6 and 2 extras, 3 vs 5 blocks, groups of 3/5 and 2/3).
- "Watch first" is keyed per student and per unit.
- The brick replaced the mockup's rock because rock is a CFU answer: a good catch.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. Under **Models, counting and pointers** (source: MK3 anim review round 1; scope K–2, two-button picks with twins): "A Look-here example's last caption never names a choice of the question that points to it. The 2nd miss on a twin is always a tap on the other choice, so a named answer ('Rod A is longer') tells the student their wrong pick was right. Let the picture name it ('This rod goes past. It is longer.' with a ring)."
2. Same section (source: MK3 anim review round 1; scope all grades): "When a CFU question checks a trap (misaligned starts, big but light), the Explore example its Look here opens must show the trap working: the obvious answer is wrong until the step is done (the rod that sticks out is the shorter one)."
3. Under **Chunk by 5** (source: MK3 anim review round 1; scope all labs): "Exception: a length model (rods, a measuring row) never gets a gap; a gap changes its length. Mark 5s by shade or a thicker divider instead."

## 8. What I could not check

- Nothing was seen on screen or heard: timing, the voice pacing, the iPad width of the sort player (C1-11) and the pair's loop behavior (C1-14) are from the code.
- Whether 🧱 and 🪶 draw on the target iPads (earlier rounds found some emoji showing as empty boxes in the Windows test browser).
- Real students.
