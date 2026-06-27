(function registerRenderer(Pong) {
  "use strict";

  function drawArena(ctx, width, height) {
    ctx.fillStyle = "#05070b";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.10)";
    ctx.lineWidth = 2;
    ctx.strokeRect(12, 12, width - 24, height - 24);
  }

  function drawCenterLine(ctx, width, height) {
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
    ctx.lineWidth = 4;
    ctx.setLineDash([14, 18]);
    ctx.beginPath();
    ctx.moveTo(width / 2, 24);
    ctx.lineTo(width / 2, height - 24);
    ctx.stroke();
    ctx.restore();
  }

  function drawFog(ctx, width, height, paddles, visionRadius) {
    ctx.save();
    ctx.fillStyle = "rgba(0, 0, 0, 0.78)";
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = "destination-out";

    cutVisionCircle(ctx, paddles.left.x + paddles.left.width / 2, paddles.left.y + paddles.left.height / 2, visionRadius);
    cutVisionCircle(
      ctx,
      paddles.right.x + paddles.right.width / 2,
      paddles.right.y + paddles.right.height / 2,
      visionRadius
    );

    ctx.restore();
  }

  function drawScores(ctx, width, scores) {
    ctx.save();
    ctx.font = "900 58px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "rgba(245, 248, 255, 0.96)";
    ctx.shadowColor = "rgba(255,255,255,0.25)";
    ctx.shadowBlur = 10;
    ctx.fillText(String(scores.left), width / 2 - 95, 28);
    ctx.fillText(String(scores.right), width / 2 + 95, 28);
    ctx.restore();
  }

  function drawEndMessage(ctx, width, height, game) {
    if (game.state !== "ended") {
      return;
    }

    const winnerText = game.winner === "left" ? "Gano Jugador 1" : "Gano Jugador 2";

    ctx.save();
    ctx.fillStyle = "rgba(0, 0, 0, 0.58)";
    ctx.fillRect(0, 0, width, height);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.font = "800 48px system-ui, sans-serif";
    ctx.fillStyle = "#eef2ff";
    ctx.fillText(winnerText, width / 2, height / 2 - 18);

    ctx.font = "500 22px system-ui, sans-serif";
    ctx.fillStyle = "rgba(238, 242, 255, 0.78)";
    ctx.fillText("Presiona R para reiniciar", width / 2, height / 2 + 38);
    ctx.restore();
  }

  function cutVisionCircle(ctx, x, y, radius) {
    const gradient = ctx.createRadialGradient(x, y, radius * 0.25, x, y, radius);

    gradient.addColorStop(0, "rgba(255, 255, 255, 0.98)");
    gradient.addColorStop(0.45, "rgba(255, 255, 255, 0.62)");
    gradient.addColorStop(0.75, "rgba(255, 255, 255, 0.20)");
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  Pong.renderer = {
    drawArena,
    drawCenterLine,
    drawFog,
    drawScores,
    drawEndMessage,
  };
})(window.Pong);
