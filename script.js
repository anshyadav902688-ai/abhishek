let gameSequence = [];
let userSequence = [];
let colors = ["red", "green", "blue", "yellow"];
let level = 0;
let started = false;

// Start Game
function startGame() {
    level = 0;
    gameSequence = [];
    started = true;
    document.getElementById("status").textContent = "";
    nextLevel();
}

// Next Level
function nextLevel() {
    userSequence = [];
    level++;
    document.getElementById("level").textContent = level;

    let randomColor = colors[Math.floor(Math.random() * 4)];
    gameSequence.push(randomColor);

    playSequence();
}

// Show sequence to user
function playSequence() {
    let i = 0;

    let interval = setInterval(() => {
        flash(gameSequence[i]);
        i++;

        if (i >= gameSequence.length) {
            clearInterval(interval);
        }
    }, 700);
}

// Flash effect
function flash(color) {
    let btn = document.querySelector("." + color);
    btn.classList.add("active");

    setTimeout(() => {
        btn.classList.remove("active");
    }, 300);
}

// User Click
function handleClick(color) {
    if (!started) return;

    userSequence.push(color);
    flash(color);

    let currentIndex = userSequence.length - 1;

    // Check answer
    if (userSequence[currentIndex] !== gameSequence[currentIndex]) {
        document.getElementById("status").textContent = "❌ Game Over! Press Start Again.";
        started = false;
        return;
    }

    // Level Complete
    if (userSequence.length === gameSequence.length) {
        setTimeout(nextLevel, 1000);
    }
}