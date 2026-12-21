import { ErrorBoundary } from "./ui/ErrorBoundary";
import { GameScreen } from "./ui/GameScreen";
import { Paywall } from "./ui/Paywall";
import { TitleScreen } from "./ui/TitleScreen";
import { useGame } from "./ui/useGame";

export function App() {
  return (
    <ErrorBoundary>
      <Shell />
    </ErrorBoundary>
  );
}

function Shell() {
  const game = useGame();
  return (
    <div className="app" data-screen={game.state.phase}>
      {game.state.phase === "title" ? (
        <TitleScreen
          hasResume={Boolean(game.resume)}
          resumePhase={game.resume?.phase ?? null}
          onStart={game.start}
          onContinue={game.continueGame}
        />
      ) : null}
      {game.state.phase === "playing" ? (
        <GameScreen
          state={game.state}
          onAdvance={game.advance}
          onChoose={game.pick}
          onRestart={game.restart}
        />
      ) : null}
      {game.state.phase === "paywall" ? <Paywall state={game.state} onReplay={game.restart} /> : null}
    </div>
  );
}
