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

document.addEventListener('keydown', changeDirection);

function gameloop() {
    if (hasCollided()) {
        showGameOver();
        return
    }

    if (hasEatenFood()) {
        score += 10;
        document.getElementById('score').innerText = score;
        food = spawnFood();
        growth += 2;
        speed = Math.max(50, speed - 10);
    }
    
}