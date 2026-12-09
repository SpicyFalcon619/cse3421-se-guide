/* Site integrity: data is consistent, every page widget exists, every internal link resolves. */
var fs = require('fs'), path = require('path'), vm = require('vm');
var root = path.join(__dirname, '..'), fail = 0;
function ok(c, m) { if (!c) { console.log('FAIL', m); fail++; } }

/* load the data files the way the browser does */
var ctx = { module: undefined, console: console }; vm.createContext(ctx);
['data-scenarios.js', 'data-quiz.js', 'data-refactor.js', 'data-git-tasks.js', 'data-papers.js', 'data-ez.js', 'data-cmp.js', 'figs.js', 'data-pc.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(root, 'src', f), 'utf8'), ctx, { filename: f }); });
var SC = vm.runInContext('SCENARIOS', ctx), Q = vm.runInContext('QUIZ', ctx), T = vm.runInContext('THEORY', ctx), TT = vm.runInContext('TH_TOPICS', ctx), QT = vm.runInContext('QZ_TOPICS', ctx);

var n = 0;
Object.keys(SC).forEach(function (k) {
  var d = SC[k]; if (d.mix) { d.mix.forEach(function (m) { ok(SC[m], 'mix ' + k + ' refers to a real set ' + m); }); return; }
  ok(d.items && d.items.length && d.opts && d.ask, k + ' has items, options and an ask');
  d.items.forEach(function (it, i) {
    var o = it.opts || d.opts, id = k + '#' + i; n++;
    ok(it.src && it.text && it.why && it.why.length, id + ' has source, text and reasons');
    ok(it.ans.length > 0 && it.ans.every(function (a) { return o.indexOf(a) >= 0; }), id + ' answers are among the options');
    ok((it.alt || []).every(function (a) { return o.indexOf(a) >= 0; }), id + ' alternates are among the options');
    var multi = it.multi !== undefined ? it.multi : d.multi;
    ok(multi || it.ans.length === 1, id + ' single-choice has one answer');
  });
});
console.log(n + ' scenarios checked');
Q.forEach(function (q, i) { ok(q.o.length === 4 && q.a >= 0 && q.a < 4 && q.q && q.e && QT[q.t], 'quiz #' + i + ' is well formed'); });
T.forEach(function (t, i) { ok(t.src && t.q && t.a && t.m && TT[t.t], 'theory #' + i + ' is well formed'); });
console.log(Q.length + ' quiz questions, ' + T.length + ' theory questions checked');


/* every question of every paper points at a real answer */
var P = vm.runInContext('PAPERS', ctx), G = vm.runInContext('GIT_TASKS', ctx), RF = vm.runInContext('REFACTOR', ctx), np = 0, topics = vm.runInContext('Q_TOPICS', ctx).map(function (t) { return t[0]; }).concat(['outside']);
ok(P.length === 11, 'eleven papers');
P.forEach(function (p) {
  ok(p.parts.length >= 7, p.id + ' has its questions (' + p.parts.length + ')');
  var total = p.parts.reduce(function (a, x) { return a + x.m; }, 0); ok(total === 30, p.id + ' marks add to 30 (got ' + total + ')');
  p.parts.forEach(function (x) {
    np++; var id = p.id + ' Q' + x.n;
    ok(x.q && x.m && topics.indexOf(x.t) >= 0, id + ' is well formed');
    var a = x.a; ok(a && (a.th || a.git || a.sc || a.code || a.html), id + ' has an answer');
    if (a.th) ok(T.some(function (t) { return t.src.indexOf(a.th) >= 0; }), id + ' theory answer found: ' + a.th);
    if (a.git) ok(G.some(function (t) { return t.id === a.git; }), id + ' git task found');
    if (a.code) ok(RF.some(function (t) { return t.id === a.code; }), id + ' code answer found');
    (a.sc || []).forEach(function (r) { ok(SC[r[0]].items.some(function (i) { return i.src.indexOf(r[1]) >= 0; }), id + ' scenario answer found: ' + r[1]); });
    if (a.code) { var c = RF.filter(function (t) { return t.id === a.code; })[0]; ok(!!c.out === !!x.out, id + ' syllabus flag matches the code snippet'); }
  });
});
console.log(np + ' paper questions checked');


/* the plain-language slides */
var EZ = vm.runInContext('EZ', ctx), nz = 0;
Object.keys(EZ).forEach(function (pid) {
  EZ[pid].forEach(function (z, i) {
    ok(z.t && z.cards && z.cards.length >= 1 && z.cards.length <= 5, pid + ' slide ' + (i + 1) + ' has 1 to 5 cards');
    z.cards.forEach(function (c) { nz++; ok(c.n && c.x, pid + ' card "' + c.n + '" has a name and an explanation'); ok(c.x.length > 40 && c.x.length < 760, pid + ' card "' + c.n + '" explanation is a sensible length (' + (c.x || '').length + ')'); });
  });
});
console.log(nz + ' plain-language cards checked');


/* the comparison tables */
var CM = vm.runInContext('CMP', ctx), ncm = 0;
Object.keys(CM).forEach(function (pid) {
  CM[pid].forEach(function (c) {
    ncm++; ok(c.t && c.head && c.rows && c.rows.length >= 2 && c.pick, pid + ' comparison "' + c.t + '" is complete');
    c.rows.forEach(function (r) { ok(r.length === c.head.length, pid + ' "' + c.t + '" row "' + r[0] + '" has ' + r.length + ' cells for ' + c.head.length + ' columns'); r.forEach(function (x) { ok(x && x.length > 0, pid + ' "' + c.t + '" has no empty cell'); }); });
  });
});
console.log(ncm + ' comparison tables checked');


/* the diagrams */
var FG = vm.runInContext('FIG', ctx), FS = vm.runInContext('FIGS', ctx), nf = 0, used = {};
Object.keys(FS).forEach(function (pid) {
  FS[pid].forEach(function (f) {
    nf++; used[f.id] = 1;
    ok(typeof FG[f.id] === 'function', pid + ' figure exists: ' + f.id);
    var svg = ''; try { svg = FG[f.id](); } catch (e) { ok(false, f.id + ' renders: ' + e.message); }
    ok(/^<svg[^>]+viewBox/.test(svg) && /aria-label="[^"]{10,}"/.test(svg) && svg.indexOf('NaN') < 0 && svg.indexOf('undefined') < 0, f.id + ' is a labelled svg with valid numbers');
    ok(f.after === null || (EZ[pid] || []).some(function (z) { return z.t === f.after; }), pid + ' figure ' + f.id + ' follows a real slide: ' + f.after);
  });
});
Object.keys(FG).forEach(function (k) { ok(used[k], 'figure ' + k + ' is used by a page'); });
console.log(nf + ' diagrams checked');


/* strengths and weaknesses slides */
var PCD = vm.runInContext('PC', ctx), PCS = vm.runInContext('PC_SRC', ctx), npc = 0;
Object.keys(PCD).forEach(function (pid) { PCD[pid].items.forEach(function (it) { npc++; ok(it.n && PCS[it.s] && it.pros.length >= 1 && it.cons.length >= 1, pid + ' "' + it.n + '" has strengths, weaknesses and a source'); ok(!/Inline Class|Pull Up|Substitute Algorithm/.test(JSON.stringify(it)), pid + ' "' + it.n + '" keeps to the five refactoring techniques'); }); });
console.log(npc + ' strengths and weaknesses entries checked');

/* pages */
var dir = path.join(root, 'src', 'pages'), html = fs.readdirSync(dir).map(function (f) { return fs.readFileSync(path.join(dir, f), 'utf8'); }).join('\n');
var ids = {}; (html.match(/<article class="page" id="([^"]+)"/g) || []).forEach(function (m) { var id = m.match(/id="([^"]+)"/)[1]; ok(!ids[id], 'page id unique: ' + id); ids[id] = 1; });
['start', 'midterm', 'waterfall', 'iterative', 'agile', 'xp', 'scrum', 'kanban', 'spiral', 'choose', 'requirements', 'git-concepts', 'git-commands', 'git-branch', 'git-undo', 'git-remote', 'git-exam', 'git-lab', 'api-basics', 'api-styles', 'api-lab', 'sec-basics', 'sec-creds', 'sec-attacks', 'sec-tokens', 'sec-lab', 'refactor-why', 'refactor-catalog', 'refactor-lab', 'q-topic', 'q-trimester', 'q-last5', 'trainer', 'quiz', 'mock', 'compare', 'cheat'].forEach(function (id) { ok(ids[id], 'page exists: ' + id); });
(html.match(/href="#([a-z0-9-]+)"/g) || []).forEach(function (m) { var id = m.match(/#([a-z0-9-]+)/)[1]; ok(ids[id], 'link target exists: #' + id); });

/* widgets used by pages must be defined */
var widgetSrc = fs.readdirSync(path.join(root, 'src')).filter(function (f) { return /^widgets-.*\.js$/.test(f); }).map(function (f) { return fs.readFileSync(path.join(root, 'src', f), 'utf8'); }).join('\n');
var used = {}; (html.match(/data-widget="([a-z]+)"/g) || []).forEach(function (m) { used[m.match(/"([a-z]+)"/)[1]] = 1; });
Object.keys(used).forEach(function (w) { ok(new RegExp('SE_WIDGETS\\.' + w + '\\s*=').test(widgetSrc), 'widget defined: ' + w); });
(html.match(/data-widget="scenario" data-set="([a-z]+)"/g) || []).forEach(function (m) { var s = m.match(/data-set="([a-z]+)"/)[1]; ok(SC[s], 'scenario set exists: ' + s); });
Object.keys(PCD).forEach(function (pid) { ok(ids[pid], 'strengths and weaknesses belong to a real page: ' + pid); });
Object.keys(FS).forEach(function (pid) { ok(ids[pid], 'diagrams belong to a real page: ' + pid); });
Object.keys(CM).forEach(function (pid) { ok(ids[pid], 'comparisons belong to a real page: ' + pid); });
Object.keys(EZ).forEach(function (pid) { ok(ids[pid], 'plain-language slides belong to a real page: ' + pid); });
console.log(Object.keys(ids).length + ' pages, ' + Object.keys(used).length + ' widget kinds checked');
console.log(fail ? fail + ' failed' : 'site checks pass'); process.exit(fail ? 1 : 0);
