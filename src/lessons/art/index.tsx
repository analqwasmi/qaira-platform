/* QAIRA's own lesson illustrations, drawn in code (no textbook artwork is reused).
 * Lessons reference them by name: say steps and video shots take `art: "<name>"`. */
import type { ReactElement } from "react";
import { Orchard, Dinner, Kitchen, BayanWindow, BayanPaints, BayanGarden, MazenAsks } from "./family";
import { StreetClean, HouseClean, YardClean, Vacuum, NeatBoy } from "./unit3";
import { KidsVr, SindbadSea, BearHive, BeesQueen, BearBees, BearFriends, CartoonTv } from "./unit4";
import { Birthday, ToyShop, PuzzleFamily, DuckPond } from "./unit5";
import { LionForest, LionTruck, LionZoo, BirdCage, BirdFree, JordanNature, BirdDream } from "./unit2";

export const ART: Record<string, () => ReactElement> = {
  "family-orchard": Orchard, "family-dinner": Dinner, "family-kitchen": Kitchen, "bayan-window": BayanWindow, "bayan-paints": BayanPaints, "bayan-garden": BayanGarden, "mazen-asks": MazenAsks, "bird-dream": BirdDream,
  "lion-forest": LionForest, "lion-truck": LionTruck, "lion-zoo": LionZoo,
  "bird-cage": BirdCage, "bird-free": BirdFree, "jordan-nature": JordanNature,
  "street-clean": StreetClean, "house-clean": HouseClean, "yard-clean": YardClean, "vacuum-room": Vacuum, "neat-boy": NeatBoy,
  "kids-vr": KidsVr, "sea-adventure": SindbadSea, "bear-hive": BearHive, "bees-queen": BeesQueen, "bear-bees": BearBees, "bear-friends": BearFriends, "cartoon-tv": CartoonTv,
  "birthday": Birthday, "toy-shop": ToyShop, "puzzle-family": PuzzleFamily, "duck-pond": DuckPond,
};
export function Art({ name, className = "" }: { name: string; className?: string }) {
  const A = ART[name];
  return A ? <div className={className}><A /></div> : null;
}
