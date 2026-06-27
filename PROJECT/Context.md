# Context — basic-vite-react

## Project Overview

Minimal React + TypeScript scaffold built with Vite and Tailwind CSS. Hosts the "스티지의 모험" (Flappy Bird-style) game via iframe. Includes leaderboard system with `@agent8/gameserver`.

## Tech Stack

_Exact versions are in `package.json`._

- **Framework**: React, React DOM
- **Build / Lang**: Vite, TypeScript
- **Styling**: Tailwind CSS, PostCSS (autoprefixer)
- **Icons**: `lucide-react`
- **Multiplayer**: `@agent8/gameserver` (leaderboard via Collection API)
- **Server**: `@agent8/gameserver-node` (TypeScript, structured project)

## Critical Memory

- Game iframe communicates with React shell via `postMessage` (`gameOver`, `gameStart`)
- Server uses `$global` Collection "rankings" for leaderboard (best-only score per user)
- Leaderboard uses `@agent8/gameserver` hooks (`useGameServer`) for authentication and `remoteFunction` calls
