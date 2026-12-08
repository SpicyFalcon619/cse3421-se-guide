/* Kanban board with a WIP limit, and the spiral walk-through. */
SE_WIDGETS.kanban = function (el) {
  var LIMIT = 3, COLS = [['todo', 'To-Do'], ['prog', 'In-Progress'], ['valid', 'Validation'], ['done', 'Done']];
  var TITLES = ['Login page', 'Search books', 'Shopping cart', 'Payment', 'Order history', 'Reviews', 'Wish list', 'Email receipts'], cards, day, msg;
  function reset() { cards = TITLES.map(function (t, i) { return { id: i, t: t, col: 'todo', start: null, end: null }; }); day = 0; msg = 'Click a card to pull it one column to the right.'; draw(); }
  function wip() { return cards.filter(function (c) { return c.col === 'prog'; }).length; }
  function move(c) {
    var i = COLS.map(function (x) { return x[0]; }).indexOf(c.col);
    if (i >= 3) return;
    var to = COLS[i + 1][0];
    if (to === 'prog' && wip() >= LIMIT) { msg = 'Blocked: In-Progress already holds ' + LIMIT + ' cards, which is the WIP limit. Finish something first (move a card to Validation), then pull.'; draw(true); return; }
    if (to === 'prog') c.start = day;
    if (to === 'done') c.end = day;
    c.col = to; msg = '"' + c.t + '" moved to ' + COLS[i + 1][1] + '.'; draw();
  }
  function draw(blocked) {
    var done = cards.filter(function (c) { return c.col === 'done'; }), cyc = done.length ? done.reduce(function (a, c) { return a + (c.end - c.start); }, 0) / done.length : null;
    el.innerHTML = '<div class="card wd kb"><div class="wd-bar"><button class="btn" type="button" data-k="day">Next day</button><button class="btn" type="button" data-k="reset">Reset</button><span class="kb-day">Day ' + day + '</span></div>' +
      '<div class="kb-board">' + COLS.map(function (col) {
        var list = cards.filter(function (c) { return c.col === col[0]; });
        return '<div class="kb-col' + (col[0] === 'prog' && wip() >= LIMIT ? ' full' : '') + '"><h4>' + col[1] + (col[0] === 'prog' ? '<span class="kb-lim">' + wip() + ' of ' + LIMIT + '</span>' : '<span class="kb-lim">' + list.length + '</span>') + '</h4>' +
          list.map(function (c) { return '<button type="button" class="kb-card" data-c="' + c.id + '"' + (col[0] === 'done' ? ' disabled' : '') + '>' + seEsc(c.t) + (c.start !== null && col[0] !== 'todo' ? '<small>' + (col[0] === 'done' ? 'took ' + (c.end - c.start) + ' day(s)' : 'started day ' + c.start) + '</small>' : '') + '</button>'; }).join('') + '</div>';
      }).join('') + '</div>' +
      '<div class="kb-stats"><div><b>' + wip() + ' of ' + LIMIT + '</b><span>WIP count</span></div><div><b>' + done.length + '</b><span>Throughput (cards done)</span></div><div><b>' + (cyc === null ? 'none yet' : cyc.toFixed(1) + ' days') + '</b><span>Average cycle time</span></div></div>' +
      '<p class="kb-msg' + (blocked ? ' bad' : '') + '" aria-live="polite">' + seEsc(msg) + '</p></div>';
  }
  el.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.c !== undefined) move(cards[+b.dataset.c]);
    else if (b.dataset.k === 'day') { day++; msg = 'A day passes. Cycle time grows for everything in progress.'; draw(); }
    else if (b.dataset.k === 'reset') reset();
  });
  reset();
};

