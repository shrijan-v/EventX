(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  const canvas = document.createElement("canvas");
  canvas.className = "winter-snow";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const context = canvas.getContext("2d");
  if (!context) return;

  let width = 0;
  let height = 0;
  let flakes = [];
  let shootingStar = null;
  let frame = 0;
  let nextShootingStar = performance.now() + random(5000, 11000);
  const random = (min, max) => Math.random() * (max - min) + min;

  function resize() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    const count = Math.min(115, Math.max(38, Math.round(width * height / 10500)));
    flakes = Array.from({ length: count }, () => ({
      x: random(0, width), y: random(0, height), radius: random(0.8, 2.7),
      speed: random(0.25, 0.9), sway: random(0.2, 0.7), phase: random(0, Math.PI * 2),
      opacity: random(0.28, 0.64)
    }));
  }

  function draw(now) {
    context.clearRect(0, 0, width, height);
    for (const flake of flakes) {
      flake.phase += 0.008;
      flake.y += flake.speed;
      flake.x += Math.sin(flake.phase) * flake.sway;
      if (flake.y > height + 5) { flake.y = -5; flake.x = random(0, width); }
      if (flake.x < -5) flake.x = width + 5;
      if (flake.x > width + 5) flake.x = -5;
      context.beginPath();
      context.fillStyle = `rgba(102, 145, 183, ${flake.opacity})`;
      context.shadowColor = "rgba(134, 180, 221, .42)";
      context.shadowBlur = flake.radius > 2 ? 7 : 3;
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fill();
    }

    if (!shootingStar && now >= nextShootingStar) {
      shootingStar = { x: random(width * 0.55, width), y: random(20, height * 0.42), life: 0 };
    }
    if (shootingStar) {
      const star = shootingStar;
      star.x -= 7;
      star.y += 3;
      star.life += 1;
      const trail = context.createLinearGradient(star.x + 72, star.y - 30, star.x, star.y);
      trail.addColorStop(0, "rgba(114, 154, 198, 0)");
      trail.addColorStop(1, "rgba(120, 159, 202, .72)");
      context.strokeStyle = trail;
      context.lineWidth = 1.5;
      context.beginPath();
      context.moveTo(star.x + 72, star.y - 30);
      context.lineTo(star.x, star.y);
      context.stroke();
      if (star.life > 30) {
        shootingStar = null;
        nextShootingStar = now + random(9000, 18000);
      }
    }
    context.shadowBlur = 0;
    frame = window.requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) window.cancelAnimationFrame(frame);
    else draw();
  });
})();
