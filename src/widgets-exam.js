/* Exam widgets: the question bank, the multiple-choice quiz, and the timed mock midterm. */
function seShuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function seTheoryBlock(t) {
  return '<div class="paperq"><div class="qtext"><span class="k"><span>' + seEsc(t.src) + '</span><span>' + t.m + ' marks</span></span><p>' + seEsc(t.q) + '</p></div><details class="exam"><summary>Model answer</summary><div class="in write-in">' + t.a + '</div></details></div>';
}

SE_WIDGETS.bank = function (el) {
  var topic = '';
  function draw() {
    var list = THEORY.filter(function (t) { return !topic || t.t === topic; });
    el.innerHTML = '<div class="bk-chips">' + [['', 'All (' + THEORY.length + ')']].concat(Object.keys(TH_TOPICS).map(function (k) { return [k, TH_TOPICS[k] + ' (' + THEORY.filter(function (t) { return t.t === k; }).length + ')']; })).map(function (c) { return '<button type="button" class="sc-o' + (c[0] === topic ? ' on' : '') + '" data-b="' + c[0] + '" aria-pressed="' + (c[0] === topic) + '">' + seEsc(c[1]) + '</button>'; }).join('') + '</div><div class="bk-list">' + list.map(seTheoryBlock).join('') + '</div>';
  }
  el.addEventListener('click', function (e) { var b = e.target.closest('button[data-b]'); if (!b) return; topic = b.dataset.b; draw(); });
  draw();
};

SE_WIDGETS.quiz = function (el) {
  var topic = '', qs = [], i = 0, score = 0, picked = null;
  function start() { qs = seShuffle(QUIZ.filter(function (q) { return !topic || q.t === topic; })); i = 0; score = 0; picked = null; draw(); }
  function head() { return '<div class="wd-bar"><label class="f">TOPIC <select data-q="topic" aria-label="Quiz topic"><option value="">All topics</option>' + Object.keys(QZ_TOPICS).map(function (k) { return '<option value="' + k + '"' + (k === topic ? ' selected' : '') + '>' + QZ_TOPICS[k] + '</option>'; }).join('') + '</select></label><button class="btn" type="button" data-q="restart">Restart</button></div>'; }
  function draw() {
    if (i >= qs.length) { el.innerHTML = '<div class="card wd qz">' + head() + '<div class="sc-body"><h3 class="qz-end">' + score + ' of ' + qs.length + '</h3><p>' + (score === qs.length ? 'A clean sheet.' : 'Restart to see the questions again in a new order, or pick a weaker topic.') + '</p><div class="gl-row"><button class="btn pri" type="button" data-q="restart">Go again</button></div></div></div>'; return; }
    var q = qs[i];
    el.innerHTML = '<div class="card wd qz">' + head() + '<div class="sc-body"><div class="sc-meta"><span class="sc-src">' + QZ_TOPICS[q.t] + '</span><span class="sc-grp">Question ' + (i + 1) + ' of ' + qs.length + '</span><span class="sc-score">' + score + ' correct</span></div><p class="sc-ask">' + seEsc(q.q) + '</p><div class="qz-opts">' +
      q.o.map(function (o, k) { var cls = 'sc-o'; if (picked !== null) { if (k === q.a) cls += ' good'; else if (k === picked) cls += ' bad'; } return '<button type="button" class="' + cls + '" data-o="' + k + '"' + (picked !== null ? ' disabled' : '') + '>' + seEsc(o) + '</button>'; }).join('') + '</div>' +
      (picked !== null ? '<div class="sc-why"><b>' + (picked === q.a ? 'Correct.' : 'Not quite.') + '</b> ' + seEsc(q.e) + '</div><div class="gl-row"><button class="btn pri" type="button" data-q="next">' + (i === qs.length - 1 ? 'See the score' : 'Next question') + '</button></div>' : '') + '</div></div>';
  }
  el.addEventListener('change', function (e) { if (e.target.dataset.q === 'topic') { topic = e.target.value; start(); } });
  el.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.o !== undefined && picked === null) { picked = +b.dataset.o; if (picked === qs[i].a) score++; draw(); }
    else if (b.dataset.q === 'next') { i++; picked = null; draw(); }
    else if (b.dataset.q === 'restart') start();
  });
  start();
};

