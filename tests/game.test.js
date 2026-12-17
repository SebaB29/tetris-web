import { test } from "node:test";
import assert from "node:assert/strict";
import { Board, EMPTY, SURFACE } from "../js/board.js";
import { Piece } from "../js/piece.js";
import { PIECES } from "../js/pieces.js";
import { Score } from "../js/scoring.js";
import { TetrisGame } from "../js/game.js";

const shape = (name) => PIECES.find((p) => p.name === name);

test("clearFullRows elimina filas completas e inserta vacías arriba", () => {
    const b = new Board(3, 3);
    b.grid[2] = [SURFACE, SURFACE, SURFACE];
    b.grid[1] = [SURFACE, EMPTY, SURFACE];

    const cleared = b.clearFullRows();

    assert.equal(cleared, 1);
    assert.deepEqual(b.grid[0], [EMPTY, EMPTY, EMPTY]);
    assert.deepEqual(b.grid[1], [EMPTY, EMPTY, EMPTY]);
    assert.deepEqual(b.grid[2], [SURFACE, EMPTY, SURFACE]);
});

test("una rotación bloqueada no avanza el índice (corrección)", () => {
    const board = new Board(18, 9);
    board.grid[0][1] = SURFACE; // bloquea la rotación horizontal de la I

    const piece = new Piece(shape("I")); // vertical en (0,0)..(0,3)
    assert.equal(piece.rotate(board), false);
    assert.equal(piece.rotation, 0);

    board.grid[0][1] = EMPTY;
    assert.equal(piece.rotate(board), true);
    assert.equal(piece.rotation, 1); // no 2: el fallo no contó como rotación
});

test("hardDrop baja hasta la última fila válida", () => {
    const board = new Board(18, 9);
    const piece = new Piece(shape("I"));
    piece.spawn(9);
    piece.hardDrop(board);

    const maxY = Math.max(...piece.cells.map(([, y]) => y));
    assert.equal(maxY, 17);
});

test("puntaje: +1 por bloqueo y multiplicación por filas eliminadas", () => {
    const s = new Score();
    s.registerLock(0);
    assert.equal(s.points, 1);
    s.registerLock(2); // (1 + 1) * 2
    assert.equal(s.points, 4);
});

test("el juego termina cuando la siguiente pieza no entra", () => {
    const game = new TetrisGame();
    game.current.cells = [[0, 17]];
    game.board.grid[0][4] = SURFACE; // toda plantilla tiene (0,0) → spawn en (4,0)

    game._lock();

    assert.equal(game.isOver, true);
    assert.equal(game.status, "over");
});

test("pausa: cualquier tecla reanuda sin ejecutar su acción", () => {
    const game = new TetrisGame();
    const x = game.current.cells.map(([cx]) => cx);

    game.input("pause");
    assert.equal(game.status, "paused");

    game.input("left"); // reanuda y la tecla se consume
    assert.equal(game.status, "playing");
    assert.deepEqual(game.current.cells.map(([cx]) => cx), x);
});