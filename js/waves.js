(function registerWaves(Pong) {
  "use strict";

  function updateWaves(waves, deltaTime) {
    for (const wave of waves) {
      wave.radius += wave.speed * deltaTime;
      wave.alpha = Math.max(0, 1 - (wave.radius - wave.startRadius) / (wave.maxRadius - wave.startRadius));
    }

    return waves.filter((wave) => wave.alpha > 0 && wave.radius < wave.maxRadius);
  }

  function emitSound(waves, x, y, ballRadius) {
    const startRadius = ballRadius + 3;

    waves.push({
      x,
      y,
      startRadius,
      radius: startRadius,
      maxRadius: ballRadius + 20,
      speed: 85,
      alpha: 0.8,
      lineWidth: 2,
    });

    if (waves.length > 12) {
      waves.shift();
    }
  }

  function drawSoundWaves(ctx, waves) {
    for (const wave of waves) {
      ctx.save();
      ctx.strokeStyle = `rgba(114, 247, 208, ${wave.alpha})`;
      ctx.lineWidth = wave.lineWidth;
      ctx.shadowColor = `rgba(114, 247, 208, ${Math.min(0.5, wave.alpha)})`;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  Pong.waves = {
    updateWaves,
    emitSound,
    drawSoundWaves,
  };
})(window.Pong);
