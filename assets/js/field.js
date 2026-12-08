/* "Field" theme: a quiet dot field that responds to the cursor, a live clock, and an invert switch. */
(function () {
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(pointer: fine)').matches;

  /* Invert switch */
  var nav = document.querySelector('header.site nav');
  if (nav) {
    var b = document.createElement('button');
    b.className = 'invert'; b.type = 'button'; b.setAttribute('aria-label', 'Invert colours');
    b.innerHTML = '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 1.75a8.25 8.25 0 0 1 0 16.5z" fill="currentColor"/></svg>';
    b.addEventListener('click', function () {
      var m = root.dataset.mode === 'dark' ? 'light' : 'dark';
      root.dataset.mode = m; try { localStorage.setItem('mode', m); } catch (e) {}
    });
    nav.appendChild(b);
  }

  /* Live clock in Haryana */
  var clock = document.querySelector('.clock');
  if (clock) {
    var tick = function () {
      clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date()) + ' IST';
    };
    tick(); setInterval(tick, 15000);
  }

  /* Reading progress hairline on thought pages */
  if (document.querySelector('article .prose')) {
    var bar = document.createElement('div'); bar.className = 'progress'; document.body.appendChild(bar);
    var upd = function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
    };
    addEventListener('scroll', upd, { passive: true }); upd();
  }

  /* Dot field */
  var c = document.createElement('canvas'); c.className = 'field'; c.setAttribute('aria-hidden', 'true');
  document.body.prepend(c);
  var ctx = c.getContext('2d'), W, H, dpr, dots = [], GAP = 30;
  var mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false }, t0 = performance.now();
  function size() {
    dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr; c.style.width = W + 'px'; c.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dots = [];
    for (var y = GAP / 2; y < H + GAP; y += GAP) for (var x = GAP / 2; x < W + GAP; x += GAP) dots.push(x, y);
  }
  function ink() { return root.dataset.mode === 'dark' ? '245,245,245' : '10,10,10'; }
  function draw(now) {
    var col = ink();
    // when idle (or touch), attention drifts slowly on its own
    if (!mouse.active) { mouse.tx = -9999; mouse.ty = -9999; }
    mouse.x += (mouse.tx - mouse.x) * 0.12; mouse.y += (mouse.ty - mouse.y) * 0.12;
    ctx.clearRect(0, 0, W, H);
    var R = 140;
    for (var i = 0; i < dots.length; i += 2) {
      var x = dots[i], y = dots[i + 1], dx = mouse.x - x, dy = mouse.y - y, d = Math.sqrt(dx * dx + dy * dy);
      var f = d < R ? 1 - d / R : 0; f = f * f;
      var r = 0.7 + 1.1 * f, a = 0.10 + 0.35 * f;
      ctx.fillStyle = 'rgba(' + col + ',' + a.toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  addEventListener('resize', function () { size(); if (reduce) draw(performance.now()); });
  addEventListener('mousemove', function (e) { mouse.tx = e.clientX; mouse.ty = e.clientY; if (!mouse.active) { mouse.active = true; } }, { passive: true });
  document.addEventListener('mouseleave', function () { mouse.active = false; });
  size(); requestAnimationFrame(draw);

})();
