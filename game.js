const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 700;

const player = {
    x: 250,
    y: 620,
    width: 100,
    height: 10,
    color: "green",
    speed: 5
};

const keys = {
    left: false,
    right: false,
}

const coins = [];

let score = 0;
let lives = 5;
let gameOver = false;

function update() {
    if (gameOver) {
        return;
    }

    if (keys.left) {
        player.x -= player.speed;
    }
    if (keys.right) {
        player.x += player.speed;
    }

    if (player.x < 0) {
        player.x = 0;
    }

    if (player.x + player.width > canvas.width) {
        player.x = canvas.width - player.width;
    }

    // Updating all coins
    for (const coin of coins) {
        // coin.y += coin.speed;
        // coin.y += 1;
        if (score < 10) {
            coin.y += 1;
        } else if (score < 20) {
            coin.y += 2;
        } else if (score < 30) {
            coin.y += 3;
        } else if (score < 40) {
            coin.y += 4;
        } else {
            coin.y += 5;
        }

        if (isColliding(player, coin)) {
            score++;
            resetCoin(coin);
        }

        if (coin.y - coin.radius > canvas.height) {
            lives--;
            if (lives <= 0) {
                gameOver = true;
            }
            resetCoin(coin);
        }
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = player.color;
    ctx.fillRect(
        player.x,
        player.y,
        player.width,
        player.height
    );

    for (const coin of coins) {
        ctx.beginPath();
        ctx.arc(
            coin.x,
            coin.y,
            coin.radius,
            0,
            Math.PI * 2
        )
        ctx.fillStyle = coin.color;
        ctx.fill();
    }

    ctx.fillStyle = "white";
    ctx.font = "28px Arial";
    ctx.fillText("Score: " + score, 20, 40);
    ctx.fillText("Lives : " + lives, 20, 80);

    if (gameOver) {
        ctx.fillStyle = "red";
        ctx.font = "60px Arial";
        ctx.textAlign = "center";

        ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2);

        ctx.font = "28px Arial";
        ctx.fillText("Press R to Restart", canvas.width / 2, canvas.height / 2 + 50)

        ctx.textAlign = "left";
    }

}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

for (let i = 0; i < 3; i++) {
    coins.push(createCoin());
}

gameLoop();

// rest of all functions 

// For multiple coins
function createCoin() {
    return {
        x: Math.random() * (canvas.width - 24) + 12,
        y: Math.random() * -600,
        radius: 8,
        speed: 1 + Math.random() * 3,
        color: "gold"
    }
}

// For checking collision
function isColliding(player, coin) {
    return (
        player.x < coin.x + coin.radius &&
        player.x + player.width > coin.x - coin.radius &&
        player.y < coin.y + coin.radius &&
        player.y + player.height > coin.y - coin.radius
    )
}

// reseting the coin to bottom
function resetCoin(coin) {
    coin.y = -Math.random() * 300;
    coin.x = Math.random() * (canvas.width - coin.radius * 2) + coin.radius;
}

function restartGame() {
    score = 0;
    lives = 5;
    gameOver = false;

    player.x = 250;
    coins.length = 0;

    for (let i = 0; i < 3; i++) {
        coins.push(createCoin());
    }
}


window.addEventListener("keydown", function (e) {
    if (e.key === 'ArrowLeft') {
        keys.left = true;
    }
    if (e.key === 'ArrowRight') {
        keys.right = true;
    }

    if (e.key === 'r' || e.key === "R") {
        if (gameOver) {
            restartGame();
        }
    }
});
window.addEventListener("keyup", function (e) {
    if (e.key === 'ArrowLeft') {
        keys.left = false;
    }
    if (e.key === 'ArrowRight') {
        keys.right = false;
    }
});
