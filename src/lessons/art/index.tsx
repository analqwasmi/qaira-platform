/* QAIRA's own lesson illustrations, drawn in code (no textbook artwork is reused).
 * Lessons reference them by name: say steps and video shots take `art: "<name>"`. */
import type { ReactElement } from "react";
import { Orchard, Dinner, Kitchen } from "./family";
import { StreetClean, HouseClean, YardClean, Vacuum, NeatBoy } from "./unit3";
import { LionForest, LionTruck, LionZoo, BirdCage, BirdFree, JordanNature } from "./unit2";

export const ART: Record<string, () => ReactElement> = {
  "family-orchard": Orchard, "family-dinner": Dinner, "family-kitchen": Kitchen,
  "lion-forest": LionForest, "lion-truck": LionTruck, "lion-zoo": LionZoo,
  "bird-cage": BirdCage, "bird-free": BirdFree, "jordan-nature": JordanNature,
  "street-clean": StreetClean, "house-clean": HouseClean, "yard-clean": YardClean, "vacuum-room": Vacuum, "neat-boy": NeatBoy,
};
export function Art({ name, className = "" }: { name: string; className?: string }) {
  const A = ART[name];
  return A ? <div className={className}><A /></div> : null;
}
