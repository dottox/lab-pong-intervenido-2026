(function registerPaddle(Pong) {
  "use strict";

  const { clamp, hexToRgba, roundedRect } = Pong.utils;

  function createPaddles(width, height) {
    return {
      left: {
        x: 42,
        y: height / 2 - 50,
        width: 18,
        height: 100,
        speed: 400,
      },
      right: {
        x: width - 60,
        y: height / 2 - 50,
        width: 18,
        height: 100,
        speed: 400,
      },
    };
  }

  function resetPaddles(paddles, height) {
    paddles.left.y = height / 2 - paddles.left.height / 2;
    paddles.right.y = height / 2 - paddles.right.height / 2;
  }

  function updatePaddles(paddles, input, deltaTime, height) {
    let leftDirection = 0;
    let rightDirection = 0;

    if (input.isPressed("KeyW")) leftDirection -= 1;
    if (input.isPressed("KeyS")) leftDirection += 1;

    if (input.isPressed("ArrowUp")) rightDirection -= 1;
    if (input.isPressed("ArrowDown")) rightDirection += 1;

    movePaddle(paddles.left, leftDirection, deltaTime, height);
    movePaddle(paddles.right, rightDirection, deltaTime, height);
  }

  function movePaddle(paddle, direction, deltaTime, height) {
    paddle.y += direction * paddle.speed * deltaTime;
    paddle.y = clamp(paddle.y, 16, height - paddle.height - 16);
  }

  function drawPaddles(ctx, paddles, colors) {
    drawPaddle(ctx, paddles.left, colors.left);
    drawPaddle(ctx, paddles.right, colors.right);
  }

  function drawPaddle(ctx, paddle, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 18;
    roundedRect(ctx, paddle.x, paddle.y, paddle.width, paddle.height, paddle.width / 2);
    ctx.fill();
    ctx.restore();
  }

  function drawPaddleVision(ctx, paddle, color, visionRadius) {
    const centerX = paddle.x + paddle.width / 2;
    const centerY = paddle.y + paddle.height / 2;
    const innerRadius = 52;

    ctx.save();
    const gradient = ctx.createRadialGradient(
      centerX,
      centerY,
      innerRadius * 0.25,
      centerX,
      centerY,
      visionRadius
    );

    gradient.addColorStop(0, hexToRgba(color, 0.22));
    gradient.addColorStop(0.45, hexToRgba(color, 0.12));
    gradient.addColorStop(0.75, hexToRgba(color, 0.06));
    gradient.addColorStop(1, hexToRgba(color, 0));

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, visionRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  Pong.paddle = {
    createPaddles,
    resetPaddles,
    updatePaddles,
    drawPaddles,
    drawPaddleVision,
  };
})(window.Pong);
