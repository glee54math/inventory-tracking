# Side-by-side retrofit: MK2 and MG1 (2026-12-02)

Rule: Mr. Lee 2026-12-02 (all animated labs), `.claude/agents/math-lab-builder.md` "Side-by-side
examples". Each Explore carousel now uses the shared `ExploreCarousel layout="pair"`: the first two
examples sit side by side (both move, each with its own Play / Stop; voices take turns, left then
right); a 3rd+ example that teaches a different idea stays a tab next to the pair's tab; pure
repeats are dropped. Done while Mr. Lee was away; wording and numbers unchanged.

Every existing "Look here" `spot` / `lookFrom` / `moreSpots` is unchanged and still on the same
example (the carousel finds spots on either side of the pair and on tabs, and a Look-here play gives
that side the voice), so each still lands within the same ~5 s and shows no CFU answer. "Watch
first" opens after the left example plays once (or a Look-here play), as in MK1/MK3.

## MK2 Addition, Subtraction and Teen Numbers
| Unit | Pair (left · right) | Tabs | Dropped | Look-here spots |
|---|---|---|---|---|
| 1 Putting Together and Taking Apart | Put together · Take away | — | — | u1-join (left), u1-apart (right) |
| 2 Word Problems Within 10 | More come · Some go (pair tab "More come and Some go") | Two colors, Who has more? | — | u2-addto (left, lookFrom 2), u2-takefrom (right), u2-together (tab), u2-compare + u2-extras (tab) |
| 3 Decomposing Numbers | 8 · 4 | — | — | u3-ways (left, lookFrom 1) |
| 4 Making Ten | Start at 5 · Start at 9 | — | Start at 1 (turnaround of 9 and 1, a repeat) | u4-fill (left) |
| 5 Fast Facts Within 5 | Add · Take away | — | — | u5-add (left), u5-sub (right) |
| 6 Teen Numbers | 17 · 11 (just 1 one) | — | 15 (a repeat of 17) | u6-count (left, lookFrom TEEN_FULL_STEP) |

## MG1 Place Value to 120
| Unit | Pair (left · right) | Tabs | Dropped | Look-here spots |
|---|---|---|---|---|
| 1 Counting to 120 | Next row · Past 100 | — | — | u1-chart-hop (left) |
| 2 Tens and Ones | 24 · 70 (0 ones) (pair tab "24 and 70") | 14 (a teen: 1 ten) | — | u2-build (left), u2-zero (right) |
| 3 Comparing | 36 and 63 (tens decide) · 45 and 42 (ones decide) (pair tab "Tens, then ones") | 53 and 53 (the same) | — | u3-tens (left), u3-ones (right), u3-same (tab) |
| 4 Ten More, Ten Less | 10 more · 10 less (pair tab "10 more and 10 less") | Add tens, Take away tens | — | u4-column (left), u4-less (right), u4-tens (tab) |

Order change: MG1 Unit 2's examples were 24, 14, 70; now 24, 70, 14 so the pair is 24 and 70.

## Checks
- `npx tsc --noEmit -p tsconfig.app.json`: pass. eslint on MK2 and MG1 units: 0 errors (46 older warnings). `vite build`: pass.
- Not seen on screen or heard.

## Suggested doc lines (not edited here)
- LAB_STATUS Side-by-side cells: MK2 `Done (2026-12-02, retrofit)`; MG1 `Done (2026-12-02, retrofit)`.
- Glossary "Side-by-side examples" levels: "MK1, MK3, MK4; MK2 and MG1 (retrofit 2026-12-02); MG2 Units 1–6 when moved to the shared carousel; rule for all animated labs".
- MG2 Unit 7 (carousel with tabs) still needs the retrofit.