SE_WIDGETS.mock = function (el) {
  var secs = 90 * 60, timer = null, running = false, paper = null;
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function scen(set) { var d = SCENARIOS[set], it = pick(d.items); return { it: it, d: d }; }
  function scenText(s) { return '<p>' + seEsc(s.it.text) + '</p><p><b>' + seEsc(s.d.ask) + '</b></p>'; }
  function scenAns(s) { return '<p><b>Answer: ' + seEsc(s.it.ans.join(', ')) + '</b>' + ((s.it.alt || []).length ? ' (also accepted: ' + seEsc(s.it.alt.join(', ')) + ')' : '') + '</p><ul>' + s.it.why.map(function (w) { return '<li>' + seEsc(w) + '</li>'; }).join('') + '</ul>'; }
  function theory(topics) { return pick(THEORY.filter(function (t) { return topics.indexOf(t.t) >= 0 && t.m <= 4 && !t.out; })); }
  function build() {
    var g = pick(GIT_TASKS), t2 = theory(['req']), t3 = theory(['req']), t4 = theory(['scrum', 'models']), t5 = theory(['refactor']);
    var s1 = scen('attacks'), s2 = scen('principles'), m = scen('models'), x = scen(Math.random() < .6 ? 'xp' : 'scrum'), r = pick(REFACTOR.filter(function (x) { return !x.out && !x.easy; }));
    while (t3 === t2) t3 = theory(['req']);
    paper = [
      { n: 1, parts: [{ marks: 6, label: g.paper, body: '<ol>' + g.steps.map(function (s) { return '<li>' + seEsc(s) + '</li>'; }).join('') + '</ol><p class="sp-note">Write the commands on paper, then practise or check them in the Git terminal.</p>', ans: '<ol>' + g.model.map(function (c) { return '<li><code>' + seEsc(c) + '</code></li>'; }).join('') + '</ol>' }] },
      { n: 2, parts: [{ marks: 2, label: t2.src, body: '<p>' + seEsc(t2.q) + '</p>', ans: t2.a }, { marks: 2, label: s1.it.src, body: scenText({ it: s1.it, d: { ask: 'Name the attack and explain why.' } }), ans: scenAns(s1) }, { marks: 2, label: s2.it.src, body: scenText({ it: s2.it, d: { ask: 'Which security principle is violated? Explain.' } }), ans: scenAns(s2) }] },
      { n: 3, parts: [{ marks: 2, label: t3.src, body: '<p>' + seEsc(t3.q) + '</p>', ans: t3.a }, { marks: 4, label: m.it.src, body: scenText({ it: m.it, d: { ask: 'Which software development model is the best fit? Explain with proper reasoning and describe how it works.' } }), ans: scenAns(m) }] },
      { n: 4, parts: [{ marks: 2, label: t4.src, body: '<p>' + seEsc(t4.q) + '</p>', ans: t4.a }, { marks: 4, label: x.it.src, body: scenText({ it: x.it, d: { ask: x.d.ask + ' Explain with proper reasoning.' } }), ans: scenAns(x) }] },
      { n: 5, parts: [{ marks: 2, label: t5.src, body: '<p>' + seEsc(t5.q) + '</p>', ans: t5.a }, { marks: 4, label: r.src, body: '<p>Refactor the following code.</p><pre class="rf-code" tabindex="0">' + seEsc(r.code) + '</pre>', ans: '<p><b>Needs:</b> ' + seEsc(r.needs.map(function (n) { return n[0]; }).join(', ')) + '</p><pre class="rf-code rf-model" tabindex="0">' + seEsc(r.model) + '</pre><p>' + seEsc(r.note) + '</p>' }] }
    ];
  }
  function fmt(s) { var m = Math.floor(s / 60), x = s % 60; return (m < 10 ? '0' : '') + m + ':' + (x < 10 ? '0' : '') + x; }
  function total() { var t = 0; Array.prototype.forEach.call(el.querySelectorAll('[data-mk]'), function (i) { t += Math.min(+i.max, Math.max(0, +i.value || 0)); }); return t; }
  function draw() {
    el.innerHTML = '<div class="card wd mk"><div class="wd-bar"><span class="mk-time" data-m="time" role="timer" aria-label="Time left">' + fmt(secs) + '</span><button class="btn pri" type="button" data-m="toggle">' + (running ? 'Pause' : (secs === 90 * 60 ? 'Start the clock' : 'Resume')) + '</button><button class="btn" type="button" data-m="new">New paper</button><span class="mk-total" data-m="total">Your marks: 0 of 30</span></div>' +
      '<div class="mk-body">' + paper.map(function (q) {
        return '<section class="mk-q"><h3>Question ' + q.n + '</h3>' + q.parts.map(function (p, k) {
          return '<div class="mk-part"><div class="qtext"><span class="k"><span>' + seEsc(p.label) + '</span><span>' + p.marks + ' marks</span></span>' + p.body + '</div><details class="exam"><summary>Model answer</summary><div class="in write-in">' + p.ans + '</div></details><label class="mk-mark">Give yourself <input type="number" min="0" max="' + p.marks + '" value="0" data-mk="1" aria-label="Your marks for question ' + q.n + ' part ' + (k + 1) + '"> of ' + p.marks + '</label></div>';
        }).join('') + '</section>';
      }).join('') + '</div></div>';
  }
  function tick() { secs--; var t = el.querySelector('[data-m=time]'); if (t) t.textContent = fmt(secs); if (secs <= 0) { clearInterval(timer); running = false; secs = 0; var tt = el.querySelector('[data-m=time]'); if (tt) tt.textContent = '00:00'; } }
  el.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.m === 'toggle') { if (running) { clearInterval(timer); running = false; } else if (secs > 0) { running = true; timer = setInterval(tick, 1000); } b.textContent = running ? 'Pause' : 'Resume'; }
    else if (b.dataset.m === 'new') { clearInterval(timer); running = false; secs = 90 * 60; build(); draw(); }
  });
  el.addEventListener('input', function (e) { if (e.target.dataset.mk) { var t = el.querySelector('[data-m=total]'); if (t) t.textContent = 'Your marks: ' + total() + ' of 30'; } });
  build(); draw();
};
