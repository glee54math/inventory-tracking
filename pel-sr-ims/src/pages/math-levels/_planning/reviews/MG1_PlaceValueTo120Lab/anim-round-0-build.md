# MG1 Place Value to 120: Explore animations, build (2026-12-01)

**Asked by:** Mr. Lee, "Step 2" of the Explore animation plan (`../AllLabs_ExploreAnimations/investigation-2026-12-01.md`). Built on the shared kit from Step 1 (`shared/anim`).
**Grade / audience:** K–1 framing (early-learner shell), audio-first, ~1 s per item.
**Status:** type check passes, lint 0 errors (13 warnings, same as before), build passes. **Not seen on a screen yet.** Not committed.

## What each unit's Explore now starts with

Every unit gets one `ExploreCarousel` at the top of Explore. It plays on its own, with ▶️ Play / ⏹️ Stop and tabs. The try-it controls that were there before stay below it: steppers, presets, "Make a ten", "Next number".

### Unit 1 Counting to 120: "Watch" ([CountingTo120.tsx](../../../MG1/PlaceValueTo120Lab/units/CountingTo120.tsx), `CountHopPlayer`)
- **Next row:** chart rows 21–40. A round marker hops one box a second, 27 → 33. Boxes not counted yet are faint, and counted boxes are lit. Captions: "Start at 27." "28." … "31. Next row." … "33." Tab line (read aloud): "Count on one box at a time. After 30, go to the next row."
- **Past 100:** rows 81–110, 96 → 102. Caption "101. Next row." Tab line: "Keep counting past 100: 101, 102."
- **Decision beyond the plan:** the plan suggested 97 → 103 and 119 → 120. Those are the CFU's own questions ("97, 98, 99. What comes next?", "117, 118, 119. What comes next?"), so I used 27 → 33 and 96 → 102. Getting past 99 has to show 100. The existing "Jump to 99" spot, which check 1's "Look here" points to, already shows it.

### Unit 2 Tens and Ones: "Build a number" ([TensAndOnes.tsx](../../../MG1/PlaceValueTo120Lab/units/TensAndOnes.tsx), `BuildPlayer`)
- **Tabs:** 24, 14, 70. These are Explore's own numbers. The CFU uses 36, 17, 10, 60 and 43.
- **How it plays:**
  1. "Let's build 24."
  2. Sticks slide in from above, one a second, labeled "10", "20".
  3. Cubes slide in, numbered on from the sticks: "21" … "24".
  4. "24 = 2 tens + 4 ones" pops in (tens blue, ones orange).
  5. "24 = 20 + 4" pops in.
  - For 70, after the sticks: "No cubes. 0 ones." The picture keeps its size the whole time, so nothing jumps as items arrive.
- **"Make a ten"** is unchanged and sits right under the carousel.

### Unit 3 Comparing Numbers: "Compare" ([ComparingTwoDigitNumbers.tsx](../../../MG1/PlaceValueTo120Lab/units/ComparingTwoDigitNumbers.tsx), `ComparePlayer`)
- **Picture:** the two numbers as rows of sticks and cubes, one above the other, with "36 ? 63" under them.
- **36 and 63:**
  1. "36 and 63. Which is bigger?"
  2. The sticks pair off one at a time; a green band joins each pair. "Match the tens."
  3. 63's 3 extra sticks glow: "63 has more tens. 63 is bigger."
  4. The "?" becomes a "<" that turns from pointing up to its place: "The open side faces the bigger number."
  5. "36 is less than 63."
- **42 and 45:** the tens pair off, then "Same tens. Look at the ones." The cubes pair off, the 3 extra cubes glow, then "42 < 45".
- Both are Explore presets. The CFU uses 31/57, 71/74, 82/28 and 65/65.

