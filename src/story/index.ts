import { chapter1 } from "./chapter1";
import type { Chapter, Line, Story } from "./types";

export const HOOK =
  "POV: your new boss is a vampire, and you just found your own name in his ledger.";

export const story = {
  title: "Fang & Ledger",
  hook: HOOK,
  chapters: [chapter1],
} satisfies Story;

const lineMaps = new Map<string, Map<string, Line>>();

export function findChapter(id: string): Chapter {
  const chapter = story.chapters.find((item) => item.id === id);
  if (!chapter) throw new Error(`Unknown chapter "${id}"`);
  return chapter;
}

export function findLine(chapter: Chapter, id: string): Line {
  let map = lineMaps.get(chapter.id);
  if (!map || map.size !== chapter.lines.length) {
    map = new Map(chapter.lines.map((line) => [line.id, line]));
    lineMaps.set(chapter.id, map);
  }
  const line = map.get(id);
  if (!line) throw new Error(`Unknown line "${id}" in chapter "${chapter.id}"`);
  return line;
}

export type {
  AffinityDelta,
  BackgroundId,
  Chapter,
  Choice,
  Condition,
  EndingCard,
  Line,
  PortraitId,
  Route,
  SpeakerId,
  Story,
} from "./types";
