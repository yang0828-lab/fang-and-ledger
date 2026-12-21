export const ANALYTICS_EVENTS = [
  "start",
  "choice",
  "chapter_complete",
  "paywall_view",
  "unlock_click",
  "email_submit",
] as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[number];

/** Payload passed to console and to any plugged-in analytics tool. */
export interface AnalyticsEvent {
  event: AnalyticsEventName;
  ts: number;
  chapterId?: string;
  lineId?: string;
  choiceId?: string;
  choiceText?: string;
  damian?: number;
  rafe?: number;
  flags?: string[];
  email?: string;
}

export type AnalyticsSink = (event: AnalyticsEvent) => void;

const history: AnalyticsEvent[] = [];
let sink: AnalyticsSink | null = null;

/**
 * Register a function to receive events (Segment, PostHog, a server, etc.).
 * You can also assign `window.fangLedgerAnalytics` from a script tag.
 * Both run if both are set.
 */
export function setAnalyticsSink(fn: AnalyticsSink | null) {
  sink = fn;
}

export function getAnalyticsHistory(): readonly AnalyticsEvent[] {
  return history;
}

export function resetAnalyticsForTests() {
  history.length = 0;
  sink = null;
}

export function track(
  event: AnalyticsEventName,
  data: Omit<AnalyticsEvent, "event" | "ts"> = {},
) {
  const payload: AnalyticsEvent = { event, ts: Date.now(), ...data };
  history.push(payload);
  if (typeof window !== "undefined") {
    window.__fangLedgerEvents = history;
  }
  console.log("[fang-ledger]", payload);
  try {
    sink?.(payload);
  } catch (err) {
    console.warn("[fang-ledger] analytics sink threw", err);
  }
  try {
    if (typeof window !== "undefined") {
      window.fangLedgerAnalytics?.(payload);
    }
  } catch (err) {
    console.warn("[fang-ledger] window.fangLedgerAnalytics threw", err);
  }
}
