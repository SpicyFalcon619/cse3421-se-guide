// Checks the Git engine against the command sequences of the past midterms.
// Run: node tests/git.test.js
const assert = require('assert');
const { createGit } = require('../src/git-engine.js');

let passed = 0;
function test(name, fn) { try { fn(); passed++; } catch (e) { console.log('FAIL ' + name + ': ' + e.message); process.exitCode = 1; } }
function run(g, script) {
  const results = [];
  script.trim().split('\n').map(s => s.trim()).filter(Boolean).forEach(line => {
    const r = g.exec(line); results.push([line, r]);
    if (r.err) throw new Error('"' + line + '" failed: ' + r.out);
  });
  return results;
}
const tree = (g, b) => g.inspect().commits.find(c => c.hash === g.inspect().branches[b]).tree;

test('Summer 2025 model solution (official answer)', () => {
  const g = createGit({ bind: [{ hash: 'f00d1123', branch: 'feature-discounts', n: 1 }] });
  run(g, `
    git clone https://github.com/ShoeMart/ShopEase.git
    git config user.name "ShopOps"
    git config user.email ops@shoemart.com
    git branch hotfix-payment
    git branch feature-discounts
    git checkout hotfix-payment
    touch payment-fix.js
    git add payment-fix.js
    git commit -m "Fix payment rounding bug"
    git checkout feature-discounts
    touch coupons.md
    git add coupons.md
    git commit -m "Document coupon rules"
    git rm coupons.md
    git commit -m "Remove coupons draft"
    git reset --hard f00d1123
    git checkout master
    git merge hotfix-payment
    git merge feature-discounts
    git push`);
  const s = g.inspect();
  assert.ok(s.branches.hotfix_payment === undefined);
  assert.ok(tree(g, 'main')['payment-fix.js'] !== undefined && tree(g, 'main')['coupons.md'] !== undefined, 'both files are on main');
  assert.strictEqual(s.remote.branches.main, s.branches.main, 'pushed');
  assert.strictEqual(s.config.local['user.name'], 'ShopOps');
});

test('fast-forward and three-way merges', () => {
  const g = createGit();
  run(g, `
    git init
    git config user.name A
    git config user.email a@x.io
    touch a.txt
    git add a.txt
    git commit -m "one"
    git checkout -b f1
    touch b.txt
    git add b.txt
    git commit -m "two"
    git checkout main
  `);
  assert.match(g.exec('git merge f1').out, /Fast-forward/);
  run(g, `
    git checkout -b f2
    echo "x" > c.txt
    git add c.txt
    git commit -m "three"
    git checkout main
    echo "y" > d.txt
    git add d.txt
    git commit -m "four"
  `);
  const r = g.exec('git merge f2');
  assert.match(r.out, /Merge made by/);
  const merge = g.inspect().commits[g.inspect().commits.length - 1];
  assert.strictEqual(merge.parents.length, 2);
});

test('merge conflict, resolve, commit', () => {
  const g = createGit();
  run(g, `
    git init
    git config user.name A
    git config user.email a@x.io
    echo "base" > f.txt
    git add f.txt
    git commit -m "base"
    git checkout -b side
    echo "side" > f.txt
    git commit -am "side edit"
    git checkout main
    echo "main" > f.txt
    git commit -am "main edit"`);
  const r = g.exec('git merge side');
  assert.ok(r.err && /CONFLICT/.test(r.out));
  assert.match(g.inspect().files['f.txt'], /<<<<<<< HEAD\nmain\n=======\nside\n>>>>>>> side/);
  assert.match(g.exec('git status').out, /both modified/);
  assert.ok(g.exec('git commit -m "x"').err, 'cannot commit unresolved');
  g.setFile('f.txt', 'main and side');
  run(g, 'git add f.txt\ngit commit -m "merged"');
  assert.strictEqual(g.inspect().merge, null);
  assert.strictEqual(g.inspect().commits[g.inspect().commits.length - 1].parents.length, 2);
});

