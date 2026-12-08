// Every past Q1 task: the model solution must pass its own checks, and the checks must fail on an empty attempt.
const assert = require('assert');
global.createGit = require('../src/git-engine.js').createGit;
const { GIT_TASKS, buildTaskRepo, runTaskChecks } = require('../src/data-git-tasks.js');
let passed = 0;
GIT_TASKS.forEach(task => {
  try {
    const g = buildTaskRepo(task);
    task.model.forEach(line => { const r = g.exec(line); if (r.err) throw new Error('"' + line + '" -> ' + r.out.split('\n')[0]); });
    const res = runTaskChecks(task, g), bad = res.filter(r => !r[1]);
    if (bad.length) throw new Error('model fails: ' + bad.map(b => b[0]).join(' | '));
    const blank = runTaskChecks(task, buildTaskRepo(task));
    assert.ok(blank.some(r => !r[1]), 'checks pass on an empty attempt');
    passed++;
  } catch (e) { console.log('FAIL ' + task.paper + ': ' + e.message); process.exitCode = 1; }
});
console.log(passed + ' of ' + GIT_TASKS.length + ' Git tasks verified');
