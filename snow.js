// Gentle falling snow behind the home page.
{
  const canvas = $('snow'), ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width, height, flakes = [], last = 0;

  const newFlake = () => ({
    x: Math.random() * width, y: Math.random() * height,
    r: 1 + Math.random() * 2.5, sway: Math.random() * 6.28,
  });

  function resize() {
    const scale = Math.min(devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.scale(scale, scale);
    flakes = Array.from({ length: Math.min(160, Math.round(width * height / 5000)) }, newFlake);
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = 'rgb(255 255 255 / .85)';
    for (const f of flakes) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, 6.29);
      ctx.fill();
    }
  }

  function fall(now) {
    const seconds = Math.min((now - last) / 1000, .1);   // no jump after switching tabs
    last = now;
    for (const f of flakes) {
      f.sway += seconds;
      f.y += (12 + f.r * 14) * seconds;   // bigger flakes look closer, so they fall faster
      f.x += Math.sin(f.sway) * 10 * seconds;
      if (f.y > height + 4) { f.y = -4; f.x = Math.random() * width; }
    }
    draw();
    requestAnimationFrame(fall);
  }

  new ResizeObserver(resize).observe(canvas);
  if (!still) requestAnimationFrame(fall);
}
