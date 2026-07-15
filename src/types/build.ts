import type { Case } from "./case";
import type { Keycaps } from "./keycaps";
import type { Switch } from "./switch";

export interface Build {
  id: string;
  case: Case;
  keycaps: Keycaps;
  switches: Switch;
}