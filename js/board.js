import { CONFIG } from "./config.js";

export const EMPTY = null;     // Original: POSICION_LIBRE = ""
export const SURFACE = "#";    // Celda fija (pieza bloqueada)

export class Board {
    constructor(rows = CONFIG.ROWS, cols = CONFIG.COLS) {
        this.rows = rows;
        this.cols = cols;
        this.grid = Array.from({ length: rows }, () => Array(cols).fill(EMPTY));
    }

    // Equivalente a Tablero._coordenada_es_valida
    isValidCell(x, y) {
        return x >= 0 && x < this.cols
            && y >= 0 && y < this.rows
            && this.grid[y][x] !== SURFACE;
    }

    isValidCells(cells) {
        return cells.every(([x, y]) => this.isValidCell(x, y));
    }

    // Equivalente a colocar SUPERFICIE al bloquear
    lockCells(cells) {
        for (const [x, y] of cells) this.grid[y][x] = SURFACE;
    }

    // Equivalente a Tablero._eliminar_filas: las completas salen y se insertan vacías arriba
    clearFullRows() {
        const kept = this.grid.filter(row => row.includes(EMPTY));
        const cleared = this.rows - kept.length;
        const empties = Array.from({ length: cleared }, () => Array(this.cols).fill(EMPTY));
        this.grid = [...empties, ...kept];
        return cleared;
    }
}