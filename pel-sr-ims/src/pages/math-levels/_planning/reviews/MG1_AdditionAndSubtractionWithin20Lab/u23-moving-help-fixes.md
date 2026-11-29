# MG1 Units 2–3: moving help pictures (show-it, Show me, Look here)

Requested by the user (2026-11-28). Scope: MG1 Unit 2 (Making Ten) and
Unit 3 (Add To and Take From Stories) only. Rule source: math-lab-builder
"Models paint one concept and its efficient procedure", item 3 (before →
action → after) and item 5 (efficient strategy).

## Summary

Done: 2 of 2 jobs.

1. Every Unit 2 and Unit 3 CFU "show it" picture and every Practice "Show me"
   picture now **moves**. Each uses the unit's Explore model, plays once at
   Show-me speed (`SHOW_SPEED`), then holds the after state. A CFU question
   that is answered shows the after state, still. With reduced motion, it
   shows the after state. The "ask" and first-miss pictures stay still.
2. Unit 3's CFU "Look here" (Q3, Q6) now **plays the spot once**. On the
   request, Explore switches to Add To with the right part missing, waits
   700 ms for the scroll, plays that part once, and holds the answer.
   `▶️ Play` is ready again. It does not move on to the next tab.

`SHOW_SPEED`, `showWait`, `playMs` and `SHOW_LEAD` keep their values.
`showWait` and `SHOW_LEAD` are now **exported** so `KeepBreakFrames` can use
the same timing. No `shared/` engine files changed.

## What changed, per question / bucket

### Unit 2: Making Ten (`units/MakingTenAndDecomposing.tsx`)

| Where | Before | Now (moving model) |
|---|---|---|
| CFU Q1 (6 + 9, break apart which?) show/done | still `MadeTen` | `KeepBreakFrames` 9 + 6 played once: 1 counter hops into the ten, "10!" |
| CFU Q2 (8 needs how many?) | still `MadeTen` | `KeepBreakFrames` 8 + 6 once: 2 hop in, "10!" |
| CFU Q3 (8 + 6 = ?) | still `MadeTen` | `KeepBreakFrames` with `sum` + strips: "8 + 6 = ?", 2 hop, "10!", "8 + 2 = 10", then "10 + 4 = 14" and the total pops in |
| CFU Q4 (7 + 5 total) | still `MadeTen` | same as Q3 for 7 + 5 |
| CFU Q5 (13 − 5, take away first?) show/done | still frame, ones crossed | new `GetToTenPlayer` (`toTen`): Start 13 → the 3 ones crossed at once in orange, "10!" → "13 − 3 = 10" (the "?" becomes 3) |
| CFU Q6 (13 − 5 = ?) show/done | still frame | `GetToTenPlayer`: 13 → cross 3 ("10!") → cross 2 more from the ten in green, counting back "10 … 9, 8" → "13 − 5 = 8" |
| Practice makeTenNearTen / makeTenLargerGap, step 2 Show me | still frames | `KeepBreakFrames` once (the empty boxes fill from the smaller number) |
| same buckets, step 3 Show me + finished picture | still `MadeTen` | `KeepBreakFrames` + sum + strips, once / end |
| Practice subtractBridge, step 1 Show me | still frame | `GetToTenPlayer` `toTen` once |
| subtractBridge step 3 Show me + finished picture | still frame | `GetToTenPlayer` once / end |
| Practice equivalentSum, step 3 Show me | still bonds | new `SameTotalPlayer`: the Explore's "Move one over" played on a number bond, one beat per move, from a1 + b1 to a3 + b3. The whole stays the same. |

Strategy: keep the bigger number whole and break apart the smaller one
(the counters hop from the Break apart box). Get to 10 first. Colors match
the Explore frame and bond: start purple, the ones to 10 orange, the rest
green. `showMeHoldMs` now comes from the picture's own timing
(`keepBreakMs`, `getToTenMs`, `sameTotalMs`, all built on `playMs` /
`SHOW_SPEED`).

### Unit 3: Add To and Take From (`units/AddToTakeFromWordProblems.tsx`)