### Unit 4 Ten More, Ten Less, and Adding Tens: "Watch" ([TenMoreTenLess.tsx](../../../MG1/PlaceValueTo120Lab/units/TenMoreTenLess.tsx), `TenMovePlayer`, `TakeTensPlayer`)
- **10 more:** chart rows 31–70 beside 4 sticks and 6 cubes.
  1. "46 is 4 tens and 6 ones."
  2. The marker slides DOWN one row and a stick slides into the blocks: "10 more. Go down one row. 1 more stick."
  3. "56. The ones stay the same."
  4. "46 + 10 = ?" fills to 56.
- **10 less:**
  1. The marker slides UP one row and one stick is crossed out: "10 less. Go up one row. Take away 1 stick."
  2. The stick is gone: "36. The ones stay the same."
  3. "46 − 10 = 36".
- **Take away tens:**
  1. "5 tens. That is 50."
  2. 2 sticks crossed out: "Take away 2 tens."
  3. They're gone: "3 tens are left: 10, 20, 30."
  4. "5 tens − 2 tens = 3 tens" pops in.
  5. "50 − 20 = 30" pops in. This matches check 3's new tens → numbers steps.
- The row words match the CFU hints ("For 10 less, go up one row").
- **Removed:** the old still "50 − 20" picture, now a carousel example. The try-it chart with its steppers stays, but it's no longer a "Look here" spot.

## "Look here" mapping (checked: no spot shows its question's answer)

| CFU question | Spot | Points at | Answer not shown? |
|---|---|---|---|
| U1 all | u1-jump, u1-chart | unchanged (Jump to 99 / chart) | unchanged |
| U2 all | u2-blocks, u2-maketen, u2-presets | unchanged | unchanged |
| U3 all | u3-symbols, u3-rule, u3-presets | unchanged | unchanged |
| U4 check 1, 10 more than 47 (57) | u4-column | Watch → 10 more (46 → 56) | yes |
| U4 check 2, 10 less than 12 (2) | **u4-less (new)** | Watch → 10 less (46 → 36) | yes |
| U4 check 3 (4 tens left) + steps 70, 40 | u4-tens | Watch → Take away tens (50 − 20 = 30) | yes (3, 30, 50, 20) |

A spot on a carousel example makes the carousel jump to that tab, wait for the scroll, play it once and hold the end (ExploreCarousel `spot`).

## Files
- **New:** [MovingPictures.tsx](../../../MG1/PlaceValueTo120Lab/diagrams/MovingPictures.tsx) (`BuildPlayer`, `TenMovePlayer`, `TakeTensPlayer`, `ComparePlayer`, `CountHopPlayer`), exported from `diagrams/index.ts`.
- **[BaseTenBlocks.tsx](../../../MG1/PlaceValueTo120Lab/diagrams/BaseTenBlocks.tsx):**
  - `room` keeps the size fixed.
  - `enter` slides new sticks and cubes in; `{ tensFrom }` slides in only the new stick.
  - `TensStick` is now exported.
- **[HundredChart.tsx](../../../MG1/PlaceValueTo120Lab/diagrams/HundredChart.tsx):** `token`, a round marker that slides from cell to cell. Under reduced motion it jumps.
- **The four unit files:** the carousels, and the new `LOOK.less`.
- **No change to `shared/anim`.**
- **Docs:**
  - LAB_STATUS MG1 Explore animation → "Done: moving models in all 4 units (2026-12-01)".
  - Glossary "Explore carousel" levels now include MG1.
  - The vocabulary rows for the new captions.

## Decisions and notes
- **Captions:** the per-step captions are not read aloud. They change every second, and "Read all" would speak lines not shown yet, as in MG2. Each tab's one-line summary is read aloud and is the "Look here" key line.
- **No CFU gate:** the Check is not locked until the carousel has played. MG2 doesn't do that either, and the CFU gate already sits below Explore. `ExploreCarousel` has `onSeen` if Mr. Lee wants it.
- **Reduced motion:** no autoplay; Play shows each example's end picture; the marker and sliding sticks jump instead of moving.
- **Not checked on screen:**
  - The marker's slide uses a CSS transform on an SVG group, the same method as "Make a ten".
  - The sign's turn is a CSS rotate on the "<" glyph.
  - Both need a look on a real iPad.
