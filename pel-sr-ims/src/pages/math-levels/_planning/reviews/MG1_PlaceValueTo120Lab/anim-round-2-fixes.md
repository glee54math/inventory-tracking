# MG1 Place Value to 120: Explore animations, round 2 fixes (2026-12-01)

## 1. Summary
All 13 Fix rows (21 finding IDs) are done: 20 Fixed, 1 Partly fixed (C2-07, which is merged with C2-03), 0 Needs decision, 0 Not fixed. Mr. Lee's decision C2-05 is applied: MG2 Units 1–6 now wait for their first looping picture. I also fixed one problem that was already there: `tsconfig.app.json` showed 9 type errors in MG2 `AnimKit.tsx` from Step 1, which had missing local imports. Earlier checks used `tsc -p .`, which checks nothing. Nothing was seen on screen or heard.

## 2. Items
| ID | Status | What changed | Where |
|---|---|---|---|
| C2-01 | Fixed | A carousel or Play picture goes quiet for the rest of its pass when the student taps anywhere outside it. Play, a tab or a Look here turns the voice back on. Taps on the "Watch first" reminder don't hush. For loops, a tap in the Check quiets them all (see C2-03). | `shared/anim/player.tsx:75` (`rootRef`, pointerdown); `ExploreCarousel.tsx:137`; MG2 `AddingTwoDigitOneDigit.tsx:299`, `AddToTakeFromWordProblems.tsx:314`, `PutTogetherCompareWordProblems.tsx:320`, `EqualSignAndEquations.tsx:444` |
| C2-03 | Fixed | **One loop talks:** only one looping picture per Explore talks at a time. At first it's the top picture. A tap hands the voice to the picture nearest the tap: the first caption inside the smallest box around the tap. A tap in the Check (`data-no-anim-voice`), or a tap not near any picture, quiets them all. **No cutting in:** a caption never cuts off another picture's caption; it is skipped and isn't marked as said. | `shared/engine/ExploreArea.tsx:40`, `:59`; `shared/anim/voice.tsx:173`, `:180`; `watchFirst.tsx` (gate div marked) |
| C2-07 | Partly fixed | **Scoped wait:** a picture now waits only for captions from its own SpeakSteps, so a CFU show-it never pauses for an Explore caption (the PlayShowOnRight settle is safe), and Practice never waits. **What's left:** loops inside one `ExploreArea` share a scope, so a loop the student isn't watching still pauses while the loop that has the voice talks. I left that, because only one of them talks now. | `shared/anim/timing.ts:31` (`afterVoice(…, scope)`), `voice.tsx:65` |
| E2-16 | Fixed (shared) | **Speak only the new number:** a caption that grows by one number speaks only that number: "8 … 9, 10" → "10.". The first number after "…" is spoken alone ("9."), and "Count them: 1" is spoken "Count them. 1.". The screen text is unchanged. **No MG2 caption edits:** `StepSay` does this for all the count captions (CountAnimations, JoinAnimations, EqualSides, KeepBreakFrames, StoryAnimations). **Override:** a `speak` prop sets the spoken text directly. **Tested** in a scratch script on 7 caption sequences (count on/back, Count them, Take away, extras, and MG1 lines, which stay unchanged). | `shared/anim/voice.tsx:95` (`spokenCaption`) |
| C2-02 + E2-10 | Fixed | A Look-here play now waits for the "Look here" line to finish (up to 6 s) before starting, so its first captions are heard. Loop pictures: a caption skipped under the line isn't marked as said, so it is spoken on the next time round. | `shared/anim/player.tsx:19`, `playOnceAfterScroll` |
| C2-04 | Fixed | A CFU "Look here" gives the voice to the looked-at picture and clears the "said once" memory, so MG2 Units 1, 2 and 5 replays talk again. | `shared/engine/ExploreArea.tsx:79` (`LookHereVoice`); `voice.tsx` `useResetSpoken` |
| C2-05 (decision) | Fixed | A unit with no carousel waits for its first looping Explore picture to go round once. It's the first visit only, per student, with no wait under reduced motion. A carousel or Play source, when there is one, still decides. CFU pictures never count (they are in an always-off SpeakSteps). | `shared/anim/watchFirst.tsx:78`, `:119`; `timing.ts:91` |
| C2-06 | Fixed | The "Watch first" key now includes the student id (`MG1:{student}:{unit}`, `MG2:…`; "guest" when no one is signed in). | `MG1_PlaceValueTo120Lab.tsx:169`, `:298`; `MG2_AdditionAndSubtractionWithin20Lab.tsx` (same lines) |
| C2-08 | Fixed (safety net; Unverified) | **Started or not:** the speech engine now records whether a reading really started (`speechStarted`). **Blocked caption:** one that hasn't started after 1.5 s no longer holds a step. **Wait cap:** a caption's wait is capped at an estimate of its length (words × 450 ms ÷ rate + 1.5 s) instead of a flat 8 s; the 8 s cap stays as a last limit. | `shared/tts/speechEngine.ts:207`, `:274`; `voice.tsx:65` |
| C2-09 + E2-11 | Fixed | **Tap on the greyed Check:** an invisible button over it says "Watch the picture first. Then show what you know." and scrolls to the moving picture. **Note text:** now "👀 Watch the picture first. Then show what you know." | `shared/anim/watchFirst.tsx:136` |
| C2-10 | Fixed | The glossary now says "About 15–20 seconds" and describes the looping-picture source, the per-student memory and the tap reminder. | `admin-glossary/glossaryData.ts` "Watch first" |
| C2-11 | Fixed | **`LOOK.rule`:** removed. **`u2-presets`:** gets a comment that no check points there; the spot stays, so it is harmless. | `ComparingTwoDigitNumbers.tsx:28`; `TensAndOnes.tsx:287` |
| E2-07 | Fixed | The first caption is now "Same tens."; the pairing steps keep "Look at the ones." | `MovingPictures.tsx:330` |
| E2-08 | Fixed | The caption is now "36 has more ones. But 63 has more tens." "Tens come first" is left only in Unit 2's digit-order reason. | `MovingPictures.tsx:328` |
| E2-09 | Fixed | The equal pair now asks "53 and 53. Is one bigger?". | `MovingPictures.tsx:318` |
| E2-12 | Fixed | The caption is now "3 tens are left. 10, 20, 30." | `MovingPictures.tsx:264` |
| E2-13 | Fixed | The caption is now "Same number. Use the = sign." | `MovingPictures.tsx:337` |
| E2-14 | Fixed | The Look here line is now "Look here. Same tens. Look at the ones." | `ComparingTwoDigitNumbers.tsx:32` |
| E2-15 | Fixed | The try-it buttons are now "Try 27 and 72 / Try 58 and 54 / Try 40 and 40". None is a carousel or CFU pair. | `ComparingTwoDigitNumbers.tsx:168` |
| (pre-existing) | Fixed | MG2 `AnimKit.tsx` was missing local imports (SOFT, Sign, useRef, showWait, SHOW_LEAD, useHops, Hop). It built with vite but failed `tsc -p tsconfig.app.json`. | `MG2/.../diagrams/AnimKit.tsx:1`, `:25` |

