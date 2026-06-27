# Requirements — basic-vite-react

## Coding Patterns

- Function components with hooks; no class components.
- Style via Tailwind utility classes in JSX; keep custom CSS minimal and scoped (`App.css` for component, `index.css` for globals/Tailwind directives).
- Register new image/asset URLs under `src/assets.json` rather than hardcoding.
- Server logic in `server/src/server.ts` with `export class Server`.
- Client-server communication via `useGameServer()` hook and `server.remoteFunction()`.
- iframe-parent communication via `window.parent.postMessage()`.

## Leaderboard Patterns

- Server uses `$global` Collection "rankings" with best-only score per user.
- Client overlays use fixed positioning (z-50) over iframe.
- Game over triggers `postMessage({ type: "gameOver", score })` from iframe.
- Game restart triggers `postMessage({ type: "gameStart" })` from iframe.

## Known Issues / Constraints

- `lucide-react` is installed but not imported anywhere.
- Leaderboard requires `@agent8/gameserver` connection (auto-managed).
