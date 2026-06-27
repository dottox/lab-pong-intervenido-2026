(function registerBall(Pong) {
  "use strict";

  const { clamp, distance, randomBetween, smoothStep } = Pong.utils;

  function createBall(width, height) {
    return {
      x: width / 2,
      y: height / 2,
      radius: 9,
      baseSpeed: 300,
      maxSpeed: 1000,
      speed: 300,
      vx: 0,
      vy: 0,
    };
  }

  function resetBall(ball, width, height, direction) {
    ball.x = width / 2;
    ball.y = height / 2;
    ball.speed = ball.baseSpeed;

    const maxAngle = Math.PI / 4;
    const angle = randomBetween(-maxAngle, maxAngle);
    const side =
      direction === "left" ? -1 : direction === "right" ? 1 : Math.random() < 0.5 ? -1 : 1;

    ball.vx = Math.cos(angle) * side;
    ball.vy = Math.sin(angle);
  }

  function updateBall(ball, deltaTime) {
    ball.x += ball.vx * ball.speed * deltaTime;
    ball.y += ball.vy * ball.speed * deltaTime;
  }

  function handleWallCollisions(ball, height, speedIncrease, onBounce) {
    if (ball.y - ball.radius <= 12) {
      ball.y = 12 + ball.radius;
      ball.vy *= -1;
      increaseBallSpeed(ball, speedIncrease);
      onBounce(ball.x, ball.y);
    }

    if (ball.y + ball.radius >= height - 12) {
      ball.y = height - 12 - ball.radius;
      ball.vy *= -1;
      increaseBallSpeed(ball, speedIncrease);
      onBounce(ball.x, ball.y);
    }
  }

  function handlePaddleCollisions(ball, paddles, speedIncrease, onBounce) {
    if (ball.vx < 0 && circleRectCollision(ball, paddles.left)) {
      bounceFromPaddle(ball, paddles.left, "right", speedIncrease, onBounce);
    }

    if (ball.vx > 0 && circleRectCollision(ball, paddles.right)) {
      bounceFromPaddle(ball, paddles.right, "left", speedIncrease, onBounce);
    }
  }

  function handleScoring(ball, width, onScore) {
    if (ball.x + ball.radius < 0) {
      onScore("right");
    }

    if (ball.x - ball.radius > width) {
      onScore("left");
    }
  }

  function ballVisibilityAlpha(ball, paddles, visionRadius) {
    const leftEyeX = paddles.left.x + paddles.left.width / 2;
    const leftEyeY = paddles.left.y + paddles.left.height / 2;
    const rightEyeX = paddles.right.x + paddles.right.width / 2;
    const rightEyeY = paddles.right.y + paddles.right.height / 2;

    const leftDistance = distance(ball.x, ball.y, leftEyeX, leftEyeY);
    const rightDistance = distance(ball.x, ball.y, rightEyeX, rightEyeY);
    const nearestDistance = Math.min(leftDistance, rightDistance);

    const fullVisibleRadius = visionRadius * 0.55;

    if (nearestDistance <= fullVisibleRadius) {
      return 1;
    }

    if (nearestDistance >= visionRadius) {
      return 0;
    }

    const t = (visionRadius - nearestDistance) / (visionRadius - fullVisibleRadius);
    return smoothStep(t);
  }

  function drawBallIfVisible(ctx, ball, paddles, visionRadius) {
    const alpha = ballVisibilityAlpha(ball, paddles, visionRadius);

    if (alpha <= 0) {
      return;
    }

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#fff7cf";
    ctx.shadowColor = "#fff7cf";
    ctx.shadowBlur = 18 * alpha;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawServeIndicator(ctx, ball, timer, duration) {
    if (timer <= 0 || duration <= 0) {
      return;
    }

    const angle = Math.atan2(ball.vy, ball.vx);
    const startDistance = ball.radius + 18;
    const lineLength = 34;
    const headLength = 10;
    const startX = ball.x + Math.cos(angle) * startDistance;
    const startY = ball.y + Math.sin(angle) * startDistance;
    const endX = startX + Math.cos(angle) * lineLength;
    const endY = startY + Math.sin(angle) * lineLength;

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 230, 200)';
    ctx.fillStyle = 'rgba(255, 230, 200)';
    ctx.shadowColor = 'rgba(255, 230, 200)';
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.shadowBlur = 10;

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(endX, endY);
    ctx.lineTo(
      endX - Math.cos(angle - Math.PI / 6) * headLength,
      endY - Math.sin(angle - Math.PI / 6) * headLength
    );
    ctx.lineTo(
      endX - Math.cos(angle + Math.PI / 6) * headLength,
      endY - Math.sin(angle + Math.PI / 6) * headLength
    );
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function increaseBallSpeed(ball, amount) {
    ball.speed = Math.min(ball.speed + amount, ball.maxSpeed);
  }

  function bounceFromPaddle(ball, paddle, direction, speedIncrease, onBounce) {
    const paddleCenterY = paddle.y + paddle.height / 2;
    const relativeImpact = (ball.y - paddleCenterY) / (paddle.height / 2);
    const maxBounceAngle = Math.PI * 0.36;
    const bounceAngle = relativeImpact * maxBounceAngle;
    const horizontalSign = direction === "right" ? 1 : -1;

    ball.vx = Math.cos(bounceAngle) * horizontalSign;
    ball.vy = Math.sin(bounceAngle);

    if (direction === "right") {
      ball.x = paddle.x + paddle.width + ball.radius;
    } else {
      ball.x = paddle.x - ball.radius;
    }

    increaseBallSpeed(ball, speedIncrease);
    onBounce(ball.x, ball.y);
  }

  function circleRectCollision(circle, rect) {
    const nearestX = clamp(circle.x, rect.x, rect.x + rect.width);
    const nearestY = clamp(circle.y, rect.y, rect.y + rect.height);
    const dx = circle.x - nearestX;
    const dy = circle.y - nearestY;
    return dx * dx + dy * dy <= circle.radius * circle.radius;
  }

  Pong.ball = {
    createBall,
    resetBall,
    updateBall,
    handleWallCollisions,
    handlePaddleCollisions,
    handleScoring,
    drawServeIndicator,
    drawBallIfVisible,
  };
})(window.Pong);
