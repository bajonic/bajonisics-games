const canvas = document.getElementById('tetrisCanvas');
const ctx = canvas.getContex('2d');

const ROWS = 20;
const COLS = 10;
const BLOCK_SIZE = 30;
canvas.width = COLS * BLOCK_SIZE;
canvas.height = ROWS * BLOCK_SIZE;

const TETROMINOS = [
    { color: 'cyan',shape: [[1, 1, 1, 1]] },
    { color: 'blue',shape: [[1, 1], [1, 1]] },
    { color: 'orange',shape: [[1, 1, ], [1, 0, 0]] },
    { color: 'yellow',shape: [[1, 1, 1], [0, 0, 1]] },
    { color: 'green',shape: [[1, 1, 0], [0, 1, 1]] },
    { color: 'red',shape: [[0, 1, 1], [1, 1, 0]] },
    { color: 'purple',shape: [[0, 1, 0], [1, 1, 1]] },
];

let