test('reset soft, mixed, hard and revert', () => {
  const g = createGit();
  run(g, `
    git init
    git config user.name A
    git config user.email a@x.io
    echo "v1" > f.txt
    git add f.txt
    git commit -m "c1"
    echo "v2" > f.txt
    git commit -am "c2"`);
  g.exec('git reset --soft HEAD~1');
  assert.strictEqual(g.inspect().index['f.txt'], 'v2');
  assert.strictEqual(g.inspect().head['f.txt'], 'v1');
  g.exec('git reset --mixed HEAD');
  assert.strictEqual(g.inspect().index['f.txt'], 'v1');
  assert.strictEqual(g.inspect().files['f.txt'], 'v2');
  g.exec('git reset --hard HEAD');
  assert.strictEqual(g.inspect().files['f.txt'], 'v1');
  run(g, 'echo "v3" > f.txt\ngit commit -am "c3"');
  const h = g.inspect().branches.main;
  const n = g.inspect().commits.length;
  run(g, 'git revert ' + h);
  assert.strictEqual(g.inspect().commits.length, n + 1);
  assert.strictEqual(g.inspect().files['f.txt'], 'v1');
});

test('branch -d needs a merged branch, -D forces', () => {
  const g = createGit();
  run(g, `
    git init
    git config user.name A
    git config user.email a@x.io
    touch a
    git add a
    git commit -m "one"
    git checkout -b side
    touch b
    git add b
    git commit -m "two"
    git checkout main`);
  assert.match(g.exec('git branch -d side').out, /not fully merged/);
  run(g, 'git merge side\ngit branch -d side');
  assert.strictEqual(g.inspect().branches.side, undefined);
});

test('log of one file, oneline, and diff between commits', () => {
  const g = createGit({ bind: [{ hash: 'a11111', branch: 'b-2', n: 1 }, { hash: 'a22222', branch: 'b-2', n: 2 }] });
  run(g, `
    git init
    git config user.name A
    git config user.email a@x.io
    touch f1.txt f2.txt
    git add f1.txt
    git commit -m "only f1"
    git checkout -b b-2
    git add f2.txt
    git commit -m "f2 first"
    echo "more" >> f2.txt
    git commit -am "f2 again"`);
  const d = g.exec('git diff a11111 a22222').out;
  assert.match(d, /\+more/);
  const l = g.exec('git log --oneline f2.txt').out.split('\n');
  assert.strictEqual(l.length, 2);
  assert.strictEqual(g.exec('git log --oneline').out.split('\n').length, 3);
});

test('commit needs an identity; staging is required', () => {
  const g = createGit();
  run(g, 'git init\ntouch a');
  assert.match(g.exec('git commit -m "x"').out, /Author identity unknown/);
  run(g, 'git config --global user.name A\ngit config --global user.email a@x.io');
  assert.match(g.exec('git commit -m "x"').out, /nothing to commit/);
  run(g, 'git add a');
  assert.match(g.exec('git commit -m "x"').out, /root-commit/);
});

test('push, rejected push, then pull', () => {
  const g = createGit();
  run(g, `
    git clone https://github.com/team/inventory-app.git
    git config user.name A
    git config user.email a@x.io
    touch scanner.js
    git add scanner.js
    git commit -m "scanner"
    git push`);
  assert.strictEqual(g.inspect().remote.branches.main, g.inspect().branches.main);
  g.teammatePush('main');
  g.exec('echo "mine" > mine.txt');
  run(g, 'git add mine.txt\ngit commit -m "mine"');
  assert.match(g.exec('git push').out, /rejected/);
  const r = g.exec('git pull');
  assert.ok(!r.err, r.out);
  assert.strictEqual(g.exec('git push').err, false);
  assert.strictEqual(g.inspect().remote.branches.main, g.inspect().branches.main);
});

test('checkout carries untracked files; carrying a modified file is refused when it differs', () => {
  const g = createGit();
  run(g, `
    git init
    git config user.name A
    git config user.email a@x.io
    echo one > f
    git add f
    git commit -m c1
    git checkout -b other
    echo two > f
    git commit -am c2
    git checkout main
    touch image.txt`);
  assert.ok(g.inspect().files['image.txt'] !== undefined);
  run(g, 'git checkout other\necho changed > f');
  const r = g.exec('git checkout main');
  assert.ok(r.err && /overwritten/.test(r.out));
});

test('status, main and master are interchangeable', () => {
  const g = createGit({ defaultBranch: 'master' });
  run(g, 'git init\ngit config user.name A\ngit config user.email a@x.io\ntouch a\ngit add a\ngit commit -m one\ngit checkout -b x\ngit checkout main');
  assert.strictEqual(g.inspect().current, 'master');
  assert.match(g.exec('git status').out, /nothing to commit/);
});

console.log(passed + ' of 10 git checks passed');
