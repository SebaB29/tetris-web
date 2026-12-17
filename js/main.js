import { CONFIG } from "./config.js";
import { TetrisGame } from "./game.js";
import { Renderer } from "./renderer.js";
import { saveLocalRecord, getLocalRecords, getBestScore } from "./scores.js";

const $ = (id) => document.getElementById(id);

// Flechas + WASD
const KEY_ACTIONS = {
    a: "left", arrowleft: "left",
    d: "right", arrowright: "right",
    w: "rotate", arrowup: "rotate",
    s: "drop", arrowdown: "drop",
    p: "pause",
};

const PREVENT_DEFAULT = new Set(["arrowleft", "arrowright", "arrowup", "arrowdown"]);

const renderer = new Renderer($("game"));
let game = null;
let timer = null;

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
    const best = getBestScore();
    $("best-score").textContent = best;
    renderList($("local-list"), getLocalRecords());
}

function startGame() {
    clearInterval(timer);
    game = new TetrisGame();

    $("gameover").classList.add("hidden");
    $("name-form").classList.remove("hidden");
    $("restart").classList.add("hidden");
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
    $("final-points").textContent = game.points;
    $("gameover").classList.remove("hidden");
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
    $("save-status").textContent = saved
        ? "Puntaje guardado."
        : "No se pudo guardar en este navegador (almacenamiento bloqueado).";

    renderRanking();
});

$("restart").addEventListener("click", startGame);

document.addEventListener("keydown", (event) => {
    if (!game || event.target.tagName === "INPUT") return;

    const key = event.key.toLowerCase();
    if (PREVENT_DEFAULT.has(key)) event.preventDefault();

    // ESC: abandona sin guardar y empieza otra partida
    if (key === "escape") {
        startGame();
        return;
    }

    const action = KEY_ACTIONS[key];
    // Estando en pausa, cualquier tecla reanuda (como gamelib.wait del original)
    if (action === undefined && game.status !== "paused") return;

    game.input(action);
});

// Arranque
startGame();
renderRanking();

requestAnimationFrame(function loop() {
    renderer.draw(game);
    requestAnimationFrame(loop);
});