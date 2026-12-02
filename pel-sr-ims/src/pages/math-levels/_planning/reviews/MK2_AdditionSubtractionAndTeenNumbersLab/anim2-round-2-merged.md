# MK2 Units 2, 3, 5 moving pictures, round 2 merged fix list (2026-12-02)

Sources: `anim2-round-2-curriculum.md` (0 Blocker, 0 Major, 2 Minor, 3 Polish) and
`anim2-round-2-english.md` (0 Blocker, 0 Major, 1 Minor, 5 Polish). No Majors: per the
stopping rule the reviews would stop here, but Mr. Lee's new request below adds content, so
round 3 checks it.

## Mr. Lee's request (2026-12-02)
- **Unit 2 Check 4 (Mia 5, Theo 3, "Who has more?") → finish the problem:** after the right
  pick, a typed step on the RIGHT (PickCheck `then`): "Mia has how many more than Theo?" → 2.
  Picture: rows lined up, Mia's 2 extras ringed (ask: lined up, extras not yet ringed; wrong:
  extras ringed; show: count the extras "1, 2"; done: "Mia has 2 more."). Nudge "Look at the
  extras. Count them." why: 5 "That is all of Mia's. Count just the extras.", 3 "That is
  Theo's. Count Mia's extras.", 8 "Don't add. Count the extras." Praise "Yes! Mia has 2 more."
  Check that 2 isn't another answer on this screen (else tell). Look here → the Explore
  "Who has more?" example, which gains a last step counting the ringed extras: "1. 2. 3.
  Zoe has 3 more." (spoken newest number only), keeping "Look at the extras. Zoe has more."
  before it. The step's `look` uses lookFrom so it reaches the extras within ~5 s.
  Note for the glossary / LAB_STATUS: "how many more" is 1.OA.1 (stretch in K, answered by
  counting visible extras).

## Fix list
| ID(s) | Sev | Where | Decision | Change |
|---|---|---|---|---|
| (request) | — | U2 Check 4 + Explore compare | Fix | As above |
| C2-01 | Minor | U2 Missing part Show me / hint | Fix | Keep counting on (Mr. Lee's lab-wide choice); ring the orange dots during Show me so the answer is visible; a message for typing the total; put "on your fingers" back in the hint |
| C2-02 | Minor | U5 take-away example | Fix | 3 − 1 = 2 |
| C2-03 | Polish | U5 Now you try | Fix | Open on 3 − 2; update comment |
| C2-04 | Polish | line under pictures | Fix | Color the total violet like the captions |
| C2-05 + E2-08 | Polish/Minor | U2 Key Idea | Fix | "To add, start at the blue dots. Count on." plus one short line each for Some go ("Count the dots left.") and Who has more ("Line them up. Look at the extras.") |
| (English, picture) | Minor | Two colors before frame `StoryPlayers.tsx:195–197` | Fix | Orange dots start inside the box (`inside = kind === "together" \|\| …`) |
| E2-09 | Polish | Two colors example | Fix | "6 are blue. 3 are orange." |
| E2-10 | Polish | U2 Check 3 why `:111` | Fix | "That is the blue. Start at 4. Count on." |
| E2-11 | Polish | Missing part Show me `:523` | Fix | "4 are orange." |
| E2-12 | Polish | U3 Look here `:33` | Fix | "Look here. Count the orange dots." |
| E2-13 | Polish | U3 "4" key line `:209` | Fix | Add "Many ways make 4!" |
