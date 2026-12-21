import { beforeEach, describe, expect, it } from "vitest";
import { NOTIFY_LABEL, UNLOCK_LABEL } from "../copy";
import { HOOK, story } from "../story";
import { chapter1 } from "../story/chapter1";
import { analyzeChapter } from "./analyze";
import {
  getAnalyticsHistory,
  resetAnalyticsForTests,
  setAnalyticsSink,
  track,
  type AnalyticsEvent,
} from "./analytics";
import { advance, beginChapter, choose, currentLine, saveIsPlayable } from "./logic";
import {
  clearSave,
  isValidEmail,
  loadLeads,
  loadSave,
  setSaveStorageForTests,
  writeLeads,
  writeSave,
} from "./save";
import type { GameState } from "./state";

class MemoryStorage implements Storage {
  private map = new Map<string, string>();
  get length() {
    return this.map.size;
  }
  clear() {
    this.map.clear();
  }
  getItem(key: string) {
    return this.map.get(key) ?? null;
  }
  key(index: number) {
    return [...this.map.keys()][index] ?? null;
  }
  removeItem(key: string) {
    this.map.delete(key);
  }
  setItem(key: string, value: string) {
    this.map.set(key, value);
  }
}

function play(picks: string[]) {
  const seen: string[] = [];
  let state = beginChapter("chapter-1");
  const queue = [...picks];
  for (let guard = 0; guard < 400 && state.phase === "playing"; guard += 1) {
    const line = currentLine(state);
    seen.push(line.id);
    if (line.choices?.length) {
      const id = queue.shift();
      if (!id) throw new Error(`Out of choices at ${line.id}`);
      state = choose(state, id);
    } else {
      state = advance(state);
    }
  }
  if (queue.length) throw new Error(`Unused choices: ${queue.join(", ")}`);
  return { state, seen };
}

const TO_DAMIAN = [
  "door_contract",
  "meet_barb",
  "why_known",
  "hall_defend",
  "arch_space",
  "clash_spine",
  "book_ask",
  "open_wait",
  "read_margin",
];

const TO_RAFE = [
  "door_stare",
  "meet_suspicion",
  "why_witness",
  "hall_catch",
  "arch_close",
  "clash_help",
  "book_demand",
  "open_now",
  "read_above",
];

const TO_BOTH = [
  "door_contract",
  "meet_direct",
  "why_best",
  "hall_catch",
  "arch_ask",
  "clash_between",
  "book_quiet",
  "open_careful",
  "read_name",
];

