$(function() {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const gridSize = 15;
  const tileCount = canvas.width / gridSize;

  let snake = [{ x: 10, y: 10 }];
  let food = { x: 5, y: 5 };
  let dx = 0, dy = 0;
  let score = 0, highScore = localStorage.getItem('snakeHigh') || 0;
  let gameLoop;
  let gameSpeed = 120; // ms
  let running = false;

  $('#highVal').text(highScore);
  $('#scoreVal').text(score);

  function draw() {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // draw snake
    ctx.fillStyle = '#0f0';
    snake.forEach((part, index) => {
      if (index === 0) ctx.fillStyle = '#0f0'; // head
      else ctx.fillStyle = '#0a0';
      ctx.fillRect(part.x * gridSize, part.y * gridSize, gridSize - 1, gridSize - 1);
    });

    // draw food
    ctx.fillStyle = '#f00';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 1, gridSize - 1);
  }

  function move() {
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    // Wall collision -> game over
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
      gameOver();
      return;
    }

    // Self collision
    for (let i = 0; i < snake.length; i++) {
      if (head.x === snake[i].x && head.y === snake[i].y) {
        gameOver();
        return;
      }
    }

    snake.unshift(head);

    // Eat food
    if (head.x === food.x && head.y === food.y) {
      score += 10;
      $('#scoreVal').text(score);
      placeFood();
      speedUp();
    } else {
      snake.pop();
    }

    draw();
  }

  function placeFood() {
    food = {
      x: Math.floor(Math.random() * tileCount),
      y: Math.floor(Math.random() * tileCount)
    };
  }

  function speedUp() {
    if (gameSpeed > 50) gameSpeed -= 2;
    clearInterval(gameLoop);
    gameLoop = setInterval(move, gameSpeed);
  }

  function start() {
    if (running) {
      // restart
      clearInterval(gameLoop);
      reset();
    }
    running = true;
    gameLoop = setInterval(move, gameSpeed);
  }

  function reset() {
    snake = [{ x: 10, y: 10 }];
    dx = 0; dy = 0;
    score = 0; $('#scoreVal').text(score);
    gameSpeed = 120;
    placeFood();
    draw();
  }

  function gameOver() {
    clearInterval(gameLoop);
    running = false;
    if (score > highScore) {
      highScore = score;
      localStorage.setItem('snakeHigh', highScore);
      $('#highVal').text(highScore);
    }
    alert('Game Over! Score: ' + score);
  }

  // Controls
  $(document).keydown(function(e) {
    if (!running && (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'w' || e.key === 'a' || e.key === 's' || e.key === 'd')) {
      start();
    }
    switch(e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (dy === 0) { dx = 0; dy = -1; }
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        if (dy === 0) { dx = 0; dy = 1; }
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (dx === 0) { dx = -1; dy = 0; }
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (dx === 0) { dx = 1; dy = 0; }
        break;
    }
  });

  $('#startBtn').on('click', start);

  // On-screen arrow buttons
  $('#arrow-buttons').on('click touchstart', '.arrow', function(e) {
    e.preventDefault();
    const dir = $(this).data('dir');
    if (!running) start();
    switch(dir) {
      case 'up':
        if (dy === 0) { dx = 0; dy = -1; }
        break;
      case 'down':
        if (dy === 0) { dx = 0; dy = 1; }
        break;
      case 'left':
        if (dx === 0) { dx = -1; dy = 0; }
        break;
      case 'right':
        if (dx === 0) { dx = 1; dy = 0; }
        break;
    }
  });

  // Initial draw
  placeFood();
  draw();
});
