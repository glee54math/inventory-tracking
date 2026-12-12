import { leftOver } from "./LeftOver";
import { shareTensOnes } from "./ShareTensOnes";
import { shareBigger } from "./ShareBigger";
import { groupsYouKnow } from "./GroupsYouKnow";
import { shortWay } from "./ShortWay";
import type { Unit } from "../../../shared/units/types";

/**
 * Unit order (Mr. Lee 2026-12-11, mockup v2: 14A names). The ids are the saved-progress keys and never
 * change. The old one-unit bracket tool (`./Divide.tsx`) is kept on disk but no longer listed
 * (Mr. Lee: never delete an older practice tool).
 */
export const units: Unit[] = [leftOver, shareTensOnes, shareBigger, groupsYouKnow, shortWay];
export type { Unit };
