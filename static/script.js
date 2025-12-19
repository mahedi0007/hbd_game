const nameScreen = document.getElementById("nameScreen");
const gameScreen = document.getElementById("gameScreen");
const gameOverScreen = document.getElementById("gameOverScreen");

const playerNameInput = document.getElementById("playerName");
const playerDisplay = document.getElementById("playerDisplay");
const finalName = document.getElementById("finalName");

const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const finalScoreEl = document.getElementById("finalScore");
const leaderboardEl = document.getElementById("leaderboard");

const gameArea = document.getElementById("gameArea");
const basket = document.getElementById("basket");

let playerName = "";
let score = 0;
let timeLeft = 30;
let wishTimer, gameTimer;

const wishes = ["🎂", "🎉", "❤️", "🥳", "HBD"];

function startGame() {
  playerName = playerNameInput.value.trim();
  if (!playerName) return alert("Please enter your name");

  nameScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  playerDisplay.innerText = playerName;
  score = 0;
  timeLeft = 30;
  scoreEl.innerText = score;
  timeEl.innerText = timeLeft;

  wishTimer = setInterval(createWish, 800);
  gameTimer = setInterval(updateTime, 1000);
}

/* TOUCH + MOUSE SUPPORT */
gameArea.addEventListener("mousemove", moveBasket);
gameArea.addEventListener("touchmove", (e) => {
  moveBasket(e.touches[0]);
});

function moveBasket(e) {
  const rect = gameArea.getBoundingClientRect();
  let x = e.clientX - rect.left;
  basket.style.left = `${x - 20}px`;
}

function createWish() {
  const wish = document.createElement("div");
  wish.className = "wish";
  wish.innerText = wishes[Math.floor(Math.random() * wishes.length)];
  wish.style.left = Math.random() * 90 + "%";
  gameArea.appendChild(wish);

  const fall = setInterval(() => {
    wish.style.top = wish.offsetTop + 5 + "px";

    if (wish.offsetTop > gameArea.clientHeight) {
      wish.remove();
      clearInterval(fall);
    }

    if (isColliding(wish, basket)) {
      score++;
      scoreEl.innerText = score;
      wish.remove();
      clearInterval(fall);
    }
  }, 30);
}

function isColliding(a, b) {
  const ar = a.getBoundingClientRect();
  const br = b.getBoundingClientRect();
  return (
    ar.bottom > br.top &&
    ar.left < br.right &&
    ar.right > br.left
  );
}

function updateTime() {
  timeLeft--;
  timeEl.innerText = timeLeft;

  if (timeLeft <= 0) endGame();
}

function endGame() {
  clearInterval(wishTimer);
  clearInterval(gameTimer);

  gameScreen.classList.add("hidden");
  gameOverScreen.classList.remove("hidden");

  finalName.innerText = playerName;
  finalScoreEl.innerText = score;

  saveScore();
  loadLeaderboard();
}

/* LEADERBOARD USING API */
async function saveScore() {
  try {
    const response = await fetch('/api/scores', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: playerName,
        score: score
      })
    });

    if (!response.ok) {
      console.error('Failed to save score');
    }
  } catch (error) {
    console.error('Error saving score:', error);
  }
}

async function loadLeaderboard() {
  try {
    const response = await fetch('/api/scores');
    const data = await response.json();

    leaderboardEl.innerHTML = "";

    data.forEach((p, i) => {
      const li = document.createElement("li");
      li.innerText = `${i + 1}. ${p.name} - ${p.score}`;
      leaderboardEl.appendChild(li);
    });
  } catch (error) {
    console.error('Error loading leaderboard:', error);
    leaderboardEl.innerHTML = "<li>Error loading leaderboard</li>";
  }
}
