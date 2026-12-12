let days = 8;
let hours = 23;
let minutes = 55;
let seconds = 41;

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function formatTime(number) {
  if (number < 10) {
    return "0" + number;
  } else {
    return number;
  }
}

function updateDisplay() {
  daysEl.innerText = formatTime(days);
  hoursEl.innerText = formatTime(hours);
  minutesEl.innerText = formatTime(minutes);
  secondsEl.innerText = formatTime(seconds);
}

function startCountdown() {
  if (seconds > 0) {
    seconds--;
  } else {
    if (minutes > 0) {
      minutes--;
      seconds = 59;
    } else {
      if (hours > 0) {
        hours--;
        minutes = 59;
        seconds = 59;
      } else {
        if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        } else {
          clearInterval(timer);
        }
      }
    }
  }

  updateDisplay();
}

updateDisplay();

const timer = setInterval(startCountdown, 1000);