# Shared fixes log

Fixes made once in shared code, so every lab already has them. They are **not rules** (Mr. Lee
2026-12-05): a builder doesn't need to remember them. A reviewer who sees one of these problems
again should look at the file listed, since something has bypassed or broken the shared fix.
Newest first.

## 2026-12-05 (Mr. Lee's decisions on the rule-ideas page)
| Fix | Where it lives | From |
|---|---|---|
| A wrong tap on a two-button question (Yes / No, more / less) keeps the same question: the button is marked wrong (red, ✗), the show line is said and the show-it plays at once, then the student taps again. Twin questions are no longer used (`twin` is ignored). | `shared/components/KCheck.tsx` (`isTwoWay`, `twoWayShowAfter`), `shared/styles/lab-base.css` (`.choice.tried.wrong-pick`) | SH24 |
| Side-by-side Explore pictures: only one moves at a time. The left plays, then holds its end while the right plays; after that nothing loops. Starting one side stops the other. | `shared/anim/ExploreCarousel.tsx` (pair layout) | PV6, U77 |

## 2026-12-04 (MG5 Measurement, MG5 Place Value, MG2 Unit 7, MG5 Shapes reviews)
| Fix | Where it lives | Card |
|---|---|---|
| A custom Test step (like a tap board) gets the student's work back after "Previous question". | shared engine (`prev` 4th render argument) | MD9 |
| The voice: speech rules are tested on split text ("A {name}"); a.m. / p.m. say "ay em" / "pee em" and keep the sentence pause; the article "a" vs the letter "A" (verbs after A, "the / its / Capitalized + A", "from" and dashes after A); every capital-"A" line is compared before and after a voice change. | `shared/tts/mathSpeech.ts` | MD13, MD18, MD22, SH14, SH16, SH21, SH23 |
| "Try one like it" compares what the student sees (text and picture numbers); a picture-only question doesn't compare as empty. | `shared/engine/retryDebt.ts` (`makeUnlike`) | MD16 |
| Step-player carousel: extra tabs play once after the pair on the first visit. | `shared/anim/StepFramePlayer.tsx` (StepCarousel) | PV1 |
| Look here into a step player: shows the step before, then plays the step's motion with its spoken step after the Look-here line, never during the scroll; skips the cue when the step only changes rings or labels. | `shared/anim/StepFramePlayer.tsx` | PV11, PV16, U76 |
| A count inside one step is spaced by speaking time (~450 ms per word + 250 ms). | `shared/anim/StepFramePlayer.tsx` | PV13 |
| Silent show-its start with their show line and finish within about 1 s of it (300 ms hold, 1000 ms per step). | `shared/anim/StepFramePlayer.tsx` | PV14, PV17 |
| A step player acts a step out whenever it arrives there (Play from step 1, Start over, Play again, a tab, a Look here). | `shared/anim/StepFramePlayer.tsx` | U75 |
| The early "Look here!" button scrolls into view above the read-aloud bar. | `shared/components/CfuPointers.tsx` | PV15 |
| While Watch first is locked, nothing outside Explore can pause it or end its first play; a tap on the locked Check starts it again. | shared Watch-first lock (`shared/anim/watchFirst.tsx`) | U71 |
| Try-me glow rules match the button's current label (Stop → Pause). | `shared/engine/tryMe.ts` | U72 |
| A right-answer replay plays to its last frame before the next question opens (20 s cap). | `shared/components/KCheck.tsx` (`useReplayEnd`) | SH11 |
| The English check script doesn't flag "is expanded form" as passive. | `scripts/english-check.cjs` | PV10 |
