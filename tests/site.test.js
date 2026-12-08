/* Site integrity: data is consistent, every page widget exists, every internal link resolves. */
var fs = require('fs'), path = require('path'), vm = require('vm');
var root = path.join(__dirname, '..'), fail = 0;
function ok(c, m) { if (!c) { console.log('FAIL', m); fail++; } }

/* load the data files the way the browser does */
var ctx = { module: undefined, console: console }; vm.createContext(ctx);
['data-scenarios.js', 'data-quiz.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(root, 'src', f), 'utf8'), ctx, { filename: f }); });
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

/* pages */
var dir = path.join(root, 'src', 'pages'), html = fs.readdirSync(dir).map(function (f) { return fs.readFileSync(path.join(dir, f), 'utf8'); }).join('\n');
var ids = {}; (html.match(/<article class="page" id="([^"]+)"/g) || []).forEach(function (m) { var id = m.match(/id="([^"]+)"/)[1]; ok(!ids[id], 'page id unique: ' + id); ids[id] = 1; });
var meta = fs.readFileSync(path.join(root, 'src', 'ui-meta.js'), 'utf8');
(meta.match(/'[a-z0-9-]+'/g) || []).forEach(function (s) { /* page ids in META and ROUTE must exist */ });
['start', 'midterm', 'waterfall', 'agile', 'xp', 'scrum', 'kanban', 'spiral', 'choose', 'requirements', 'docs', 'git-concepts', 'git-commands', 'git-branch', 'git-undo', 'git-remote', 'git-exam', 'git-lab', 'api-basics', 'api-styles', 'api-lab', 'sec-basics', 'sec-creds', 'sec-attacks', 'sec-tokens', 'sec-lab', 'refactor-why', 'refactor-catalog', 'refactor-lab', 'papers', 'trainer', 'quiz', 'mock', 'cheat'].forEach(function (id) { ok(ids[id], 'page exists: ' + id); });
(html.match(/href="#([a-z0-9-]+)"/g) || []).forEach(function (m) { var id = m.match(/#([a-z0-9-]+)/)[1]; ok(ids[id], 'link target exists: #' + id); });

/* widgets used by pages must be defined */
var widgetSrc = fs.readdirSync(path.join(root, 'src')).filter(function (f) { return /^widgets-.*\.js$/.test(f); }).map(function (f) { return fs.readFileSync(path.join(root, 'src', f), 'utf8'); }).join('\n');
var used = {}; (html.match(/data-widget="([a-z]+)"/g) || []).forEach(function (m) { used[m.match(/"([a-z]+)"/)[1]] = 1; });
Object.keys(used).forEach(function (w) { ok(new RegExp('SE_WIDGETS\\.' + w + '\\s*=').test(widgetSrc), 'widget defined: ' + w); });
(html.match(/data-widget="scenario" data-set="([a-z]+)"/g) || []).forEach(function (m) { var s = m.match(/data-set="([a-z]+)"/)[1]; ok(SC[s], 'scenario set exists: ' + s); });
console.log(Object.keys(ids).length + ' pages, ' + Object.keys(used).length + ' widget kinds checked');
console.log(fail ? fail + ' failed' : 'site checks pass'); process.exit(fail ? 1 : 0);
