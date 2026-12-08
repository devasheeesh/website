/* "Still" theme: arrival reveal, letters that gain weight near the cursor,
   an ink-wipe invert, a live Haryana clock and a reading hairline. */
(function () {
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* 1. Arrival: content settles in, line by line */
  if (!reduce) {
    var items = document.querySelectorAll('.hero > *, .block, .page-head > *, .prose > *, ul.posts li, .project');
    items.forEach(function (el, i) {
      el.classList.add('rise'); el.style.setProperty('--i', Math.min(i, 14));
      el.addEventListener('animationend', function () { el.classList.remove('rise'); }, { once: true });
    });
  }

  /* 2. Name: split into letters; weight follows the cursor */
  var h = document.querySelector('.hero h1');
  var letters = [];
  if (h) {
    h.querySelectorAll('.first, .last').forEach(function (part) {
      var t = part.textContent; part.textContent = ''; part.setAttribute('aria-label', t);
      t.split('').forEach(function (ch, j) {
        var s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; s.setAttribute('aria-hidden', 'true');
        s.style.setProperty('--j', letters.length); part.appendChild(s); letters.push({ el: s, w: 300, t: 300 });
        if (!reduce) { s.classList.add('br'); s.addEventListener('animationend', function () { s.classList.remove('br'); }, { once: true }); }
      });
    });
    if (fine && !reduce) {
      var mx = -1e4, my = -1e4, running = false;
      var BASE = 300, PEAK = 560, R = 160;
      var step = function () {
        var moving = false;
        letters.forEach(function (L) {
          var r = L.el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          var d = Math.hypot(mx - cx, my - cy), f = d < R ? Math.cos((d / R) * Math.PI / 2) : 0;
          L.t = BASE + (PEAK - BASE) * f * f;
          L.w += (L.t - L.w) * 0.14;
          if (Math.abs(L.t - L.w) > 0.5) moving = true;
          L.el.style.fontWeight = L.w.toFixed(0);
        });
        if (moving) requestAnimationFrame(step); else running = false;
      };
      var kick = function () { if (!running) { running = true; requestAnimationFrame(step); } };
      addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; kick(); }, { passive: true });
      document.addEventListener('mouseleave', function () { mx = my = -1e4; kick(); });
    }
  }

  /* 3. Invert: an ink wipe that grows from the switch */
  var nav = document.querySelector('header.site nav');
  if (nav) {
    var b = document.createElement('button');
    b.className = 'invert'; b.type = 'button'; b.setAttribute('aria-label', 'Invert colours');
    b.innerHTML = '<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M10 1.75a8.25 8.25 0 0 1 0 16.5z" fill="currentColor"/></svg>';
    var flip = function () {
      var m = root.dataset.mode === 'dark' ? 'light' : 'dark';
      root.dataset.mode = m; try { localStorage.setItem('mode', m); } catch (e) {}
    };
    b.addEventListener('click', function () {
      if (!document.startViewTransition || reduce) return flip();
      var r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      var end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      document.startViewTransition(flip).ready.then(function () {
        root.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + end + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 700, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' });
      });
    });
    nav.appendChild(b);
  }

  /* 4. Live clock in Haryana */
  var clock = document.querySelector('.clock');
  if (clock) {
    var fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' });
    var tick = function () { var p = fmt.format(new Date()).split(':'); clock.innerHTML = p[0] + '<i>:</i>' + p[1] + ' IST'; };
    tick(); setInterval(tick, 15000);
  }

  /* 5. Reading hairline on thought pages */
  if (document.querySelector('article .prose')) {
    var bar = document.createElement('div'); bar.className = 'progress'; document.body.appendChild(bar);
    var upd = function () { var hh = document.documentElement.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (hh > 0 ? Math.min(1, scrollY / hh) : 0) + ')'; };
    addEventListener('scroll', upd, { passive: true }); upd();
  }
})();
