import { CONFIG } from "./config.js";
import { PIECES } from "./pieces.js";
import { Board } from "./board.js";
import { Piece } from "./piece.js";
import { Score } from "./scoring.js";

const randomShape = () => PIECES[Math.floor(Math.random() * PIECES.length)];

// Equivalente a la clase Tetris (src/tetris.py).
// Estados: "playing" | "paused" | "over"
export class TetrisGame {
    constructor() {
        this.board = new Board(CONFIG.ROWS, CONFIG.COLS);
        this.score = new Score();
        this.status = "playing";
        this.queue = [];

        this.current = new Piece(randomShape());
        this.current.spawn(CONFIG.COLS);
        this.next = new Piece(randomShape());
    }

    get points() { return this.score.points; }
    get isOver() { return this.status === "over"; }

    // Llamar CONFIG.TICKS_PER_SECOND veces por segundo (equivalente a gamelib.loop)
    tick() {
        if (this.status !== "playing") return;
        this._flushQueue();
        if (this.status !== "playing") return;
        this._gravity();
    }

    // Equivalente a _procesar_eventos. "pause" alterna; cualquier tecla reanuda (como gamelib.wait).
    input(action) {
        if (this.status === "over") return;

        if (this.status === "paused") {
            this.status = "playing";
            return;
        }
        if (action === "pause") {
            this.status = "paused";
            return;
        }

        if (CONFIG.INPUT_ON_TICK) this.queue.push(action);
        else this._apply(action);
    }

    _flushQueue() {
        while (this.queue.length) this._apply(this.queue.shift());
    }

    _apply(action) {
        if (!this.current) return;
        switch (action) {
            case "left": this.current.tryMove(this.board, -1, 0); break;
            case "right": this.current.tryMove(this.board, 1, 0); break;
            case "rotate": this.current.rotate(this.board); break;
            case "drop": this.current.hardDrop(this.board); break;
        }
    }

    // Equivalente a _avanzar_estado_juego: si no puede bajar, bloquea
    _gravity() {
        if (this.current.tryMove(this.board, 0, 1)) return;
        this._lock();
    }

    _lock() {
        this.board.lockCells(this.current.cells);
        const cleared = this.board.clearFullRows();
        this._spawnNext();
        this.score.registerLock(cleared);
    }

    // Equivalente a _intercambiar_pieza_actual_por_siguiente
    _spawnNext() {
        const piece = this.next;
        piece.spawn(CONFIG.COLS);
        if (this.board.isValidCells(piece.cells)) {
            this.current = piece;
            this.next = new Piece(randomShape());
        } else {
            this.current = null;
            this.status = "over";
        }
    }
}