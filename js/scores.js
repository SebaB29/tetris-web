import { CONFIG } from "./config.js";
import { api } from "./api.js";

const read = (key) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? []; }
    catch { return []; }
};
const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch { /* storage lleno o bloqueado: el juego sigue igual */ }
};

let flushing = false;

export function getLocalRecords() {
    return read(CONFIG.LOCAL_RECORDS_KEY);
}

function saveLocalRecord(entry) {
    const records = [...getLocalRecords(), entry]
        .sort((a, b) => b.points - a.points)
        .slice(0, CONFIG.TOP_SCORES);
    write(CONFIG.LOCAL_RECORDS_KEY, records);
}

/**
 * Llamar al terminar la partida. Nunca lanza errores ni bloquea la UI.
 * Devuelve "ok" si el puntaje quedó en el servidor, "unavailable" si quedó pendiente.
 */
export async function finishGame(player, points) {
    const entry = {
        request_id: crypto.randomUUID(),
        player,
        points,
        game_version: CONFIG.GAME_VERSION,
        played_at: new Date().toISOString(),
    };

    saveLocalRecord(entry);                                                        // 1) siempre local
    write(CONFIG.PENDING_SCORES_KEY, [...read(CONFIG.PENDING_SCORES_KEY), entry]); // 2) cola
    return flushPendingScores();                                                   // 3) intento remoto
}

/** Envía la cola pendiente en orden. Se puede llamar al cargar la página y tras cada partida. */
export async function flushPendingScores() {
    if (flushing) return "busy";
    flushing = true;
    try {
        let queue = read(CONFIG.PENDING_SCORES_KEY);
        while (queue.length) {
            try {
                await api.submitScore(queue[0]);
            } catch (err) {
                if (err.retryable) return "unavailable";  // queda en la cola para la próxima
                console.warn("Puntaje rechazado por el servidor:", err.kind, err.status);
                // 4xx: no tiene sentido reintentar, se descarta
            }
            queue = queue.slice(1);
            write(CONFIG.PENDING_SCORES_KEY, queue);
        }
        return "ok";
    } finally {
        flushing = false;
    }
}

/** Carga el ranking en segundo plano. Nunca bloquea el juego. */
export async function loadGlobalRanking() {
    try {
        await api.health();                 // despierta el backend si estaba dormido
        const { scores } = await api.getTopScores();
        return { status: "ok", scores };
    } catch {
        return { status: "unavailable", scores: [] };
    }
}