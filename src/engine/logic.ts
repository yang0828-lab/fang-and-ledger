import { findChapter, findLine } from "../story";
import type { Condition, Line, PortraitId } from "../story/types";
import type { GameState } from "./state";

export function matches(
  state: Pick<GameState, "flags" | "damian" | "rafe">,
  when?: Condition,
): boolean {
  if (!when) return true;
  if (when.allFlags && !when.allFlags.every((flag) => state.flags.includes(flag))) {
    return false;
  }
  if (when.anyFlags && !when.anyFlags.some((flag) => state.flags.includes(flag))) {
    return false;
  }
  if (when.noneFlags?.some((flag) => state.flags.includes(flag))) return false;
  if (when.minDamian !== undefined && state.damian < when.minDamian) return false;
  if (when.maxDamian !== undefined && state.damian > when.maxDamian) return false;
  if (when.minRafe !== undefined && state.rafe < when.minRafe) return false;
  if (when.maxRafe !== undefined && state.rafe > when.maxRafe) return false;
  if (when.lead === "damian" && !(state.damian > state.rafe)) return false;
  if (when.lead === "rafe" && !(state.rafe > state.damian)) return false;
  if (when.lead === "tie" && state.damian !== state.rafe) return false;
  return true;
}

function mergeFlags(current: string[], extra?: string[]): string[] {
  if (!extra?.length) return current;
  const next = [...current];
  for (const flag of extra) {
    if (!next.includes(flag)) next.push(flag);
  }
  return next;
}

function resolvePortrait(current: PortraitId, line: Line): PortraitId {
  if (line.portrait) return line.portrait;
  if (line.speaker === "nora" || line.speaker === "damian" || line.speaker === "rafe") {
    return line.speaker;
  }
  return current;
}

function pickRoute(state: GameState, line: Line): string {
  for (const route of line.routes ?? []) {
    if (matches(state, route.when)) return route.next;
  }
  if (line.next) return line.next;
  const flags = state.flags.join(", ") || "none";
  throw new Error(
    `No route matched at "${line.id}" (Damian ${state.damian}, Rafe ${state.rafe}; flags: ${flags})`,
  );
}

export function currentLine(state: GameState): Line {
  if (!state.lineId) throw new Error("No line is active.");
  return findLine(findChapter(state.chapterId), state.lineId);
}

/** Move to a line, skip routers, and apply that line's flags and affinity once. */
export function land(state: GameState, lineId: string): GameState {
  const chapter = findChapter(state.chapterId);
  let id = lineId;
  let guard = 0;
  let line = findLine(chapter, id);
  while (line.router) {
    if (++guard > 16) throw new Error(`Router loop at "${id}"`);
    id = pickRoute(state, line);
    line = findLine(chapter, id);
  }
  return {
    ...state,
    phase: "playing",
    lineId: line.id,
    background: line.background ?? state.background,
    portrait: resolvePortrait(state.portrait, line),
    flags: mergeFlags(state.flags, line.setFlags),
    damian: state.damian + (line.affinity?.damian ?? 0),
    rafe: state.rafe + (line.affinity?.rafe ?? 0),
  };
}

export function beginChapter(chapterId: string): GameState {
  const chapter = findChapter(chapterId);
  const blank: GameState = {
    phase: "playing",
    chapterId,
    lineId: null,
    background: "street",
    portrait: "none",
    damian: 0,
    rafe: 0,
    flags: [],
    choiceLog: [],
  };
  return land(blank, chapter.start);
}

export function advance(state: GameState): GameState {
  if (state.phase !== "playing") return state;
  const line = currentLine(state);
  if (line.choices?.length) return state;
  if (line.chapterEnd) return { ...state, phase: "paywall" };
  if (!line.next) throw new Error(`Line "${line.id}" has nowhere to go`);
  return land(state, line.next);
}

export function choose(state: GameState, choiceId: string): GameState {
  const line = currentLine(state);
  const choice = line.choices?.find((item) => item.id === choiceId);
  if (!choice) throw new Error(`Choice "${choiceId}" is not on "${line.id}"`);
  if (!matches(state, choice.when)) {
    throw new Error(`Choice "${choiceId}" is not available`);
  }
  const nextState: GameState = {
    ...state,
    flags: mergeFlags(state.flags, choice.setFlags),
    damian: state.damian + (choice.affinity?.damian ?? 0),
    rafe: state.rafe + (choice.affinity?.rafe ?? 0),
    choiceLog: [
      ...state.choiceLog,
      { lineId: line.id, choiceId: choice.id, text: choice.text },
    ],
  };
  return land(nextState, choice.next);
}

export function visibleChoices(state: GameState) {
  return (currentLine(state).choices ?? []).filter((choice) => matches(state, choice.when));
}

export function saveIsPlayable(state: GameState): boolean {
  if (state.phase !== "playing" && state.phase !== "paywall") return false;
  if (!state.lineId || !Array.isArray(state.flags)) return false;
  if (!Array.isArray(state.choiceLog)) return false;
  if (typeof state.damian !== "number" || typeof state.rafe !== "number") return false;
  try {
    const line = findLine(findChapter(state.chapterId), state.lineId);
    if (line.router) return false;
    if (state.phase === "paywall" && !line.chapterEnd) return false;
    return true;
  } catch {
    return false;
  }
}

export function wordCount(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}
