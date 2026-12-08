/* "Field" theme: dot field that leans toward attention, an inverting lens, a live clock, and an invert switch. */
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
  var ctx = c.getContext('2d'), W, H, dpr, dots = [], GAP = 26;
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
    if (!mouse.active) {
      var t = (now - t0) / 1000;
      mouse.tx = W * (0.5 + 0.38 * Math.sin(t * 0.13)); mouse.ty = H * (0.42 + 0.3 * Math.sin(t * 0.19 + 1.3));
    }
    mouse.x += (mouse.tx - mouse.x) * 0.12; mouse.y += (mouse.ty - mouse.y) * 0.12;
    ctx.clearRect(0, 0, W, H);
    var R = fine ? 170 : 220;
    for (var i = 0; i < dots.length; i += 2) {
      var x = dots[i], y = dots[i + 1], dx = mouse.x - x, dy = mouse.y - y, d = Math.sqrt(dx * dx + dy * dy);
      var f = d < R ? 1 - d / R : 0; f = f * f;
      var r = 0.75 + 1.6 * f, a = 0.13 + 0.55 * f;
      ctx.fillStyle = 'rgba(' + col + ',' + a.toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(x + dx * f * 0.09, y + dy * f * 0.09, r, 0, 6.2832); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  addEventListener('resize', function () { size(); if (reduce) draw(performance.now()); });
  addEventListener('mousemove', function (e) { mouse.tx = e.clientX; mouse.ty = e.clientY; if (!mouse.active) { mouse.active = true; } }, { passive: true });
  document.addEventListener('mouseleave', function () { mouse.active = false; });
  size(); requestAnimationFrame(draw);

  /* Inverting lens (mouse only) */
  if (fine && !reduce) {
    var lens = document.createElement('div'); lens.className = 'lens'; document.body.appendChild(lens);
    var lx = -100, ly = -100, tx = -100, ty = -100;
    addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; lens.style.opacity = 1; }, { passive: true });
    document.addEventListener('mouseleave', function () { lens.style.opacity = 0; });
    document.addEventListener('mouseover', function (e) { lens.classList.toggle('big', !!e.target.closest('a, button')); });
    (function loop() { lx += (tx - lx) * 0.22; ly += (ty - ly) * 0.22; lens.style.transform = 'translate(' + lx + 'px,' + ly + 'px)'; requestAnimationFrame(loop); })();
  }
})();