SE_WIDGETS.spiral = function (el) {
  var Q = ['Planning', 'Risk analysis', 'Development', 'Review'], QC = ['var(--S)', 'var(--R)', 'var(--G)', 'var(--W)'], START = [180, 270, 0, 90];
  var LOOPS = [
    { name: 'First spiral: planning and requirements', t: [
      'Gather the basic requirements for the e-commerce site: product listings, a shopping cart and payment options.',
      'Identify the first risks, such as security issues and scalability concerns, and decide to build a simple prototype to test them.',
      'Build the prototype: a home page with a basic product catalogue.',
      'Users try it; the team spots the first design problems and plans the next loop.'] },
    { name: 'Second spiral: risk analysis and refining the design', t: [
      'Add more features and plan the fixes for the problems found in the first prototype.',
      'Verify secure payment processing and test how the site copes with more users.',
      'Build a basic shopping cart and a user registration system.',
      'Run tests with dummy transactions to check security; collect feedback.'] },
    { name: 'Third spiral: detailed implementation', t: [
      'Plan the advanced features: order tracking, customer reviews and a search function.',
      'Revisit the remaining risks, especially scalability as the number of users grows.',
      'Implement the advanced features.',
      'Test with large orders, especially in busy times like sales or holidays; feedback again.'] },
    { name: 'Final spiral: full deployment', t: [
      'Plan the full implementation and the launch.',
      'Watch the last risks, such as possible crashes and user feedback issues.',
      'Fully implement and test the whole site properly.',
      'Launch to the public, and keep monitoring and dealing with any remaining risk.'] }
  ], step = 0, CX = 170, CY = 170;
  function pt(a, r) { var t = a * Math.PI / 180; return (CX + r * Math.cos(t)).toFixed(1) + ' ' + (CY + r * Math.sin(t)).toFixed(1); }
  function arc(loop, q) {
    var r0 = 26 + loop * 33, r1 = r0 + 29, a0 = START[q] + 2, a1 = START[q] + 88;
    return 'M ' + pt(a0, r1) + ' A ' + r1 + ' ' + r1 + ' 0 0 1 ' + pt(a1, r1) + ' L ' + pt(a1, r0) + ' A ' + r0 + ' ' + r0 + ' 0 0 0 ' + pt(a0, r0) + ' Z';
  }
  function draw() {
    var loop = Math.floor(step / 4), q = step % 4, svg = '<svg class="sp-svg" viewBox="0 0 340 340" role="img" aria-label="Spiral model, loop ' + (loop + 1) + ' of 4, ' + Q[q] + '">';
    for (var l = 0; l < 4; l++) for (var k = 0; k < 4; k++) {
      var idx = l * 4 + k, cls = 'sp-a' + (idx === step ? ' cur' : idx < step ? ' past' : '');
      svg += '<path class="' + cls + '" style="--c:' + QC[k] + '" d="' + arc(l, k) + '" data-i="' + idx + '"><title>Loop ' + (l + 1) + ', ' + Q[k] + '</title></path>';
    }
    svg += '<line x1="' + CX + '" y1="8" x2="' + CX + '" y2="332" class="sp-ax"/><line x1="8" y1="' + CY + '" x2="332" y2="' + CY + '" class="sp-ax"/>';
    [[10, 22, 'start', 0], [330, 22, 'end', 1], [330, 332, 'end', 2], [10, 332, 'start', 3]].forEach(function (p) { svg += '<text x="' + p[0] + '" y="' + p[1] + '" text-anchor="' + p[2] + '" class="sp-q" style="fill:' + QC[p[3]] + '">' + (p[3] + 1) + '. ' + Q[p[3]] + '</text>'; });
    svg += '</svg>';
    el.innerHTML = '<div class="card wd sp"><div class="sp-grid">' + svg + '<div class="sp-info"><div class="sp-loop">Loop ' + (loop + 1) + ' of 4</div><h4>' + seEsc(LOOPS[loop].name) + '</h4><div class="sp-step" style="--c:' + QC[q] + '"><b>' + (q + 1) + '. ' + Q[q] + '</b><p>' + seEsc(LOOPS[loop].t[q]) + '</p></div>' +
      '<div class="gl-row"><button class="btn" type="button" data-p="prev"' + (step === 0 ? ' disabled' : '') + '>Previous</button><button class="btn pri" type="button" data-p="next"' + (step === 15 ? ' disabled' : '') + '>Next</button><button class="btn" type="button" data-p="reset">Start again</button></div>' +
      '<p class="sp-note">Each loop has the same four steps. Every pass gives a bigger, safer version of the software. Click any piece of the spiral to jump to it. The story follows the e-commerce example in the slides.</p></div></div></div>';
  }
  el.addEventListener('click', function (e) {
    var a = e.target.closest('path[data-i]'), b = e.target.closest('button');
    if (a) { step = +a.dataset.i; draw(); return; }
    if (!b) return;
    if (b.dataset.p === 'next' && step < 15) step++; else if (b.dataset.p === 'prev' && step > 0) step--; else if (b.dataset.p === 'reset') step = 0; else return;
    draw();
  });
  draw();
};
