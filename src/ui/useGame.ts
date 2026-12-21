import { useEffect, useState } from "react";
import { track } from "../engine/analytics";
import { advance as advanceState, beginChapter, choose, saveIsPlayable } from "../engine/logic";
import { clearSave, loadSave, writeSave } from "../engine/save";
import { titleState, type GameState } from "../engine/state";

const CHAPTER_ID = "chapter-1";

export function useGame() {
  const [resume, setResume] = useState<GameState | null>(() => {
    const saved = loadSave();
    return saved && saveIsPlayable(saved) ? saved : null;
  });
  const [state, setState] = useState<GameState>(titleState);

  useEffect(() => {
    if (state.phase === "title") return;
    writeSave(state);
  }, [state]);

  function start() {
    clearSave();
    const next = beginChapter(CHAPTER_ID);
    track("start", { chapterId: CHAPTER_ID });
    setResume(null);
    setState(next);
  }

  function continueGame() {
    if (!resume) return;
    setState(resume);
  }

  function restart() {
    clearSave();
    setResume(null);
    setState(titleState());
  }

  function advance() {
    const next = advanceState(state);
    if (state.phase === "playing" && next.phase === "paywall") {
      track("chapter_complete", {
        chapterId: state.chapterId,
        lineId: next.lineId ?? undefined,
        damian: next.damian,
        rafe: next.rafe,
        flags: next.flags,
      });
    }
    setState(next);
  }

  function pick(choiceId: string) {
    const next = choose(state, choiceId);
    const made = next.choiceLog[next.choiceLog.length - 1];
    track("choice", {
      chapterId: state.chapterId,
      lineId: state.lineId ?? undefined,
      choiceId: made?.choiceId ?? choiceId,
      choiceText: made?.text,
      damian: next.damian,
      rafe: next.rafe,
      flags: next.flags,
    });
    setState(next);
  }

  return { state, resume, start, continueGame, restart, advance, pick };
}