| Where | Before | Now (moving model) |
|---|---|---|
| CFU Q1, Q4, Q5 ("What is missing?") show-it | still `StoryStrip` | new `StoryRolesPlayer`. These are the same Start / Change / End role boxes as "What is missing?". The told parts fill in, in the story's order ("The story tells the start: 6." …). Then the missing box turns dashed and breathes, with "?" and "missing!" inside. Nothing is solved, so Q2's and Q6's answers stay hidden. |
| CFU Q2 (end, 6 + 5) show/done | `StoryStrip` with `reveal` | `MissingPartPlayer` `run` once / end: start at the bigger number 6, count on 7…11 |
| CFU Q3 (change, 6 → 11) | `StoryStrip reveal` | `MissingPartPlayer`: start at 6, count on to 11 with counters numbered 1–5 |
| CFU Q6 (start, ? + 4 = 11) | `StoryStrip reveal` | `MissingPartPlayer`: start at the end 11, take away 4 (cross out), 7 left |
| Practice addToResult step 3 Show me + finished picture | still frame | `MissingPartPlayer` end-missing: **count on from the bigger number** |
| addToChange | still frames | `MissingPartPlayer` change-missing (count on from the start) |
| addToStart | still frame | `MissingPartPlayer` start-missing: **start at the end, take away the change** |
| takeFromResult | still frame with ✕ | `MissingPartPlayer` end-missing (count back) |
| takeFromChange | still frames | `MissingPartPlayer` change-missing (count back to the end) |
| takeFromStart | still frame | `MissingPartPlayer` start-missing: **start at the end, add the change back** |

The ask and first-miss (`pointing`) pictures are unchanged. `holdFor` is
gone. `showMeHoldMs` = `missingPartMs(...)` (built on `playMs`).

### Unit 3 Explore "Look here"

`useLookHereRequest` no longer calls `setPlaying(false)` and stops there. It
stops the player, switches the tab, waits `PLAY_AFTER_SCROLL_MS` (700, as in
Units 4–6), then plays once (`lookOnce`). `MissingPartPlayer` gets `keepEnd`,
so the answer stays. `onFinished` stops instead of moving the carousel on.
A `run` counter in the key restarts the player. Tapping ▶️ Play or ⏹️ Stop
yourself works as before: the carousel keeps going, and Stop goes back to "?".

## New or rewritten student text

Spoken / shown (Show me lines, Practice):
- U2 makeTen step 2: `{big} fills {big} boxes. {gap} box is / boxes are empty. {gap} from the {small} fills it / fill them.` (added the last sentence, which matches the hop)
- U2 subtractBridge step 3: `Take away {toTen} to get to 10. Then take away {remainder} more: 9, 8, …` (was "{toTen} are gone. Take {remainder} more from 10. {total} are left.")
- U3 addToResult hint: `Start at {big}. Count on {small}.` and Show me: `Start at {big}. Count on {small}: …` (was start-then-change, even when the change was bigger)
- U3 addToStart Show me: `{He} {got/found} {change} more. Start at {result}. Take away {change}. {start} is/are left.`
- U3 takeFromStart Show me: `{He} {lost/…} {change}. Start at {result}. Add it/them back: …`

CFU show-it line:
- U2 Q6 `showText`: "Watch: take away 3 to get to 10. Then take away 2 more." (was "Watch: 3 are gone. 2 more go from the ten.")

Picture captions (aria-hidden, on screen):
- `GetToTenPlayer`: "Start at 13." / "Take away 3. 10!" / "13 − 3 = 10." / "10 … 9, 8" / "13 − 5 = 8."
- `SameTotalPlayer`: "Start: 4 + 5." / "Move one over: 3 + 6." / "2 + 7 = 9. The total stays 9."
- `StoryRolesPlayer`: "What does the story tell?" / "The story tells the start: 6." / "The end is missing!", plus "missing!" in the box.

`english-check --grade 1`: 0 sentences over the limit. The 8 flags
(homophone "whole", start-unknown prompts) were all there before.
No taught word was added or removed, so vocabulary.md is unchanged.

## Changed files

