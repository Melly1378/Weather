/* ============================================================
   Stopwatch
   - Start: runs
   - Stop: pauses
   - Reset anytime: stops + sets to 00:00.00 immediately
   - Space: toggle start/stop
   - R: reset
   ============================================================ */

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

let running = false;
let t0 = 0; // performance.now() when started/resumed
let acc = 0; // accumulated ms while paused
let rafId = null;

function formatTime(ms) {
    const totalHundredths = Math.floor(ms / 10);
    const hh = totalHundredths % 100; // hundredths
    const totalSeconds = Math.floor(totalHundredths / 100);
    const ss = totalSeconds % 60;
    const mm = Math.floor(totalSeconds / 60);

    const mmStr = String(mm).padStart(2, "0");
    const ssStr = String(ss).padStart(2, "0");
    const hhStr = String(hh).padStart(2, "0");
    return `${mmStr}:${ssStr}.${hhStr}`;
}

function render() {
    const now = performance.now();
    const elapsed = acc + (running ? (now - t0) : 0);
    display.textContent = formatTime(elapsed);

    // keep end visible if it ever overflows
    display.scrollLeft = display.scrollWidth;

    rafId = requestAnimationFrame(render);
}

function start() {
    if (running) return;
    running = true;
    t0 = performance.now();
    if (!rafId) rafId = requestAnimationFrame(render);
}

function stop() {
    if (!running) return;
    running = false;
    acc += performance.now() - t0;
}

function reset() {
    // Reset ANYTIME: stops + clears
    running = false;
    acc = 0;
    t0 = 0;

    // Update screen immediately
    display.textContent = "00:00.00";
    display.scrollLeft = display.scrollWidth;
}

startBtn.addEventListener("click", start);
stopBtn.addEventListener("click", stop);
resetBtn.addEventListener("click", reset);

// Keyboard
window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        e.preventDefault();
        if (running) stop();
        else start();
    }
    if (e.key === "r" || e.key === "R") {
        reset();
    }
});

// Start the renderer loop once (cheap + smooth)
rafId = requestAnimationFrame(render);