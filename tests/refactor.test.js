/* Checks the refactoring lab data: every model answer compiles, and the two algorithm substitutions are equivalent. */
var fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
var D = require('../src/data-refactor.js'), R = D.REFACTOR, fail = 0;
function ok(c, m) { if (!c) { console.log('FAIL', m); fail++; } else console.log('ok  ', m); }

ok(R.length >= 9, 'has the past-paper snippets (' + R.length + ')');
R.forEach(function (r) {
  ok(r.needs.length > 0 && r.model && r.code && r.src, r.id + ' has code, needs and a model');
  r.needs.forEach(function (n) { if (D.RF_TECH.indexOf(n[0]) < 0) { console.log('FAIL', r.id, 'unknown technique', n[0]); fail++; } });
});

/* the algorithm claims */
function origMatches(k) { var n = 1; for (var i = 1; i <= k; i++) for (var j = 1; j <= k; j++) { if (i == j) n = n + 0; else n = n + 1; } return Math.trunc(n / 2); }
var same = true; for (var k = 0; k <= 60; k++) if (origMatches(k) !== Math.trunc(k * (k - 1) / 2)) same = false;
ok(same, 'Summer 2025: loops equal k(k-1)/2 for k = 0..60');
function origPrimeSum(x) { var y = 0; for (var i = 2; i <= x; i++) { var z = 0; for (var j = 1; j <= i; j++) if (i % j == 0) z++; if (z == 2) y += i; } return y; }
function newPrimeSum(l) { var s = 0; for (var c = 2; c <= l; c++) { var p = true; for (var d = 2; d * d <= c; d++) if (c % d == 0) { p = false; break; } if (p) s += c; } return s; }
same = true; for (var m = 0; m <= 300; m++) if (origPrimeSum(m) !== newPrimeSum(m)) same = false;
ok(same, 'Fall 2025: prime sum equal for limits 0..300');

/* every model compiles */
var hasJava = false; try { cp.execSync('javac -version', { stdio: 'ignore' }); hasJava = true; } catch (e) { }
if (!hasJava) console.log('skip javac not installed: model answers not compiled');
else R.forEach(function (r) {
  var dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rf-')), src = r.model.replace(/^public (abstract )?class/gm, '$1class');
  fs.writeFileSync(path.join(dir, 'M.java'), src);
  try { cp.execSync('javac -d "' + dir + '" "' + path.join(dir, 'M.java') + '"', { stdio: 'pipe' }); ok(true, r.id + ' model compiles'); }
  catch (e) { ok(false, r.id + ' model compiles: ' + String(e.stderr).split('\n').slice(0, 4).join(' | ')); }
});
console.log(fail ? fail + ' failed' : 'all refactoring checks pass');
process.exit(fail ? 1 : 0);
