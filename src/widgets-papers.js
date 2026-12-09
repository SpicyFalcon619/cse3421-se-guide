/* The real questions: inside each topic (topicq), by topic (qtopic), and by trimester (qpaper). */
(function () {
  function findTheory(key) { return THEORY.filter(function (t) { return t.src.indexOf(key) >= 0; })[0]; }
  function findScen(set, key) { return SCENARIOS[set].items.filter(function (i) { return i.src.indexOf(key) >= 0; })[0]; }
  function task(id) { return GIT_TASKS.filter(function (t) { return t.id === id; })[0]; }
  function refac(id) { return REFACTOR.filter(function (r) { return r.id === id; })[0]; }
  window.seQResolve = { theory: findTheory, scen: findScen, task: task, refac: refac };
  var TOPIC_NAME = { git: 'Git', models: 'Process models', xp: 'XP', scrum: 'Scrum', req: 'Requirements', docs: 'Documentation', security: 'Security', refactor: 'Refactoring', outside: 'Final-half topic' };

  function paras(q) { return q.split('\n').map(function (l) { return '<p>' + seEsc(l) + '</p>'; }).join(''); }
  function answer(a) {
    var o = '';
    if (a.th) { var t = findTheory(a.th); if (t) o += '<div class="write-in">' + t.a + '</div>'; }
    if (a.git) { var g = task(a.git); o += '<ol>' + g.model.map(function (c) { return '<li><code>' + seEsc(c) + '</code></li>'; }).join('') + '</ol><p class="sp-note">' + seEsc(g.note || '') + ' Try it in the <a href="#git-lab">Git terminal</a>: choose this paper from the list and it checks your commands.</p>'; }
    if (a.sc) a.sc.forEach(function (r) {
      var it = findScen(r[0], r[1]); if (!it) return;
      o += '<div class="write-in"><p><b>' + seEsc(it.src.replace(/ \(.*\)$/, '')) + ': ' + seEsc(it.ans.join(', ')) + '</b>' + ((it.alt || []).length ? ' (also accepted: ' + seEsc(it.alt.join(', ')) + ')' : '') + '</p><ul>' + it.why.map(function (w) { return '<li>' + seEsc(w) + '</li>'; }).join('') + '</ul></div>';
    });
    if (a.code) { var c = refac(a.code); o += '<p><b>What it needs:</b></p><ul>' + c.needs.map(function (n) { return '<li><b>' + seEsc(n[0]) + ':</b> ' + seEsc(n[1]) + '</li>'; }).join('') + '</ul><pre class="rf-code rf-model" tabindex="0">' + seEsc(c.model) + '</pre><p>' + seEsc(c.note) + '</p><p class="sp-note">Practise it in the <a href="#refactor-lab">refactoring lab</a>.</p>'; }
    if (a.html) o += '<div class="write-in">' + a.html + '</div>';
    return o;
  }
  function question(part) {
    var o = paras(part.q), a = part.a;
    if (a.git) o += '<ol>' + task(a.git).steps.map(function (s) { return '<li>' + seEsc(s) + '</li>'; }).join('') + '</ol>';
    if (a.code) o += '<pre class="rf-code" tabindex="0">' + seEsc(refac(a.code).code) + '</pre>';
    return o;
  }
  function block(paper, part, withPaper) {
    var src = (withPaper ? paper.name + ' (' + paper.code + '), ' : '') + 'Q' + part.n;
    return '<div class="qq' + (part.out ? ' out' : '') + '"><div class="qq-h"><span class="qq-src">' + seEsc(src) + (paper.official ? ' &middot; official solution' : '') + '</span><span>' + (part.out ? '<span class="qq-tag">not in your syllabus</span> ' : '') + '<span class="qq-m">' + part.m + ' marks &middot; ' + (part.lbl || TOPIC_NAME[part.t] || part.t) + '</span></span></div>' +
      (part.out ? '<p class="qq-note">' + (part.note ? part.note : (part.t === 'outside' ? 'A final-half topic.' : 'This needs a technique that is not in your syllabus. Read it only if you have time.')) + '</p>' : '') +
      '<div class="qq-body">' + question(part) + '</div><details class="exam"><summary>Answer</summary><div class="in">' + answer(part.a) + '</div></details></div>';
  }
  window.seQBlock = block;

  SE_WIDGETS.topicq = function (el) {
    var tag = el.dataset.topic, out = '', n = 0;
    PAPERS.forEach(function (p) { p.parts.forEach(function (pt) { if (pt.tags.indexOf(tag) >= 0) { out += block(p, pt, true); n++; } }); });
    el.innerHTML = n ? '<p class="qp-sum">' + n + ' question' + (n === 1 ? '' : 's') + ' from the past midterms, newest first.</p>' + out : '<p class="qp-sum">No past midterm has asked this directly yet. Learn it from the slides above, because it can still appear.</p>';
  };

  SE_WIDGETS.qtopic = function (el) {
    var cur = 'git';
    function draw() {
      var out = '', n = 0;
      PAPERS.forEach(function (p) { p.parts.forEach(function (pt) { if (pt.t === cur && !pt.out) { out += block(p, pt, true); n++; } }); });
      var outs = '';
      PAPERS.forEach(function (p) { p.parts.forEach(function (pt) { if (pt.t === cur && pt.out) outs += block(p, pt, true); }); });
      el.innerHTML = '<div class="qp-bar" role="tablist">' + Q_TOPICS.map(function (t) { var c = 0; PAPERS.forEach(function (p) { p.parts.forEach(function (pt) { if (pt.t === t[0] && !pt.out) c++; }); }); return '<button type="button" class="sc-o' + (t[0] === cur ? ' on' : '') + '" data-q="' + t[0] + '" aria-pressed="' + (t[0] === cur) + '">' + seEsc(t[1]) + ' (' + c + ')</button>'; }).join('') + '</div>' +
        '<p class="qp-sum">' + n + ' questions in your syllabus, newest first. Write each one on paper, then open the answer.</p>' + out +
        (outs ? '<h3>Asked in older papers, but needs techniques outside your syllabus</h3>' + outs : '');
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button[data-q]'); if (b) { cur = b.dataset.q; draw(); } });
    draw();
  };

  SE_WIDGETS.qpaper = function (el) {
    var last = +el.dataset.last || 0, list = last ? PAPERS.slice(0, last) : PAPERS, cur = 0;
    function matrix() {
      var rows = Q_TOPICS.map(function (t) {
        return '<tr><td>' + seEsc(t[1]) + '</td>' + list.map(function (p) { var m = p.parts.filter(function (pt) { return pt.t === t[0] && !pt.out; }).reduce(function (a, pt) { return a + pt.m; }, 0); return '<td>' + (m ? '<span class="qp-dot" title="' + m + ' marks"></span> ' + m : '<span class="qp-off">&ndash;</span>') + '</td>'; }).join('') + '</tr>';
      }).join('');
      return '<div class="scroll"><table class="qp-grid"><thead><tr><th>Marks asked on&hellip;</th>' + list.map(function (p) { return '<th>' + p.code + '</th>'; }).join('') + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
    }
    function draw() {
      var p = list[cur], total = p.parts.reduce(function (a, pt) { return a + pt.m; }, 0), skipped = p.parts.filter(function (pt) { return pt.out; }).length;
      el.innerHTML = (last ? '<h3>What repeated in the last ' + last + ' trimesters</h3>' + matrix() + '<p class="qp-sum">The same shape every time: Git, a security case, a model scenario, a Scrum or XP story, and refactoring. Now work through each paper below.</p>' : '') +
        '<div class="qp-bar" role="tablist">' + list.map(function (q, i) { return '<button type="button" class="sc-o' + (i === cur ? ' on' : '') + '" data-p="' + i + '" aria-pressed="' + (i === cur) + '">' + seEsc(q.name) + ' (' + q.code + ')</button>'; }).join('') + '</div>' +
        '<h3>' + seEsc(p.name) + ' (' + p.code + ') &middot; ' + total + ' marks' + (skipped ? ' &middot; ' + skipped + ' part' + (skipped > 1 ? 's' : '') + ' outside your syllabus' : '') + '</h3>' +
        p.parts.map(function (pt) { return block(p, pt, false); }).join('');
    }
    el.addEventListener('click', function (e) { var b = e.target.closest('button[data-p]'); if (b) { cur = +b.dataset.p; draw(); } });
    draw();
  };
})();
