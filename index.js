const dispaly = document.getElementById("display");
let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;

function start() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime; // 0 initially elapsedTime is 0, so startTime will be current time. When resuming, it will adjust startTime to account for the already elapsed time.
        timer = setInterval(update, 10); // call update every 10 milliseconds to refresh the display
        isRunning = true;
    }
    
}
function start() {}
function stop() {}
function reset() {}
function update() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
    let seconds = Math.floor((elapsedTime / 1000) % 60);
    let milliseconds = Math.floor((elapsedTime % 1000) / 10);

    dispaly.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(milliseconds)}`;

} 