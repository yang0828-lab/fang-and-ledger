/// <reference types="vite/client" />

import type { AnalyticsEvent } from "./engine/analytics";

declare global {
  interface Window {
    /** Plug a real analytics tool in here. Called after each event is logged. */
    fangLedgerAnalytics?: (event: AnalyticsEvent) => void;
    /** In-memory copy of this session's events, for debugging and tests. */
    __fangLedgerEvents?: AnalyticsEvent[];
  }
}

export {};
