import { Component, type ReactNode } from "react";
import { clearSave } from "../engine/save";

interface Props {
  children: ReactNode;
}

interface State {
  message: string | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { message: null };

  static getDerivedStateFromError(error: Error): State {
    return { message: error.message || "The page wouldn't turn." };
  }

  private reset = () => {
    try {
      clearSave();
    } catch {
      /* storage can fail closed */
    }
    window.location.reload();
  };

  render() {
    if (!this.state.message) return this.props.children;
    return (
      <div className="crash">
        <p className="kicker">The ledger snagged</p>
        <h1>This page won't turn.</h1>
        <pre>{this.state.message}</pre>
        <button type="button" className="primary" onClick={this.reset}>
          Restart Chapter 1
        </button>
      </div>
    );
  }
}
