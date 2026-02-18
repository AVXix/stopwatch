// DOM element that shows the time
const display = document.getElementById('display');
// `timer` holds the interval id returned by `setInterval`
let timer = null;
// elapsed time tracked in milliseconds
let elapsedTime = 0;
// whether the stopwatch is currently running
let isRunning = false;

// Single control variable: how many seconds to add each real second.
// Change `inc` to 3 to advance 3 seconds every real second.
let inc = 3;

// Auto-stop feature: enable to stop automatically at `stopAtSeconds`
// Set `autoStopEnabled = true` to enable; change `stopAtSeconds` as needed.
let autoStopEnabled = true;
let stopAtSeconds = 30;

// Helper: format number to two digits
function pad(n) { return String(n).padStart(2, '0'); }

// Render the current `elapsedTime` into the `display` element
function render() {
    const totalMs = elapsedTime;
    const hours = Math.floor(totalMs / (1000 * 60 * 60));
    const minutes = Math.floor((totalMs / (1000 * 60)) % 60);
    const seconds = Math.floor((totalMs / 1000) % 60);
    const centi = Math.floor((totalMs % 1000) / 10);
    if (display) display.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(centi)}`;
}

// Called once per real second: advance `elapsedTime` by `inc` seconds
function tick() {
    elapsedTime += inc * 1000;
    render();
    // If auto-stop is enabled, check whether we've reached or passed the target
    if (autoStopEnabled) checkAutoStop();
}

// If auto-stop is enabled and elapsedTime >= target, clamp and stop
function checkAutoStop() {
    const targetMs = stopAtSeconds * 1000;
    if (elapsedTime >= targetMs) {
        // clamp to exact target, update display, then stop
        elapsedTime = targetMs;
        render();
        stop();
    }
}

// Start the timer (begins ticking every real second)
function start() {
    if (isRunning) return;
    timer = setInterval(tick, 1000);
    isRunning = true;
    render();
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    if (startBtn) startBtn.disabled = true;
    if (stopBtn) stopBtn.disabled = false;
}

// Stop the timer (pause)
function stop() {
    if (!isRunning) return;
    clearInterval(timer);
    timer = null;
    isRunning = false;
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    if (startBtn) startBtn.disabled = false;
    if (stopBtn) stopBtn.disabled = true;
}

// Reset the stopwatch to 0 and update buttons
function reset() {
    clearInterval(timer);
    timer = null;
    elapsedTime = 0;
    isRunning = false;
    render();
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    if (startBtn) startBtn.disabled = false;
    if (stopBtn) stopBtn.disabled = true;
}

// initial render and UI state
render();