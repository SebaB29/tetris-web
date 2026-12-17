// Equivalente a SistemaPuntaje (solo la lógica de puntos; la persistencia va en scores.js)
export class Score {
    constructor() {
        this.points = 0;
    }

    // Réplica exacta de actualizar_puntaje(filas_eliminadas).
    // Ojo: el multiplicador opera sobre el total acumulado (ver sección 1.2).
    registerLock(clearedRows) {
        this.points += 1;
        if (clearedRows) this.points *= clearedRows;
    }
}