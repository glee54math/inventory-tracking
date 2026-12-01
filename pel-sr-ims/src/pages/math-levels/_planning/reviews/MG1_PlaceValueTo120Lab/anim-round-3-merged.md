# MG1 Place Value to 120: Explore animations, round 3 (final) merged fix list (2026-12-01)

Sources: `anim-round-3-curriculum.md` (0 Blocker, 0 Major, 7 Minor, 4 Polish) and
`anim-round-3-english.md` (0 Blocker, 0 Major, 2 Minor, 3 Polish). Round 2: 19–21 fixed,
none not fixed. Stopping rule: round 3 is the last round; these fixes are applied without
another review round.

| ID(s) | Sev | Where | Problem | Decision | Change |
|---|---|---|---|---|---|
| C3-01 | Minor | shared/anim player.tsx | "Turn on sound" / Read to me / speed taps quiet the carousel | Fix | Ignore taps on `.tts-toolbar`, `.tts-sound-banner` (and any TTS control). |
| C3-02 | Minor | shared voice / player | Scroll start (pointerdown) quiets voice / moves it | Fix | Use `click`. |
| C3-03 | Minor | MG1 U4 Take away tens | Taken sticks + "2 tens"/"20" orange (orange = ones) | Fix | Violet (tone c), like the 10-less example. |
| C3-04 | Minor | MG1 U4 hundred chart | Orange = landing number + Tens stepper | Fix | Tens stepper violet; chart wrap-up numbers colored like the chart; "tens"/"ones" plain there. |
| C3-05 | Minor | MG1 U3 | Number colors only in some places | Fix | Color the two numbers everywhere in U3 outside the Test (CFU 1–3, carousel lines, Practice incl. "Sticks and cubes"). |
| C3-07 + E3-18 | Minor | MG2 U5 check 2 step 3 | "Now you got 14 too" gives the answer away; 4 sentences | Fix | "Before, you added 8 + 2 first. You got 14. Is the total the same this time?" |
| E3-19 | Minor | same step | Hint "Look at the two totals." but one total on screen | Fix | "Before, you got 14. Look at your total now." |
| E3-20 | Polish | same step | Missing comma | Fix | "Before, you got 14." |
| C3-08 | Minor | MG2 U5 check 4 middle step | No Look here | Fix | `look` → the Explore make-ten picture, if it doesn't show 6 for 9 + 7 (it uses other numbers); else Skip. |
| E3-17 | Minor | MG2 JoinAnimations.tsx ~850 | Count "6. 7. 8." never says the start | Fix | "Match them up. Start at 5." |
| E3-21 | Polish | MG2 U5 check 4 hint | Awkward question | Fix | "1 went to the 9. Count the rest of the 7." |
| C3-06 | Polish | MG1 U2 Build 70 | "70 = 70 + 0" whole number blue vs violet above | Fix | Match the sentence above. |
| C3-09 | Polish | MG2 U5 section glow | Custom, not shared try-me glow | Fix if small | Route through shared try-me glow; else note. |
| C3-11 | Polish (Mr. Lee asked for CFU colors) | shared KCheck | Feedback lines plain | Fix | `nudge`/`why`/`showText`/`praise` (and TypeStep equivalents) accept ReactNode; re-read keyed on question state, not text; wrap MG1 feedback lines with the color helper. Keep strings working everywhere else. |
| C3-10, E3-22 | Polish | — | Leftover pause; latent "1 ten are left" | Fix E3-22 (singular/plural); Skip C3-10 (accepted). |

## Proposed rules (Stage 6, for Mr. Lee)
From curriculum section 7 and the English report: only a real tap quiets a picture; taken-away/moved parts violet and controls follow the color code; a unit is colored everywhere outside Tests or nowhere; section glows use the shared try-me glow; say only what is new in each spoken step; a caption's question allows "the same".
