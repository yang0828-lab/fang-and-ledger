# Fang & Ledger

A mobile-first prototype of chapter 1 of an original romance visual novel. Nora Vale, a forensic accountant, is hired to audit a private bank in the rain. Damian Vesper owns the bank. Rafe Calder watches the door. One of them is a vampire. One of them is not only a man. Nora finds her own name in a ledger that was opened before she was born.

Chapter 1 is free. The end screen asks for **$4.99** to unlock chapters 2–5. That button does not charge anyone. It records the tap, so you can see whether people want the rest.

The hook on the title screen:

> POV: your new boss is a vampire, and you just found your own name in his ledger.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (it listens on every interface, port 5173). On a phone, use the network address. In a desktop browser, narrow the window to about 390px. The layout is built for iPhone and Android Safari/Chrome.

Other commands:

```bash
npm test          # story graph, scores, save, analytics
npm run build     # typecheck and write dist/
npm run preview   # serve dist/
```

Progress is stored in `localStorage` under `fang-ledger-save-v1`. An email left on the end screen is stored separately under `fang-ledger-leads-v1` and survives Restart.

The production build uses a relative base (`base: "./"` in `vite.config.ts`), so `dist/` works at the site root and under a subpath such as `/fang-and-ledger/`. A push to `main` runs `.github/workflows/deploy-pages.yml`, which builds and publishes `dist/` to GitHub Pages. In the repository settings, Pages must be set to deploy from GitHub Actions.

## Play

Tap the dialogue to advance. When buttons appear, the line stays on screen and the choice is underneath it. Damian and Rafe each have a meter. It moves when a choice changes how they feel, and a small `+` or `−` shows for a moment. Nine choices, three ways each. The last page of the chapter depends on who is ahead.

Restart is in the corner. The title screen offers Continue when a game is already saved.

## Add a chapter

Story data lives apart from the engine. A new chapter is a new file plus one line in the story index. The screens, save, and meters stay as they are.

1. Copy `src/story/chapter1.ts` to `src/story/chapter2.ts`.
2. Give it a new `id`, `title`, `start`, and `choiceTarget` (how many choices a full play contains).
3. Write `lines`. Each line needs a unique `id` and a `text`. The shape is documented in `src/story/types.ts`.
4. Register it in `src/story/index.ts`:

```ts
import { chapter2 } from "./chapter2";

export const story = {
  title: "Fang & Ledger",
  hook: HOOK,
  chapters: [chapter1, chapter2],
} satisfies Story;
```

5. Run `npm test`. The graph check walks every chapter: duplicate ids, broken links, unreachable lines, routers with no matching route, and paths whose choice count does not match `choiceTarget`.

### How a line works

- `speaker` is `narrator`, `nora`, `damian`, or `rafe`. Narrator is the second-person camera. The others speak out loud and bring up their portrait.
- Set `background` (`street`, `lobby`, `office`, `corridor`, `archives`, `ledger`) only when the room changes. Omit it to keep the last room.
- Set `portrait` to `nora`, `damian`, `rafe`, or `none`. Omit it and a speaking character supplies their own face. Narration keeps whoever was already there.
- `choices` are the buttons. Each choice has `text`, `next`, and usually `affinity` (`{ damian: 2 }`, `{ rafe: -1 }`). The helper in chapter 1 also stores the choice id as a flag.
- A `router` line is invisible. The first `routes` entry whose `when` matches is the one that plays. `next` is the fallback. Conditions can look at flags and at who is ahead (`lead: "damian" | "rafe" | "tie"`).
- The last line of a path sets `chapterEnd: true` and an `ending` card (`headline`, `quote`, `tease`). The next tap opens the end screen.
- Wrap a phrase in `*asterisks*` for italics.

Chapter 1's paywall is the end of this prototype. When chapter 2 exists, change the unlock button in `src/ui/Paywall.tsx` so that it calls `beginChapter("chapter-2")` from `src/engine/logic.ts` instead of only logging the tap.

## Analytics

Every event is logged to the console as `[fang-ledger]` and kept on `window.__fangLedgerEvents`.

Events: `start`, `choice`, `chapter_complete`, `paywall_view`, `unlock_click`, `email_submit`.

To forward them to a real tool, either call `setAnalyticsSink` from `src/engine/analytics.ts` or assign a function before the app boots:

```html
<script>
  window.fangLedgerAnalytics = function (event) {
    // event.event, event.choiceId, event.damian, event.rafe, event.email, ...
  };
</script>
```

If the sink throws, the game keeps going.

## What the $4.99 button does

It is a placeholder. Tapping **Unlock Chapters 2-5 for $4.99** logs `unlock_click` and tells the player that nothing was charged. **Notify me when chapter 2 drops** checks the email, stores it on this phone, and logs `email_submit`. There is no payment provider and no server.

## Notes

Portraits and rooms are original SVG drawings, not stock photos. The tone stays PG-13: tension, not explicit scenes. All of the people in the story are original.
