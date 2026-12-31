/* Moves the page while you scroll: the opening, the three projects, the layers. Nothing here is needed to read the page.
   Every section with the class "pin" stays on the screen for a while; "t" says how far it is, counted in screens (0 = it has just filled the screen). */
(function () {
  'use strict';
  var root = document.documentElement, calm = root.classList.contains('calm'), W = 0, H = 0, tall = false, lenis = null, born = 0, seen = 0;
  function $(s, e) { return (e || document).querySelector(s); }
  function $$(s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function mix(a, b, t) { return a + (b - a) * t; }
  function span(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function step(t, a, b) { t = span(t, a, b); return t * t * (3 - 2 * t); }
  function out(t) { return 1 - Math.pow(1 - t, 3); }
  /* writes a style only when it has changed */
  function put(el, k, v) { var c = el._put || (el._put = {}); if (c[k] !== v) { c[k] = v; el.style[k] = v; } }
  function move(el, x, y, s) { put(el, 'transform', 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)' + (s === undefined ? '' : ' scale(' + s.toFixed(4) + ')')); }
  function show(el, o) { o = Math.round(o * 100) / 100; put(el, 'opacity', o); put(el, 'visibility', o ? 'visible' : 'hidden'); }
  function flag(el, name, on) { if (el.classList.contains(name) !== on) el.classList.toggle(name, on); }

  /* ---------- things made here ---------- */

  $$('[data-logo]').forEach(function (e) { var d = window.LOGOS[e.getAttribute('data-logo')]; if (d) e.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'); });
  var teams = $('#teams'); for (var i = 0; i < 30; i++) teams.appendChild(document.createElement('i')); teams.children[2].className = 'me';

  /* the statement: its words light up one after the other */
  var words = $('#words'), plain = document.createElement('span'), box = words; plain.className = 'hidden'; plain.textContent = words.textContent;
  words.innerHTML = words.textContent.trim().split(/\s+/).map(function (w) { return '<span aria-hidden="true">' + w + '</span>'; }).join(' ');
  words = $$('span', box); box.appendChild(plain);

  /* the drawing of the search: a wall of pages, the ones that were found, and the lines between them. It has one form for wide and one for tall screens. */
  var plan = $('#plan'), draw = null, planTall = null;
  function makePlan() {
    if (planTall === tall) return; planTall = tall;
    var n = 'http://www.w3.org/2000/svg', w = tall ? 380 : 1310, h = tall ? 470 : 380, cols = tall ? 11 : 17, lines = tall ? 5 : 6, dx = tall ? 31 : 32, dy = tall ? 42 : 48, cw = tall ? 21 : 22, ch = tall ? 31 : 35, x0 = tall ? 24 : 390, y0 = tall ? 130 : 48;
    var hits = tall ? [[2, 3], [5, 1], [8, 2]] : [[4, 4], [8, 2], [12, 1]], q = tall ? [190, 78] : [268, 190], a = tall ? [190, 392] : [1042, 190], g = { cells: [], hits: [], go: [], back: [] };
    var svg = document.createElementNS(n, 'svg'); svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h); svg.setAttribute('aria-hidden', 'true');
    function add(tag, o, text) { var e = document.createElementNS(n, tag); for (var k in o) e.setAttribute(k, o[k]); if (text) e.textContent = text; svg.appendChild(e); return e; }
    for (var c = 0; c < cols; c++) for (var r = 0; r < lines; r++) if (!hits.some(function (p) { return p[0] === c && p[1] === r; })) g.cells.push({ at: (c + r * .22) / cols, e: add('rect', { x: x0 + c * dx, y: y0 + r * dy, width: cw, height: ch, rx: 3, class: 'cell' }) });
    hits.forEach(function (p) {
      var x = x0 + p[0] * dx + cw / 2, y = y0 + p[1] * dy + ch / 2, m;
      if (tall) { m = (q[1] + y) / 2; g.go.push(add('path', { d: 'M' + q + 'C' + [q[0], m, x, m, x, y - ch / 2], class: 'line', pathLength: 1 })); m = (a[1] + y) / 2; g.back.push(add('path', { d: 'M' + [x, y + ch / 2] + 'C' + [x, m, a[0], m, a], class: 'line two', pathLength: 1 })); }
      else { m = (q[0] + x) / 2; g.go.push(add('path', { d: 'M' + q + 'C' + [m, q[1], m, y, x - cw / 2, y], class: 'line', pathLength: 1 })); m = (a[0] + x) / 2; g.back.push(add('path', { d: 'M' + [x + cw / 2, y] + 'C' + [m, y, m, a[1], a], class: 'line two', pathLength: 1 })); }
    });
    hits.forEach(function (p) { g.hits.push({ at: (p[0] + p[1] * .22) / cols, e: add('rect', { x: x0 + p[0] * dx, y: y0 + p[1] * dy, width: cw, height: ch, rx: 3, class: 'cell hit' }) }); });
    function card(x, y, title, text) { add('rect', { x: x, y: y, width: 268, height: 78, rx: 12, class: 'card' }); add('text', { x: x + 22, y: y + 34, class: 'big-t' }, title); add('text', { x: x + 22, y: y + 58, class: 'small-t' }, text); }
    card(tall ? 56 : 0, tall ? 0 : 151, 'Question', 'Someone asks the chatbot');
    g.answer = add('g', { class: 'answer' }); var from = svg.childNodes.length; card(tall ? 56 : 1042, tall ? 392 : 151, 'Answer', 'Written from those pages'); while (svg.childNodes.length > from) g.answer.appendChild(svg.childNodes[from]);
    plan.textContent = ''; plan.appendChild(svg); draw = g; if (calm) paintPlan(9);
  }
  function paintPlan(t) { // the search passes over the wall, finds three pages, and the answer is written from them
    var scan = span(t, .0, .75) * 1.5 - .15;
    draw.go.forEach(function (e, i) { put(e, 'strokeDashoffset', (1 - step(t, .0 + i * .08, .6 + i * .08)).toFixed(3)); });
    draw.cells.forEach(function (c) { var d = scan - c.at, o = d > 0 && d < .3 ? Math.pow(1 - d / .3, 2) : 0; put(c.e, 'fillOpacity', (Math.round(o * 25) / 25 * .55).toFixed(2)); });
    draw.hits.forEach(function (c) { put(c.e, 'fillOpacity', step(scan, c.at, c.at + .15).toFixed(2)); });
    draw.back.forEach(function (e, i) { put(e, 'strokeDashoffset', (1 - step(t, .72 + i * .08, 1.2 + i * .08)).toFixed(3)); });
    put(draw.answer, 'opacity', mix(.28, 1, step(t, 1.15, 1.4)).toFixed(2)); flag(draw.answer, 'on', t > 1.28);
  }

  /* the same pages as a quiet field behind the photo; the ones near the pointer light up */
  var field = $('#cells'), live = field.cloneNode(false), fx = live.getContext('2d'), pages = [], fd = 1, cw = 24, ch = 37, nextSpark = 0; live.removeAttribute('id'); field.parentNode.insertBefore(live, field.nextSibling);
  function makeField() { // the wall itself is drawn once; the canvas above it only holds the pages that are lit
    fd = Math.min(window.devicePixelRatio || 1, 2); [field, live].forEach(function (c) { c.width = W * fd; c.height = H * fd; }); pages = []; cw = tall ? 19 : 24; ch = tall ? 29 : 37;
    var g = field.getContext('2d'), dx = tall ? 30 : 38, dy = tall ? 43 : 55, nx = Math.ceil(W / dx) + 1, ny = Math.ceil(H / dy) + 1, x0 = (W - (nx - 1) * dx) / 2, y0 = (H - (ny - 1) * dy) / 2; g.scale(fd, fd); fx.scale(fd, fd);
    for (var c = 0; c < nx; c++) for (var r = 0; r < ny; r++) {
      var x = x0 + c * dx, y = y0 + r * dy, base = clamp(1.15 - Math.hypot((x - W / 2) / (W * .62), (y - H * .52) / (H * .72)), 0, 1); pages.push({ x: x, y: y, base: base, lit: 0, to: 0 });
      g.strokeStyle = 'rgba(120,140,200,' + (.05 + .1 * base).toFixed(3) + ')'; page(g, x, y); g.stroke();
    }
  }
  function page(g, x, y) { g.beginPath(); if (g.roundRect) g.roundRect(x - cw / 2, y - ch / 2, cw, ch, 3); else g.rect(x - cw / 2, y - ch / 2, cw, ch); }
  function paintField(now) {
    if (now > nextSpark) { nextSpark = now + (tall ? 260 : 170); var s = pages[Math.random() * pages.length | 0]; if (s) s.to = 1; }
    for (var i = 0; i < pages.length; i++) {
      var p = pages[i]; if (mouse) { var near = 1 - Math.hypot(p.x - mouseX, p.y - mouseY) / 150; if (near > p.to) p.to = near; }
      if (!p.to && !p.lit) continue;
      p.lit += (p.to - p.lit) * (p.to > p.lit ? .12 : .03); p.to = p.to < .02 ? 0 : p.to * .95; fx.clearRect(p.x - cw / 2 - 2, p.y - ch / 2 - 2, cw + 4, ch + 4); if (!p.to && p.lit < .012) { p.lit = 0; continue; }
      var a = p.lit * (.35 + .65 * p.base); page(fx, p.x, p.y); fx.fillStyle = 'rgba(77,124,255,' + (a * .32).toFixed(3) + ')'; fx.fill(); fx.strokeStyle = 'rgba(111,152,255,' + (a * .6).toFixed(3) + ')'; fx.stroke();
    }
  }

  /* ---------- the sections ---------- */

  var bar = $('#bar'), pins = $$('.pin').map(function (e) { return { e: e, id: e.id, y: 0, h: 0, t: null }; }), at = {}; pins.forEach(function (p) { at[p.id] = p; });
  var me = $('#me'), photo = $('#photo'), n1 = $('#n1'), n2 = $('#n2'), role = $('#role'), glow = $('#glow'), s1 = $('.s1'), s2 = $('.s2'), phones = $$('.phone'), row = $('#phones'), net = $$('#net span'), layers = $$('.layer'), years = $('#years'), end = $('#end'), e1 = $('#e1'), e2 = $('#e2'), lower = 0, small = .8;

  function hero(t, now) {
    var wake = born ? clamp((now - born) / 1900, 0, 1) : 0, a = out(span(wake, 0, .62)), b = out(span(wake, .12, .8)), c = step(wake, .35, 1), go = step(t, .02, .72), over = step(t, .05, .9), gone = 1 - step(t, .3, .62), rise = seen ? out(clamp((now - seen) / 1500, 0, 1)) : 0;
    move(n1, -go * W * .34 - px * W * .007, (1 - a) * H * .09); show(n1, a * gone);
    move(n2, go * W * .34 + px * W * .011, (1 - b) * H * .09); show(n2, b * gone);
    move(me, over * (tall ? 0 : .235) * W + px * W * mix(.008, .003, over), (1 - rise) * H * 1.04 + over * lower, mix(1, tall ? small : .96, over)); show(me, rise ? 1 : 0);
    move(glow, over * (tall ? 0 : .235) * W, over * lower * .8, mix(1, tall ? .85 : .95, over)); show(glow, c);
    show(role, c * (1 - step(t, .03, .24))); show(field, c * (1 - .55 * over)); show(live, c * (1 - .55 * over));
    show(box, step(t, .55, .72)); var f = span(t, .66, 1.25) * (words.length + 3); words.forEach(function (w, i) { put(w, 'opacity', Math.round(mix(.16, 1, clamp((f - i) / 3, 0, 1)) * 50) / 50); });
    var s = now / 1000, k = 1 - .55 * over, x = touch ? Math.sin(s * .5) * .55 : px, y = touch ? Math.sin(s * .37 + 1) * .4 : py; // the photo leans a little towards the pointer
    put(photo, 'transform', 'perspective(1100px) rotateY(' + (x * 6 * k).toFixed(2) + 'deg) rotateX(' + (-y * 3 * k).toFixed(2) + 'deg)');
  }
  function omni(t) {
    var a = out(span(t, -.85, .12)), b = step(t, .2, .95);
    move(s1, 0, (1 - a) * H * .5 - b * H * .03); put(s1, 'filter', b > .01 ? 'brightness(' + mix(1, .45, b).toFixed(2) + ')' : 'none');
    move(s2, 0, (1 - b) * H * 1.05);
  }
  function ustad(t) {
    if (tall) { phones.forEach(function (e) { move(e, 0, 0); }); move(row, (1 - out(span(t, -.8, .1))) * W * .3 - step(t, .15, 1.15) * Math.max(0, row.scrollWidth - W), 0); }
    else { put(row, 'transform', 'none'); phones.forEach(function (e, i) { move(e, 0, (1 - out(span(t, -.8 + i * .22, .25 + i * .22))) * H * .8); }); }
    var n = t < .42 ? 0 : t < .85 ? 1 : 2; net.forEach(function (e, i) { flag(e, 'on', i === n); });
  }
  var play = { top: hero, work: omni, 'state-bank': function (t) { paintPlan(t); }, ustad: ustad };

  function below(y) { // what moves in the ordinary sections
    var mid = y + H * .62; layers.forEach(function (e) { flag(e, 'on', e._y < mid); });
    years.style.setProperty('--go', span(y + H * .72, years._y, years._y + (tall ? years._h : H * .5)).toFixed(3));
    flag(teams, 'on', teams._y < y + H * .85);
    var r = end._y - y; if (r < H && r > -end._h) { var q = 1 - out(1 - span(r, H * .02, H * .95)); move(e1, -q * W * .22, 0); move(e2, q * W * .22, 0); }
  }
  function top(e) { var y = 0; while (e) { y += e.offsetTop; e = e.offsetParent; } return y; }
  function measure() {
    W = root.clientWidth; tall = W < 860 && W / window.innerHeight < 1.3 || W / window.innerHeight < .95; H = calm ? window.innerHeight : $('.stage').offsetHeight;
    makePlan(); pins.forEach(function (p) { p.y = top(p.e); p.h = p.e.offsetHeight; }); layers.forEach(function (e) { e._y = top(e); }); [years, end, teams].forEach(function (e) { e._y = top(e); e._h = e.offsetHeight; });
    lower = tall ? Math.max(0, box.offsetTop + box.offsetHeight + 14 - (H - me.offsetHeight * small * .853)) : 0; if (field.width !== Math.floor(W * Math.min(window.devicePixelRatio || 1, 2)) || Math.abs(field.height / fd - H) > 1) makeField();
  }

  /* ---------- the frame loop ---------- */

  var px = 0, py = 0, mx = 0, my = 0, mouseX = 0, mouseY = 0, mouse = false, last = 0, touch = matchMedia('(hover: none)').matches;
  addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; mouse = true; mouseX = e.clientX; mouseY = e.clientY; mx = mouseX / W * 2 - 1; my = mouseY / H * 2 - 1; }, { passive: true });
  document.addEventListener('pointerleave', function () { mouse = false; mx = my = 0; });
  function frame(now) {
    requestAnimationFrame(frame); if (lenis) lenis.raf(now);
    var y = window.scrollY, dt = Math.min(100, now - last); last = now; px += (mx - px) * .06; py += (my - py) * .06;
    pins.forEach(function (p) {
      var to = (y - p.y) / H, away = to < -1.02 || y > p.y + p.h + 2, old = p.t;
      p.t = old === null || lenis && !touch || Math.abs(to - old) > 1.5 ? to : old + (to - old) * (1 - Math.exp(-dt / 130)); // under a finger the pictures glide after the page
      if (!away) { if (p.id === 'top' || p.t !== old) play[p.id](p.t, now); if (p.id === 'top' && p.t < 1.3) paintField(now); }
    });
    below(y); flag(bar, 'solid', y > H * .3); flag(bar, 'named', y > H * .5);
  }

  /* ---------- start, links, keyboard ---------- */

  function scrollFor(id) { var p = at[id]; return p ? p.y + (id === 'top' ? 0 : Math.max(0, p.h - H) * .62) : null; }
  function go(id, now) {
    var e = document.getElementById(id), y; if (!e) return false; y = calm ? top(e) : scrollFor(id); if (y === null) y = top(e) - (id === 'contact' ? 0 : 0);
    if (lenis && !now) lenis.scrollTo(y, { duration: clamp(1 + Math.abs(y - window.scrollY) / H * .1, 1.2, 2.4), easing: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; } }); else window.scrollTo(0, y); return true;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey) return;
    var id = a.getAttribute('href').slice(1); if (go(id)) { e.preventDefault(); history.replaceState(null, '', id === 'top' ? location.pathname + location.search : '#' + id); if (a.className === 'skip') { var h = $('#' + id + ' a'); if (h) h.focus({ preventScroll: true }); } }
  });
  function begin() {
    measure(); addEventListener('load', function () { setTimeout(measure, 60); }); if (window.ResizeObserver) new ResizeObserver(function () { measure(); }).observe(document.body);
    if (calm) { born = 1; layers.forEach(function (e) { e.classList.add('on'); }); teams.classList.add('on'); addEventListener('scroll', function () { flag(bar, 'solid', window.scrollY > H * .3); }, { passive: true }); return; }
    if (window.Lenis) lenis = new window.Lenis({ lerp: .075, wheelMultiplier: .9, smoothWheel: true });
    if (location.hash.length > 1) go(location.hash.slice(1), true);
    /* the name waits for its fonts, the photo comes up from below as soon as it is here */
    var fonts = Promise.all(['700 40px "Stack Sans Notch"', '500 40px "Stack Sans Notch"', '300 20px "Stack Sans Text"', '400 20px "Stack Sans Text"', '500 20px "Stack Sans Text"'].map(function (f) { return document.fonts.load(f); })).catch(function () {});
    var named = Promise.race([fonts, new Promise(function (r) { setTimeout(r, 4000); })]).then(function () { measure(); root.classList.add('ready'); born = performance.now(); if (window.scrollY > H * .5) born -= 5000; });
    Promise.all([named, photo.decode ? photo.decode().catch(function () {}) : 0]).then(function () { seen = performance.now(); if (window.scrollY > H * .5) seen -= 5000; });
    requestAnimationFrame(frame);
  }
  var wide = 0; addEventListener('resize', function () { // keeps the place when the window is turned
    if (root.clientWidth === wide || calm) return; wide = root.clientWidth; var y = window.scrollY, p = pins.filter(function (p) { return y >= p.y && y < p.y + p.h; })[0], f = p && (y - p.y) / p.h; measure(); if (p) window.scrollTo(0, p.y + f * p.h);
  }); wide = root.clientWidth;

  /* ---------- the small search over the CV ---------- */

  var sheet = $('#page'), lines = window.CV.lines.map(function (l, i) { var d = document.createElement('i'); d.style.width = 46 + (l.t.length * 7) % 54 + '%'; if (i && window.CV.lines[i - 1].f !== l.f) d.className = 'gap'; sheet.appendChild(d); return d; });
  function answer(q, quiet) {
    var r = window.CV.find(q), box = $('#ask-found'), list = document.createElement('ol'), note = '', names = r.unknown.filter(function (w, i, a) { return a.indexOf(w) === i; }).slice(0, 2).join(' or ');
    box.textContent = '';
    if (!r.lines.length) note = (names ? 'My CV does not mention ' + names + '. ' : 'I could not match that to a line in my CV. ') + 'Try other words, or ';
    else if (names) note = 'My CV does not mention ' + names + '. These lines come closest.';
    if (note) {
      var p = document.createElement('p'); p.textContent = note; p.style.marginBottom = '1.2em';
      if (!r.lines.length) { var a = document.createElement('a'); a.href = '#contact'; a.textContent = 'ask me directly'; p.appendChild(a); p.appendChild(document.createTextNode('.')); }
      box.appendChild(p);
    }
    var texts = r.lines.map(function (l) {
      var li = document.createElement('li'), b = document.createElement('blockquote'), c = document.createElement('cite');
      l.parts.forEach(function (t) { if (t.hit) { var e = document.createElement('mark'); e.textContent = t.text; b.appendChild(e); } else b.appendChild(document.createTextNode(t.text)); });
      c.textContent = l.from; li.appendChild(b); li.appendChild(c); list.appendChild(li); return b.textContent;
    });
    if (r.lines.length) box.appendChild(list);
    lines.forEach(function (d, i) { d.classList.toggle('on', texts.indexOf(window.CV.lines[i].t) >= 0); });
    if (!quiet) measure();
  }
  $('#ask-form').addEventListener('submit', function (e) { e.preventDefault(); var q = $('#ask-q').value.trim(); if (q) answer(q); });
  $$('#ask-tries button').forEach(function (b) { b.addEventListener('click', function () { $('#ask-q').value = b.textContent; answer(b.textContent); }); });

  $('#copy').addEventListener('click', function () {
    var b = this, mail = b.getAttribute('data-mail'); function say(t) { b.textContent = t; setTimeout(function () { b.textContent = 'Copy my email address'; }, 2200); }
    function pick() { var r = document.createRange(), s = getSelection(), e = $('footer p'); r.selectNodeContents(e); s.removeAllRanges(); s.addRange(r); say('Address selected'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(mail).then(function () { say('Copied'); }, pick); else pick();
  });

  answer('Have you built a voice agent?', true);
  window.Story = { go: function (id, t) { window.scrollTo(0, at[id].y + t * H); }, at: function (id) { return at[id].t; } };
  begin();
})();
