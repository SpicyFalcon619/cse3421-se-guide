  /* ---------- page heroes: numbered kicker, meta line, actions, and a plate ---------- */
  var META = {
    start: '33 pages &middot; about 8 hours with practice', midterm: '10 min',
    waterfall: '15 min', agile: '15 min', xp: '25 min', scrum: '25 min', kanban: '20 min', spiral: '15 min', choose: '20 min',
    requirements: '25 min', docs: '15 min',
    'git-concepts': '15 min', 'git-commands': '20 min', 'git-branch': '20 min', 'git-undo': '15 min', 'git-remote': '15 min', 'git-exam': '25 min', 'git-lab': 'any time',
    'api-basics': '15 min', 'api-styles': '20 min', 'api-lab': 'any time',
    'sec-basics': '25 min', 'sec-creds': '20 min', 'sec-attacks': '25 min', 'sec-tokens': '25 min', 'sec-lab': 'any time',
    'refactor-why': '15 min', 'refactor-catalog': '30 min', 'refactor-lab': 'any time',
    papers: '60 min', trainer: 'any time', quiz: '20 min', mock: '90 min', cheat: '10 min'
  };
  var ROUTE = [
    { k: 'M', t: 'Models', to: 'waterfall', pages: ['waterfall', 'agile', 'xp', 'scrum', 'kanban', 'spiral', 'choose'] },
    { k: 'R', t: 'Requirements', to: 'requirements', pages: ['requirements', 'docs'] },
    { k: 'G', t: 'Git', to: 'git-concepts', pages: ['git-concepts', 'git-commands', 'git-branch', 'git-undo', 'git-remote', 'git-exam', 'git-lab'] },
    { k: 'A', t: 'API', to: 'api-basics', pages: ['api-basics', 'api-styles', 'api-lab'] },
    { k: 'S', t: 'Security', to: 'sec-basics', pages: ['sec-basics', 'sec-creds', 'sec-attacks', 'sec-tokens', 'sec-lab'] },
    { k: 'Rf', t: 'Refactoring', to: 'refactor-why', pages: ['refactor-why', 'refactor-catalog', 'refactor-lab'] },
    { k: '30', t: 'Exam', to: 'papers', pages: ['papers', 'trainer', 'quiz', 'mock', 'cheat'] }
  ];
  function routeSVG() {
    var d = doneSet(), W = 92 + (ROUTE.length - 1) * 72, H = 250, xs = [], o = '<svg class="ill route" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The midterm as a route">';
    ROUTE.forEach(function (r, i) { xs.push([46 + i * 72, i % 2 ? 150 : 70]); });
    o += '<g class="d">';
    for (var i = 0; i < ROUTE.length - 1; i++) o += '<path style="--i:' + i + '" d="M' + xs[i][0] + ' ' + xs[i][1] + ' L' + xs[i + 1][0] + ' ' + xs[i + 1][1] + '"/>';
    o += '</g>';
    ROUTE.forEach(function (r, i) {
      var n = r.pages.filter(function (p) { return d[p]; }).length, st = n === r.pages.length ? 'done' : n ? 'open' : '', x = xs[i][0], y = xs[i][1];
      if (i === ROUTE.length - 1) st += ' goal';
      o += '<a href="#' + r.to + '" class="rnode ' + st + '"><circle cx="' + x + '" cy="' + y + '" r="22"/>' + (i === ROUTE.length - 1 ? '<circle class="ring" cx="' + x + '" cy="' + y + '" r="27"/>' : '') +
        '<text class="k" x="' + x + '" y="' + (y + 1) + '">' + r.k + '</text><text class="s" x="' + x + '" y="' + (y + (i % 2 ? 42 : -32)) + '">' + r.t + '</text>' +
        '<text class="c" x="' + x + '" y="' + (y + (i % 2 ? 56 : -46)) + '">' + n + '/' + r.pages.length + '</text></a>';
    });
    o += '<path id="routepath" class="rpath" d="M' + xs.map(function (x) { return x[0] + ' ' + x[1]; }).join(' L') + '"/><circle class="trav" r="6"><animateMotion dur="11s" repeatCount="indefinite" rotate="auto"><mpath href="#routepath"/></animateMotion></circle>';
    return o + '</svg>';
  }
  function box(x, y, w, h, i, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" style="--i:' + i + '"/>'; }
  var PLATES = {
    'git-concepts': ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="Working directory, staging area, repository"><g class="d">' + box(20, 70, 130, 80, 0) + box(195, 70, 130, 80, 1) + box(370, 70, 130, 80, 2, 'o') +
      '<path d="M150 110 H195 M325 110 H370" style="--i:3"/><path class="t" d="M180 100 L195 110 L180 120 M355 100 L370 110 L355 120" style="--i:4"/></g><g class="f"><text class="s" x="85" y="115" text-anchor="middle">working</text><text class="s" x="260" y="115" text-anchor="middle">staging</text><text class="s ox" x="435" y="115" text-anchor="middle">repository</text><text class="s" x="172" y="98" text-anchor="middle">add</text><text class="s" x="347" y="98" text-anchor="middle">commit</text></g></svg>', 'Three places, two commands. Almost every Git question comes back to this picture.'],
    scrum: ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="The Scrum cycle"><g class="d"><circle cx="260" cy="110" r="70" style="--i:0"/><path class="o" d="M260 40 A70 70 0 0 1 330 110" style="--i:1"/>' + box(40, 80, 110, 60, 2) + box(370, 80, 110, 60, 3) +
      '<path d="M150 110 H190 M330 110 H370" style="--i:4"/></g><g class="f"><text class="s" x="95" y="115" text-anchor="middle">backlog</text><text class="s ox" x="260" y="115" text-anchor="middle">sprint</text><text class="s" x="425" y="115" text-anchor="middle">increment</text></g></svg>', 'A product backlog goes in, a sprint runs in a time box, a working increment comes out.'],
    spiral: ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="The spiral model"><g class="d"><path d="M260 110 m0 -14 a14 14 0 0 1 14 14 a28 28 0 0 1 -28 28 a42 42 0 0 1 -42 -42 a56 56 0 0 1 56 -56 a70 70 0 0 1 70 70" style="--i:0"/><path class="t" d="M260 20 V200 M170 110 H350" style="--i:1"/></g><g class="f"><text class="s" x="215" y="40" text-anchor="middle">planning</text><text class="s ox" x="330" y="40" text-anchor="middle">risk analysis</text><text class="s" x="330" y="190" text-anchor="middle">development</text><text class="s" x="205" y="190" text-anchor="middle">review</text></g></svg>', 'Four steps in every loop, and the risk step is the one that decides.'],
    kanban: ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="A Kanban board"><g class="d">' + box(30, 30, 100, 160, 0) + box(150, 30, 100, 160, 1) + box(270, 30, 100, 160, 2) + box(390, 30, 100, 160, 3, 'o') +
      '<path class="t" d="M45 60 H115 M45 90 H115 M165 60 H235 M285 60 H355 M285 90 H355 M405 60 H475" style="--i:4"/></g><g class="f"><text class="s" x="80" y="48" text-anchor="middle">to do</text><text class="s" x="200" y="48" text-anchor="middle">in progress</text><text class="s" x="320" y="48" text-anchor="middle">validation</text><text class="s ox" x="440" y="48" text-anchor="middle">done</text></g></svg>', 'Columns, cards and a limit on work in progress: stop starting, start finishing.'],
    'sec-basics': ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="The CIA triad"><g class="d"><path d="M260 28 L420 190 H100 Z" style="--i:0"/><circle cx="260" cy="28" r="8" style="--i:1"/><circle cx="420" cy="190" r="8" class="o" style="--i:2"/><circle cx="100" cy="190" r="8" style="--i:3"/></g><g class="f"><text class="s" x="260" y="18" text-anchor="middle">confidentiality</text><text class="s ox" x="445" y="212" text-anchor="middle">availability</text><text class="s" x="75" y="212" text-anchor="middle">integrity</text></g></svg>', 'Who can read it, who can change it, and whether it works when needed.'],
    'api-basics': ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="Client, API and service"><g class="d">' + box(20, 70, 120, 80, 0) + box(200, 40, 120, 140, 1, 'o') + box(380, 70, 120, 80, 2) + '<path d="M140 100 H200 M320 100 H380 M380 130 H320 M200 130 H140" style="--i:3"/></g><g class="f"><text class="s" x="80" y="115" text-anchor="middle">client</text><text class="s ox" x="260" y="115" text-anchor="middle">API contract</text><text class="s" x="440" y="115" text-anchor="middle">service</text></g></svg>', 'The client sees only the contract. The service can change behind it.'],
    'refactor-why': ['<svg class="ill" viewBox="0 0 520 220" role="img" aria-label="Before and after refactoring"><g class="d">' + box(30, 40, 180, 140, 0) + box(310, 40, 80, 60, 1, 'o') + box(310, 120, 80, 60, 2, 'o') + box(410, 40, 80, 140, 3, 'o') + '<path d="M210 110 H300" style="--i:4"/></g><g class="f"><text class="s" x="120" y="115" text-anchor="middle">one tangled class</text><text class="s" x="255" y="102" text-anchor="middle">same behaviour</text></g></svg>', 'The outside behaviour stays the same. Only the inside gets easier to understand and change.']
  };
  function autoPlate() { return null; }
