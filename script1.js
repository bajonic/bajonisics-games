
const canvas = document.getElementById('gamecanvas');
const ctx = canvas.getContext('2d');

const boxSize = 20;
canvas.width = 400;
canvas.height = 400;

let snake = [{ x: 200, y: 200 }];
let direction = { x: 0, y: 0 };
let food = spawnFood();
let score = 0;
let growth = 0;
let speed = 200;
let gameRunning = true;

document.addEventListener('keydown', changeDirection);

function gameloop() {
    if (!gameRunning) return;

    moveSnake();

    if (hasCollided()) {
        showGameOver();
        return;
    }

    if (hasEatenFood()) {
        score += 10;
        document.getElementById('score').innerText = score;
        growth += 2;
        speed = Math.max(50, speed - 10);
        food = spawnFood();
    }

    drawCanvas();
    drawSnake();
    drawFood();

    setTimeout(gameloop, speed);
}

function drawCanvas() {
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawSnake() {
    ctx.fillStyle = 'lime';
    snake.forEach(segment => {
        ctx.fillRect(segment.x, segment.y, boxSize, boxSize);
    });
}

function drawFood() {
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x, food.y, boxSize, boxSize);
}

function moveSnake() {
    if (direction.x === 0 && direction.y === 0) return;

    const head = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
    };

    snake.unshift(head);

    if (growth > 0) {
        growth--;
    } else {
        snake.pop();
    }
}

function changeDirection(event) {
    const key = event.key;

    if (key === 'ArrowLeft' && direction.x === 0) {
        direction = { x: -boxSize, y: 0 };
    } else if (key === 'ArrowUp' && direction.y === 0) {
        direction = { x: 0, y: -boxSize };
    } else if (key === 'ArrowRight' && direction.x === 0) {
        direction = { x: boxSize, y: 0 };
    } else if (key === 'ArrowDown' && direction.y === 0) {
        direction = { x: 0, y: boxSize };
    }
}

function spawnFood() {
    let position;

    do {
        position = {
            x: Math.floor(Math.random() * (canvas.width / boxSize)) * boxSize,
            y: Math.floor(Math.random() * (canvas.height / boxSize)) * boxSize
        };
    } while (snake.some(segment =>
        segment.x === position.x && segment.y === position.y
    ));

    return position;
}

function hasCollided() {
    const head = snake[0];

    return (
        head.x < 0 ||
        head.x >= canvas.width ||
        head.y < 0 ||
        head.y >= canvas.height ||
        snake.slice(1).some(segment =>
            segment.x === head.x && segment.y === head.y
        )
    );
}

function hasEatenFood() {
    return snake[0].x === food.x && snake[0].y === food.y;
}

function showGameOver() {
    gameRunning = false;
    document.getElementById('restartBtn').style.display = 'block';
}

function resetGame() {
    snake = [{ x: 200, y: 200 }];
    direction = { x: 0, y: 0 };
    food = spawnFood();
    score = 0;
    growth = 0;
    speed = 200;
    gameRunning = true;

    document.getElementById('score').innerText = score;
    document.getElementById('restartBtn').style.display = 'none';

    drawCanvas();
    drawSnake();
    drawFood();

    gameloop();
}

drawCanvas();
drawSnake();
drawFood();
