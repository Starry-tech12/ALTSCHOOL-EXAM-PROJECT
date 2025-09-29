let timer;
let isRunning = false;
let ms = 0, seconds = 0, minutes = 0, hours = 0;

const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const lapsContainer = document.getElementById("laps");
const toggleThemeBtn = document.getElementById("toggle-theme");

// Update Stopwatch Display
function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  let milli = ms < 10 ? "0" + ms : ms;
  display.innerText = `${h}:${m}:${s}:${milli}`;
}

// Start Stopwatch
function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      ms++;
      if (ms === 100) { // 100 ms = 1 second
        ms = 0;
        seconds++;
      }
      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 10); // updates every 10ms
  }
}

// Stop Stopwatch
function stopTimer() {
  clearInterval(timer);
  isRunning = false;
}

// Reset Stopwatch
function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  ms = 0;
  seconds = 0;
  minutes = 0;
  hours = 0;
  updateDisplay();
  lapsContainer.innerHTML = "";
}

// Record Lap
function recordLap() {
  if (isRunning) {
    let lapTime = document.createElement("li");
    lapTime.innerText = display.innerText;
    lapsContainer.appendChild(lapTime);
  }
}

// Toggle Theme
function toggleTheme() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}

// Event Listeners
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", recordLap);
toggleThemeBtn.addEventListener("click", toggleTheme);

// Initialize Display
updateDisplay();