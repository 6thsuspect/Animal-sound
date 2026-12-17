import { shade } from "../art/util";
import type { AnimStyle, ArtSpec } from "../art/AnimalArt";
import credits from "./credits.json";
import { CATALOG, HABITAT_BG } from "./catalog";

export type Credit = { title: string; author: string; license: string; url: string };

export type Animal = {
  id: string;
  name: string;
  art: ArtSpec;
  anim: AnimStyle;
  bg: string;
  accent: string;
  sound: string;
  credit: Credit;
};

// Every sound file is a real recording of the animal (see credits.json for source + licence).
const files = import.meta.glob("../sounds/*.mp3", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const soundById: Record<string, string> = {};
for (const [path, url] of Object.entries(files)) {
  soundById[path.split("/").pop()!.replace(".mp3", "")] = url;
}
const creditById = credits as unknown as Record<string, Credit>;

export const ALL_ART = Object.keys(CATALOG).map((id) => {
  const c = CATALOG[id];
  const bg = HABITAT_BG[c.hab];
  return {
    id,
    name: c.name,
    art: c.art,
    anim: c.anim,
    bg,
    accent: shade(bg, -0.62),
    sound: soundById[id] ?? "",
    credit: creditById[id],
    hasSound: !!soundById[id] && !!creditById[id],
  };
});

export const ANIMALS: Animal[] = ALL_ART.filter((a) => a.hasSound);
