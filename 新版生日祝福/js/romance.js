/* Pink particles and floating hearts overlay */
(function () {
  var doc = document;
  var body = doc.body;
  if (!body) return;

  // Create overlay and canvas
  var overlay = doc.createElement('div');
  overlay.className = 'romance-overlay';
  var canvas = doc.createElement('canvas');
  canvas.className = 'romance-canvas';
  overlay.appendChild(canvas);
  body.appendChild(overlay);

  var ctx = canvas.getContext('2d');
  var W = 0, H = 0, dpr = Math.min(2, window.devicePixelRatio || 1);
  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
  }
  resize();
  window.addEventListener('resize', resize);

  // Particles (soft pink bubbles)
  var particles = [];
  var PCOUNT = 80;
  function rand(min, max) { return Math.random() * (max - min) + min; }
  function makeParticle() {
    var r = rand(1.2, 3.2);
    var hue = rand(330, 355); // pinks
    return {
      x: rand(0, W),
      y: rand(0, H),
      r: r,
      vx: rand(-0.05, 0.05),
      vy: rand(-0.12, -0.35), // drift upward
      alpha: rand(0.3, 0.75),
      hue: hue
    };
  }
  for (var i = 0; i < PCOUNT; i++) particles.push(makeParticle());

  function step() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(dpr, dpr);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.y < -10 || p.x < -10 || p.x > W + 10) particles[i] = makeParticle();
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'hsla(' + p.hue + ', 80%,' + (65 + rand(-10, 10)) + '%, ' + p.alpha + ')';
      ctx.fill();
    }
    ctx.restore();
    window.requestAnimationFrame(step);
  }
  step();

  // Hearts
  function spawnHeart(x, y, color) {
    var h = doc.createElement('div');
    h.className = 'romance-heart';
    if (color) h.style.background = color;
    h.style.left = Math.round(x - 7) + 'px';
    h.style.top = Math.round(y - 7) + 'px';
    overlay.appendChild(h);
    setTimeout(function () { overlay.removeChild(h); }, 2800);
  }

  function randomHearts() {
    var x = rand(10, W - 10), y = rand(H * 0.6, H - 10);
    spawnHeart(x, y);
  }
  var heartTimer = setInterval(randomHearts, 1600);

  function onClick(e) {
    var t = e.touches ? e.touches[0] : e;
    spawnHeart(t.clientX, t.clientY);
  }
  window.addEventListener('click', onClick);
  window.addEventListener('touchstart', onClick, { passive: true });

  // Simple celebratory burst (hearts)
  function triggerConfetti(x, y) {
    var cx = (typeof x === 'number') ? x : W / 2;
    var cy = (typeof y === 'number') ? y : H / 2;
    for (var i = 0; i < 30; i++) {
      var angle = (Math.PI * 2) * (i / 30) + rand(-0.2, 0.2);
      var dist = rand(10, 70);
      spawnHeart(cx + Math.cos(angle) * dist, cy + Math.sin(angle) * dist);
    }
  }

  // Public API
  window.RomanceEffects = {
    triggerConfetti: triggerConfetti,
    spawnHeart: spawnHeart
  };
})();
