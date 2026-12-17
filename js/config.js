// Equivalente a src/constantes.py. Valores tomados del original.
export const CONFIG = {
    // Tablero
    ROWS: 18,
    COLS: 9,

    // Velocidad: el original usa gamelib.loop(fps=5)
    TICKS_PER_SECOND: 5,

    // false = la tecla se aplica al instante (más respuesta, decisión pendiente)
    // true  = se procesa solo en cada tick (comportamiento del original)
    INPUT_ON_TICK: false,

    // Ranking / persistencia
    MAX_NAME_LENGTH: 5,
    TOP_SCORES: 10,
    LOCAL_RECORDS_KEY: "tetris.localRecords",
    PENDING_SCORES_KEY: "tetris.pendingScores",
    GAME_VERSION: "1.0.0",

    // API
    API_BASE_URL: "https://TU-BACKEND.example.com/api",
    API_TIMEOUT_MS: 8000,
    API_WAKE_TIMEOUT_MS: 30000,   // tiempo para despertar un backend dormido
    API_RETRIES: 2,
    API_BACKOFF_MS: [2000, 5000],
};