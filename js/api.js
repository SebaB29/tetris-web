import { CONFIG } from "./config.js";

const RETRYABLE_STATUS = new Set([408, 425, 429, 500, 502, 503, 504]);

export class ApiError extends Error {
    constructor(kind, status = null) {
        super(kind);
        this.kind = kind;       // "timeout" | "network" | "http"
        this.status = status;
    }
    get retryable() {
        return this.status === null || RETRYABLE_STATUS.has(this.status);
    }
}

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function request(path, { method = "GET", body, timeoutMs = CONFIG.API_TIMEOUT_MS, retries = CONFIG.API_RETRIES } = {}) {
    const url = CONFIG.API_BASE_URL + path;
    let lastError;

    for (let attempt = 0; attempt <= retries; attempt++) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);
        try {
            const res = await fetch(url, {
                method,
                headers: body ? { "Content-Type": "application/json" } : undefined,
                body: body ? JSON.stringify(body) : undefined,
                signal: controller.signal,
            });
            if (res.ok) return await res.json();
            lastError = new ApiError("http", res.status);
        } catch (err) {
            lastError = new ApiError(err.name === "AbortError" ? "timeout" : "network");
        } finally {
            clearTimeout(timer);
        }

        if (!lastError.retryable) throw lastError;
        if (attempt < retries) await sleep(CONFIG.API_BACKOFF_MS[attempt] ?? 5000);
    }
    throw lastError;
}

export const api = {
    health: () => request("/health", { timeoutMs: CONFIG.API_WAKE_TIMEOUT_MS, retries: 0 }),
    getTopScores: (limit = CONFIG.TOP_SCORES) => request(`/scores?limit=${limit}`),
    submitScore: (entry) => request("/scores", { method: "POST", body: entry }),
};