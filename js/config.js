// Equivalente a src/constantes.py. Valores tomados del original.
export const CONFIG = {
    // Tablero
    ROWS: 18,
    COLS: 9,

    // Velocidad: el original usa gamelib.loop(fps=5)
    TICKS_PER_SECOND: 5,

    // La tecla se aplica al instante (decisión tomada)
    INPUT_ON_TICK: false,

    // Ranking local. Prefijo "tetris." para no colisionar con otros juegos del portal.
    MAX_NAME_LENGTH: 5,
    TOP_SCORES: 10,
    LOCAL_RECORDS_KEY: "tetris.localRecords",
    GAME_VERSION: "1.0.0",
};