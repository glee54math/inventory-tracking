# MG4 Shapes and Fractions Intro: full-lab review, round 1 merged fix list (2026-12-03)

Sources: `round-1-curriculum.md` (1 Blocker, 5 Major, 11 Minor, 1 Polish) and `round-1-english.md`
(1 Blocker, 2 Major, 12 Minor, 9 Polish). Curriculum decides *what*; English decides *how it's worded*.
Details and exact rewrites are in the reports.

## Mr. Lee's decisions (2026-12-03)
- **C1-06:** build step in Practice. "Mixed pieces" and "Same pieces" (renamed per E1-10) start with a graded
  build ("Make a house. Tap a shape, then a box." from ComposeSandbox's builder, as a customStep that reports
  wrong tries via `onWrong`, with hint + Show me); Towers get "tap the bottom solid, then the top" to match a
  pictured tower. Typed counts stay.
- **C1-07:** add a required Practice kind "2 ways" (bucket `two-ways`, in `requiredBuckets`) as in the report.
- **C1-13:** add a box (right rectangular prism) solid to the Towers solids (Practice, Explore tower tab if
  cheap, Tests). No "build on a made shape" step; trapezoids stay out.
- **C2-40 (clay balls preset on corners):** leave for now.

## Decided by Claude
- **C1-10:** option (a): CFU Q1's Look here points to the "2 ways" picture's outside count (4), not the house (5).
- **E1-08:** controls with no numbers: a "Turn it" button (or ◀ ▶) and ◀ ▶ "Move the cut", no numbers shown or spoken.
- **E1-02 wording:** "3 straight sides, closed." form.

