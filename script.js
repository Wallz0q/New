const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const player = {
  x: 50,
  y: canvas.height - 100,
  width: 50,
  height: 80,
  color: "#e74c3c",
  speed: 20
};

const finishLine = 700;

function drawPlayer() {
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawFinishLine() {
  ctx.fillStyle = "#2ecc71";
  ctx.fillRect(finishLine, 0, 10, canvas.height);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawFinishLine();
  drawPlayer();

  if (player.x + player.width >= finishLine) {
    ctx.font = "40px Arial";
    ctx.fillStyle = "#2c3e50";
    ctx.fillText("Menang!", canvas.width / 2 - 80, canvas.height / 2);
    document.removeEventListener("keydown", movePlayer);
  }
}

function movePlayer(e) {
  if (e.key === "ArrowRight") {
    player.x += player.speed;
  }
  draw();
}

document.addEventListener("keydown", movePlayer);
draw();