## 3. Changed files
**Shared (MG1 and MG2 use them; every later lab that uses the kit):**
- `shared/anim/voice.tsx`
- `shared/anim/timing.ts`
- `shared/anim/player.tsx`
- `shared/anim/ExploreCarousel.tsx`
- `shared/anim/watchFirst.tsx`
- `shared/engine/ExploreArea.tsx` (all 38 lab-base labs wrap Explore in it: the one-voice rule and Look-here voice apply wherever StepSay is used, which today is MG1 and MG2 only)
- `shared/tts/speechEngine.ts` (`speechStarted`, all read-aloud; it only adds a flag)

**MG1:**
- `MG1_PlaceValueTo120Lab.tsx`
- `PlaceValueTo120Lab/diagrams/MovingPictures.tsx`
- `units/ComparingTwoDigitNumbers.tsx`
- `units/TensAndOnes.tsx` (comment only)
- `_planning/Grade-1/PlaceValueTo120Lab/vocabulary.md`

**MG2:**
- `MG2_AdditionAndSubtractionWithin20Lab.tsx`
- `diagrams/AnimKit.tsx`
- `units/AddingTwoDigitOneDigit.tsx`
- `units/AddToTakeFromWordProblems.tsx`
- `units/PutTogetherCompareWordProblems.tsx`
- `units/EqualSignAndEquations.tsx`

**Docs:**
- `.claude/agents/math-lab-builder.md` (Shared animation kit: one voice, quiet on taps, say only what's new, own-caption wait, Watch first per student and for loops)
- `admin-glossary/glossaryData.ts`

## 4. New or changed student text
- "Watch the picture first. Then show what you know." (note and tap reminder, `watchFirst.tsx`)
- MG1 U3 captions: "Same tens." / "36 has more ones. But 63 has more tens." / "53 and 53. Is one bigger?" / "Same number. Use the = sign."
- MG1 U4 caption: "3 tens are left. 10, 20, 30."
- MG1 U3 Look here: "Look here. Same tens. Look at the ones."
- MG1 U3 buttons: "Try 27 and 72", "Try 58 and 54", "Try 40 and 40"
- MG2: spoken text only (see E2-16), screen text unchanged.

## 5. Verification
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` passes (it was 9 errors before, all pre-existing in AnimKit).
- **Lint:** `npx eslint` on shared/anim, ExploreArea, speechEngine, MG1, MG2 and the glossary: 0 errors. The warnings are the existing fast-refresh and unused-disable ones.
- **Build:** `npx vite build` succeeds.
- **Spoken-caption script:** the scratch script (`spokenCaption`) gives the expected output on every sequence.
- **Not done:** browser screenshots and real speech. Headless screenshots have been blank, and no device was available. The iPad checks C2-08 and E2-10 still need a real device.

## 6. Noticed, not fixed
- **C2-07 leftover:** loops in one ExploreArea share a voice scope, so one that isn't talking pauses while the talking one speaks. Scoping per picture would need each picture to carry its own SpeakSteps.
- **The voice can land on the wrong picture:** a tap hands the voice to "the first caption in the smallest box around the tap". If an MG2 control sits in a box with two pictures, the top one talks, not necessarily the one the control changes. That needs checking on screen in MG2 Unit 5 "Past 10" and Unit 4.
- **Unit 6 talks on its own:** MG2 Unit 6's non-box picture has its own always-on "once" SpeakSteps, so it talks whatever the one-voice choice is. It's alone on its screen, so I left it.
- **Look here line under a loop:** in MG2 loops, a caption skipped under the Look here line waits for the next time round (one loop later).
