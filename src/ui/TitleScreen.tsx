import { useState } from "react";
import { START_LABEL } from "../copy";
import { story } from "../story";
import { chapter1 } from "../story/chapter1";
import type { GameState } from "../engine/state";
import { ConfirmSheet } from "./ConfirmSheet";
import { Scenery } from "./scenery";

export function TitleScreen({
  hasResume,
  resumePhase,
  onStart,
  onContinue,
}: {
  hasResume: boolean;
  resumePhase: GameState["phase"] | null;
  onStart: () => void;
  onContinue: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const hookBody = story.hook.replace(/^POV:\s*/, "");

  return (
    <section className="title-screen" data-testid="title-screen">
      <Scenery id="street" />
      <div className="title-scrim" />
      <div className="title-bottom">
        <p className="kicker">A dangerous romance</p>
        <div className="ornament" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>
        <h1 className="title-name">
          <span className="line1">Fang</span>
          <span className="line2">
            <em>&</em> Ledger
          </span>
        </h1>
        <p className="chapter-name">Chapter 1 · {chapter1.title}</p>
        <p className="hook">
          <span className="pov">POV:</span> {hookBody}
        </p>
        <p className="tags">Vampire · Werewolf · One rainy audit</p>
        <div className="title-actions">
          {hasResume ? (
            <button type="button" className="primary" data-testid="continue-button" onClick={onContinue}>
              {resumePhase === "paywall" ? "View the ending" : "Continue"}
            </button>
          ) : (
            <button type="button" className="primary" data-testid="start-button" onClick={onStart}>
              {START_LABEL}
            </button>
          )}
          {hasResume ? (
            <button type="button" className="ghost" data-testid="start-over" onClick={() => setConfirming(true)}>
              Start over
            </button>
          ) : null}
        </div>
        <p className="fine">Fifteen minutes · Choices change the night · PG-13</p>
      </div>
      {confirming ? (
        <ConfirmSheet
          title="Start Chapter 1 over?"
          body="The save on this phone will clear. An email you already left will stay."
          confirmLabel="Start over"
          cancelLabel="Keep my place"
          onCancel={() => setConfirming(false)}
          onConfirm={() => {
            setConfirming(false);
            onStart();
          }}
        />
      ) : null}
    </section>
  );
}