## Fix (Blocker → Polish)
| ID(s) | Sev | Where | Change |
|---|---|---|---|
| C1-01 + E1-01 | Blocker | DefiningAttributesTest.tsx:238-299; ModuleTest.tsx:30 | Q7 always draws the named kind at `otherAt` (flag on `sortPieces`; Q6 keeps the near-miss case). Check by script: the named kind appears exactly once, 0 failures in 20,000 |
| C1-02 | Major | DefiningAttributes.tsx:461-473 | No side count in step 1's explain or in Sam's claim when step 2 asks it (counts move to the wrap-up). Script: 0 leaks |
| C1-03 | Major | DefiningAttributes.tsx:120-124, :409, :487; ShapeTile/OddShape | `countSides` mode (useCountAlong, 1 per second, bent side dashed, gap ringed): CFU Q1 show, Practice Show me (with `showMeHoldMs`), "Is that right?" step 1 on the first wrong tap |
| C1-06 | Major | ComposingShapes.tsx:655-660, ComposeSandbox | As decided |
| C1-07 | Major | ComposingShapes.tsx | As decided |
| C1-08 | Major | ComposingShapes.tsx:487-490, :433; ComposingShapesTest.tsx:40-105 | No wrong choice that is true when a square counts as a rectangle; drop `rect-from-square-rectangle` from Test Q4's pool. Script: 0 |
| E1-02 | Major | DefiningAttributes.tsx:217-218; DefiningAttributesTest.tsx:20 | "Color and size do not matter. 3 straight sides, closed. That makes a triangle." / "Yes! 3 straight sides, closed. It is a triangle." / Test "3 straight sides. It is closed." |
| E1-03 | Major | DefiningAttributes.tsx:562 | Show me says the fact and counts the shapes aloud ("…Count the squares: A, C, D. 3 squares."), ringing each as said |
| C1-13 | Polish→Fix | Towers | As decided |
| C1-04 | Minor | DefiningAttributes.tsx:669-676 | Step 2 becomes a name pick "What shape did you build?" (random order) |
| C1-05 | Minor | shell :115 | "Solve each kind of problem 2 times by yourself to fill in your stars. Only Mixed problems count." |
| C1-09 | Minor | HalfCirclesPlayer; ComposingShapes.tsx:472-479 | Explore step "2 of these parts make a half circle."; ring top half on miss; Show me numbers only its 2 parts 1, 2 |
| C1-10 | Minor | ComposingShapes.tsx:74-90, :214-223 | As decided |
| C1-11 | Minor | ComposingShapes.tsx:487-490; Test Q3 | Always one other (false) two-different-shapes label among distractors |
| C1-12 | Minor | ComposingShapesTest.tsx:232-280 | Q9 avoids Q8's tower (`usedThisSitting`) |
| C1-14 | Minor | PartitioningShapes.tsx:137 | New `LOOK.four` spot on "More parts" (moreSpots, lookFrom 3) for CFU Q3 |
| C1-15 | Minor | PartitioningShapes.tsx:317-353 | "Equal parts" gets a step whose answer changes in a bucket ("Tap the one with halves/fourths", positions random) |
| C1-16 + E1-15 | Minor | Practice "Same size?" fourths; PartitioningShapesTest.tsx:197 | Sometimes two squares (plus/X or off-center): "Do both have fourths?"; Test prompt "Two squares. Each one has 4 parts. Do both have fourths?" |
| C1-17 | Minor | CompositeShape.tsx:300-325, ShapePartition numbered; PartitioningShapes.tsx:440, :457 | Numbers appear one per second (useCountAlong) + `showMeHoldMs`; "make the whole" numbers the 4 fourths / 2 halves |
| C1-18 | Minor | ComposingShapes.tsx:557; Unit 3 "Equal parts" step 2 | First wrong tap changes the picture (dashed inside line + light numbers; ring one part "1 of 2"/"1 of 4") |
| E1-04 | Minor | DefiningAttributesTest.tsx:161-174 | "What can change? It is still a square." / "The color" / "The size" / "How it is turned" vs "The sides" / "The corners" |
| E1-05 | Minor | DefiningAttributesTest.tsx:101-106 | "Look at both shapes. Find the triangles." / "Both are triangles" … |
| E1-06 | Minor | DefiningAttributes.tsx:470; Test :128 | "It has 3 straight sides. It is turned. It is still a triangle." (with C1-02: no count in step 1's explain) |
| E1-07 | Minor | DefiningAttributes.tsx:423, :504 | "Go all the way around. Is any part straight?" |
| E1-08 | Minor | DefiningAttributes.tsx:300; PartitioningShapes.tsx:288 | As decided |
| E1-09 | Minor | letter labels | Spoken form for lone letters A–E (data-tts-say or a mathSpeech rule, additive); iPad check open |
| E1-10 | Minor | ComposingShapes.tsx:417, :459, :494, :656-657 | "Same parts" / "Different parts" |
| E1-11 | Minor | ComposingShapes.tsx:569-570; Test :120, :160 | "No. These 2 do not fit. 2 squares make the rectangle." etc.; Test Q5 hint "Put them on the shape. Look for gaps." |
| E1-12 | Minor | ComposingShapesTest.tsx:220 | "Look at both. One is turned. Are they the same shape?" |
| E1-13 | Minor | PartitioningShapes.tsx:299, :390, :398 | 2 parts: "One part is bigger. They are not the same size." |
| E1-14 | Minor | PartitioningShapes.tsx:456; Test :248 | "Look at the shape with halves/fourths. Count its parts." Test cover hint: the Practice hint |
| E1-16..E1-24 | Polish | per report | as written (E1-22: "Two circles, the same size."; E1-24 vocabulary.md updated with all changes) |

## Skip
| ID | Reason |
|---|---|
| C2-40 | Mr. Lee: leave for now |

## Proposed rule changes (wait for wrap-up)
Curriculum §7: prompt names what is drawn; one category rule in every choice list; show-it acts out its line;
leak check covers typed steps after a choice. English §6: help that needs reading (K–1); "No." names what's on
screen first; numbers on Explore controls; a rule names every taught part; lone capital letters spoken.
