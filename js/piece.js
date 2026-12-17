// Equivalente a src/pieza.py
export class Piece {
    constructor(shape) {
        this.name = shape.name;
        this.rotations = shape.rotations;
        this.rotation = 0;
        this.cells = shape.rotations[0].map(([x, y]) => [x, y]);
    }

    shifted(dx, dy) {
        return this.cells.map(([x, y]) => [x + dx, y + dy]);
    }

    // Equivalente a Tetris._intercambiar... trasladarse(COLUMNAS // 2, 0)
    spawn(cols) {
        this.cells = this.shifted(Math.floor(cols / 2), 0);
    }

    // Equivalente a Tetris._mover / Pieza.trasladarse + actualizar
    tryMove(board, dx, dy) {
        const next = this.shifted(dx, dy);
        if (!board.isValidCells(next)) return false;
        this.cells = next;
        return true;
    }

    // Equivalente a Pieza.descender_rapido
    hardDrop(board) {
        while (this.tryMove(board, 0, 1)) { /* baja hasta chocar */ }
    }

    // Equivalente a Pieza.rotar. Ancla = primera celda actual, como en el original.
    // CORRECCIÓN: el índice solo avanza si la rotación entra (el original lo avanzaba igual).
    rotate(board) {
        const next = (this.rotation + 1) % this.rotations.length;
        const [ax, ay] = this.cells[0];
        const candidate = this.rotations[next].map(([x, y]) => [x + ax, y + ay]);
        if (!board.isValidCells(candidate)) return false;
        this.rotation = next;
        this.cells = candidate;
        return true;
    }
}