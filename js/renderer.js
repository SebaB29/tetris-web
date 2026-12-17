import { CONFIG } from "./config.js";

// Layout tomado de src/constantes.py (ventana 500x500)
const W = 500;
const H = 500;
const MARGIN_X = 10;
const MARGIN_Y = 50;
const BORDER = 5;

const COLORS = {
    BOARD: "#000000",
    BOARD_BORDER: "#007FFF",
    PIECE: "#39FF14",
    SURFACE: "#9400D3",
    TEXT: "#FFFFFF",
    SCORE: "#FFD700",
};

const BOARD = {
    x: MARGIN_X,
    y: MARGIN_Y,
    w: W / 2 - MARGIN_X,
    h: H - 2 * MARGIN_Y,
};

const CELL = {
    w: (BOARD.w - BORDER * 2) / CONFIG.COLS,
    h: (BOARD.h - BORDER * 2) / CONFIG.ROWS,
};

const PREVIEW = {
    x: W / 2 + MARGIN_X,
    y: MARGIN_Y,
    w: W / 2 - 2 * MARGIN_X,
    h: H / 2 - MARGIN_Y,
};

const KEYS_X = (4 / 6) * W - MARGIN_X;
const KEY_LABELS = [
    { text: "A / ←: IZQUIERDA", y: 265 },
    { text: "D / →: DERECHA", y: 285 },
    { text: "W / ↑: ROTAR", y: 305 },
    { text: "S / ↓: DESCENDER", y: 325 },
    { text: "P: PAUSA", y: 345 },
];

export class Renderer {
    constructor(canvas) {
        canvas.width = W;
        canvas.height = H;
        this.ctx = canvas.getContext("2d");
    }

    draw(game) {
        const { ctx } = this;

        ctx.fillStyle = COLORS.BOARD;
        ctx.fillRect(0, 0, W, H);

        this._drawFrame(BOARD);
        this._drawFrame(PREVIEW);

        this._drawSurface(game.board);
        if (game.current) {
            this._drawCells(game.current.cells, (x, y) => this._boardPos(x, y), COLORS.PIECE);
        }

        const nextBounds = this._getBounds(game.next.cells);
        this._drawCells(
            game.next.cells,
            (x, y) => this._previewPos(x, y, nextBounds),
            COLORS.PIECE
        );

        this._drawKeys();
        this._drawScore(game.points);
        this._text("PIEZA SIGUIENTE", PREVIEW.x + PREVIEW.w / 2, PREVIEW.y + 15, { bold: true });

        if (game.status === "paused") {
            this._text("PAUSA", BOARD.x + BOARD.w / 2, BOARD.y + BOARD.h / 2, { bold: true, size: 28 });
        }
    }

    // Equivalente a _convertir_coordenadas_a_pixels (tablero principal)
    _boardPos(x, y) {
        return [
            BOARD.x + BORDER + x * CELL.w,
            BOARD.y + BORDER + y * CELL.h,
        ];
    }

    // Equivalente a _graficar_pieza_siguiente, centrado según el tamaño real de la pieza
    _previewPos(x, y, bounds) {
        const pieceW = (bounds.maxX - bounds.minX + 1) * CELL.w;
        const pieceH = (bounds.maxY - bounds.minY + 1) * CELL.h;

        // Dejamos margen superior para el texto "PIEZA SIGUIENTE"
        const topReserved = 28;
        const innerY = PREVIEW.y + topReserved;
        const innerH = PREVIEW.h - topReserved;

        const startX = PREVIEW.x + (PREVIEW.w - pieceW) / 2;
        const startY = innerY + (innerH - pieceH) / 2;

        return [
            startX + (x - bounds.minX) * CELL.w,
            startY + (y - bounds.minY) * CELL.h,
        ];
    }

    _getBounds(cells) {
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (const [x, y] of cells) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
        }
        return { minX, maxX, minY, maxY };
    }

    _drawFrame(rect) {
        const { ctx } = this;
        ctx.fillStyle = COLORS.BOARD;
        ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
        ctx.strokeStyle = COLORS.BOARD_BORDER;
        ctx.lineWidth = BORDER;
        ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);
    }

    _drawSurface(board) {
        const positions = [];
        for (let y = 0; y < board.rows; y++) {
            for (let x = 0; x < board.cols; x++) {
                if (board.grid[y][x] === "#") positions.push([x, y]);
            }
        }
        this._drawCells(positions, (x, y) => this._boardPos(x, y), COLORS.SURFACE);
    }

    _drawCells(cells, toPixels, color) {
        const { ctx } = this;
        for (const [x, y] of cells) {
            const [px, py] = toPixels(x, y);
            ctx.fillStyle = color;
            ctx.fillRect(px + 0.5, py + 0.5, CELL.w - 1, CELL.h - 1);

            // Pequeño bisel superior/izquierdo para dar volumen sin perder nitidez
            ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
            ctx.fillRect(px + 0.5, py + 0.5, CELL.w - 1, 2);
        }
    }

    _drawKeys() {
        for (const { text, y } of KEY_LABELS) {
            this._text(text, KEYS_X, y, { align: "left" });
        }
    }

    _drawScore(points) {
        this._text("PUNTOS", W / 2 + MARGIN_X * 8, 395, { bold: true });
        this._text(String(points), W / 2 + MARGIN_X * 19, 395, {
            bold: true,
            color: COLORS.SCORE,
            align: "right",
        });
    }

    _text(text, x, y, { bold = false, size = 12, color = COLORS.TEXT, align = "center" } = {}) {
        const { ctx } = this;
        ctx.font = `${bold ? "bold " : ""}${size}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
        ctx.fillStyle = color;
        ctx.textAlign = align;
        ctx.textBaseline = "middle";
        ctx.fillText(text, x, y);
    }
}