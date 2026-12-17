# 🤝 Contributing to TETRIS Web

Contributions, bug reports, gameplay tweaks, and test improvements are welcome! Whether you are fixing an edge case or polishing the UI, thank you for helping improve **TETRIS Web**[cite: 1].

---

## 🛠️ Getting Started Locally

1. **Fork & Clone**
   ***bash
   git clone https://github.com/[YOUR_USERNAME]/tetris-web.git
   cd tetris-web
   ***
2. **Play & Inspect**
   Start a local static server (for example `npx serve .`) and open the app in your browser to test gameplay, keyboard controls, and overlays[cite: 1].
3. **Run the Test Suite**
   Always run the existing tests before and after making changes[cite: 1]:
   ***bash
   npm test
   ***

---

## 🌿 Branching, Code Style & Conventions

* **Branching:** Branch off `main` (`[DEFAULT_BRANCH]`) using clear, descriptive names such as `fix/rotation-wall-check` or `feat/mobile-controls`.
* **Code Style:**
  * Keep JavaScript modular using native ES modules (`import`/`export`) in `js/`[cite: 1].
  * Separate core game state and rules (`js/game.js`, `js/board.js`, `js/piece.js`, `js/scoring.js`) from DOM/Canvas rendering and input wiring (`js/main.js`, `js/renderer.js`) when possible[cite: 1].
  * Match the existing formatting (4-space indentation in JS/CSS/HTML, clear naming, and focused functions)[cite: 1].
* **Tests:** Add or update unit tests in `tests/game.test.js` whenever you change game mechanics, scoring, or state transitions[cite: 1].
* **Commits:** Write clear, concise commit messages describing what changed and why (`[COMMIT_CONVENTION]`).

---

## 🐛 Reporting Bugs & Suggesting Ideas

* **Bugs:** Open an issue with steps to reproduce, expected behavior, actual behavior, and your browser/OS details (plus console errors or screenshots if helpful).
* **Ideas & Improvements:** Open an issue describing the gameplay or UX improvement, why it helps players, and any relevant edge cases.

---

## 🔀 Opening a Pull Request

1. Keep your branch up to date with `main` (`[DEFAULT_BRANCH]`) and ensure `npm test` passes[cite: 1].
2. Verify that gameplay, keyboard controls, overlays (`menu`, `scores`, `gameover`), and responsive layout work as expected[cite: 1].
3. Open a Pull Request against `main` (`[DEFAULT_BRANCH]`) using the repository's PR template and clearly summarize your changes.