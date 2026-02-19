# Memory Card Game

A classic memory-matching card game built with **React** and **Vite**. Flip cards to find matching pairs of fruit emojis, track your score and moves, and try to complete the board in as few moves as possible.

![Memory Card Game](https://img.shields.io/badge/React-19-61dafb?logo=react) ![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite)

---

## Features

- **16 cards** — 8 pairs of fruit emojis (🍎 🍌 🍇 🍓 🍒 🍑 🍊 🍋)
- **Shuffled deck** — Cards are randomized on each new game using a Fisher–Yates shuffle
- **Score & moves** — Score increases on each match; moves count every card flip
- **Win screen** — Congratulations message when all pairs are matched, showing total moves
- **New game** — Reset button to shuffle and start over
- **Responsive layout** — 4×4 grid that adapts to smaller screens
- **Dark theme** — Dark background with purple accents and simple card flip animations

---

## Project structure

```
memory-card/
├── index.html
├── package.json
├── README.md
├── src/
│   ├── main.jsx          # App entry point, mounts React to #root
│   ├── App.jsx            # Root component; card values + useGameLogic + layout
│   ├── index.css          # Global and component styles (dark theme, grid, cards)
│   ├── components/
│   │   ├── Card.jsx       # Single card (front “?”, back emoji), flip/matched state
│   │   ├── GameHeader.jsx # Title, score, moves, “New Game” button
│   │   └── WinMessage.jsx # Win overlay with move count
│   └── hooks/
│       └── useGameLogic.js # All game state and logic (shuffle, flip, match, win)
```

---

## How it works

1. **Setup** — `cardValues` in `App.jsx` defines 16 emoji strings (8 pairs). `useGameLogic(cardValues)` builds the initial deck, shuffles it, and returns `cards`, `score`, `moves`, `isGameComplete`, `initializeCards`, and `handleCardClick`.

2. **Game logic (`useGameLogic.js`)**
   - **Shuffle** — `shuffleArray` uses Fisher–Yates to randomize the deck on init and reset.
   - **Flip** — Clicking a card flips it (if not already flipped/matched and not locked).
   - **Match check** — When two cards are flipped, their `value` is compared. If they match, both are marked `isMatched` and score increases; if not, both flip back after a short delay.
   - **Lock** — `isLocked` prevents extra clicks while the match/no-match animation runs.
   - **Win** — `isGameComplete` is true when the number of matched cards equals the number of card values (all pairs found).

3. **UI** — `GameHeader` shows score and moves and calls `onReset={initializeCards}` for “New Game”. When `isGameComplete` is true, `WinMessage` appears with the final move count. Each `Card` receives a card object and `onClick`; it shows front (“?”) or back (emoji) and applies `.flipped` / `.matched` for styling and animations.

---

## Getting started

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm** (or yarn/pnpm)

### Install and run

```bash
# Install dependencies
npm install

# Start dev server (default: http://localhost:5173)
npm run dev
```

### Other scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run build`   | Production build (Vite)  |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

---

## Tech stack

- **React 19** — UI components and state
- **Vite 7** — Dev server, build, and HMR
- **CSS** — Global styles in `index.css` (no CSS framework)

---

## License

Private project — no license specified.
