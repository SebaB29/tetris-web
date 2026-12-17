import { CONFIG } from "./config.js";

const read = (key) => {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
};

const write = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch {
        // Storage lleno o bloqueado (modo privado, cookies deshabilitadas)
        return false;
    }
};

export function getLocalRecords() {
    return read(CONFIG.LOCAL_RECORDS_KEY);
}

export function getBestScore() {
    const records = getLocalRecords();
    return records.length ? Math.max(...records.map((r) => r.points)) : 0;
}

/**
 * Guarda el puntaje en el récord local. Síncrono y sin red.
 * Devuelve true si quedó guardado, false si el navegador no permitió escribir.
 */
export function saveLocalRecord(player, points) {
    const entry = {
        player,
        points,
        game_version: CONFIG.GAME_VERSION,
        played_at: new Date().toISOString(),
    };
    const records = [...getLocalRecords(), entry]
        .sort((a, b) => b.points - a.points)
        .slice(0, CONFIG.TOP_SCORES);
    return write(CONFIG.LOCAL_RECORDS_KEY, records);
}