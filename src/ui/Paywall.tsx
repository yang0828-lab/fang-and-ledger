import { useEffect, useState, type FormEvent } from "react";
import { NOTIFY_LABEL, UNLOCK_LABEL } from "../copy";
import { track } from "../engine/analytics";
import { currentLine } from "../engine/logic";
import { isValidEmail, loadLeads, writeLeads } from "../engine/save";
import type { GameState } from "../engine/state";
import { bondLine } from "./bonds";
import { ConfirmSheet } from "./ConfirmSheet";
import { MeterPair } from "./Meters";
import { Scenery } from "./scenery";

export function Paywall({ state, onReplay }: { state: GameState; onReplay: () => void }) {
  const line = currentLine(state);
  const ending = line.ending;
  const [email, setEmail] = useState(() => loadLeads().email ?? "");
  const [submitted, setSubmitted] = useState(() => Boolean(loadLeads().email));
  const [clicks, setClicks] = useState(() => loadLeads().unlockClicks);
  const [error, setError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    track("paywall_view", {
      chapterId: state.chapterId,
      lineId: state.lineId ?? undefined,
      damian: state.damian,
      rafe: state.rafe,
      flags: state.flags,
    });
  }, [state.chapterId, state.damian, state.flags, state.lineId, state.rafe]);

  function onUnlock() {
    track("unlock_click", {
      chapterId: state.chapterId,
      lineId: state.lineId ?? undefined,
      damian: state.damian,
      rafe: state.rafe,
    });
    const leads = loadLeads();
    writeLeads({ ...leads, unlockClicks: leads.unlockClicks + 1 });
    setClicks((count) => count + 1);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setError("Enter an email so chapter 2 can find you.");
      return;
    }
    const clean = email.trim();
    track("email_submit", { email: clean, chapterId: state.chapterId });
    const leads = loadLeads();
    writeLeads({ ...leads, email: clean, submittedAt: Date.now() });
    setSubmitted(true);
    setError(null);
  }

  return (
    <section className="paywall" data-testid="paywall">
      <Scenery id="ledger" />
      <div className="paywall-scrim" />
      <div className="paywall-scroll">
        <p className="kicker">Chapter 1 complete</p>
        <h2>{ending?.headline ?? "The ink knows your name."}</h2>
        {ending ? <blockquote>“{ending.quote}”</blockquote> : null}
        <p className="tease">{ending?.tease}</p>
        <div className="price-card">
          <p className="price-kicker">Chapters 2–5</p>
          <p className="price-title">He already wrote you down. You don’t have the rest.</p>
          <p className="price">$4.99</p>
          <button type="button" className="primary" data-testid="unlock-button" onClick={onUnlock}>
            {UNLOCK_LABEL}
          </button>
          <p className="fine">Preview build. You won’t be charged.</p>
          {clicks > 0 ? (
            <p className="logged" role="status">
              Interest logged. No payment was taken.
            </p>
          ) : null}
        </div>
        <form className="notify" onSubmit={onSubmit}>
          <label htmlFor="notify-email">{NOTIFY_LABEL}</label>
          <input
            id="notify-email"
            data-testid="email-input"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            placeholder="you@email.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <button type="submit" className="ghost" data-testid="email-submit">
            {submitted ? "Update email" : "Notify me"}
          </button>
          {error ? <p className="form-error">{error}</p> : null}
          {submitted && !error ? (
            <p className="logged" role="status">
              Saved on this phone. We’ll know you want the next chapter.
            </p>
          ) : null}
        </form>
        <div className="results">
          <p className="results-kicker">How the night landed</p>
          <MeterPair damian={state.damian} rafe={state.rafe} />
          <p>{bondLine("Damian", state.damian)}</p>
          <p>{bondLine("Rafe", state.rafe)}</p>
        </div>
        <button type="button" className="text-btn replay" data-testid="replay" onClick={() => setConfirming(true)}>
          Replay Chapter 1
        </button>
      </div>
      {confirming ? (
        <ConfirmSheet
          title="Replay from the rain?"
          body="Chapter 1 starts over. Your email, if you left one, stays on this phone."
          confirmLabel="Replay"
          cancelLabel="Stay here"
          onCancel={() => setConfirming(false)}
          onConfirm={onReplay}
        />
      ) : null}
    </section>
  );
}
