import { findChapter } from "../story";
import type { Choice, Line } from "../story/types";
import { advance, beginChapter, choose, currentLine, matches, wordCount } from "./logic";
import type { GameState } from "./state";

export interface PathSummary {
  choices: number;
  damian: number;
  rafe: number;
  endId: string;
  words: number;
}

export interface ChapterReport {
  errors: string[];
  paths: PathSummary[];
  /** How many playthroughs display each line. */
  hits: Map<string, number>;
}

function choiceSignature(choice: Choice): string {
  return JSON.stringify({
    text: choice.text,
    next: choice.next,
    affinity: choice.affinity ?? null,
    flags: choice.setFlags ?? null,
  });
}

function referencedFlags(line: Line): string[] {
  const flags: string[] = [];
  const pull = (when?: { allFlags?: string[]; anyFlags?: string[]; noneFlags?: string[] }) => {
    if (!when) return;
    flags.push(...(when.allFlags ?? []), ...(when.anyFlags ?? []), ...(when.noneFlags ?? []));
  };
  for (const route of line.routes ?? []) pull(route.when);
  for (const choice of line.choices ?? []) pull(choice.when);
  return flags;
}

function structuralErrors(lines: Line[], start: string): string[] {
  const errors: string[] = [];
  const counts = new Map<string, number>();
  for (const line of lines) counts.set(line.id, (counts.get(line.id) ?? 0) + 1);
  for (const [id, count] of counts) {
    if (count > 1) errors.push(`Duplicate line id "${id}" appears ${count} times.`);
  }
  const known = new Set(lines.map((line) => line.id));
  if (!known.has(start)) errors.push(`Start line "${start}" does not exist.`);

  const signatures = new Map<string, string>();
  const definedFlags = new Set<string>();
  const usedFlags = new Set<string>();

  const requireTarget = (from: string, target: string | undefined, label: string) => {
    if (!target) {
      errors.push(`${from} is missing a ${label}.`);
      return;
    }
    if (!known.has(target)) errors.push(`${from} points at missing line "${target}".`);
  };

  for (const line of lines) {
    for (const flag of line.setFlags ?? []) definedFlags.add(flag);
    for (const flag of referencedFlags(line)) usedFlags.add(flag);

    if (line.router) {
      if (line.choices?.length) errors.push(`Router "${line.id}" cannot have choices.`);
      if (line.chapterEnd) errors.push(`Router "${line.id}" cannot end the chapter.`);
      if (line.affinity) errors.push(`Router "${line.id}" cannot change affinity. Put it on a choice or a visible line.`);
      if (!line.routes?.length) errors.push(`Router "${line.id}" has no routes.`);
      for (const route of line.routes ?? []) requireTarget(line.id, route.next, "route");
      continue;
    }

    if (!line.text.trim()) errors.push(`Line "${line.id}" is empty.`);

    if (line.chapterEnd) {
      if (line.next || line.choices?.length || line.routes?.length) {
        errors.push(`Ending line "${line.id}" should only be an ending.`);
      }
      if (!line.ending?.headline || !line.ending.quote || !line.ending.tease) {
        errors.push(`Ending line "${line.id}" needs a headline, quote, and tease.`);
      }
      continue;
    }

    const hasNext = Boolean(line.next);
    const hasChoices = Boolean(line.choices?.length);
    if (hasNext === hasChoices) {
      errors.push(`Line "${line.id}" needs either next or choices, not both and not neither.`);
    }
    if (line.next) requireTarget(line.id, line.next, "next");
    const local = new Set<string>();
    for (const choice of line.choices ?? []) {
      if (!choice.text.trim()) errors.push(`A choice on "${line.id}" has no text.`);
      if (local.has(choice.id)) errors.push(`Choice "${choice.id}" is duplicated on "${line.id}".`);
      local.add(choice.id);
      requireTarget(line.id, choice.next, "choice");
      for (const flag of choice.setFlags ?? []) definedFlags.add(flag);
      const signature = choiceSignature(choice);
      const prior = signatures.get(choice.id);
      if (prior && prior !== signature) {
        errors.push(`Choice id "${choice.id}" is reused with different text or effects.`);
      }
      signatures.set(choice.id, signature);
    }
  }

  for (const flag of usedFlags) {
    if (!definedFlags.has(flag)) errors.push(`Flag "${flag}" is checked but never set.`);
  }

  if (known.has(start)) {
    const seen = new Set<string>();
    const queue = [start];
    while (queue.length) {
      const id = queue.pop() as string;
      if (seen.has(id)) continue;
      seen.add(id);
      const line = lines.find((item) => item.id === id);
      if (!line) continue;
      const nexts = [
        line.next,
        ...(line.routes ?? []).map((route) => route.next),
        ...(line.choices ?? []).map((choice) => choice.next),
      ].filter((item): item is string => Boolean(item));
      for (const next of nexts) {
        if (known.has(next) && !seen.has(next)) queue.push(next);
      }
    }
    for (const line of lines) {
      if (!seen.has(line.id)) errors.push(`Line "${line.id}" cannot be reached from the start.`);
    }
  }

  return errors;
}

export function analyzeChapter(chapterId: string): ChapterReport {
  const chapter = findChapter(chapterId);
  const errors = structuralErrors(chapter.lines, chapter.start);
  const hits = new Map<string, number>();
  const paths: PathSummary[] = [];
  if (errors.length) return { errors, paths, hits };

  const walk = (state: GameState, words: number, steps: number, choicesMade: number, trail: string[]) => {
    if (steps > 400) {
      errors.push(`Path is too long after ${trail.join(" > ") || "the start"}.`);
      return;
    }
    if (state.phase === "paywall") {
      paths.push({
        choices: choicesMade,
        damian: state.damian,
        rafe: state.rafe,
        endId: state.lineId ?? "",
        words,
      });
      return;
    }
    let line;
    try {
      line = currentLine(state);
    } catch (err) {
      errors.push((err as Error).message);
      return;
    }
    hits.set(line.id, (hits.get(line.id) ?? 0) + 1);
    let added = wordCount(line.text);
    if (line.choices?.length) {
      const visible = line.choices.filter((choice) => matches(state, choice.when));
      if (!visible.length) {
        errors.push(`No visible choices at "${line.id}".`);
        return;
      }
      for (const choice of visible) added += wordCount(choice.text);
      for (const choice of visible) {
        try {
          const next = choose(state, choice.id);
          walk(next, words + added, steps + 1, choicesMade + 1, [...trail, choice.id]);
        } catch (err) {
          errors.push(`${(err as Error).message} after ${[...trail, choice.id].join(" > ")}`);
        }
      }
      return;
    }
    try {
      const next = advance(state);
      if (next === state) {
        errors.push(`The story gets stuck at "${line.id}".`);
        return;
      }
      walk(next, words + added, steps + 1, choicesMade, trail);
    } catch (err) {
      errors.push(`${(err as Error).message} after ${trail.join(" > ") || line.id}`);
    }
  };

  try {
    walk(beginChapter(chapterId), 0, 0, 0, []);
  } catch (err) {
    errors.push((err as Error).message);
  }

  for (const line of chapter.lines) {
    if (line.router) continue;
    if (!hits.has(line.id)) errors.push(`Line "${line.id}" is never shown on a playable path.`);
  }

  return { errors, paths, hits };
}
