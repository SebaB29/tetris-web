import { CONFIG } from "./config.js";
import { TetrisGame } from "./game.js";
import { Renderer } from "./renderer.js";
import { saveLocalRecord, getLocalRecords, getBestScore } from "./scores.js";

const $ = (id) => document.getElementById(id);

const KEY_ACTIONS = {
    a: "left", arrowleft: "left",
    d: "right", arrowright: "right",
    w: "rotate", arrowup: "rotate",
    s: "drop", arrowdown: "drop",
    p: "pause",
};

const PREVENT_DEFAULT = new Set(["arrowleft", "arrowright", "arrowup", "arrowdown"]);
const OVERLAYS = ["menu", "scores", "gameover"];

const renderer = new Renderer($("game"));
let game = null;
let timer = null;
let screen = "menu"; // "menu" | "scores" | "playing" | "over"

// Muestra solo el overlay indicado. Con null, oculta todos (partida en curso).
function showOverlay(id) {
    for (const o of OVERLAYS) $(o).classList.toggle("hidden", o !== id);
}

function renderList(ol, rows) {
    ol.replaceChildren(
        ...rows.map(({ player, points }) => {
            const li = document.createElement("li");
            const name = document.createElement("span");
            const pts = document.createElement("span");
            name.textContent = player;
            pts.textContent = points;
            pts.className = "pts";
            li.append(name, pts);
            return li;
        })
    );
}

function renderRanking() {
    const records = getLocalRecords();
    const best = records.length
        ? records.reduce((max, r) => (r.points > max.points ? r : max), records[0])
        : null;

    $("best-score").textContent = best ? `${best.points} (${best.player})` : "0";
    renderList($("local-list"), records);
}

function renderScores() {
    const records = getLocalRecords();
    renderList($("scores-list"), records);
    $("scores-empty").classList.toggle("hidden", records.length > 0);
}

function showMenu() {
    clearInterval(timer);
    game = null;
    screen = "menu";
    renderRanking();
    showOverlay("menu");
}

function showScores() {
    screen = "scores";
    renderScores();
    showOverlay("scores");
}

function startGame() {
    clearInterval(timer);
    game = new TetrisGame();
    screen = "playing";
    showOverlay(null);

    $("name-form").classList.remove("hidden");
    $("restart").classList.add("hidden");
    $("to-menu").classList.add("hidden");
    $("save-status").textContent = "";
    $("player-name").value = "";

    timer = setInterval(onTick, 1000 / CONFIG.TICKS_PER_SECOND);
}

function onTick() {
    game.tick();
    if (game.isOver) endGame();
}

function endGame() {
    clearInterval(timer);
    screen = "over";
    $("final-points").textContent = game.points;
    showOverlay("gameover");
    $("player-name").focus();
}

$("name-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("player-name").value.trim();

    if (name.length < 1 || name.length > CONFIG.MAX_NAME_LENGTH) {
        $("save-status").textContent = `El nombre debe tener entre 1 y ${CONFIG.MAX_NAME_LENGTH} caracteres.`;
        return;
    }

    const saved = saveLocalRecord(name, game.points);
    $("name-form").classList.add("hidden");
    $("restart").classList.remove("hidden");
    $("to-menu").classList.remove("hidden");
    $("save-status").textContent = saved
        ? "Puntaje guardado."
        : "No se pudo guardar en este navegador (almacenamiento bloqueado).";

    renderRanking();
});

$("play").addEventListener("click", startGame);
$("show-scores").addEventListener("click", showScores);
$("back-menu").addEventListener("click", showMenu);
$("restart").addEventListener("click", startGame);
$("to-menu").addEventListener("click", showMenu);

document.addEventListener("keydown", (event) => {
    if (event.target.tagName === "INPUT") return;

    const key = event.key.toLowerCase();

    if (screen === "scores") {
        if (key === "escape") showMenu();
        return;
    }

    if (screen !== "playing") return;

    if (PREVENT_DEFAULT.has(key)) event.preventDefault();

    // ESC: abandona la partida sin guardar y vuelve al menú
    if (key === "escape") {
        showMenu();
        return;
    }

    const action = KEY_ACTIONS[key];
    // Estando en pausa, cualquier tecla reanuda (como gamelib.wait del original)
    if (action === undefined && game.status !== "paused") return;

    game.input(action);
});

// Arranque
showMenu();

requestAnimationFrame(function loop() {
    if (game) renderer.draw(game);
    requestAnimationFrame(loop);
});