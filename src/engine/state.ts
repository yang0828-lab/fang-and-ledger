import type { BackgroundId, PortraitId } from "../story/types";

export interface ChoiceRecord {
  lineId: string;
  choiceId: string;
  text: string;
}

export interface GameState {
  phase: "title" | "playing" | "paywall";
  chapterId: string;
  lineId: string | null;
  background: BackgroundId;
  portrait: PortraitId;
  damian: number;
  rafe: number;
  flags: string[];
  choiceLog: ChoiceRecord[];
}

export function titleState(): GameState {
  return {
    phase: "title",
    chapterId: "chapter-1",
    lineId: null,
    background: "street",
    portrait: "none",
    damian: 0,
    rafe: 0,
    flags: [],
    choiceLog: [],
  };
}
