/** Story schema. Writers can add chapters without changing the engine. */

export type SpeakerId = "narrator" | "nora" | "damian" | "rafe";

export type BackgroundId =
  | "street"
  | "lobby"
  | "office"
  | "corridor"
  | "archives"
  | "ledger";

export type PortraitId = "none" | "nora" | "damian" | "rafe";

export interface AffinityDelta {
  damian?: number;
  rafe?: number;
}

/**
 * When a route or a choice is available.
 * Scores are the running relationship totals *before* the choice resolves,
 * except on routers reached after a choice — those see the updated totals.
 */
export interface Condition {
  allFlags?: string[];
  anyFlags?: string[];
  noneFlags?: string[];
  minDamian?: number;
  maxDamian?: number;
  minRafe?: number;
  maxRafe?: number;
  /** damian: Damian's score is higher. rafe: Rafe's is higher. tie: equal. */
  lead?: "damian" | "rafe" | "tie";
}

export interface Choice {
  id: string;
  /** What the player taps. Spoken lines can include quotation marks. */
  text: string;
  next: string;
  affinity?: AffinityDelta;
  /** Remembered for the rest of the chapter. Later routers can branch on these. */
  setFlags?: string[];
  when?: Condition;
}

export interface Route {
  next: string;
  when?: Condition;
}

export interface EndingCard {
  /** Short paywall headline. */
  headline: string;
  /** A line the player just lived through. */
  quote: string;
  /** One sentence that makes chapter 2 feel necessary. */
  tease: string;
}

export interface Line {
  id: string;
  speaker: SpeakerId;
  text: string;
  /**
   * Set to change the room. Omit to keep the previous background.
   * Narration keeps the previous portrait unless you set one.
   * A speaking character switches the portrait to their face unless you override it.
   * Use "none" to clear the portrait.
   */
  background?: BackgroundId;
  portrait?: PortraitId;
  /** "ledger" styles the line as a page from the book. */
  format?: "plain" | "ledger";
  affinity?: AffinityDelta;
  setFlags?: string[];
  choices?: Choice[];
  next?: string;
  /**
   * Invisible fork. The player never sees this line.
   * The first matching route wins. `next` is the fallback.
   */
  router?: boolean;
  routes?: Route[];
  /** Last beat of a path. The next tap opens the end-of-chapter screen. */
  chapterEnd?: boolean;
  ending?: EndingCard;
}

export interface Chapter {
  id: string;
  title: string;
  /** Node id where a new game starts. */
  start: string;
  /**
   * How many choices a full playthrough contains.
   * The progress bar uses this. Tests check that every path matches.
   */
  choiceTarget: number;
  lines: Line[];
}

export interface Story {
  title: string;
  hook: string;
  chapters: Chapter[];
}