- `MG1/AdditionAndSubtractionWithin20Lab/diagrams/AnimKit.tsx`: **MG1 kit, used by Units 3–6.** `showWait` and `SHOW_LEAD` are now exported, with the same values. `MissingBoxesPlayer` has a new optional `missingWidth` prop. When it is unset, nothing changes, so Units 4–6 are unaffected.
- `.../diagrams/KeepBreakFrames.tsx`: `KeepBreakFrames` has a new `run` prop (default `"loop"`, so the Unit 2 and **Unit 5 Explore** loops are the same as before). It also adds `keepBreakMs`, `GetToTenPlayer` + `getToTenMs`, and `SameTotalPlayer` + `sameTotalMs`.
- `.../diagrams/StoryAnimations.tsx`: `MissingPartPlayer` has new optional `run` / `compact` / `keepEnd` props. `playing` and `onFinished` are now optional. Explore's use is unchanged. Also adds `missingPartMs` and `StoryRolesPlayer`.
- `.../diagrams/index.ts`: exports the new pieces.
- `.../units/MakingTenAndDecomposing.tsx`: `MadeTen` is replaced by `MakeTenPlay`. CFU Q1–Q6 and all 4 Practice buckets are changed.
- `.../units/AddToTakeFromWordProblems.tsx`: CFU Q1–Q6, all 6 Practice buckets, and Explore's Look-here play.

The Tests and Module Test are unchanged. They have no help pictures, and
the questions are the same.

## Verification

- `npx tsc --noEmit -p tsconfig.app.json`: clean.
- `npx eslint` on the 6 changed files: 0 errors. There are 33 warnings, all `react-refresh/only-export-components`, the same kind already in these files.
- `npm run build`: passes. Only the usual chunk-size warning.
- Brute force, 10,000 draws for each bucket in both units: every Show me string is well-formed (no NaN, no empty count lists), and every `showMeHoldMs` is between 0 and 20 s. One/many forms checked: "box is/boxes are", "fills it/fill them", "is/are left", "it/them back".
- Browser (iPad 820×1180, touch; temporary harness, now deleted, server stopped). Screenshots are in
  `C:/Users/GABRIE~1/AppData/Local/Temp/claude/9e6f54297e792395/1cdd81ad-e70f-4cd9-93ad-f04a77285df2/scratchpad/u23-fix/`. All were looked at.
  - CFU show-it, early/mid/end/done, each question: `u2-cfu-q{1..6}-show-{early,mid,end}.png`, `u2-cfu-q{1..6}-done.png`, `u3-cfu-q{1..6}-show-{early,mid,end}.png`, `u3-cfu-q{1..6}-done.png`. Each plays once and holds. Each `showText` matches the order of the picture.
  - Reduced motion: `u2-reduce-cfu-*`, `u3-reduce-cfu-*`. The after state shows at once.
  - Practice Show me for every bucket, mid/end (+early): `u2-prac-{makeTenNearTen,makeTenLargerGap}-s{1,2}-showme-*.png`, `u2-prac-subtractBridge-s{0,2}-showme-*.png`, `u2-prac-equivalentSum-s2-showme-*.png`, `u3-prac-{addToResult,addToChange,addToStart,takeFromResult,takeFromChange,takeFromStart}-s2-showme-*.png`. "Got it" is gray at the middle and ready at the end in every walk. The help ladder ran wrong → wrong → Show me → Got it → answer.
  - Unit 3 Look here playing: `u3-look-q3-{a-scrolled,b-playing,c-playing,d-held}.png` and `u3-look-q6-*.png`. It switched to the Change / Start tab, played once, held the answer, and the button went back to ▶️ Play.
  - Explore unchanged: `u2-explore-{a,b,c}.png` (the Keep/Break loop still runs and resets), `u5-explore-past10.png` (the Unit 5 loop still runs), `u3-explore-play-{a,b}.png`. ▶️ Play still moves the carousel on (End → Start, still playing after ~12 s).

## Noticed, not fixed

- Unit 3 Explore's "What is missing?" (box width 150): on a Take From story with the change missing, the "− Take away — missing!" tag runs into the End box's tag. Show me now avoids this with `missingWidth`. Explore was left alone (out of scope).
- In the CFU card (520 px wide), `KeepBreakFrames` wraps: Break apart goes under Keep, and the "+" is left at the right of the first line. This is the same as Explore at narrow widths. A compact mode could keep it on one row.
- `StoryRolesPlayer` puts "missing!" inside the box, not on its tag, so a CFU card can hold the row. `MissingPartPlayer` still uses the "— missing!" tag. The next review can decide whether these should match.
- Speech capture in the harness logged nothing (the TTS path did not go through `speechSynthesis.speak` in this harness), so the spoken text was checked from the source, not from a log.
