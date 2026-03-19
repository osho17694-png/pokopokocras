const startBtn = document.getElementById("start-btn");
const titleScreen = document.getElementById("title-screen");
const gameScreen = document.getElementById("game-screen");
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

startBtn.addEventListener("click", () => {
  titleScreen.classList.remove("active");
  gameScreen.classList.add("active");
  startGame();
});

function startGame() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  draw();
}

function draw() {
  ctx.fillStyle = "white";
  ctx.fillRect(100, 100, 50, 50);

  requestAnimationFrame(draw);
}