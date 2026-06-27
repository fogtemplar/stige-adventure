# Structure — basic-vite-react

## `src/main.tsx`

Entry point. Mounts `<App />` into `#root` via `createRoot`, wrapped in `StrictMode`. Imports `index.css`.

## `src/App.tsx`

Root component. Renders game iframe, manages leaderboard/game-over overlay state. Listens for `postMessage` from game iframe (`gameOver` with score, `gameStart`). Shows leaderboard button (top-right). Passes `GameOverOverlay` and `LeaderboardDialog`.

## `src/App.css`

Component-scoped styles for `App` (root layout: full-screen, iframe sizing).

## `src/index.css`

Global stylesheet — Tailwind `base`, `components`, `utilities` directives only.

## `src/assets.json`

Asset manifest. Contains MapleStory login BGM URL (`bgm.title`).

## `src/components/GameOverOverlay.tsx`

Game over overlay with final score display, nickname input, score submission to server via `remoteFunction("submitScore")`, and "Play Again" button. Submits best-only scores.

## `src/components/LeaderboardDialog.tsx`

Leaderboard dialog showing top 20 rankings (sorted by score desc). Highlights current user's entries. Shows personal best below top 20 if applicable. Fetches via `getTopRankings` and `getMyBestRank`.

## `server/src/server.ts`

GameServer server logic. Exports `Server` class with:
- `submitScore(score, nickname)` — best-only submission with validation
- `getTopRankings()` — top 20 entries sorted by score desc
- `getMyBestRank()` — current user's best score and rank
- `getMyAllRankings()` — all entries for current user

## `server/test/server.test.ts`

10 tests covering: ping, account, nickname/score validation, score submission, score update/rejection, top rankings sort order, best rank calculation.

## `public/game/`

Game assets and the main game HTML (`index.html`). Sends `postMessage({ type: "gameOver", score })` on game over and `postMessage({ type: "gameStart" })` on restart for parent-shell communication.
