# 🧩 TETRIS Web

Play a classic **Tetris** arcade game directly in your browser built with vanilla JavaScript (ES modules), HTML5 Canvas, and CSS. Featuring an 18x9 playfield, seven classic tetromino shapes with rotation validation, hard drop, pause controls, and local `localStorage` leaderboards, it runs with zero build step and includes native Node.js unit tests.

👉 **Play Live:** [https://sebab29.github.io/tetris-web/](https://sebab29.github.io/tetris-web/)  
📦 **Repository:** [https://github.com/SebaB29/tetris-web](https://github.com/SebaB29/tetris-web)

---

## 🎮 Controls & Gameplay

| Key / Input | Action | Notes |
| :--- | :--- | :--- |
| `A` or `←` | Move Left | Shifts the active piece one column left if valid |
| `D` or `→` | Move Right | Shifts the active piece one column right if valid |
| `W` or `↑` | Rotate | Rotates clockwise around the anchor cell only when unobstructed |
| `S` or `↓` | Hard Drop | Drops the active piece straight to the lowest valid row |
| `P` | Pause | Toggles paused state; pressing any key while paused resumes gameplay |
| `Esc` | Quit to Menu | Exits the current run without saving and returns to the main menu |

### ✨ Key Features
* **18x9 Board & 7 Pieces:** Classic 9-column by 18-row grid at 5 ticks per second with `Cubo`, `Z`, `S`, `I`, `L`, `-L`, and `T` shapes.
* **Next-Piece Preview & HUD:** Real-time canvas rendering of the active piece, locked surface, centered upcoming piece preview, key legend, and score readout.
* **Scoring System:** Awards `+1` point per locked piece, multiplied by the number of cleared lines when one or more rows are cleared on lock.
* **Local High Scores:** Saves top 10 local entries (`tetris.localRecords`, up to 5-character player names) in `localStorage` and displays your best score and personal record list.
* **Native Unit Tests:** Covers row clearing, rotation blocking, hard drop, scoring, game-over detection, and pause behavior via `node --test`.

---

## 🗂️ Project Structure

```text
tetris-web/
├── css/
│   └── style.css          # Layout, overlays, buttons, rankings, and responsive styles
├── js/
│   ├── board.js           # Board grid validation, locking, and full-row clearing
│   ├── config.js          # Board dimensions, tick rate, and local storage settings
│   ├── game.js            # Core TetrisGame state machine, input handling, and loop ticks
│   ├── main.js            # DOM/overlay wiring, keyboard listeners, and animation loop
│   ├── piece.js           # Piece movement, hard drop, and rotation logic
│   ├── pieces.js          # Tetromino definitions and rotation states
│   ├── renderer.js        # 500x500 HTML5 Canvas renderer, preview, and HUD
│   ├── scores.js          # localStorage persistence for top local scores
│   └── scoring.js         # Score calculation on piece lock and line clears
├── tests/
│   └── game.test.js       # Unit tests using Node's built-in test runner
├── index.html             # Game canvas, menus, score modals, and ranking sidebar
└── package.json           # ES module config and npm test script
```

---

## 🚀 Running Locally & Testing

### Prerequisites & Setup
* **Play / Host:** Any modern web browser (and any static HTTP server if serving locally).
* **Run Tests:** [Node.js](https://nodejs.org/) (v18+ or v20+ recommended for `node --test` and `node:assert/strict`).

### Start a Local Server
Clone the repository and serve `index.html` over HTTP (recommended so ES modules load reliably across browsers):

```bash
git clone https://github.com/SebaB29/tetris-web.git
cd tetris-web
npx serve .
```

Then open the local URL shown in your terminal in your browser.

### Run Unit Tests
```bash
npm test
```

---

## 📌 Notes & Current Scope
* **Local-Only Persistence:** High scores are stored locally in the browser's `localStorage` (`tetris.localRecords`) with no external backend or account required.
* **Player Name Limit:** Scores accept player names from `1` to `5` characters at game over.
* **License:** No license file is currently specified in this repository (`[LICENSE_TYPE]`).