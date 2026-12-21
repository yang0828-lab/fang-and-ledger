import { useEffect, useRef, useState } from "react";
import { currentLine } from "../engine/logic";
import type { GameState } from "../engine/state";
import { findChapter } from "../story";
import type { BackgroundId, Choice, Line, SpeakerId } from "../story/types";
import { ConfirmSheet } from "./ConfirmSheet";
import { MeterPair } from "./Meters";
import { Portrait } from "./portraits";
import { Scenery } from "./scenery";
import { RichText } from "./text";

const PLACES: Record<BackgroundId, string> = {
  street: "Marrow Lane",
  lobby: "The lobby",
  office: "The office",
  corridor: "The corridor",
  archives: "The archives",
  ledger: "The ledger",
};

const NAMES: Record<Exclude<SpeakerId, "narrator">, string> = {
  nora: "Nora",
  damian: "Damian",
  rafe: "Rafe",
};

function labelFor(line: Line, background: BackgroundId): string {
  if (line.format === "ledger") return "The Ledger";
  if (line.speaker === "narrator") return PLACES[background];
  return NAMES[line.speaker];
}

function ChoiceButton({
  choice,
  index,
  onChoose,
}: {
  choice: Choice;
  index: number;
  onChoose: (id: string) => void;
}) {
  return (
    <button type="button" className="choice" data-testid="choice" onClick={() => onChoose(choice.id)}>
      <span className="choice-index" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="choice-text">{choice.text}</span>
    </button>
  );
}

export function GameScreen({
  state,
  onAdvance,
  onChoose,
  onRestart,
}: {
  state: GameState;
  onAdvance: () => void;
  onChoose: (id: string) => void;
  onRestart: () => void;
}) {
  const line = currentLine(state);
  const chapter = findChapter(state.chapterId);
  const choices = line.choices ?? [];
  const hasChoices = choices.length > 0;
  const [confirming, setConfirming] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [deltas, setDeltas] = useState({ d: 0, r: 0, key: 0 });
  const prev = useRef({ d: state.damian, r: state.rafe, ready: false });

  useEffect(() => {
    if (!prev.current.ready) {
      prev.current = { d: state.damian, r: state.rafe, ready: true };
      return;
    }
    const damianDelta = state.damian - prev.current.d;
    const rafeDelta = state.rafe - prev.current.r;
    prev.current = { d: state.damian, r: state.rafe, ready: true };
    if (damianDelta === 0 && rafeDelta === 0) return;
    setDeltas((current) => ({ d: damianDelta, r: rafeDelta, key: current.key + 1 }));
    const timer = window.setTimeout(() => {
      setDeltas((current) => ({ ...current, d: 0, r: 0 }));
    }, 1700);
    return () => window.clearTimeout(timer);
  }, [state.damian, state.rafe]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (confirming) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if ((event.key === "Enter" || event.key === " ") && target?.tagName === "BUTTON") return;
      if (event.key === "Enter" || event.key === " ") {
        if (!hasChoices) {
          event.preventDefault();
          onAdvance();
        }
        return;
      }
      if (hasChoices && /^[1-9]$/.test(event.key)) {
        const choice = choices[Number(event.key) - 1];
        if (choice) {
          event.preventDefault();
          onChoose(choice.id);
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [choices, confirming, hasChoices, onAdvance, onChoose]);

  function onStage() {
    if (confirming) return;
    if (hasChoices) {
      setNudge(true);
      window.setTimeout(() => setNudge(false), 380);
      return;
    }
    onAdvance();
  }

  const progress = Math.min(100, (state.choiceLog.length / Math.max(1, chapter.choiceTarget)) * 100);
  const showHint = line.id === chapter.start;
  const speakerKind = line.format === "ledger" ? "ledger" : line.speaker;
  const label = labelFor(line, state.background);

  return (
    <div
      className={`play ${hasChoices ? "has-choices" : ""}`}
      data-testid="game-screen"
      data-line-id={line.id}
    >
      <Scenery id={state.background} />
      <Portrait id={state.portrait} />
      <div className="stage-hit" onClick={onStage} />
      <header className="hud">
        <div className="hud-row">
          <p className="wordmark">
            Fang <em>&</em> Ledger
          </p>
          <button type="button" className="text-btn" onClick={() => setConfirming(true)}>
            Restart
          </button>
        </div>
        <MeterPair
          damian={state.damian}
          rafe={state.rafe}
          damianDelta={deltas.d}
          rafeDelta={deltas.r}
          deltaKey={deltas.key}
        />
        <div className="progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
      </header>
      <div className="dock">
        {hasChoices ? (
          <div
            className="dialogue"
            data-speaker={speakerKind}
            data-format={line.format ?? "plain"}
            data-testid="dialogue"
          >
            <p className={`nameplate speaker-${speakerKind}`}>{label}</p>
            <div className="body" aria-live="polite">
              <RichText text={line.text} />
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="dialogue"
            data-speaker={speakerKind}
            data-format={line.format ?? "plain"}
            data-testid="advance"
            onClick={onAdvance}
          >
            <p className={`nameplate speaker-${speakerKind}`}>{label}</p>
            <div className="body" aria-live="polite">
              <RichText text={line.text} />
            </div>
            <span className="hint">
              {line.chapterEnd ? "Finish" : showHint ? "Tap" : ""}
              <i className="chev" aria-hidden="true" />
            </span>
          </button>
        )}
        {hasChoices ? (
          <div className={`choices ${nudge ? "nudge" : ""}`} data-testid="choices" role="group" aria-label="Choices">
            {choices.map((choice, index) => (
              <ChoiceButton key={choice.id} choice={choice} index={index} onChoose={onChoose} />
            ))}
          </div>
        ) : null}
      </div>
      {confirming ? (
        <ConfirmSheet
          title="Start over?"
          body="Your place in Chapter 1 will clear from this phone. An email you already left will stay."
          confirmLabel="Restart"
          cancelLabel="Keep playing"
          onCancel={() => setConfirming(false)}
          onConfirm={onRestart}
        />
      ) : null}
    </div>
  );
}
