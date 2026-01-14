const countdownDisplay = document.getElementById('countdown');
const startButton = document.getElementById('startButton');
const pauseButton = document.getElementById("pauseButton");
const timeInput = document.getElementById("timeInput");

let timeLeft = 10;
let timer = null;
let isPaused = false;

startButton.addEventListener('click', () => {
    setInterval(() => {
        if (timeLeft >= 0) {
            countdownDisplay.textContent = timeLeft;
            timeLeft--;
        } else {
            // Stop the countdown and display a message
        }
    }, 1000);
});

// Pause / Resume button
pauseButton.addEventListener("click", () => {
    isPaused = !isPaused;
    pauseButton.textContent = isPaused ? "Resume" : "Pause";
});