describe("chapter 1", () => {
  const report = analyzeChapter("chapter-1");

  it("has a valid graph and three reachable endings", () => {
    expect(report.errors, report.errors.join("\n")).toEqual([]);
    expect(report.paths.length).toBe(3 ** 9);
    const endings = new Set(report.paths.map((path) => path.endId));
    expect(endings.has("end-damian-7")).toBe(true);
    expect(endings.has("end-rafe-7")).toBe(true);
    expect(endings.has("end-both-7")).toBe(true);
    for (const path of report.paths) {
      expect(path.choices).toBe(chapter1.choiceTarget);
      expect(path.endId.length).toBeGreaterThan(0);
    }
    expect(report.hits.get("street-1")).toBe(1);
    expect(report.hits.get("meet-glass")).toBe(3);
    expect(report.hits.get("reveal-born")).toBe(report.paths.length);
  });

  it("reads as a 10 to 15 minute chapter", () => {
    const counts = report.paths.map((path) => path.words);
    const minW = Math.min(...counts);
    const maxW = Math.max(...counts);
    const minutes = (words: number) => words / 220 + chapter1.choiceTarget * 0.25;
    expect(minutes(minW), `shortest path is ${minW} words`).toBeGreaterThanOrEqual(10);
    expect(minutes(maxW), `longest path is ${maxW} words`).toBeLessThanOrEqual(15);
  });

  it("changes dialogue and scores along each romance", () => {
    const damian = play(TO_DAMIAN);
    expect(damian.state.phase).toBe("paywall");
    expect(damian.state.lineId).toBe("end-damian-7");
    expect(damian.state.damian).toBe(12);
    expect(damian.state.rafe).toBe(0);
    expect(damian.seen).toContain("enter-space");
    expect(damian.seen).toContain("enter-q-def");
    expect(damian.seen).toContain("alive-known");
    expect(damian.seen).toContain("priv-spine");
    expect(damian.seen).not.toContain("enter-close");

    const rafe = play(TO_RAFE);
    expect(rafe.state.lineId).toBe("end-rafe-7");
    expect(rafe.state.damian).toBe(-5);
    expect(rafe.state.rafe).toBe(9);
    expect(rafe.seen).toContain("enter-close");
    expect(rafe.seen).toContain("alive-witness");
    expect(rafe.seen).toContain("priv-help");
    expect(rafe.seen).toContain("above-2");
    expect(rafe.seen).not.toContain("enter-space");

    const both = play(TO_BOTH);
    expect(both.state.lineId).toBe("end-both-7");
    expect(both.state.damian).toBe(both.state.rafe);
    expect(both.state.damian).toBe(5);
    expect(both.seen).toContain("enter-ask");
    expect(both.seen).toContain("alive-best");
    expect(both.seen).toContain("priv-between");
    expect(both.seen).toContain("name-2");
  });

  it("states the cliffhanger in plain terms and stays original", () => {
    const text = chapter1.lines.map((line) => line.text).join("\n");
    expect(text).toContain("3 November 1894");
    expect(text).toContain("1996");
    expect(text).toContain("Nora Ellison Vale");
    expect(text).toContain("I consent to be found.");
    expect(story.hook).toBe(HOOK);
    expect(HOOK.startsWith("POV:")).toBe(true);
    const banned = [
      "cullen",
      "bella swan",
      "twilight",
      "salvatore",
      "mikaelson",
      "feyre",
      "rhysand",
      "acotar",
    ];
    for (const word of banned) {
      expect(text.toLowerCase().includes(word)).toBe(false);
    }
  });

  it("does not advance through an unanswered choice", () => {
    let state = beginChapter("chapter-1");
    while (!currentLine(state).choices?.length) state = advance(state);
    const held = advance(state);
    expect(held).toBe(state);
    const next = choose(state, "door_stare");
    expect(next.lineId).toBe("stare-1");
    expect(next.rafe).toBe(2);
    expect(next.flags).toContain("door_stare");
  });
});

describe("shell copy", () => {
  it("uses the paywall and notify labels from the brief", () => {
    expect(UNLOCK_LABEL).toBe("Unlock Chapters 2-5 for $4.99");
    expect(NOTIFY_LABEL).toBe("Notify me when chapter 2 drops");
  });
});

describe("save and analytics", () => {
  beforeEach(() => {
    setSaveStorageForTests(new MemoryStorage());
    resetAnalyticsForTests();
  });

  it("round-trips a game and keeps the email list separate", () => {
    const state = beginChapter("chapter-1");
    writeSave(state);
    const loaded = loadSave();
    expect(loaded?.lineId).toBe("street-1");
    expect(saveIsPlayable(loaded as GameState)).toBe(true);
    writeLeads({ email: "nora@example.com", submittedAt: 10, unlockClicks: 2 });
    clearSave();
    expect(loadSave()).toBeNull();
    expect(loadLeads().email).toBe("nora@example.com");
    expect(loadLeads().unlockClicks).toBe(2);
    expect(isValidEmail("nora@example.com")).toBe(true);
    expect(isValidEmail("not-an-email")).toBe(false);
    expect(isValidEmail("")).toBe(false);
  });

  it("rejects a save that points at a missing line", () => {
    const broken = beginChapter("chapter-1");
    broken.lineId = "nope";
    expect(saveIsPlayable(broken)).toBe(false);
  });

  it("logs to the sink and the history", () => {
    const seen: AnalyticsEvent[] = [];
    setAnalyticsSink((event) => seen.push(event));
    track("start", { chapterId: "chapter-1" });
    track("unlock_click", { chapterId: "chapter-1" });
    expect(seen.map((event) => event.event)).toEqual(["start", "unlock_click"]);
    expect(getAnalyticsHistory()).toHaveLength(2);
    expect(typeof seen[0].ts).toBe("number");
  });
});
