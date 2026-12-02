# Side-by-side examples + MK1 Unit 4 check 4 (2026-12-02)

Mr. Lee's requests (2026-12-02): (A) a unit's 2nd Explore example sits to the right of the
1st instead of behind a tab, for every animated lab; (B) MK1 Unit 4 check 4 as one question
with the Group A count left, Group B right, and "Which group has MORE?" in the middle.

## A. Side-by-side examples
**Shared** (`shared/anim/ExploreCarousel.tsx`, opt-in, other labs unchanged):
`layout="pair"` puts examples 0 and 1 side by side (flex-wrap, each `1 1 300px`, so they
stack on a narrow screen). They play left then right (one voice: each side has its own
`SpeakSteps`, on only while it plays), loop as a pair (`bump` on wrap resets both). The side
not playing gets `keepEnd`, so it holds its after picture once it has played (its before
picture until then). The playing side gets a faint violet outline. Examples 2+ stay as tabs,
with a first tab for the pair (`pairLabel`, default "A and B"). Tapping the pair tab plays
left then right once and holds; Play restarts a pair from its left side. Look-here `spot`,
`lookFrom` and `moreSpots` work on either side (the jump sets that side playing). "Watch
first" opens after the first example to finish, the left one.

```tsx
<ExploreCarousel
  label="Watch"
  layout="pair"
  pairLabel="Count on"            // only shown when there is a 3rd example (a tab)
  examples={[left, right, other]} // left + right side by side; `other` is a tab
/>
```

**MK1 retrofit** (MK1 → unit → Explore → Watch):
| Unit | Side by side | Tab | Dropped (a repeat) |
|---|---|---|---|
| 1 | Start at 6 · Start at 57 (new ten) | Count by tens | Start at 3 |
| 2 | 7 · 14 (teen) | One fewer | — |
| 3 | 4 · One more | — | 9 (pointers moved to "4": circle `lookFrom` 7, move 12) |
| 4 | 7 and 5 (more) · 3 and 6 (fewer) | 5 and 5 (the same) | — |

Look-here check: every MK1 spot still exists on an example (U1 countOn/newTen/tens, U2
write/fewer, U3 count/move/circle/oneMore, U4 more/fewer/same); the U3 starts were
recomputed for n = 4 (`CountMovePlayer`: round starts at n + 3, scatter move at 2n + 4), so
"Still 4." comes within about 2–3 s. U3 "Watch first" stays about 17 s (the short "4" is
on the left).

## B. MK1 Unit 4 check 4
**Shared** (`shared/components/KCheck.tsx`, opt-in): `TypeStep.place: "middle"` puts a
follow-up step in a column between the first question and the right column. Steps still come
one at a time in list order. The middle column appears (empty) when the steps start, so
nothing jumps sideways. On a narrow screen it stacks last (`lab-base.css` `.kc-three`,
under 1000 px).

**MK1 → Unit 4 → Explore → check 4** (`ComparingGroupsAndNumerals.tsx`): "How many in
Group A?" (9) on the left; "How many in Group B?" (10) on the right; then "Which group has
MORE?" (Group B) in the middle, its picture now showing both counts. Help kept: count-along
show-its, `LOOK.groups` on both counts, `LOOK.numbers` on the pick. The three separate
"question 4" checks are now one.

## Not done / notes
- The "Which group has MORE?" pick is a follow-up step now, so it lost its twin (7 vs 6):
  follow-up steps have no twin. With two buttons, a miss locks one, so its "Look here"
  rarely appears; both counts are on screen by then.
- MK2, MG1 (and MG2 Units 1–6) still need the side-by-side retrofit (LAB_STATUS row).
- Not seen on screen or heard.

Verify: `npx tsc --noEmit -p tsconfig.app.json` passes; eslint 0 errors (warnings only);
`npx vite build` passes.
