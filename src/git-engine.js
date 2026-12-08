/* A small, honest model of Git for the exam commands: working directory, index, commits,
   branches, merging, resetting, and one remote. Files are plain text. Everything the
   Git Lab prints comes from here, and tests/git.test.js checks it against the model
   answers of the past midterms. */
function createGit(opts) {
  opts = opts || {};
  var S = {
    inited: false, files: {}, index: {}, commits: {}, order: [], branches: {}, HEAD: { type: 'branch', name: 'main' },
    initial: 'main', config: { global: {}, local: {} }, remotes: {}, remote: null, remoteRefs: {}, track: {},
    merge: null, seq: 0, userCount: {}, bound: {}
  };
  var HELP_MSG = 'Supported: git init, clone, config, remote, status, add, commit, log, diff, show, rm, restore, reset, revert, branch, checkout, switch, merge, push, pull, fetch.\nShell: touch, echo "text" > file, echo "text" >> file, cat, ls, rm, clear.';

  /* ---------- helpers ---------- */
  function hash(str) {
    var h1 = 0x811c9dc5, h2 = 0x1b873593;
    for (var i = 0; i < str.length; i++) { h1 = Math.imul(h1 ^ str.charCodeAt(i), 16777619) >>> 0; h2 = Math.imul(h2 + str.charCodeAt(i), 2246822519) >>> 0; }
    return (('00000000' + h1.toString(16)).slice(-8) + ('00000000' + h2.toString(16)).slice(-8)).slice(0, 7);
  }
  function copy(o) { var r = {}; Object.keys(o).forEach(function (k) { r[k] = o[k]; }); return r; }
  function keys(o) { return Object.keys(o).sort(); }
  function same(a, b) { var ka = keys(a), kb = keys(b); if (ka.length !== kb.length) return false; return ka.every(function (k, i) { return k === kb[i] && a[k] === b[k]; }); }
  function cfg(k) { return S.config.local[k] !== undefined ? S.config.local[k] : S.config.global[k]; }
  function headHash() { return S.HEAD.type === 'branch' ? S.branches[S.HEAD.name] || null : S.HEAD.hash; }
  function headTree() { var h = headHash(); return h ? S.commits[h].tree : {}; }
  function curName() { return S.HEAD.type === 'branch' ? S.HEAD.name : null; }
  function alias(name) {
    if (S.branches[name] !== undefined || S.HEAD.name === name) return name;
    if ((name === 'master' || name === 'main') && S.branches[S.initial] !== undefined) return S.initial;
    return name;
  }
  function resolve(ref) {
    if (!ref) return null;
    var m = ref.match(/^(.*?)(~(\d+)|\^)?$/), base = m[1], up = m[2] ? (m[3] !== undefined ? +m[3] : 1) : 0, h = null;
    if (base === 'HEAD') h = headHash();
    else if (S.branches[alias(base)] !== undefined) h = S.branches[alias(base)];
    else if (S.remoteRefs[base] !== undefined) h = S.remoteRefs[base];
    else {
      var c = Object.keys(S.commits).filter(function (x) { return x.indexOf(base) === 0 && base.length >= 4; });
      if (c.length === 1) h = c[0];
    }
    while (h && up-- > 0) h = S.commits[h].parents[0] || null;
    return h;
  }
  function ancestors(h) {
    var seen = {}, stack = h ? [h] : [];
    while (stack.length) { var x = stack.pop(); if (seen[x]) continue; seen[x] = 1; S.commits[x].parents.forEach(function (p) { stack.push(p); }); }
    return seen;
  }
  function isAncestor(a, b) { return !!ancestors(b)[a]; }
  function mergeBase(a, b) {
    var A = ancestors(a), best = null;
    Object.keys(ancestors(b)).forEach(function (x) { if (A[x] && (!best || S.commits[x].seq > S.commits[best].seq)) best = x; });
    return best;
  }
  function newCommit(msg, parents, tree, branchForBind) {
    S.seq++;
    var h = hash(msg + '|' + parents.join(',') + '|' + JSON.stringify(tree) + '|' + S.seq);
    if (branchForBind) {
      S.userCount[branchForBind] = (S.userCount[branchForBind] || 0) + 1;
      (opts.bind || []).forEach(function (b) { if (b.branch === branchForBind && b.n === S.userCount[branchForBind]) h = b.hash; });
    }
    S.commits[h] = { hash: h, parents: parents, tree: copy(tree), msg: msg, seq: S.seq, author: (cfg('user.name') || 'unknown') + ' <' + (cfg('user.email') || 'unknown') + '>', date: stamp(S.seq) };
    S.order.push(h);
    return h;
  }
  function stamp(n) { var m = 10 * 60 + n * 7, d = 8 + Math.floor(m / 1440); m %= 1440; return 'Tue Dec ' + d + ' ' + pad(Math.floor(m / 60)) + ':' + pad(m % 60) + ':00 2026 +0600'; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function lines(t) { return t === '' ? [] : t.split('\n'); }
  function lcsDiff(a, b) {
    var n = a.length, m = b.length, L = [], i, j, out = [];
    for (i = 0; i <= n; i++) { L.push([]); for (j = 0; j <= m; j++) L[i].push(0); }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    i = 0; j = 0;
    while (i < n && j < m) { if (a[i] === b[j]) { out.push(' ' + a[i]); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) { out.push('-' + a[i]); i++; } else { out.push('+' + b[j]); j++; } }
    while (i < n) out.push('-' + a[i++]);
    while (j < m) out.push('+' + b[j++]);
    return out;
  }
  function diffTrees(A, B) {
    var out = [];
    keys(Object.assign({}, A, B)).forEach(function (f) {
      var a = A[f], b = B[f];
      if (a === b) return;
      out.push('diff --git a/' + f + ' b/' + f);
      if (a === undefined) out.push('new file');
      else if (b === undefined) out.push('deleted file');
      out.push('--- ' + (a === undefined ? '/dev/null' : 'a/' + f), '+++ ' + (b === undefined ? '/dev/null' : 'b/' + f), '@@');
      lcsDiff(lines(a === undefined ? '' : a), lines(b === undefined ? '' : b)).forEach(function (l) { out.push(l); });
    });
    return out;
  }
  function tracked(f) { return S.index[f] !== undefined || headTree()[f] !== undefined; }
  function ok(s) { return { out: s || '', err: false }; }
  function fail(s) { return { out: s, err: true }; }
  function needRepo() { return S.inited ? null : fail('fatal: not a git repository (or any of the parent directories): .git'); }
  function defaultBranchHint(name) { return name !== S.initial && (name === 'main' || name === 'master') ? '' : ''; }

  /* ---------- working tree moves ---------- */
  function moveTo(treeFrom, treeTo) {
    var changed = keys(Object.assign({}, treeFrom, treeTo)).filter(function (f) { return treeFrom[f] !== treeTo[f]; });
    var blocked = changed.filter(function (f) { return S.index[f] !== treeFrom[f] || (S.files[f] !== treeFrom[f] && (S.files[f] !== undefined || treeFrom[f] !== undefined)); });
    if (blocked.length) return blocked;
    changed.forEach(function (f) {
      if (treeTo[f] === undefined) { delete S.files[f]; delete S.index[f]; } else { S.files[f] = treeTo[f]; S.index[f] = treeTo[f]; }
    });
    return null;
  }
  function setIndexTo(tree) { S.index = copy(tree); }
  function checkoutBranch(name) {
    var to = S.branches[name], from = headTree();
    var blocked = moveTo(from, S.commits[to].tree);
    if (blocked) return fail('error: Your local changes to the following files would be overwritten by checkout:\n\t' + blocked.join('\n\t') + '\nPlease commit your changes or restore them before you switch branches.\nAborting');
    S.HEAD = { type: 'branch', name: name };
    return ok("Switched to branch '" + name + "'" + trackMsg(name));
  }
  function trackMsg(name) {
    var up = S.track[name]; if (!up) return '';
    var l = S.branches[name], r = S.remoteRefs[up];
    if (l === r) return "\nYour branch is up to date with '" + up + "'.";
    if (r && isAncestor(l, r)) return "\nYour branch is behind '" + up + "'.";
    if (r && isAncestor(r, l)) return "\nYour branch is ahead of '" + up + "'.";
    return '';
  }

  /* ---------- merging ---------- */
  function doMerge(theirHash, label, flags) {
    var ours = headHash();
    if (!ours) return fail('fatal: cannot merge into an empty branch');
    if (isAncestor(theirHash, ours)) return ok('Already up to date.');
    var b = curName();
    if (isAncestor(ours, theirHash) && !flags.noff) {
      var from = headTree(), to = S.commits[theirHash].tree;
      var blocked = moveTo(from, to);
      if (blocked) return fail('error: Your local changes to the following files would be overwritten by merge:\n\t' + blocked.join('\n\t'));
      var files = diffNames(from, to);
      if (b) S.branches[b] = theirHash; else S.HEAD.hash = theirHash;
      return ok('Updating ' + ours + '..' + theirHash + '\nFast-forward\n' + files.map(function (f) { return ' ' + f; }).join('\n'));
    }
    var base = mergeBase(ours, theirHash), B = base ? S.commits[base].tree : {}, O = S.commits[ours].tree, T = S.commits[theirHash].tree;
    var result = {}, conflicts = [], work = {};
    keys(Object.assign({}, B, O, T)).forEach(function (f) {
      var bv = B[f], ov = O[f], tv = T[f], v;
      if (ov === tv) v = ov; else if (bv === ov) v = tv; else if (bv === tv) v = ov; else { conflicts.push(f); v = undefined; work[f] = '<<<<<<< HEAD\n' + (ov === undefined ? '' : ov) + '\n=======\n' + (tv === undefined ? '' : tv) + '\n>>>>>>> ' + label; }
      if (v !== undefined) result[f] = v;
    });
    var msg = "Merge branch '" + label + "'" + (b && b !== S.initial ? " into " + b : '');
    if (conflicts.length) {
      Object.keys(result).forEach(function (f) { S.files[f] = result[f]; S.index[f] = result[f]; });
      conflicts.forEach(function (f) { S.files[f] = work[f]; S.index[f] = O[f] !== undefined ? O[f] : T[f]; });
      keys(Object.assign({}, O, T)).forEach(function (f) { if (result[f] === undefined && conflicts.indexOf(f) < 0) { delete S.files[f]; delete S.index[f]; } });
      S.merge = { theirs: theirHash, label: label, conflicts: conflicts, msg: msg };
      return fail(conflicts.map(function (f) { return 'CONFLICT (content): Merge conflict in ' + f; }).join('\n') + '\nAutomatic merge failed; fix conflicts and then commit the result.');
    }
    var blocked2 = moveTo(headTree(), result);
    if (blocked2) return fail('error: Your local changes to the following files would be overwritten by merge:\n\t' + blocked2.join('\n\t'));
    var h = newCommit(msg, [ours, theirHash], result);
    if (b) S.branches[b] = h; else S.HEAD.hash = h;
    return ok("Merge made by the 'ort' strategy.\n" + diffNames(O, result).map(function (f) { return ' ' + f; }).join('\n'));
  }
  function diffNames(A, B) {
    return keys(Object.assign({}, A, B)).filter(function (f) { return A[f] !== B[f]; }).map(function (f) { return f + (A[f] === undefined ? ' (new)' : B[f] === undefined ? ' (deleted)' : ' (changed)'); });
  }

  /* ---------- remote ---------- */
  function ensureRemoteRef(refName, h) { S.remoteRefs[refName] = h; }
  function remoteBranch(name) { return S.remote ? S.remote.branches[name] : undefined; }
  function repoNameFromUrl(u) { var m = u.replace(/\.git$/, '').split('/'); return m[m.length - 1] || 'project'; }

  /* ---------- the git command ---------- */
  function git(args, raw) {
    var cmd = args[0], rest = args.slice(1), r;
    if (cmd === 'init') {
      if (S.inited) return ok('Reinitialized existing Git repository in /home/student/project/.git/');
      S.inited = true; S.initial = opts.defaultBranch || 'main'; S.HEAD = { type: 'branch', name: S.initial };
      return ok('Initialized empty Git repository in /home/student/project/.git/');
    }
    if (cmd === 'clone') {
      var url = rest.filter(function (a) { return a[0] !== '-'; })[0];
      if (!url) return fail('fatal: You must specify a repository to clone.');
      if (S.inited) return fail("fatal: destination path '.' already exists and is not an empty directory.");
      var name = repoNameFromUrl(url);
      S.inited = true; S.initial = 'main'; S.HEAD = { type: 'branch', name: 'main' };
      var seedTree = { 'README.md': '# ' + name };
      S.seq++; var h0 = opts.seedHash || hash('seed|' + url);
      S.commits[h0] = { hash: h0, parents: [], tree: seedTree, msg: 'Initial commit', seq: S.seq, author: 'Project Owner <owner@example.com>', date: stamp(S.seq) };
      S.order.push(h0);
      S.branches.main = h0; S.remotes.origin = url; S.remote = { url: url, branches: { main: h0 } }; S.remoteRefs['origin/main'] = h0; S.track.main = 'origin/main';
      Object.keys(seedTree).forEach(function (f) { S.files[f] = seedTree[f]; S.index[f] = seedTree[f]; });
      return ok("Cloning into '" + name + "'...\nremote: Enumerating objects: 3, done.\nReceiving objects: 100% (3/3), done.");
    }
    if (cmd === 'config') {
      var scope = 'local', a = rest.slice();
      if (a[0] === '--global') { scope = 'global'; a.shift(); } else if (a[0] === '--local') a.shift();
      if (a[0] === '--list' || a[0] === '-l') {
        var all = [];
        ['global', 'local'].forEach(function (s) { keys(S.config[s]).forEach(function (k) { all.push(k + '=' + S.config[s][k]); }); });
        return ok(all.join('\n'));
      }
      if (a[0] === '--unset') { delete S.config[scope][a[1]]; return ok(); }
      if (a.length === 1) { var v = cfg(a[0]); return v === undefined ? { out: '', err: true } : ok(v); }
      if (a.length >= 2) {
        if (scope === 'local' && !S.inited) return fail('fatal: not in a git directory');
        if (!/^[a-z]+\.[a-z.]+$/i.test(a[0])) return fail('error: key does not contain a section: ' + a[0]);
        S.config[scope][a[0]] = a.slice(1).join(' '); return ok();
      }
      return fail('usage: git config [--global] <name> [<value>]');
    }
    if (cmd === 'remote') {
      var e0 = needRepo(); if (e0) return e0;
      if (rest[0] === 'add') {
        if (!rest[1] || !rest[2]) return fail('usage: git remote add <name> <url>');
        if (S.remotes[rest[1]]) return fail('error: remote ' + rest[1] + ' already exists.');
        S.remotes[rest[1]] = rest[2]; if (rest[1] === 'origin') S.remote = { url: rest[2], branches: {} };
        return ok();
      }
      if (rest[0] === '-v') return ok(keys(S.remotes).map(function (n) { return n + '\t' + S.remotes[n] + ' (fetch)\n' + n + '\t' + S.remotes[n] + ' (push)'; }).join('\n'));
      if (rest[0] === 'remove' || rest[0] === 'rm') { delete S.remotes[rest[1]]; if (rest[1] === 'origin') S.remote = null; return ok(); }
      return ok(keys(S.remotes).join('\n'));
    }
    var e1 = needRepo(); if (e1) return e1;
    switch (cmd) {
      case 'status': return status();
      case 'add': return add(rest);
      case 'commit': return commitCmd(rest);
      case 'log': return logCmd(rest);
      case 'diff': return diffCmd(rest);
      case 'show': return showCmd(rest);
      case 'rm': return rmCmd(rest);
      case 'restore': return restoreCmd(rest);
      case 'reset': return resetCmd(rest);
      case 'revert': return revertCmd(rest);
      case 'branch': return branchCmd(rest);
      case 'checkout': return checkoutCmd(rest);
      case 'switch': return switchCmd(rest);
      case 'merge': return mergeCmd(rest);
      case 'push': return pushCmd(rest);
      case 'pull': return pullCmd(rest);
      case 'fetch': return fetchCmd(rest);
      case 'stash': case 'rebase': case 'cherry-pick': case 'tag':
        return fail("git " + cmd + ' is not needed for the CSE 3421 midterm, so this lab does not simulate it.');
      case 'help': case undefined: return ok(HELP_MSG);
    }
    return fail("git: '" + cmd + "' is not a git command. See 'git help'.");
  }

  function status() {
    var o = [], H = headTree(), staged = [], unstaged = [], untracked = [], unmerged = S.merge ? S.merge.conflicts.filter(function (f) { return S.files[f] !== undefined && /<<<<<<< /.test(S.files[f]); }) : [];
    o.push(S.HEAD.type === 'branch' ? 'On branch ' + S.HEAD.name + trackMsg(S.HEAD.name) : 'HEAD detached at ' + S.HEAD.hash);
    if (!headHash()) o.push('\nNo commits yet');
    keys(Object.assign({}, S.index, H)).forEach(function (f) {
      if (unmerged.indexOf(f) >= 0) return;
      if (S.index[f] !== H[f]) staged.push((H[f] === undefined ? 'new file:   ' : S.index[f] === undefined ? 'deleted:    ' : 'modified:   ') + f);
    });
    keys(S.index).forEach(function (f) { if (unmerged.indexOf(f) < 0 && S.files[f] !== S.index[f]) unstaged.push(S.files[f] === undefined ? 'deleted:    ' + f : 'modified:   ' + f); });
    keys(S.files).forEach(function (f) { if (S.index[f] === undefined && H[f] === undefined) untracked.push(f); });
    if (S.merge) o.push('\nYou have unmerged paths.\n  (fix conflicts and run "git commit")\n  (use "git merge --abort" to abort the merge)');
    if (staged.length) o.push('\nChanges to be committed:\n  (use "git restore --staged <file>..." to unstage)\n' + staged.map(function (s) { return '\t' + s; }).join('\n'));
    if (unmerged.length) o.push('\nUnmerged paths:\n  (use "git add <file>..." to mark resolution)\n' + unmerged.map(function (f) { return '\tboth modified:   ' + f; }).join('\n'));
    if (unstaged.length) o.push('\nChanges not staged for commit:\n  (use "git add <file>..." to update what will be committed)\n  (use "git restore <file>..." to discard changes in working directory)\n' + unstaged.map(function (s) { return '\t' + s; }).join('\n'));
    if (untracked.length) o.push('\nUntracked files:\n  (use "git add <file>..." to include in what will be committed)\n' + untracked.map(function (f) { return '\t' + f; }).join('\n'));
    if (!staged.length && !unstaged.length && !untracked.length && !unmerged.length) o.push(headHash() ? '\nnothing to commit, working tree clean' : '\nnothing to commit (create/copy files and use "git add" to track)');
    else if (!staged.length && !unmerged.length) o.push('\nno changes added to commit (use "git add" and/or "git commit -a")');
    return ok(o.join('\n'));
  }
  function add(a) {
    var files = a.filter(function (x) { return x[0] !== '-' || x === '-A'; }), all = files.indexOf('.') >= 0 || files.indexOf('-A') >= 0 || a.indexOf('--all') >= 0;
    if (!files.length) return fail('Nothing specified, nothing added.\nhint: Maybe you wanted to say \'git add .\'?');
    var names = all ? keys(Object.assign({}, S.files, S.index)) : files;
    for (var i = 0; i < names.length; i++) {
      var f = names[i];
      if (S.files[f] === undefined && S.index[f] === undefined) return fail("fatal: pathspec '" + f + "' did not match any files");
      if (S.files[f] === undefined) delete S.index[f]; else S.index[f] = S.files[f];
      if (S.merge && S.merge.conflicts.indexOf(f) >= 0) S.merge.conflicts = S.merge.conflicts.filter(function (x) { return x !== f; }).concat([]);
    }
    return ok();
  }
  function commitCmd(a) {
    var msg = null, all = false, amend = false;
    for (var i = 0; i < a.length; i++) {
      if (a[i] === '-m') msg = a[++i]; else if (a[i] === '-am' || a[i] === '-ma') { all = true; msg = a[++i]; } else if (a[i] === '-a') all = true; else if (a[i] === '--amend') amend = true;
      else if (/^-m./.test(a[i])) msg = a[i].slice(2);
    }
    if (opts.requireIdentity !== false && (!cfg('user.name') || !cfg('user.email'))) {
      return fail('Author identity unknown\n\n*** Please tell me who you are.\n\nRun\n\n  git config --global user.email "you@example.com"\n  git config --global user.name "Your Name"\n\nto set your account\'s default identity.');
    }
    if (S.merge) {
      var pend = S.merge.conflicts.filter(function (f) { return S.files[f] !== undefined && /^<<<<<<< /m.test(S.files[f]); });
      if (S.merge.conflicts.length || pend.length) return fail('error: Committing is not possible because you have unmerged files.\nhint: Fix them up in the work tree, and then use \'git add <file>\'\nhint: as appropriate to mark resolution and make a commit.');
      var mh = newCommit(msg || S.merge.msg, [headHash(), S.merge.theirs], S.index);
      if (curName()) S.branches[curName()] = mh; else S.HEAD.hash = mh;
      var lbl = S.merge.label; S.merge = null;
      return ok('[' + (curName() || 'detached HEAD') + ' ' + mh + '] ' + (msg || "Merge branch '" + lbl + "'"));
    }
    if (all) keys(S.index).forEach(function (f) { if (S.files[f] === undefined) delete S.index[f]; else S.index[f] = S.files[f]; });
    if (msg === null && !amend) return fail('Aborting commit due to empty commit message.\nhint: use  git commit -m "message"');
    if (same(S.index, headTree()) && !amend) return fail(status().out.split('\n').slice(0, 1).join('') + '\nnothing to commit' + (Object.keys(S.files).some(function (f) { return S.index[f] === undefined; }) ? ', untracked files present (use "git add" to track)' : ', working tree clean'));
    var bn = curName(), h;
    if (amend) { var oldH = headHash(), oc = S.commits[oldH]; h = newCommit(msg || oc.msg, oc.parents, S.index, bn); }
    else h = newCommit(msg, headHash() ? [headHash()] : [], S.index, bn || '(detached)');
    if (bn) S.branches[bn] = h; else S.HEAD.hash = h;
    var c = S.commits[h], parent = c.parents[0] ? S.commits[c.parents[0]].tree : {};
    var ch = keys(Object.assign({}, parent, c.tree)).filter(function (f) { return parent[f] !== c.tree[f]; });
    return ok('[' + (bn || 'detached HEAD') + (c.parents.length ? '' : ' (root-commit)') + ' ' + h + '] ' + msg + '\n ' + ch.length + ' file' + (ch.length === 1 ? '' : 's') + ' changed');
  }
  function commitsFrom(start) {
    var out = [], A = ancestors(start);
    Object.keys(A).sort(function (x, y) { return S.commits[y].seq - S.commits[x].seq; }).forEach(function (h) { out.push(S.commits[h]); });
    return out;
  }
  function refsAt(h) {
    var r = [];
    if (S.HEAD.type === 'detached' ? S.HEAD.hash === h : S.branches[S.HEAD.name] === h) r.push('HEAD' + (S.HEAD.type === 'branch' ? ' -> ' + S.HEAD.name : ''));
    keys(S.branches).forEach(function (b) { if (S.branches[b] === h && !(S.HEAD.type === 'branch' && S.HEAD.name === b)) r.push(b); });
    keys(S.remoteRefs).forEach(function (b) { if (S.remoteRefs[b] === h) r.push(b); });
    return r.length ? ' (' + r.join(', ') + ')' : '';
  }
  function logCmd(a) {
    if (!headHash() && a.indexOf('--all') < 0) return fail("fatal: your current branch '" + (curName() || 'HEAD') + "' does not have any commits yet");
    var oneline = a.indexOf('--oneline') >= 0, graph = a.indexOf('--graph') >= 0, all = a.indexOf('--all') >= 0, n = null, file = null, start = headHash();
    for (var i = 0; i < a.length; i++) {
      if (/^-\d+$/.test(a[i])) n = +a[i].slice(1); else if (a[i] === '-n') n = +a[++i];
      else if (a[i] === '--') file = a[i + 1];
      else if (a[i][0] !== '-' && resolve(a[i])) start = resolve(a[i]);
      else if (a[i][0] !== '-' && !resolve(a[i])) file = a[i];
    }
    var list;
    if (all) { var seen = {}; list = []; Object.keys(S.branches).map(function (b) { return S.branches[b]; }).concat(Object.keys(S.remoteRefs).map(function (b) { return S.remoteRefs[b]; })).forEach(function (h) { commitsFrom(h).forEach(function (c) { if (!seen[c.hash]) { seen[c.hash] = 1; list.push(c); } }); }); list.sort(function (x, y) { return y.seq - x.seq; }); }
    else list = commitsFrom(start);
    if (file) {
      if (S.files[file] === undefined && !list.some(function (c) { return c.tree[file] !== undefined; })) return fail("fatal: ambiguous argument '" + file + "': unknown revision or path not in the working tree.");
      list = list.filter(function (c) { var p = c.parents[0] ? S.commits[c.parents[0]].tree[file] : undefined; return p !== c.tree[file]; });
    }
    if (n !== null) list = list.slice(0, n);
    if (!list.length) return ok('');
    var out = list.map(function (c) {
      var deco = refsAt(c.hash);
      if (oneline) return (graph ? '* ' : '') + c.hash + deco + ' ' + c.msg;
      return (graph ? '* ' : '') + 'commit ' + c.hash + deco + '\nAuthor: ' + c.author + '\nDate:   ' + c.date + '\n\n    ' + c.msg + '\n';
    });
    return ok(out.join('\n').replace(/\n$/, ''));
  }
  function diffCmd(a) {
    var staged = a.indexOf('--staged') >= 0 || a.indexOf('--cached') >= 0, refs = a.filter(function (x) { return x[0] !== '-'; });
    var lines;
    if (refs.length >= 2) { var x = resolve(refs[0]), y = resolve(refs[1]); if (!x || !y) return fail("fatal: bad revision '" + (!x ? refs[0] : refs[1]) + "'"); lines = diffTrees(S.commits[x].tree, S.commits[y].tree); }
    else if (refs.length === 1 && resolve(refs[0])) lines = diffTrees(S.commits[resolve(refs[0])].tree, S.files);
    else if (staged) lines = diffTrees(headTree(), S.index);
    else { var idxFiles = {}; keys(S.index).forEach(function (f) { idxFiles[f] = S.index[f]; }); var wk = {}; keys(S.files).forEach(function (f) { if (S.index[f] !== undefined) wk[f] = S.files[f]; }); lines = diffTrees(idxFiles, wk); }
    return ok(lines.join('\n'));
  }
  function showCmd(a) {
    var h = a[0] ? resolve(a[0]) : headHash(); if (!h) return fail("fatal: bad revision '" + a[0] + "'");
    var c = S.commits[h], p = c.parents[0] ? S.commits[c.parents[0]].tree : {};
    return ok('commit ' + h + refsAt(h) + '\nAuthor: ' + c.author + '\nDate:   ' + c.date + '\n\n    ' + c.msg + '\n\n' + diffTrees(p, c.tree).join('\n'));
  }
  function rmCmd(a) {
    var cached = a.indexOf('--cached') >= 0, force = a.indexOf('-f') >= 0, files = a.filter(function (x) { return x[0] !== '-'; });
    if (!files.length) return fail('usage: git rm [--cached] <file>...');
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      if (!tracked(f)) return fail("fatal: pathspec '" + f + "' did not match any files");
      if (!force && S.files[f] !== undefined && S.index[f] !== undefined && S.files[f] !== S.index[f]) return fail("error: the following file has local modifications:\n    " + f + "\n(use --cached to keep the file, or -f to force removal)");
    }
    var out = files.map(function (f) { delete S.index[f]; if (!cached) delete S.files[f]; return "rm '" + f + "'"; });
    return ok(out.join('\n'));
  }
  function restoreCmd(a) {
    var st = a.indexOf('--staged') >= 0, files = a.filter(function (x) { return x[0] !== '-'; });
    if (!files.length) return fail('fatal: you must specify path(s) to restore');
    for (var i = 0; i < files.length; i++) {
      var f = files[i], src = st ? headTree() : S.index;
      if (src[f] === undefined && S.files[f] === undefined && S.index[f] === undefined) return fail("error: pathspec '" + f + "' did not match any file(s) known to git");
      if (st) { if (src[f] === undefined) delete S.index[f]; else S.index[f] = src[f]; }
      else { if (S.index[f] === undefined) return fail("error: pathspec '" + f + "' did not match any file(s) known to git"); S.files[f] = S.index[f]; }
    }
    return ok();
  }
  function resetCmd(a) {
    var mode = 'mixed', ref = 'HEAD', files = [];
    a.forEach(function (x) { if (x === '--soft' || x === '--mixed' || x === '--hard') mode = x.slice(2); else files.push(x); });
    if (files.length) ref = files[0];
    var h = resolve(ref); if (!h) return fail("fatal: ambiguous argument '" + ref + "': unknown revision or path not in the working tree.");
    var bn = curName(), oldTracked = Object.assign({}, headTree(), S.index);
    if (bn) S.branches[bn] = h; else S.HEAD.hash = h;
    var t = S.commits[h].tree;
    if (mode !== 'soft') setIndexTo(t);
    if (mode === 'hard') {
      keys(oldTracked).forEach(function (f) { if (t[f] === undefined) delete S.files[f]; });
      keys(t).forEach(function (f) { S.files[f] = t[f]; });
      S.merge = null;
      return ok('HEAD is now at ' + h + ' ' + S.commits[h].msg);
    }
    return ok(mode === 'mixed' ? 'Unstaged changes after reset:' + keys(S.files).filter(function (f) { return S.index[f] !== undefined && S.files[f] !== S.index[f]; }).map(function (f) { return '\nM\t' + f; }).join('') : '');
  }
  function revertCmd(a) {
    var ref = a.filter(function (x) { return x[0] !== '-'; })[0], h = resolve(ref);
    if (!h) return fail("fatal: bad revision '" + ref + "'");
    var c = S.commits[h], p = c.parents[0] ? S.commits[c.parents[0]].tree : {}, cur = headTree(), res = copy(cur), bad = [];
    keys(Object.assign({}, p, c.tree)).forEach(function (f) {
      if (p[f] === c.tree[f]) return;
      if (cur[f] !== c.tree[f]) { bad.push(f); return; }
      if (p[f] === undefined) delete res[f]; else res[f] = p[f];
    });
    if (bad.length) return fail('error: could not revert ' + h + '\nhint: later commits changed ' + bad.join(', ') + '; resolve by hand');
    if (S.merge) return fail('error: revert is not possible while a merge is in progress');
    var dirty = keys(S.files).some(function (f) { return S.index[f] !== undefined && S.files[f] !== S.index[f]; });
    if (dirty) return fail('error: your local changes would be overwritten by revert.');
    var nh = newCommit('Revert "' + c.msg + '"', [headHash()], res, curName());
    if (curName()) S.branches[curName()] = nh; else S.HEAD.hash = nh;
    moveTo(cur, res);
    return ok('[' + (curName() || 'detached HEAD') + ' ' + nh + '] Revert "' + c.msg + '"');
  }
  function branchCmd(a) {
    var d = a.indexOf('-d') >= 0 || a.indexOf('-D') >= 0, force = a.indexOf('-D') >= 0, names = a.filter(function (x) { return x[0] !== '-'; });
    if (d) {
      var out = [];
      for (var i = 0; i < names.length; i++) {
        var n = alias(names[i]);
        if (S.branches[n] === undefined) return fail("error: branch '" + names[i] + "' not found.");
        if (n === curName()) return fail("error: Cannot delete branch '" + n + "' checked out at '/home/student/project'");
        if (!force && !isAncestor(S.branches[n], headHash())) return fail("error: The branch '" + n + "' is not fully merged.\nIf you are sure you want to delete it, run 'git branch -D " + n + "'.");
        out.push("Deleted branch " + n + ' (was ' + S.branches[n] + ').'); delete S.branches[n]; delete S.track[n];
      }
      return ok(out.join('\n'));
    }
    if (a.indexOf('-m') >= 0 && names.length === 1) { var cb = curName(); if (!cb) return fail('fatal: no branch to rename'); S.branches[names[0]] = S.branches[cb]; delete S.branches[cb]; S.HEAD.name = names[0]; if (cb === S.initial) S.initial = names[0]; return ok(); }
    if (names.length === 0 || a.indexOf('-a') >= 0 || a.indexOf('-r') >= 0 || a.indexOf('-v') >= 0) {
      var rows = [];
      if (a.indexOf('-r') < 0) keys(S.branches).forEach(function (b) { rows.push((b === curName() ? '* ' : '  ') + b + (a.indexOf('-v') >= 0 ? ' ' + S.branches[b] + ' ' + S.commits[S.branches[b]].msg : '')); });
      if (a.indexOf('-a') >= 0 || a.indexOf('-r') >= 0) keys(S.remoteRefs).forEach(function (b) { rows.push('  remotes/' + b); });
      if (S.HEAD.type === 'detached') rows.unshift('* (HEAD detached at ' + S.HEAD.hash + ')');
      return ok(rows.join('\n'));
    }
    if (!headHash()) return fail('fatal: not a valid object name: \'' + (curName() || 'main') + '\'.');
    var nm = names[0], start = names[1] ? resolve(names[1]) : headHash();
    if (!/^[\w\-./]+$/.test(nm)) return fail("fatal: '" + nm + "' is not a valid branch name");
    if (S.branches[nm] !== undefined) return fail("fatal: a branch named '" + nm + "' already exists");
    if (!start) return fail("fatal: not a valid object name: '" + names[1] + "'");
    S.branches[nm] = start; return ok();
  }
  function checkoutCmd(a) {
    var b = a.indexOf('-b') >= 0, args = a.filter(function (x) { return x[0] !== '-'; });
    if (a.indexOf('--') >= 0) { var f = a[a.indexOf('--') + 1]; return restoreCmd([f]); }
    if (b) {
      if (!headHash()) { S.HEAD = { type: 'branch', name: args[0] }; return ok("Switched to a new branch '" + args[0] + "'"); }
      if (S.branches[args[0]] !== undefined) return fail("fatal: a branch named '" + args[0] + "' already exists");
      S.branches[args[0]] = args[1] ? resolve(args[1]) : headHash(); return finishSwitch(args[0], true);
    }
    var t = args[0]; if (!t) return fail('fatal: you must specify a branch');
    var n = alias(t);
    if (S.branches[n] !== undefined) return n === curName() ? ok("Already on '" + n + "'") : checkoutBranch(n);
    var rh = resolve(t);
    if (rh && S.commits[rh]) {
      var blocked = moveTo(headTree(), S.commits[rh].tree);
      if (blocked) return fail('error: Your local changes to the following files would be overwritten by checkout:\n\t' + blocked.join('\n\t'));
      S.HEAD = { type: 'detached', hash: rh };
      return ok("Note: switching to '" + t + "'.\n\nYou are in 'detached HEAD' state.\nHEAD is now at " + rh + ' ' + S.commits[rh].msg);
    }
    if (S.files[t] !== undefined || S.index[t] !== undefined) return restoreCmd([t]);
    return fail("error: pathspec '" + t + "' did not match any file(s) known to git");
  }
  function finishSwitch(name, created) { S.HEAD = { type: 'branch', name: name }; return ok("Switched to a new branch '" + name + "'"); }
  function switchCmd(a) {
    var c = a.indexOf('-c') >= 0, args = a.filter(function (x) { return x[0] !== '-'; });
    if (c) return checkoutCmd(['-b'].concat(args));
    var n = alias(args[0]);
    if (S.branches[n] === undefined) return fail("fatal: invalid reference: " + args[0]);
    return n === curName() ? ok("Already on '" + n + "'") : checkoutBranch(n);
  }
  function mergeCmd(a) {
    if (a.indexOf('--abort') >= 0) { if (!S.merge) return fail('fatal: There is no merge to abort (MERGE_HEAD missing).'); var t = headTree(); S.merge = null; S.index = copy(t); S.files = copy(Object.assign({}, S.files)); keys(S.files).forEach(function (f) { if (t[f] !== undefined) S.files[f] = t[f]; }); return ok(); }
    var target = a.filter(function (x) { return x[0] !== '-'; })[0];
    if (!target) return fail('fatal: No commit specified and merge.defaultToUpstream not set.');
    if (S.merge) return fail('error: Merging is not possible because you have unmerged files.\nhint: Fix them up in the work tree, and then use \'git add/rm <file>\'\nhint: as appropriate to mark resolution and make a commit.\nfatal: Exiting because of an unresolved conflict.');
    var n = alias(target), h = S.branches[n] !== undefined ? S.branches[n] : resolve(target);
    if (!h) return fail('merge: ' + target + ' - not something we can merge');
    return doMerge(h, n, { noff: a.indexOf('--no-ff') >= 0 });
  }
  function pushCmd(a) {
    var args = a.filter(function (x) { return x[0] !== '-'; }), u = a.indexOf('-u') >= 0 || a.indexOf('--set-upstream') >= 0;
    if (!S.remote || !S.remotes.origin) return fail("fatal: No configured push destination.\nEither specify the URL from the command-line or configure a remote repository using\n\n    git remote add <name> <url>\n\nand then push using the remote name\n\n    git push <name>");
    var br = args[1] ? alias(args[1]) : curName();
    if (!br) return fail('fatal: You are not currently on a branch.');
    if (S.branches[br] === undefined) return fail("error: src refspec " + br + " does not match any");
    if (!args.length && !S.track[br]) return fail("fatal: The current branch " + br + " has no upstream branch.\nTo push the current branch and set the remote as upstream, use\n\n    git push --set-upstream origin " + br);
    var rb = S.remote.branches[br], lh = S.branches[br];
    if (rb && rb === lh) return ok('Everything up-to-date');
    if (rb && !isAncestor(rb, lh)) return fail('To ' + S.remotes.origin + '\n ! [rejected]        ' + br + ' -> ' + br + ' (non-fast-forward)\nerror: failed to push some refs\nhint: Updates were rejected because the remote contains work that you do not have locally. Run git pull first.');
    S.remote.branches[br] = lh; S.remoteRefs['origin/' + br] = lh;
    if (u || !S.track[br]) { if (u) S.track[br] = 'origin/' + br; }
    return ok('To ' + S.remotes.origin + '\n' + (rb ? '   ' + rb + '..' + lh : ' * [new branch]      ') + '  ' + br + ' -> ' + br + (u ? "\nbranch '" + br + "' set up to track 'origin/" + br + "'." : ''));
  }
  function fetchCmd() {
    if (!S.remote || !S.remotes.origin) return fail("fatal: No remote repository specified.");
    var o = [];
    keys(S.remote.branches).forEach(function (b) { if (S.remoteRefs['origin/' + b] !== S.remote.branches[b]) { o.push(' ' + (S.remoteRefs['origin/' + b] ? '' : '* [new branch]      ') + b + ' -> origin/' + b); S.remoteRefs['origin/' + b] = S.remote.branches[b]; } });
    return ok(o.length ? 'From ' + S.remotes.origin + '\n' + o.join('\n') : '');
  }
  function pullCmd(a) {
    if (!S.remote || !S.remotes.origin) return fail("fatal: No remote repository specified.");
    var args = a.filter(function (x) { return x[0] !== '-'; }), br = args[1] ? alias(args[1]) : curName();
    if (!args.length && !S.track[br]) return fail("There is no tracking information for the current branch.\nPlease specify which branch you want to merge with.\n    git pull <remote> <branch>\nIf you wish to set tracking information for this branch you can do so with:\n    git branch --set-upstream-to=origin/<branch> " + br);
    var f = fetchCmd();
    var up = args[1] ? 'origin/' + br : S.track[br], rh = S.remoteRefs[up];
    if (!rh && opts.forgivingRemote && headHash()) { S.remote.branches[br] = headHash(); S.remoteRefs['origin/' + br] = headHash(); teammatePush(br); fetchCmd(); rh = S.remoteRefs[up || 'origin/' + br]; }
    if (!rh) return fail("fatal: couldn't find remote ref " + br);
    var r = doMerge(rh, up, {});
    return r.err ? r : ok((f.out ? f.out + '\n' : '') + r.out);
  }

  /* ---------- the shell ---------- */
  function tokenize(line) {
    var out = [], cur = '', q = null, has = false;
    for (var i = 0; i < line.length; i++) {
      var ch = line[i];
      if (q) { if (ch === q) q = null; else cur += ch; }
      else if (ch === '"' || ch === "'") { q = ch; has = true; }
      else if (/\s/.test(ch)) { if (cur !== '' || has) { out.push(cur); cur = ''; has = false; } }
      else cur += ch;
    }
    if (cur !== '' || has) out.push(cur);
    return out;
  }
  function splitChain(line) {
    var parts = [], cur = '', q = null;
    for (var i = 0; i < line.length; i++) {
      var ch = line[i];
      if (q) { cur += ch; if (ch === q) q = null; continue; }
      if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
      if (ch === '&' && line[i + 1] === '&') { parts.push(cur); cur = ''; i++; continue; }
      if (ch === ';') { parts.push(cur); cur = ''; continue; }
      cur += ch;
    }
    parts.push(cur);
    return parts.map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function one(line) {
    var t = tokenize(line);
    if (!t.length) return ok();
    if (t[0] === 'git') return git(t.slice(1));
    switch (t[0]) {
      case 'touch': t.slice(1).forEach(function (f) { if (S.files[f] === undefined) S.files[f] = ''; }); return t.length > 1 ? ok() : fail('touch: missing file operand');
      case 'echo': {
        var gt = t.indexOf('>>') >= 0 ? t.indexOf('>>') : t.indexOf('>');
        if (gt < 0) return ok(t.slice(1).join(' '));
        var text = t.slice(1, gt).join(' '), file = t[gt + 1], app = t[gt] === '>>';
        if (!file) return fail('syntax error: expected a file name after ' + t[gt]);
        S.files[file] = app && S.files[file] ? S.files[file] + '\n' + text : text; return ok();
      }
      case 'cat': { var o = []; for (var i = 1; i < t.length; i++) { if (S.files[t[i]] === undefined) return fail('cat: ' + t[i] + ': No such file or directory'); o.push(S.files[t[i]]); } return ok(o.join('\n')); }
      case 'ls': return ok(keys(S.files).join('  '));
      case 'rm': { var rf = t.slice(1).filter(function (x) { return x[0] !== '-'; }); for (var j = 0; j < rf.length; j++) { if (S.files[rf[j]] === undefined) return fail('rm: cannot remove \'' + rf[j] + '\': No such file or directory'); delete S.files[rf[j]]; } return ok(); }
      case 'cd': case 'mkdir': return fail(t[0] + ': this lab keeps everything in one folder, so you do not need ' + t[0] + '.');
      case 'pwd': return ok('/home/student/project');
      case 'help': return ok(HELP_MSG);
    }
    return fail(t[0] + ': command not found. Type help to see what this lab supports.');
  }
  function exec(line) {
    var parts = splitChain(line), out = [], bad = false;
    for (var i = 0; i < parts.length; i++) {
      var r = one(parts[i]); if (r.out) out.push(r.out); if (r.err) { bad = true; break; }
    }
    return { out: out.join('\n'), err: bad };
  }

  /* ---------- views for the interface and the checkers ---------- */
  function inspect() {
    var H = headTree();
    return {
      inited: S.inited, files: copy(S.files), index: copy(S.index), head: copy(H), branches: copy(S.branches), HEAD: copy(S.HEAD), current: curName(),
      commits: S.order.map(function (h) { return S.commits[h]; }), remote: S.remote ? { url: S.remote.url, branches: copy(S.remote.branches) } : null,
      remotes: copy(S.remotes), remoteRefs: copy(S.remoteRefs), config: { global: copy(S.config.global), local: copy(S.config.local) }, merge: S.merge, initial: S.initial
    };
  }
  function teammatePush(branch) {
    if (!S.remote) return null;
    var br = branch || 'main', cur = S.remote.branches[br]; if (!cur) return null;
    var t = copy(S.commits[cur].tree); t['TEAMMATE.md'] = (t['TEAMMATE.md'] ? t['TEAMMATE.md'] + '\n' : '') + 'Updated by a teammate (' + (S.seq + 1) + ')';
    S.seq++; var h = hash('teammate|' + S.seq);
    S.commits[h] = { hash: h, parents: [cur], tree: t, msg: 'Teammate update', seq: S.seq, author: 'Teammate <team@example.com>', date: stamp(S.seq) }; S.order.push(h);
    S.remote.branches[br] = h; return h;
  }
  function setFile(name, text) { S.files[name] = text; }
  function conflictsOpen() { return S.merge ? S.merge.conflicts.slice() : []; }
  function ancestorsOf(h) { return ancestors(h); }
  function api() { return { exec: exec, inspect: inspect, teammatePush: teammatePush, setFile: setFile, conflictsOpen: conflictsOpen, ancestors: ancestorsOf, isAncestor: isAncestor, resolve: resolve }; }
  if (opts.files) Object.keys(opts.files).forEach(function (f) { S.files[f] = opts.files[f]; });
  return api();
}
if (typeof module !== 'undefined') module.exports = { createGit: createGit };
