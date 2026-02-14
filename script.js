const clock = document.getElementById("clock");
const toggleBtn = document.getElementById("toggleBtn");
let is24Hour = true;

toggleBtn.addEventListener("click", () => {
  is24Hour = !is24Hour;
  toggleBtn.textContent = is24Hour ? "24H MODE" : "12H MODE";
  updateClock();
});

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let suffix = "";

  if (!is24Hour) {
    suffix = hours >= 12 ? " PM" : " AM";
    hours = hours % 12 || 12;
  }

  hours = hours.toString().padStart(2, "0");
  minutes = minutes.toString().padStart(2, "0");
  seconds = seconds.toString().padStart(2, "0");

  const timeString = `${hours}:${minutes}:${seconds}${suffix}`;

  clock.classList.remove("glitch");
  void clock.offsetWidth;
  clock.classList.add("glitch");

  clock.textContent = timeString;
  clock.setAttribute("data-text", timeString);
}

setInterval(updateClock, 1000);
updateClock();


let timerInterval;
let totalSeconds = 0;
let isRunning = false;

const timerDisplay = document.getElementById("timerDisplay");
const minutesInput = document.getElementById("minutesInput");
const secondsInput = document.getElementById("secondsInput");
const alarmSound = document.getElementById("alarmSound");

document.getElementById("startTimer").addEventListener("click", () => {
  if (isRunning) return;

  if (totalSeconds === 0) {
    const mins = parseInt(minutesInput.value) || 0;
    const secs = parseInt(secondsInput.value) || 0;
    totalSeconds = mins * 60 + secs;
  }

  if (totalSeconds <= 0) return;

  isRunning = true;

  timerInterval = setInterval(() => {
    totalSeconds--;

    let mins = Math.floor(totalSeconds / 60);
    let secs = totalSeconds % 60;

    timerDisplay.textContent =
      mins.toString().padStart(2, "0") +
      ":" +
      secs.toString().padStart(2, "0");

    if (totalSeconds <= 0) {
      clearInterval(timerInterval);
      isRunning = false;

      alarmSound.currentTime = 0;
      alarmSound.play();
    }
  }, 1000);
});

document.getElementById("pauseTimer").addEventListener("click", () => {
  clearInterval(timerInterval);
  isRunning = false;
});

document.getElementById("resetTimer").addEventListener("click", () => {
  clearInterval(timerInterval);
  isRunning = false;
  totalSeconds = 0;
  timerDisplay.textContent = "00:00";
  alarmSound.pause();
  alarmSound.currentTime = 0;
});