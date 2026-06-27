(function bootGame(Pong) {
  "use strict";

  const canvas = document.querySelector("#gameCanvas");
  const startButton = document.querySelector("#startButton");
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;

  const colors = {
    left: "#72f7d0",
    right: "#8ab4ff",
  };

  const game = {
    state: "ready",
    winningScore: 10,
    winner: null,
    scores: {
      left: 0,
      right: 0,
    },
    visionRadius: 140,
    speedIncreaseByHit: 18,
    speedIncreaseByWall: 7,
    serveIndicatorDuration: 1,
    serveIndicatorTimer: 0,
    waves: [],
  };

  const paddles = Pong.paddle.createPaddles(width, height);
  const ball = Pong.ball.createBall(width, height);
  const input = Pong.input.createInput({ onReset: resetMatch });

  startButton.addEventListener("click", startMatch);

  function resetMatch() {
    game.state = "ready";
    game.winner = null;
    game.scores.left = 0;
    game.scores.right = 0;
    game.waves.length = 0;

    Pong.paddle.resetPaddles(paddles, height);
    serveBall();
    syncStartButton();
  }

  function startMatch() {
    if (game.state !== "ready") {
      return;
    }

    game.state = "running";
    lastTime = performance.now();
    syncStartButton();
  }

  function update(deltaTime) {
    if (game.state === "ready") {
      return;
    }

    game.waves = Pong.waves.updateWaves(game.waves, deltaTime);
    game.serveIndicatorTimer = Math.max(0, game.serveIndicatorTimer - deltaTime);

    if (game.state !== "running") {
      return;
    }

    Pong.paddle.updatePaddles(paddles, input, deltaTime, height);
    Pong.ball.updateBall(ball, deltaTime);
    Pong.ball.handleWallCollisions(ball, height, game.speedIncreaseByWall, emitSound);
    Pong.ball.handlePaddleCollisions(ball, paddles, game.speedIncreaseByHit, emitSound);
    Pong.ball.handleScoring(ball, width, scorePoint);
  }

  function scorePoint(player) {
    game.scores[player] += 1;
    emitSound(width / 2, height / 2);

    if (game.scores[player] >= game.winningScore) {
      game.state = "ended";
      game.winner = player;
      serveBall(player === "left" ? "right" : "left");
      syncStartButton();
      return;
    }

    serveBall(player === "left" ? "right" : "left");
  }

  function emitSound(x, y) {
    Pong.waves.emitSound(game.waves, x, y, ball.radius);
  }

  function serveBall(direction) {
    Pong.ball.resetBall(ball, width, height, direction);
    game.serveIndicatorTimer = game.serveIndicatorDuration;
  }

  function syncStartButton() {
    startButton.classList.toggle("is-hidden", game.state !== "ready");
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    Pong.renderer.drawArena(ctx, width, height);
    Pong.renderer.drawCenterLine(ctx, width, height);
    Pong.renderer.drawFog(ctx, width, height, paddles, game.visionRadius);
    Pong.waves.drawSoundWaves(ctx, game.waves);
    Pong.ball.drawServeIndicator(ctx, ball, game.serveIndicatorTimer, game.serveIndicatorDuration);
    Pong.ball.drawBallIfVisible(ctx, ball, paddles, game.visionRadius);
    Pong.paddle.drawPaddleVision(ctx, paddles.left, colors.left, game.visionRadius);
    Pong.paddle.drawPaddleVision(ctx, paddles.right, colors.right, game.visionRadius);
    Pong.paddle.drawPaddles(ctx, paddles, colors);
    Pong.renderer.drawScores(ctx, width, game.scores);
    Pong.renderer.drawEndMessage(ctx, width, height, game);
  }

  let lastTime = performance.now();

  function frame(now) {
    const deltaTime = Math.min((now - lastTime) / 1000, 0.033);
    lastTime = now;

    update(deltaTime);
    draw();
    requestAnimationFrame(frame);
  }

  resetMatch();
  requestAnimationFrame(frame);
})(window.Pong);
