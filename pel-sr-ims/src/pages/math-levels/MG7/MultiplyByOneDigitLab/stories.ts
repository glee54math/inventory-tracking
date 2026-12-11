import { pick } from "../../shared/lib/math";
import { NAMES } from "./mbKit";

/* MG7 Multiplying Bigger Numbers, Unit 5: story words (Practice and Tests). */

/** Story words: groups or rows. `{n}` in each, `{m}` groups. Never the computation. */
export interface Story {
  things: string;
  holder: string;
  text: (n: number, m: number, who: string) => string;
  ask: string;
  /** Where one group's things are ("in one box", "on one shelf"; round 1, E1-13). */
  one: string;
  rows?: boolean;
}
export const GROUP_STORIES: Story[] = [
  { things: "crayons", holder: "boxes", text: (n, m) => `A box has ${n} crayons. There are ${m} boxes.`, ask: "How many crayons in all?", one: "in one box" },
  { things: "marbles", holder: "bags", text: (n, m, who) => `${who} has ${m} bags. Each bag has ${n} marbles.`, ask: "How many marbles in all?", one: "in one bag" },
  { things: "stickers", holder: "packs", text: (n, m) => `A pack has ${n} stickers. A class buys ${m} packs.`, ask: "How many stickers in all?", one: "in one pack" },
  { things: "books", holder: "shelves", text: (n, m) => `Each shelf holds ${n} books. There are ${m} shelves.`, ask: "How many books in all?", one: "on one shelf" },
  { things: "beads", holder: "jars", text: (n, m, who) => `${who} fills ${m} jars. Each jar has ${n} beads.`, ask: "How many beads in all?", one: "in one jar" },
];
export const ROW_STORIES: Story[] = [
  { things: "plants", holder: "rows", text: (n, m) => `A garden has ${m} rows. Each row has ${n} plants.`, ask: "How many plants in all?", one: "in one row", rows: true },
  { things: "chairs", holder: "rows", text: (n, m) => `A hall has ${m} rows of chairs. There are ${n} chairs in each row.`, ask: "How many chairs in all?", one: "in one row", rows: true },
  { things: "tiles", holder: "rows", text: (n, m, who) => `${who} lays ${m} rows of tiles. Each row has ${n} tiles.`, ask: "How many tiles in all?", one: "in one row", rows: true },
];

/** For the Tests: story words (plain). */
export const storyWords = (rows: boolean, n: number, m: number) => {
  const st = pick(rows ? ROW_STORIES : GROUP_STORIES);
  return { text: `${st.text(n, m, pick(NAMES))} ${st.ask}`, things: st.things };
};
