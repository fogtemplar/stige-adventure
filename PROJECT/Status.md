# Status — basic-vite-react

## Implemented

- React 18 root mount with `StrictMode` (`main.tsx`)
- Tutorial screen with MapleStory login BGM (`TutorialScreen.tsx`)
  - Auto-plays and loops BgmUI:Title
  - Animated particles, fade-in content
  - Tutorial steps UI with start button
- Game shell with iframe (post-tutorial)
- Tailwind CSS pipeline (directives in `index.css`, PostCSS + autoprefixer)
- Asset manifest with BGM URL (`src/assets.json`)
- **Leaderboard system** via `@agent8/gameserver`:
  - Server: score submission (best-only), top 20 rankings, per-user rank lookup
  - Client: `GameOverOverlay` (nickname input + score submit), `LeaderboardDialog` (ranked list)
  - iframe <-> parent communication via `postMessage` (`gameOver` / `gameStart`)
  - Leaderboard button (top-right) for viewing without game-over

## Installed but not wired

- `lucide-react` — no icons imported

## Active Work

- Leaderboard system fully implemented and tested (10/10 tests passing)

## Next Steps

- Wire lucide-react icons for UI polish
