(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var sims = {};
  var WIDGETS = window.SE_WIDGETS || {};
  /* ---------------- pages ---------------- */
  var pages = $$('article.page'), sims = {}, current = null;
  var groups = [];
  function buildNav() {
    var n = 0;
    pages.forEach(function (p) {
      n++; p.dataset.num = n;
      var g = groups.filter(function (x) { return x.name === p.dataset.group; })[0];
      if (!g) { g = { name: p.dataset.group, tag: '', pages: [] }; groups.push(g); }
      g.pages.push(p);
    });
    $('#groups').innerHTML = groups.map(function (g, i) { return '<a href="#' + g.pages[0].id + '" data-g="' + i + '">' + g.name + (g.tag ? '<span class="ct' + (g.tag === 'CT1' ? ' t1' : '') + '">' + g.tag + '</span>' : '') + '</a>'; }).join('');
    pages.forEach(function (p, i) {
      var prev = pages[i - 1], next = pages[i + 1], pg = document.createElement('nav'); pg.className = 'pager'; pg.setAttribute('aria-label', 'Page');
      pg.innerHTML = (prev ? '<a href="#' + prev.id + '"><span>&#8592; PREVIOUS</span><b>' + prev.dataset.title + '</b></a>' : '') + (next ? '<a class="nx" href="#' + next.id + '"><span>NEXT &#8594;</span><b>' + next.dataset.title + '</b></a>' : '');
      if (p.dataset.skip !== '1') {
        var db = document.createElement('button'); db.type = 'button'; db.className = 'btn donebtn'; db.dataset.done = p.id; p.appendChild(db);
      }
      p.appendChild(pg);
    });
  }
  function buildSub(p) {
    var g = groups.filter(function (x) { return x.name === p.dataset.group; })[0];
    $$('#groups a').forEach(function (a) {
      var on = groups[+a.dataset.g] === g; a.setAttribute('aria-current', String(on));
      if (on) { var t = $('#groups'); t.scrollTo({ left: a.offsetLeft - t.clientWidth / 2 + a.clientWidth / 2 }); }
    });
    var hero = $('header.hero', p);
    if (hero && !$('.chips', hero) && g.pages.length > 1) {
      var ch = document.createElement('nav'); ch.className = 'chips'; ch.setAttribute('aria-label', 'Pages in ' + g.name);
      ch.innerHTML = g.pages.map(function (q) { return '<a href="#' + q.id + '" data-p="' + q.id + '"' + (q === p ? ' aria-current="page"' : '') + '><span class="n">' + String(q.dataset.num).padStart(2, '0') + '</span>' + q.dataset.title + (q.dataset.skip === '1' ? '' : '<span class="ok" aria-hidden="true"></span>') + '</a>'; }).join('');
      hero.appendChild(ch);
    }
    refreshDone();
  }
  function doneSet() { try { return JSON.parse(store('cse3421-done') || '{}'); } catch (e) { return {}; } }
  function refreshDone() {
    var d = doneSet(), cnt = 0, tot = 0;
    $$('.chips a[data-p]').forEach(function (a) { var on = !!d[a.dataset.p]; a.classList.toggle('done', on); });
    pages.forEach(function (p) { if (p.dataset.skip !== '1') { tot++; if (d[p.id]) cnt++; } });
    $$('button[data-done]').forEach(function (b) { var on = !!d[b.dataset.done]; b.classList.toggle('on', on); b.innerHTML = on ? '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>Understood' : 'Mark this page as understood'; });
    $('#progT').textContent = cnt + '/' + tot; refreshRoute(); $('#progB').style.width = (tot ? cnt / tot * 100 : 0) + '%';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-done]'); if (b) { var d = doneSet(); d[b.dataset.done] = !d[b.dataset.done]; store('cse3421-done', JSON.stringify(d)); refreshDone(); }
  });
  /* ---------- page heroes: numbered kicker, meta line, actions, and a plate ---------- */
  var META = {
    start: '37 pages &middot; about 8 hours with practice', midterm: '10 min',
    waterfall: '15 min', agile: '15 min', xp: '25 min', scrum: '25 min', kanban: '20 min', spiral: '15 min', choose: '20 min',
    requirements: '25 min', docs: '15 min',
    'git-concepts': '15 min', 'git-commands': '20 min', 'git-branch': '20 min', 'git-undo': '15 min', 'git-remote': '15 min', 'git-exam': '25 min', 'git-lab': 'any time',
    'api-basics': '15 min', 'api-styles': '20 min', 'api-lab': 'any time',
    'sec-basics': '25 min', 'sec-creds': '20 min', 'sec-attacks': '25 min', 'sec-tokens': '25 min', 'sec-lab': 'any time',
    'refactor-why': '10 min', 'refactor-catalog': '30 min', 'refactor-lab': 'any time',
    'q-topic': 'any time', 'q-trimester': 'any time', 'q-last5': '2 h', trainer: 'any time', quiz: '20 min', mock: '90 min', compare: '30 min', cheat: '10 min'
  };
  var ROUTE = [
    { k: 'M', t: 'Models', to: 'waterfall', pages: ['waterfall', 'agile', 'xp', 'scrum', 'kanban', 'spiral', 'choose'] },
    { k: 'R', t: 'Requirements', to: 'requirements', pages: ['requirements', 'docs'] },
    { k: 'G', t: 'Git', to: 'git-concepts', pages: ['git-concepts', 'git-commands', 'git-branch', 'git-undo', 'git-remote', 'git-exam', 'git-lab'] },
    { k: 'A', t: 'API', to: 'api-basics', pages: ['api-basics', 'api-styles', 'api-lab'] },
    { k: 'S', t: 'Security', to: 'sec-basics', pages: ['sec-basics', 'sec-creds', 'sec-attacks', 'sec-tokens', 'sec-lab'] },
    { k: 'Rf', t: 'Refactoring', to: 'refactor-why', pages: ['refactor-why', 'refactor-catalog', 'refactor-lab'] },
    { k: 'Q', t: 'Questions', to: 'q-topic', pages: ['q-topic', 'q-trimester', 'q-last5'] },
    { k: '30', t: 'Practice', to: 'trainer', pages: ['trainer', 'quiz', 'mock', 'compare', 'cheat'] }
  ];
  function routeSVG() {
    var d = doneSet(), W = 92 + (ROUTE.length - 1) * 72, H = 250, xs = [], o = '<svg class="ill route" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The midterm as a route">';
    ROUTE.forEach(function (r, i) { xs.push([46 + i * 72, i % 2 ? 150 : 70]); });
    o += '<g class="d">';
    for (var i = 0; i < ROUTE.length - 1; i++) o += '<path style="--i:' + i + '" d="M' + xs[i][0] + ' ' + xs[i][1] + ' L' + xs[i + 1][0] + ' ' + xs[i + 1][1] + '"/>';
    o += '</g>';
    ROUTE.forEach(function (r, i) {
      var n = r.pages.filter(function (p) { return d[p]; }).length, st = n === r.pages.length ? 'done' : n ? 'open' : '', x = xs[i][0], y = xs[i][1];
      if (i === ROUTE.length - 1) st += ' goal';
      o += '<a href="#' + r.to + '" class="rnode ' + st + '"><circle cx="' + x + '" cy="' + y + '" r="22"/>' + (i === ROUTE.length - 1 ? '<circle class="ring" cx="' + x + '" cy="' + y + '" r="27"/>' : '') +
        '<text class="k" x="' + x + '" y="' + (y + 1) + '">' + r.k + '</text><text class="s" x="' + x + '" y="' + (y + (i % 2 ? 42 : -32)) + '">' + r.t + '</text>' +
        '<text class="c" x="' + x + '" y="' + (y + (i % 2 ? 56 : -46)) + '">' + n + '/' + r.pages.length + '</text></a>';
    });
    o += '<path id="routepath" class="rpath" d="M' + xs.map(function (x) { return x[0] + ' ' + x[1]; }).join(' L') + '"/><circle class="trav" r="6"><animateMotion dur="11s" repeatCount="indefinite" rotate="auto"><mpath href="#routepath"/></animateMotion></circle>';
    return o + '</svg>';
  }
  function box(x, y, w, h, i, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" style="--i:' + i + '"/>'; }
  var PLATES = {
    'git-concepts': ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="Working directory, staging area, repository"><g class="d">' + box(20, 70, 130, 80, 0) + box(195, 70, 130, 80, 1) + box(370, 70, 130, 80, 2, 'o') +
      '<path d="M150 110 H195 M325 110 H370" style="--i:3"/><path class="t" d="M180 100 L195 110 L180 120 M355 100 L370 110 L355 120" style="--i:4"/></g><g class="f"><text class="s" x="85" y="115" text-anchor="middle">working</text><text class="s" x="260" y="115" text-anchor="middle">staging</text><text class="s ox" x="435" y="115" text-anchor="middle">repository</text><text class="s" x="172" y="98" text-anchor="middle">add</text><text class="s" x="347" y="98" text-anchor="middle">commit</text></g></svg>', 'Three places, two commands. Almost every Git question comes back to this picture.'],
    scrum: ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="The Scrum cycle"><g class="d"><circle cx="260" cy="110" r="70" style="--i:0"/><path class="o" d="M260 40 A70 70 0 0 1 330 110" style="--i:1"/>' + box(40, 80, 110, 60, 2) + box(370, 80, 110, 60, 3) +
      '<path d="M150 110 H190 M330 110 H370" style="--i:4"/></g><g class="f"><text class="s" x="95" y="115" text-anchor="middle">backlog</text><text class="s ox" x="260" y="115" text-anchor="middle">sprint</text><text class="s" x="425" y="115" text-anchor="middle">increment</text></g></svg>', 'A product backlog goes in, a sprint runs in a time box, a working increment comes out.'],
    spiral: ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="The spiral model"><g class="d"><path d="M260 110 m0 -14 a14 14 0 0 1 14 14 a28 28 0 0 1 -28 28 a42 42 0 0 1 -42 -42 a56 56 0 0 1 56 -56 a70 70 0 0 1 70 70" style="--i:0"/><path class="t" d="M260 20 V200 M170 110 H350" style="--i:1"/></g><g class="f"><text class="s" x="215" y="40" text-anchor="middle">planning</text><text class="s ox" x="330" y="40" text-anchor="middle">risk analysis</text><text class="s" x="330" y="190" text-anchor="middle">development</text><text class="s" x="205" y="190" text-anchor="middle">review</text></g></svg>', 'Four steps in every loop, and the risk step is the one that decides.'],
    kanban: ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="A Kanban board"><g class="d">' + box(30, 30, 100, 160, 0) + box(150, 30, 100, 160, 1) + box(270, 30, 100, 160, 2) + box(390, 30, 100, 160, 3, 'o') +
      '<path class="t" d="M45 60 H115 M45 90 H115 M165 60 H235 M285 60 H355 M285 90 H355 M405 60 H475" style="--i:4"/></g><g class="f"><text class="s" x="80" y="48" text-anchor="middle">to do</text><text class="s" x="200" y="48" text-anchor="middle">in progress</text><text class="s" x="320" y="48" text-anchor="middle">validation</text><text class="s ox" x="440" y="48" text-anchor="middle">done</text></g></svg>', 'Columns, cards and a limit on work in progress: stop starting, start finishing.'],
    'sec-basics': ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="The CIA triad"><g class="d"><path d="M260 28 L420 190 H100 Z" style="--i:0"/><circle cx="260" cy="28" r="8" style="--i:1"/><circle cx="420" cy="190" r="8" class="o" style="--i:2"/><circle cx="100" cy="190" r="8" style="--i:3"/></g><g class="f"><text class="s" x="260" y="18" text-anchor="middle">confidentiality</text><text class="s ox" x="445" y="212" text-anchor="middle">availability</text><text class="s" x="75" y="212" text-anchor="middle">integrity</text></g></svg>', 'Who can read it, who can change it, and whether it works when needed.'],
    'api-basics': ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="Client, API and service"><g class="d">' + box(20, 70, 120, 80, 0) + box(200, 40, 120, 140, 1, 'o') + box(380, 70, 120, 80, 2) + '<path d="M140 100 H200 M320 100 H380 M380 130 H320 M200 130 H140" style="--i:3"/></g><g class="f"><text class="s" x="80" y="115" text-anchor="middle">client</text><text class="s ox" x="260" y="115" text-anchor="middle">API contract</text><text class="s" x="440" y="115" text-anchor="middle">service</text></g></svg>', 'The client sees only the contract. The service can change behind it.'],
    'refactor-why': ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="Before and after refactoring"><g class="d">' + box(30, 40, 180, 140, 0) + box(310, 40, 80, 60, 1, 'o') + box(310, 120, 80, 60, 2, 'o') + box(410, 40, 80, 140, 3, 'o') + '<path d="M210 110 H300" style="--i:4"/></g><g class="f"><text class="s" x="120" y="115" text-anchor="middle">one tangled class</text><text class="s" x="255" y="102" text-anchor="middle">same behaviour</text></g></svg>', 'The outside behaviour stays the same. Only the inside gets easier to understand and change.']
  };
  function autoPlate() { return null; }

  var plateNo = 0;
  function buildHero(p) {
    var h = $('header.hero', p); if (!h || h.__done) return; h.__done = 1;
    var left = document.createElement('div'); left.className = 'hl';
    while (h.firstChild) left.appendChild(h.firstChild);
    h.appendChild(left);
    var eb = $('.eyebrow', left);
    if (eb) eb.outerHTML = '<p class="kick"><span class="num">' + String(p.dataset.num).padStart(2, '0') + '</span><span>' + eb.innerHTML + '</span></p>';
    if (META[p.id]) { var m = document.createElement('p'); m.className = 'meta'; m.innerHTML = META[p.id]; var ld = $('.lede', left); (ld || left.lastChild).insertAdjacentElement('afterend', m); }
    var acts = document.createElement('div'); acts.className = 'acts';
    if ($('.sim', p)) acts.innerHTML += '<button type="button" class="hbtn cream" data-jump="sim">Step through it</button>';
    if (p.dataset.skip !== '1') acts.innerHTML += '<button type="button" class="hbtn line" data-done="' + p.id + '"></button>';
    if (acts.innerHTML) (($('.meta', left) || $('.lede', left)) || left.lastChild).insertAdjacentElement('afterend', acts);
    addField(h);
    var pl = p.id === 'start' ? [routeSVG(), 'The midterm as a route, from process models to the exam. Each stop fills in as you mark pages understood: amber when started, green when done.'] : PLATES[p.id] || autoPlate(p);
    if (pl) {
            h.classList.add('has-plate');
      var f = document.createElement('figure'); f.className = 'plate';
      f.innerHTML = '<div class="pin">' + pl[0] + '</div><figcaption><b>Plate ' + String(p.dataset.num).padStart(2, '0') + '.</b> ' + pl[1] + '</figcaption>';
      h.appendChild(f);
      var ill = $('.ill', f); if (ill) { $$('.d *', ill).forEach(function (e) { e.setAttribute('pathLength', '1'); }); ill.classList.remove('inking'); void ill.getBoundingClientRect(); ill.classList.add('inking'); }
    }
  }
  function refreshRoute() { var s = $('#start .plate .pin'); if (s) s.innerHTML = routeSVG(); }
  document.addEventListener('click', function (e) {
    var j = e.target.closest('[data-jump]'); if (!j) return;
    var pg = j.closest('.page'), t = $('.sim', pg); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ---------- motion: a live search behind every title band ---------- */
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function SearchField(hero) {
    var cv = document.createElement('canvas'); cv.className = 'field'; cv.setAttribute('aria-hidden', 'true');
    hero.insertBefore(cv, hero.firstChild);
    this.cv = cv; this.hero = hero; this.ctx = cv.getContext('2d'); this.t0 = 0; this.reset();
  }
  SearchField.prototype.reset = function () {
    var r = this.hero.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(320, r.width); this.h = Math.max(200, r.height);
    this.cv.width = this.w * dpr; this.cv.height = this.h * dpr; this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var cols = Math.ceil(this.w / 120), rows = Math.ceil(this.h / 110), N = [], E = [];
    for (var i = 0; i < cols; i++) for (var j = 0; j < rows; j++) N.push({ x: (i + .5) * this.w / cols + (Math.random() - .5) * 60, y: (j + .5) * this.h / rows + (Math.random() - .5) * 50, d: Infinity });
    N.forEach(function (a, ia) {
      var near = N.map(function (b, ib) { return [ib, Math.hypot(a.x - b.x, a.y - b.y)]; }).filter(function (x) { return x[0] !== ia; }).sort(function (x, y) { return x[1] - y[1]; }).slice(0, 3);
      near.forEach(function (n) { if (n[1] < 190 && !E.some(function (e) { return (e[0] === ia && e[1] === n[0]) || (e[1] === ia && e[0] === n[0]); })) E.push([ia, n[0]]); });
    });
    var adj = N.map(function () { return []; }); E.forEach(function (e) { adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); });
    var s = Math.floor(Math.random() * N.length); N[s].d = 0; var q = [s];
    while (q.length) { var u = q.shift(); adj[u].forEach(function (v) { if (N[v].d === Infinity) { N[v].d = N[u].d + 1; q.push(v); } }); }
    this.N = N; this.E = E; this.max = Math.max.apply(null, N.map(function (n) { return n.d === Infinity ? 0 : n.d; })); this.t0 = performance.now();
  };
  SearchField.prototype.draw = function (now) {
    var c = this.ctx, N = this.N, step = 520, t = RM ? this.max + .9 : (now - this.t0) / step, wave = t, fade = this.max + 4;
    if (!RM && t > fade + 3) { this.reset(); return; }
    c.clearRect(0, 0, this.w, this.h);
    this.E.forEach(function (e) {
      var a = N[e[0]], b = N[e[1]], lit = Math.min(a.d, b.d) < wave - .4 && Math.max(a.d, b.d) <= wave;
      c.strokeStyle = lit ? 'rgba(142,173,255,' + (t > fade ? .28 * Math.max(0, 1 - (t - fade) / 3) : .28) + ')' : 'rgba(238,242,243,.07)';
      c.lineWidth = lit ? 1.4 : 1; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
    });
    N.forEach(function (n) {
      var k = wave - n.d, r = 3.2, col = 'rgba(238,242,243,.14)';
      if (n.d === 0) r = 5;
      if (k >= 0 && k < 1) { col = 'rgba(142,173,255,' + (.85 - k * .4) + ')'; r = 4 + (1 - k) * 4; c.beginPath(); c.arc(n.x, n.y, 10 + k * 18, 0, 7); c.strokeStyle = 'rgba(142,173,255,' + (.35 * (1 - k)) + ')'; c.lineWidth = 1.2; c.stroke(); }
      else if (k >= 1) col = 'rgba(102,189,177,' + (t > fade ? .45 * Math.max(0, 1 - (t - fade) / 3) : .45) + ')';
      c.fillStyle = col; c.beginPath(); c.arc(n.x, n.y, r, 0, 7); c.fill();
    });
  };
  var fields = [], rafOn = false;
  function tick(now) {
    var any = false;
    fields.forEach(function (f) { if (!f.hero.closest('.page').hidden && f.hero.getBoundingClientRect().bottom > 0) { f.draw(now); any = true; } });
    if (any && !RM && !document.hidden && !CALM()) requestAnimationFrame(tick); else rafOn = false;
  }
  function CALM() { return document.documentElement.classList.contains('calm'); }
  function wakeFields() { if (!rafOn) { rafOn = true; requestAnimationFrame(tick); } }
  function addField(hero) { var f = new SearchField(hero); fields.push(f); wakeFields(); }
  window.addEventListener('scroll', wakeFields, { passive: true });
  document.addEventListener('visibilitychange', wakeFields);
  window.addEventListener('resize', function () { fields.forEach(function (f) { if (!f.hero.closest('.page').hidden) f.reset(); }); });
  function enterPage(p) {
    p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter');
    var f = fields.filter(function (x) { return x.hero.closest('.page') === p; })[0];
    if (f) { f.reset(); } wakeFields();
  }

  document.addEventListener('pointermove', function (e) {
    if (RM || e.pointerType !== 'mouse') return;
    var pl = e.target.closest && e.target.closest('header.hero'); var f = pl && $('.plate', pl); if (!f) return;
    var r = pl.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    f.style.transform = 'perspective(900px) rotateY(' + (x * 7).toFixed(2) + 'deg) rotateX(' + (-y * 6).toFixed(2) + 'deg) translateY(-4px)';
  });
  document.addEventListener('pointerout', function (e) { if (e.target.closest && e.target.matches('header.hero') && !e.relatedTarget?.closest?.('header.hero')) { var f = $('.plate', e.target); if (f) f.style.transform = ''; } });
  function show() {
    var id = location.hash.replace('#', '') || 'start', p = document.getElementById(id);
    if (!p || !p.classList.contains('page')) { id = 'start'; p = document.getElementById(id); }
    pages.forEach(function (x) { x.hidden = x !== p; });
    buildSub(p); buildHero(p); refreshDone(); enterPage(p);
    lastY = 0; setHidden(false); setTimeout(adaptNav, 80);
    $$('[data-widget]', p).forEach(function (el) { if (!el.__w && WIDGETS[el.dataset.widget]) { el.__w = 1; WIDGETS[el.dataset.widget](el); } });
    if (current !== id) { window.scrollTo(0, 0); requestAnimationFrame(function () { window.scrollTo(0, 0); }); setTimeout(function () { window.scrollTo(0, 0); }, 60); current = id; }
  }

  /* ---------------- theme ---------------- */
  function calmInit() {
    var btn = $('#calmBtn'); if (!btn) return;
    var ON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="7" r="1.6"/><circle cx="12" cy="5" r="1.6"/><circle cx="19" cy="9" r="1.6"/><circle cx="8" cy="17" r="1.6"/><circle cx="17" cy="18" r="1.6"/><path d="M6.4 6.6l4.2-1.2M13.5 5.6l4.1 2.6M5.8 8.4l1.6 7.1M9.6 17.2l5.8.7M18.6 10.5l-1.2 6"/></svg>';
    var OFF = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="7" r="1.6"/><circle cx="12" cy="5" r="1.6"/><circle cx="19" cy="9" r="1.6"/><circle cx="8" cy="17" r="1.6"/><circle cx="17" cy="18" r="1.6"/><path d="M3.5 3.5l17 17"/></svg>';
    function paint() {
      var c = CALM(); btn.innerHTML = c ? OFF : ON; btn.setAttribute('aria-pressed', c ? 'true' : 'false');
      btn.setAttribute('aria-label', c ? 'Turn background animation on' : 'Turn background animation off');
      btn.title = c ? 'Background: off' : 'Background: on';
    }
    if (store('cse3421-calm') === '1') document.documentElement.classList.add('calm');
    btn.addEventListener('click', function () {
      var c = !CALM(); document.documentElement.classList.toggle('calm', c); store('cse3421-calm', c ? '1' : '0'); paint();
      if (!c) wakeFields();
    });
    paint();
  }
  function themeInit() {
    var t = store('cse3421-theme'); if (t === 'light' || t === 'dark' || t === 'black') document.documentElement.setAttribute('data-theme', t);
    var btn = $('#themeBtn'), mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
    var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>';
    var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
    function cur() { return document.documentElement.getAttribute('data-theme') || (mq && mq.matches ? 'dark' : 'light'); }
    var BLACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>';
    var NEXT = { light: 'dark', dark: 'black', black: 'light' }, NAME = { light: 'paper', dark: 'dark', black: 'charcoal' };
    function paint() {
      var nx = NEXT[cur()] || 'dark';
      btn.innerHTML = nx === 'light' ? SUN : nx === 'black' ? BLACK : MOON;
      btn.setAttribute('aria-label', 'Switch to ' + NAME[nx] + ' theme');
      btn.title = 'Theme: ' + NAME[cur()] + ' (next: ' + NAME[nx] + ')';
    }
    btn.addEventListener('click', function () {
      var nx = NEXT[cur()] || 'dark'; document.documentElement.setAttribute('data-theme', nx); store('cse3421-theme', nx); paint();
    });
    if (mq && mq.addEventListener) mq.addEventListener('change', paint);
    paint();
  }
  /* ---------- floating nav: adapts to what is behind it, hides on scroll down ---------- */
  var topBar = $('.top'), handle = $('.nav-handle'), lastY = 0, ticking = false;
  function setHidden(h) { topBar.classList.toggle('hide', h); document.body.classList.toggle('nav-off', h); }
  function adaptNav() {
    var r = topBar.getBoundingClientRect(); if (r.bottom < 0) return;
    var y = r.top + r.height / 2, d = 0, l = 0;
    for (var i = 0; i < 7; i++) {
      var x = r.left + r.width * (i + .5) / 7;
      var el = (document.elementsFromPoint ? document.elementsFromPoint(x, y) : []).filter(function (e) { return !topBar.contains(e) && e !== handle && e !== document.documentElement && e !== document.body; })[0];
      if (!el) continue;
      if (el.closest('header.hero, .code')) d++; else l++;
    }
    topBar.classList.toggle('light', d === 0 && l > 0);
    topBar.classList.toggle('scrolled', window.scrollY > 10);
  }
  function onScroll() {
    var y = window.scrollY;
    if (y < 90) setHidden(false);
    else if (Math.abs(y - lastY) > 6) { if (y > lastY) { if (!topBar.matches(':hover') && !topBar.querySelector(':focus-visible')) setHidden(true); } else setHidden(false); }
    if (Math.abs(y - lastY) > 6 || y < 90) lastY = y;
    adaptNav();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', adaptNav);
  handle.addEventListener('click', function () { setHidden(false); lastY = window.scrollY; });
  topBar.addEventListener('focusin', function () { setHidden(false); });
  buildNav(); themeInit(); calmInit();
  window.addEventListener('hashchange', show); show();
})();
