/* The Git terminal: a shell, the files, the commit graph, and the past Q1 tasks with a checker. */
SE_WIDGETS.gitlab = function (el) {
  var g = null, task = null, history = [], hi = 0, timer = null, editing = null;
  var HELLO = 'Type git commands. Try:  git init   touch a.txt   git add a.txt   git commit -m "first"\nType help to see what is supported. Up and down arrows recall earlier commands.';
  el.innerHTML = '<div class="card gl">' +
    '<div class="gl-bar"><label class="f">PRACTISE <select data-g="task" aria-label="Choose a past paper task"><option value="">Free practice</option>' +
    GIT_TASKS.map(function (t) { return '<option value="' + t.id + '">' + seEsc(t.paper + ': ' + t.title) + '</option>'; }).join('') + '</select></label>' +
    '<button class="btn" type="button" data-g="reset">Start over</button><button class="btn" type="button" data-g="mate" title="Make a teammate push a new commit to origin">Teammate pushes</button><button class="btn" type="button" data-g="pastebtn" aria-expanded="false">Paste my answer</button></div>' +
    '<div class="gl-task" data-g="task-panel" hidden></div>' +
    '<div class="gl-paste" data-g="paste" hidden><textarea data-g="pasteta" rows="7" spellcheck="false" placeholder="Paste or type your answer, one command per line. Lines that start with # are ignored." aria-label="Your answer as commands"></textarea><div class="gl-row"><button class="btn pri" type="button" data-g="runall">Run all and check</button><span class="gl-hint">It runs on a fresh copy of the task&rsquo;s starting repository.</span></div></div>' +
    '<div class="gl-main"><div class="gl-term"><div class="gl-out" data-g="out" role="log" aria-live="polite"></div>' +
    '<form class="gl-in" data-g="form"><span aria-hidden="true">$</span><input type="text" data-g="cmd" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type a command"></form></div>' +
    '<div class="gl-side"><div class="gl-box"><h4>Working folder</h4><div class="gl-files" data-g="files"></div><div class="gl-edit" data-g="editor" hidden><div class="gl-ename" data-g="ename"></div><textarea data-g="eta" rows="5" spellcheck="false" aria-label="File contents"></textarea><div class="gl-row"><button class="btn pri" type="button" data-g="esave">Save file</button><button class="btn" type="button" data-g="ecancel">Cancel</button></div></div></div>' +
    '<div class="gl-box"><h4>Branches and commits</h4><div class="gl-graph" data-g="graph"></div></div></div></div></div>';
  var G = {}; Array.prototype.forEach.call(el.querySelectorAll('[data-g]'), function (x) { G[x.dataset.g] = x; });

  function out(text, cls) {
    String(text).split('\n').forEach(function (line) {
      var d = document.createElement('div'); d.className = 'gl-l' + (cls ? ' ' + cls : ''); d.textContent = line === '' ? ' ' : line; G.out.appendChild(d);
    });
    G.out.scrollTop = G.out.scrollHeight;
  }
  function fresh() {
    g = task ? buildTaskRepo(task) : createGit({ defaultBranch: 'main' });
    G.out.innerHTML = ''; history = []; hi = 0; editing = null; G.editor.hidden = true;
    out(task ? 'Task loaded: ' + task.paper + '. ' + (task.note || '') : HELLO, 'gl-dim');
    if (task && task.start === 'repo') out('Your repository already exists and has one commit.', 'gl-dim');
    paintTask(); refresh();
  }
  function run(line, silent) {
    out('$ ' + line, 'gl-cmd');
    if (line === 'clear') { G.out.innerHTML = ''; return; }
    var r = g.exec(line); if (r.out) out(r.out, r.err ? 'gl-err' : ''); refresh();
  }
  function status(f, s) {
    var inH = s.head[f] !== undefined, inI = s.index[f] !== undefined;
    if (s.merge && s.merge.conflicts.indexOf(f) >= 0 && /<<<<<<< /.test(s.files[f])) return ['conflict', 'conflict'];
    if (!inI && !inH) return ['untracked', 'untracked'];
    if (s.files[f] !== s.index[f]) return ['modified', 'modified'];
    if (s.index[f] !== s.head[f]) return ['staged', inH ? 'staged' : 'new, staged'];
    return ['clean', 'committed'];
  }
  function refresh() {
    var s = g.inspect(), names = Object.keys(s.files).sort(), o = '';
    names.forEach(function (f) {
      var st = status(f, s);
      o += '<div class="gl-f ' + st[0] + '"><span class="gl-fn">' + seEsc(f) + '</span><span class="gl-fs">' + st[1] + '</span><button type="button" data-edit="' + seEsc(f) + '" aria-label="Edit ' + seEsc(f) + '">edit</button></div>';
    });
    Object.keys(s.index).forEach(function (f) { if (s.files[f] === undefined) o += '<div class="gl-f deleted"><span class="gl-fn">' + seEsc(f) + '</span><span class="gl-fs">deleted</span></div>'; });
    G.files.innerHTML = o || '<p class="gl-empty">No files yet. Try <code>touch notes.txt</code>.</p>';
    G.graph.innerHTML = graph(s);
  }
  function graph(s) {
    if (!s.commits.length) return '<p class="gl-empty">No commits yet.</p>';
    var order = Object.keys(s.branches).sort(function (a, b) { return a === s.initial ? -1 : b === s.initial ? 1 : a < b ? -1 : 1; }), lane = {}, byH = {};
    s.commits.forEach(function (c) { byH[c.hash] = c; });
    order.forEach(function (b, i) { var h = s.branches[b]; while (h && lane[h] === undefined) { lane[h] = i; h = byH[h].parents[0]; } });
    var n = s.commits.length, X = {}, W = Math.max(480, n * 64 + 40), H = Math.max(1, order.length) * 54 + 84;
    s.commits.forEach(function (c, i) { X[c.hash] = 34 + i * 64; if (lane[c.hash] === undefined) lane[c.hash] = 0; });
    var o = '<svg class="gl-g" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" role="img" aria-label="Commit graph">';
    var Y = function (h) { return 66 + lane[h] * 54; };
    s.commits.forEach(function (c) { c.parents.forEach(function (p) { if (!X[p]) return; o += '<path class="gl-e" d="M' + X[c.hash] + ' ' + Y(c.hash) + ' C ' + (X[c.hash] - 30) + ' ' + Y(c.hash) + ' ' + (X[p] + 30) + ' ' + Y(p) + ' ' + X[p] + ' ' + Y(p) + '"/>'; }); });
    s.commits.forEach(function (c) {
      var tags = [];
      Object.keys(s.branches).forEach(function (b) { if (s.branches[b] === c.hash) tags.push((s.current === b ? 'HEAD → ' : '') + b); });
      if (s.HEAD.type === 'detached' && s.HEAD.hash === c.hash) tags.push('HEAD');
      Object.keys(s.remoteRefs).forEach(function (b) { if (s.remoteRefs[b] === c.hash) tags.push(b); });
      o += '<g class="gl-n l' + (lane[c.hash] % 6) + '"><title>' + seEsc(c.hash + ' ' + c.msg) + '</title><circle cx="' + X[c.hash] + '" cy="' + Y(c.hash) + '" r="9"/>' + (c.parents.length > 1 ? '<circle class="gl-m" cx="' + X[c.hash] + '" cy="' + Y(c.hash) + '" r="4"/>' : '') +
        '<text class="gl-h" x="' + X[c.hash] + '" y="' + (Y(c.hash) + 24) + '">' + c.hash.slice(0, 7) + '</text></g>';
      tags.forEach(function (t, k) { var w = t.length * 6.6 + 12; o += '<g class="gl-t' + (t.indexOf('origin/') === 0 ? ' remote' : '') + '"><rect x="' + (X[c.hash] - w / 2) + '" y="' + (Y(c.hash) - 34 - k * 17) + '" width="' + w + '" height="15" rx="4"/><text x="' + X[c.hash] + '" y="' + (Y(c.hash) - 23 - k * 17) + '">' + seEsc(t) + '</text></g>'; });
    });
    return o + '</svg>';
  }
  function paintTask() {
    var P = G['task-panel'];
    if (!task) { P.hidden = true; return; }
    P.hidden = false;
    P.innerHTML = '<div class="gl-th"><b>' + seEsc(task.paper) + ' &middot; ' + task.marks + ' marks</b><span>Do these in order. The order is the paper&rsquo;s.</span></div><ol class="gl-steps">' +
      task.steps.map(function (x) { return '<li>' + seEsc(x) + '</li>'; }).join('') + '</ol>' + (task.note ? '<p class="gl-note">' + seEsc(task.note) + '</p>' : '') +
      '<div class="gl-row"><button class="btn pri" type="button" data-g="check">Check my work</button><button class="btn" type="button" data-g="solution">Show the model solution</button><button class="btn" type="button" data-g="replay">Replay it for me</button></div><div class="gl-res" data-g="res" aria-live="polite"></div><div class="gl-sol" data-g="sol" hidden></div>';
    Array.prototype.forEach.call(P.querySelectorAll('[data-g]'), function (x) { G[x.dataset.g] = x; });
  }
  function check() {
    var res = runTaskChecks(task, g), n = res.filter(function (r) { return r[1]; }).length;
    G.res.innerHTML = '<div class="gl-score ' + (n === res.length ? 'ok' : '') + '">' + n + ' of ' + res.length + ' checks pass' + (n === res.length ? '. Every step is done.' : '.') + '</div><ul class="gl-chk">' + res.map(function (r) { return '<li class="' + (r[1] ? 'ok' : 'no') + '"><i></i>' + seEsc(r[0]) + '</li>'; }).join('') + '</ul>';
  }
  function replay() {
    clearInterval(timer); g = buildTaskRepo(task); G.out.innerHTML = ''; out('Replaying the model solution. Watch the files and the graph on the right.', 'gl-dim'); refresh();
    var i = 0; timer = setInterval(function () { if (i >= task.model.length) { clearInterval(timer); check(); return; } run(task.model[i++]); }, 650);
  }
  function runAll() {
    clearInterval(timer); g = task ? buildTaskRepo(task) : createGit({ defaultBranch: 'main' }); G.out.innerHTML = ''; refresh();
    G.pasteta.value.split('\n').forEach(function (l) { l = l.trim(); if (l && l[0] !== '#') run(l); });
    if (task) check();
  }
  G.form.addEventListener('submit', function (e) { e.preventDefault(); var v = G.cmd.value.trim(); if (!v) return; history.push(v); hi = history.length; G.cmd.value = ''; run(v); });
  G.cmd.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowUp') { if (hi > 0) { hi--; G.cmd.value = history[hi]; } e.preventDefault(); }
    else if (e.key === 'ArrowDown') { if (hi < history.length) { hi++; G.cmd.value = history[hi] || ''; } e.preventDefault(); }
  });
  el.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var ed = b.dataset.edit, k = b.dataset.g;
    if (ed) { editing = ed; G.ename.textContent = ed; G.eta.value = g.inspect().files[ed]; G.editor.hidden = false; G.eta.focus(); return; }
    if (k === 'esave') { g.setFile(editing, G.eta.value); out('Saved ' + editing + '.', 'gl-dim'); G.editor.hidden = true; refresh(); }
    else if (k === 'ecancel') G.editor.hidden = true;
    else if (k === 'reset') { clearInterval(timer); fresh(); }
    else if (k === 'mate') {
      var s = g.inspect(), br = s.remote ? Object.keys(s.remote.branches)[0] : null;
      if (!br) { out('There is no remote yet. Run git clone <url>, or git remote add origin <url> and git push, first.', 'gl-err'); return; }
      var h = g.teammatePush(br); out('A teammate pushed a commit (' + h + ') to origin/' + br + '. Run git fetch or git pull to get it.', 'gl-dim'); refresh();
    }
    else if (k === 'pastebtn') { G.paste.hidden = !G.paste.hidden; b.setAttribute('aria-expanded', String(!G.paste.hidden)); }
    else if (k === 'runall') runAll();
    else if (k === 'check') check();
    else if (k === 'solution') { G.sol.hidden = !G.sol.hidden; G.sol.innerHTML = '<ol>' + task.model.map(function (l) { return '<li><code>' + seEsc(l) + '</code></li>'; }).join('') + '</ol>'; }
    else if (k === 'replay') replay();
  });
  G.task.addEventListener('change', function () { task = GIT_TASKS.filter(function (t) { return t.id === G.task.value; })[0] || null; clearInterval(timer); fresh(); });
  fresh();
};
