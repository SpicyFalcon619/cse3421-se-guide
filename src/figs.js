/* Diagrams for the topic slides, drawn as inline SVG with the site's colours (so they follow the theme).
   Helpers: B box, C circle, L straight arrow, Q curved arrow, T text, S svg wrapper. Colour classes: s blue, w amber, a teal, g green, r red, m ghost. */
var FIG = {};
(function () {
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function T(x, y, s, cls, anchor) { return '<text class="' + (cls || 'ft') + '" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" dominant-baseline="central">' + esc(s) + '</text>'; }
  function B(x, y, w, h, lines, col, o) {
    o = o || {}; var l = Array.isArray(lines) ? lines : String(lines).split('|'), lh = 17, y0 = y + h / 2 - (l.length - 1) * lh / 2;
    var out = '<rect class="fb ' + (col || '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.r || 9) + '"/>';
    l.forEach(function (s, i) { var bold = o.bold || (i === 0 && l.length > 1 && !o.nobold) || (l.length === 1 && !o.nobold && o.bold !== false); out += '<text class="ft' + (bold ? ' ftb' : '') + (o.mono && i > 0 ? ' ftm' : '') + '" x="' + (x + w / 2) + '" y="' + (y0 + i * lh) + '" text-anchor="middle" dominant-baseline="central">' + esc(s) + '</text>'; });
    return out;
  }
  function C(cx, cy, r, s, col) { return '<circle class="fb ' + (col || '') + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>' + (s !== undefined && s !== '' ? T(cx, cy, s, 'ft ftb') : ''); }
  function head(x2, y2, a, c) {
    var hs = 9, p1 = [x2 - hs * Math.cos(a) + hs * .5 * Math.sin(a), y2 - hs * Math.sin(a) - hs * .5 * Math.cos(a)], p2 = [x2 - hs * Math.cos(a) - hs * .5 * Math.sin(a), y2 - hs * Math.sin(a) + hs * .5 * Math.cos(a)];
    return '<polygon class="fh ' + (c || '') + '" points="' + x2 + ',' + y2 + ' ' + p1[0].toFixed(1) + ',' + p1[1].toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1) + '"/>';
  }
  function L(x1, y1, x2, y2, c, dash) {
    var a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - Math.cos(a) * 8, by = y2 - Math.sin(a) * 8;
    return '<line class="fl ' + (c || '') + (dash ? ' dash' : '') + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '"/>' + head(x2, y2, a, c);
  }
  function Q(x1, y1, cx, cy, x2, y2, c, dash) {
    var a = Math.atan2(y2 - cy, x2 - cx), bx = x2 - Math.cos(a) * 8, by = y2 - Math.sin(a) * 8;
    return '<path class="fl ' + (c || '') + (dash ? ' dash' : '') + '" d="M' + x1 + ' ' + y1 + ' Q' + cx + ' ' + cy + ' ' + bx.toFixed(1) + ' ' + by.toFixed(1) + '"/>' + head(x2, y2, a, c);
  }
  function S(w, h, label, body) { return '<svg class="fig" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '"><title>' + esc(label) + '</title>' + body + '</svg>'; }
  function life(x, y1, y2) { return '<line class="fl m dash" x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '"/>'; }

  /* ---------- process models ---------- */
  FIG.waterfall = function () {
    var names = [['1 System', 'requirements'], ['2 Software', 'requirements'], ['3 Analysis'], ['4 Program', 'design'], ['5 Coding'], ['6 Testing'], ['7 Operations']], o = '', w = 118, h = 46, gx = 104, gy = 44;
    names.forEach(function (n, i) { o += B(10 + i * gx, 12 + i * gy, w, h, n, 's', { bold: true }); if (i < 6) o += Q(10 + i * gx + w, 12 + i * gy + h / 2, 10 + (i + 1) * gx + w / 2, 12 + i * gy + h / 2, 10 + (i + 1) * gx + w / 2, 12 + (i + 1) * gy, 's'); });
    o += B(10, 212, 300, 56, ['Each phase ends with documents and a review', 'The customer sees the product only at the end'], 'w', { nobold: true });
    o += B(10, 278, 300, 56, ['In theory there is no going back up the steps', 'In practice late problems force it, and it is costly'], 'r', { nobold: true });
    return S(770, 346, 'Waterfall: seven phases in a straight line, each finished and approved before the next; going back is costly', o);
  };
  FIG.agile = function () {
    var o = T(10, 42, 'Waterfall', 'ft ftb', 'start');
    ['Requirements', 'Analysis', 'Design', 'Coding', 'Testing'].forEach(function (b, i) { o += B(110 + i * 90, 20, 84, 44, b, 's', { bold: false }); });
    o += B(562, 20, 148, 44, ['Operations', 'customer sees it'], 'g');
    o += T(110, 84, 'One big delivery, feedback only at the very end', 'fts', 'start');
    o += T(10, 164, 'Agile', 'ft ftb', 'start');
    for (var i = 0; i < 4; i++) { var x = 110 + i * 152; o += B(x, 138, 112, 40, 'Build a bit', 'a', { bold: false }) + L(x + 56, 178, x + 56, 204) + B(x, 204, 112, 34, 'Feedback', 'g', { bold: false }); if (i < 3) o += L(x + 112, 221, x + 152, 160, 'm'); }
    o += T(110, 258, 'Small deliveries, feedback after every cycle, changes welcome', 'fts', 'start');
    o += L(10, 282, 706, 282, 'm') + T(690, 298, 'time', 'fts', 'end');
    return S(720, 306, 'Waterfall delivers once at the end; Agile delivers a little and gets feedback again and again', o);
  };
  FIG.iterincr = function () {
    var o = T(10, 36, 'Waterfall', 'ft ftb', 'start') + B(120, 14, 410, 44, 'All the phases once, one after another', 's', { bold: false }) + L(530, 36, 560, 36) + B(560, 14, 190, 44, 'one delivery at the end', 'g', { bold: false });
    o += T(10, 118, 'Iterative', 'ft ftb', 'start') + B(120, 90, 170, 56, ['Round 1', 'a rough version'], 'm') + L(290, 118, 320, 118) + B(320, 90, 170, 56, ['Round 2', 'the same, better'], 'a') + L(490, 118, 520, 118) + B(520, 90, 170, 56, ['Round 3', 'better again'], 'g');
    o += T(120, 164, 'the same whole product gets better each round: quality grows', 'fts', 'start');
    o += T(10, 224, 'Incremental', 'ft ftb', 'start') + B(120, 196, 130, 56, ['Increment 1', 'a finished piece'], 's') + T(262, 224, '+', 'ft ftb') + B(274, 196, 130, 56, ['Increment 2', 'another piece'], 's') + T(416, 224, '+', 'ft ftb') + B(428, 196, 130, 56, ['Increment 3', 'another piece'], 's') + L(558, 224, 590, 224) + B(590, 196, 160, 56, ['The whole product', 'built piece by piece'], 'g');
    o += T(120, 270, 'the product grows by finished, working pieces: size grows', 'fts', 'start');
    o += T(10, 330, 'Agile, Scrum,', 'ft ftb', 'start') + T(10, 348, 'Spiral', 'ft ftb', 'start') + B(120, 306, 170, 56, ['Cycle 1', 'add piece 1'], 'w') + L(290, 334, 310, 334) + B(310, 306, 170, 56, ['Cycle 2', 'add piece 2, improve 1'], 'w') + L(480, 334, 500, 334) + B(500, 306, 170, 56, ['Cycle 3', 'add piece 3, improve more'], 'w');
    o += T(120, 380, 'every short cycle adds a piece and improves what exists: both grow', 'fts', 'start');
    return S(760, 398, 'Waterfall delivers once; iterative repeats and improves the same product; incremental adds finished pieces; Agile, Scrum and Spiral do both', o);
  };
  FIG.xpwheel = function () {
    var o = '';
    o += B(10, 10, 340, 128, ['Customer and plan', 'Planning Game', 'Small Releases', 'On-Site Customer'], 's');
    o += B(370, 10, 340, 128, ['Design and clean code', 'Simple Design', 'Metaphor', 'Refactoring', 'Coding Standards'], 'a');
    o += B(10, 156, 340, 128, ['Writing the code', 'Pair Programming', 'Test-Driven Development', 'Collective Ownership'], 'w');
    o += B(370, 156, 340, 128, ['The team', 'Continuous Integration', '40-Hour Week'], 'g');
    o += C(360, 147, 32, 'XP', 'd');
    return S(720, 294, 'The twelve XP practices in four groups', o);
  };
  FIG.tdd = function () {
    var o = B(250, 10, 220, 58, ['1 Write a test', 'it fails (red)'], 'r') + B(470, 150, 230, 58, ['2 Write just enough code', 'the test passes (green)'], 'g') + B(20, 150, 230, 58, ['3 Refactor', 'tidy up, tests stay green'], 's');
    o += Q(470, 39, 585, 39, 585, 150, 'g') + L(470, 179, 250, 179, 'g') + Q(135, 150, 135, 39, 250, 39, 's');
    o += T(360, 110, 'repeat for every new feature', 'fts');
    return S(720, 226, 'Test-driven development: write a failing test, make it pass, tidy up, repeat', o);
  };
  FIG.sprint = function () {
    var o = '';
    o += B(10, 40, 120, 60, ['Product Backlog', 'everything wanted'], 's') + T(70, 116, 'Product Owner', 'fts') + L(130, 70, 160, 70);
    o += B(160, 40, 110, 60, ['Sprint Planning', 'what and how'], 'w') + L(270, 70, 300, 70);
    o += B(300, 40, 110, 60, ['Sprint Backlog', 'chosen for now'], 's') + T(355, 116, 'Developers', 'fts') + L(410, 70, 440, 70);
    o += '<rect class="fb a" x="440" y="14" width="190" height="112" rx="12"/>' + T(535, 32, 'Sprint, about 1 month', 'ft ftb') + B(465, 50, 140, 52, ['Daily Scrum', '15 minutes, every day'], 'w') + T(535, 114, 'a working increment at the end', 'fts');
    o += L(630, 70, 646, 70) + B(646, 40, 108, 60, ['Increment', 'working product'], 'g');
    o += L(700, 100, 698, 190);
    o += B(646, 190, 104, 56, ['Sprint Review', 'show it'], 'w') + L(646, 218, 618, 218) + B(466, 190, 152, 56, ['Sprint Retrospective', 'improve the team'], 'w') + L(466, 218, 438, 218);
    o += B(160, 190, 278, 56, ['Next sprint', 'starts with Planning again'], 'm') + L(215, 190, 215, 104, 'm', true);
    o += T(380, 288, 'The Review improves the product. The Retrospective improves the way of working.', 'fts');
    return S(760, 308, 'One Scrum sprint: backlog, planning, the sprint with a daily scrum, the increment, then review and retrospective', o);
  };
  FIG.kanban = function () {
    var cols = [['To Do', ['Reviews', 'Wish list', 'Search', 'Receipts'], ''], ['In Progress', ['Login', 'Cart', 'Payment'], 'w'], ['Validation', ['Profile page'], 'a'], ['Done', ['Home page', 'Catalogue'], 'g']], o = '';
    cols.forEach(function (c, i) {
      var x = 10 + i * 177; o += '<rect class="fb m" x="' + x + '" y="10" width="167" height="236" rx="10"/>' + T(x + 83, 30, c[0], 'ft ftb');
      c[1].forEach(function (card, k) { o += B(x + 10, 50 + k * 44, 147, 34, card, c[2], { bold: false }); });
    });
    o += B(197, 252, 147, 28, 'limit 3: full, so wait', 'r', { r: 14 }) + L(10, 296, 710, 296, 'm') + T(700, 312, 'work flows this way', 'fts', 'end');
    return S(720, 320, 'A Kanban board: To Do, In Progress with a limit of three, Validation and Done', o);
  };
  FIG.spiral = function () {
    var CX = 190, CY = 190, START = [180, 270, 0, 90], COL = ['s', 'r', 'g', 'w'], NAMES = ['1 Planning', '2 Risk analysis', '3 Development', '4 Review'], o = '';
    function pt(a, r) { var t = a * Math.PI / 180; return (CX + r * Math.cos(t)).toFixed(1) + ' ' + (CY + r * Math.sin(t)).toFixed(1); }
    for (var l = 0; l < 3; l++) for (var q = 0; q < 4; q++) {
      var r0 = 36 + l * 50, r1 = r0 + 44, a0 = START[q] + 2, a1 = START[q] + 88;
      o += '<path class="sec ' + COL[q] + '" d="M ' + pt(a0, r1) + ' A ' + r1 + ' ' + r1 + ' 0 0 1 ' + pt(a1, r1) + ' L ' + pt(a1, r0) + ' A ' + r0 + ' ' + r0 + ' 0 0 0 ' + pt(a0, r0) + ' Z"/>';
    }
    var pts = []; for (var th = 180; th <= 1250; th += 10) pts.push(pt(th, 8 + (th - 180) / 360 * 50));
    o += '<polyline class="fl" points="' + pts.join(' ') + '"/>';
    o += T(10, 18, NAMES[0], 'ft ftb', 'start') + T(370, 18, NAMES[1], 'ft ftb', 'end') + T(370, 372, NAMES[2], 'ft ftb', 'end') + T(10, 372, NAMES[3], 'ft ftb', 'start');
    var lg = [['s', '1 Planning', 'Aims, requirements, options'], ['r', '2 Risk analysis', 'Find the dangers, build a prototype'], ['g', '3 Development', 'Build and test the next version'], ['w', '4 Review', 'Customer tries it and gives feedback']];
    lg.forEach(function (x, i) { o += '<rect class="sec ' + x[0] + '" x="420" y="' + (24 + i * 62) + '" width="22" height="22" rx="4"/>' + T(454, 30 + i * 62, x[1], 'ft ftb', 'start') + T(454, 50 + i * 62, x[2], 'fts', 'start'); });
    o += B(420, 288, 330, 62, ['Every loop goes round all four steps', 'The product grows a little each time'], 'm', { nobold: true });
    return S(760, 386, 'The spiral model: four steps in every loop, the product growing each time round', o);
  };
  FIG.choose = function () {
    var q = [['Risky, big or sensitive?', 'Plenty of money and time?'], ['Fixed needs, strict approvals,', 'lots of documents?'], ['Will the needs change, or does', 'the client want regular updates?'], ['A stream of tasks', 'with no rounds?']], m = [['Spiral', 'r'], ['Waterfall', 'w'], ['Agile: Scrum or XP', 's'], ['Kanban', 'a']], o = '';
    q.forEach(function (t, i) { var y = 10 + i * 85; o += B(10, y, 380, 50, t, 'm', { nobold: true }) + L(390, y + 25, 500, y + 25) + T(445, y + 12, 'yes', 'fts') + B(500, y, 210, 50, m[i][0], m[i][1]); if (i < 3) o += L(200, y + 50, 200, y + 85, 'm') + T(212, y + 68, 'no', 'fts', 'start'); });
    return S(720, 332, 'Choosing a model: ask four questions in order and stop at the first yes', o);
  };
  /* ---------- requirements ---------- */
  FIG.reqflow = function () {
    var s = [['Elicitation', 'ask people', 's', 'raw list of needs'], ['Analysis', 'sort the answers', 'w', 'clean, ranked list'], ['Specification', 'write it down', 'a', 'the SRS document'], ['Validation', 'check it is right', 'g', 'approved requirements']], o = '';
    s.forEach(function (x, i) { var X = 10 + i * 180; o += B(X, 24, 160, 56, [x[0], x[1]], x[2]); if (i < 3) o += L(X + 160, 52, X + 180, 52); o += L(X + 80, 80, X + 80, 112, 'm', true) + B(X, 112, 160, 40, x[3], 'm', { bold: false }); });
    o += B(10, 176, 700, 34, 'Stakeholders: everyone who cares about the system (customers, users, managers)', 'm', { bold: false });
    return S(720, 222, 'Requirements engineering: elicitation, analysis, specification, validation', o);
  };
  FIG.frnfr = function () {
    var o = B(10, 10, 340, 190, ['Functional: what it does', 'Reset a password by email', 'Email a receipt after payment', 'Search for a book', 'Like the dishes on a menu'], 's');
    o += B(370, 10, 340, 190, ['Non-functional: how well', 'Pages load in under two seconds', 'Available 99.9% of the time', 'Passwords stored encrypted', 'Like speed and cleanliness of service'], 'w');
    return S(720, 210, 'Functional requirements say what the system does; non-functional requirements say how well', o);
  };
  FIG.vv = function () {
    var o = B(10, 56, 190, 80, ['The customer', 'what they really need'], 'a') + B(265, 56, 190, 80, ['Requirements', 'the document (SRS)'], 's') + B(520, 56, 190, 80, ['The standards', 'complete, consistent, clear'], 'm');
    o += L(200, 84, 265, 84, 'g') + L(265, 112, 200, 112, 'g') + L(455, 84, 520, 84) + L(520, 112, 455, 112);
    o += T(232, 28, 'Validation', 'ft ftb') + T(232, 164, 'Are we building the right product?', 'fts') + T(487, 28, 'Verification', 'ft ftb') + T(487, 164, 'Are we building the product right?', 'fts');
    return S(720, 190, 'Validation checks the requirements against the customer; verification checks them against the specification and standards', o);
  };
  /* ---------- git ---------- */
  FIG.gitplaces = function () {
    var o = '', X = [10, 220, 430, 640], N = [['Working directory', 'your files'], ['Staging area', 'the waiting room'], ['Local repository', 'saved history'], ['Remote repository', 'GitHub, GitLab']], C4 = ['s', 'w', 'a', 'g'];
    N.forEach(function (n, i) { o += B(X[i], 100, 130, 70, n, C4[i]); });
    ['git add', 'git commit', 'git push'].forEach(function (c, i) { o += L(X[i] + 130, 135, X[i + 1], 135) + T(X[i] + 170, 118, c, 'ftm'); });
    o += '<line class="fl m" x1="10" y1="64" x2="570" y2="64"/><line class="fl m" x1="640" y1="64" x2="780" y2="64"/>' + T(290, 48, 'On your computer', 'ft ftb') + T(710, 48, 'Online', 'ft ftb');
    o += Q(710, 170, 600, 250, 500, 170, 'g') + T(600, 238, 'git pull or git fetch', 'ftm');
    o += T(400, 276, 'Edit, add, commit, then push. Bring other people’s work down with pull.', 'fts');
    return S(790, 292, 'The four places a file passes through: working directory, staging area, local repository and the remote on GitHub or GitLab', o);
  };
  FIG.gitchain = function () {
    var o = '', m = [['a1b2c3', 'First commit'], ['d4e5f6', 'Add files'], ['0a9b8c', 'Add login'], ['7d6e5f', 'Fix a bug'], ['3c2b1a', 'Add search']];
    m.forEach(function (c, i) { var x = 70 + i * 140; if (i) o += L(x - 18, 90, x - 122, 90, 'm'); o += C(x, 90, 16, '', 'a') + T(x, 124, c[0], 'ftm') + T(x, 144, c[1], 'fts'); });
    o += B(578, 18, 120, 30, 'main ← HEAD', 's') + L(638, 48, 638, 72, 's');
    o += T(10, 178, 'Each commit points to the one before it. A branch is just a name that points at one commit.', 'fts', 'start');
    return S(760, 192, 'A history is a chain of commits; the branch name and HEAD point at the latest one', o);
  };
  FIG.gitmerge = function () {
    var o = '';
    function chain(xs, y, col) { var s = ''; xs.forEach(function (x, i) { if (i) s += L(x - 16, y, xs[i - 1] + 16, y, 'm'); s += C(x, y, 14, '', col || 'a'); }); return s; }
    o += T(10, 20, 'Fast-forward', 'ft ftb', 'start') + chain([80, 150, 220, 290], 86) + B(122, 34, 56, 24, 'main', 's', { r: 6 }) + L(150, 58, 150, 72, 's') + B(256, 114, 68, 24, 'feature', 'g', { r: 6 }) + L(290, 114, 290, 100, 'g');
    o += L(330, 86, 400, 86) + T(365, 68, 'merge', 'fts');
    o += chain([440, 510, 580, 650], 86) + B(594, 34, 112, 24, 'main, feature', 's', { r: 6 }) + L(650, 58, 650, 72, 's') + T(440, 130, 'no new commit: main just moves forward', 'fts', 'start');
    o += '<line class="fl m dash" x1="10" y1="160" x2="770" y2="160"/>';
    o += T(10, 184, 'Three-way', 'ft ftb', 'start');
    o += chain([80, 150, 220], 232) + B(192, 182, 56, 24, 'main', 's', { r: 6 }) + L(220, 206, 220, 218, 's') + chain([220, 290], 296, 'g') + L(206, 288, 156, 244, 'm') + B(256, 320, 68, 24, 'feature', 'g', { r: 6 }) + L(290, 320, 290, 310, 'g');
    o += L(330, 266, 400, 266) + T(365, 248, 'merge', 'fts');
    o += chain([440, 510, 580], 232) + chain([580, 650], 296, 'g') + L(566, 288, 516, 244, 'm') + C(720, 232, 14, '', 'w') + L(706, 232, 598, 232, 'm') + L(712, 244, 664, 286, 'm') + B(692, 182, 56, 24, 'main', 's', { r: 6 }) + L(720, 206, 720, 218, 's');
    o += T(440, 340, 'a new merge commit with two parents joins both lines', 'fts', 'start');
    return S(780, 354, 'A fast-forward merge slides the branch pointer forward; a three-way merge makes a new commit with two parents', o);
  };
  FIG.gitundo = function () {
    var o = '', xs = [200, 270, 340, 410];
    function nodes(y, ghostFrom, extra) { var s = ''; xs.forEach(function (x, i) { if (i) s += L(x - 16, y, xs[i - 1] + 16, y, 'm'); s += C(x, y, 14, 'ABCD'[i], i >= ghostFrom ? 'm' : 'a'); }); return s; }
    o += T(10, 56, 'git revert', 'ft ftb', 'start') + nodes(56, 9) + L(494, 56, 426, 56, 'g') + C(510, 56, 14, 'E', 'g') + B(486, 14, 60, 24, 'main', 's', { r: 6 }) + L(510, 38, 510, 42, 's') + T(560, 56, 'E undoes D. History is kept.', 'fts', 'start');
    o += '<line class="fl m dash" x1="10" y1="106" x2="770" y2="106"/>';
    o += T(10, 156, 'git reset --hard', 'ft ftb', 'start') + nodes(156, 2) + B(242, 114, 56, 24, 'main', 's', { r: 6 }) + L(270, 138, 270, 142, 's') + T(450, 156, 'C and D are thrown away. Branch moved back to B.', 'fts', 'start');
    o += '<line class="fl m dash" x1="10" y1="206" x2="770" y2="206"/>';
    o += T(10, 256, 'git checkout hash', 'ft ftb', 'start') + nodes(256, 9) + B(242, 214, 56, 24, 'HEAD', 'w', { r: 6 }) + L(270, 238, 270, 242, 'w') + B(382, 284, 56, 24, 'main', 's', { r: 6 }) + L(410, 284, 410, 272, 's') + T(450, 256, 'Just looking at B. Nothing is changed.', 'fts', 'start');
    return S(780, 316, 'Revert adds a new commit, reset moves the branch back and discards later commits, checkout only looks', o);
  };
  FIG.gitsync = function () {
    var o = B(10, 20, 200, 270, ['Your computer', 'local repository'], 'a') + B(510, 20, 200, 270, ['GitHub or GitLab', 'remote repository'], 'g');
    var a = [['git push', 'upload your commits', 'r'], ['git pull', 'download and merge', 'l'], ['git fetch', 'download only, no merge', 'ld'], ['git clone', 'copy the whole project (first time)', 'l']];
    a.forEach(function (x, i) { var y = 84 + i * 62; o += T(360, y - 22, x[0], 'ft ftb') + T(360, y - 6, x[1], 'fts') + (x[2] === 'r' ? L(210, y + 8, 510, y + 8) : L(510, y + 8, 210, y + 8, x[2] === 'ld' ? 'm' : '', x[2] === 'ld')); });
    return S(720, 304, 'Push uploads, pull downloads and merges, fetch downloads only, clone copies a whole project', o);
  };
  /* ---------- API ---------- */
  FIG.apirestaurant = function () {
    var o = B(10, 60, 180, 90, ['Client', 'the app: the customer'], 's') + B(270, 40, 180, 130, ['API', 'the menu and the waiter', 'the contract'], 'w') + B(530, 60, 180, 90, ['Service', 'the kitchen, hidden'], 'm');
    o += L(190, 86, 270, 86) + T(230, 70, 'request', 'ftm') + L(450, 86, 530, 86) + L(270, 130, 190, 130) + T(230, 148, 'response', 'ftm') + L(530, 130, 450, 130);
    o += T(360, 196, 'You only see the menu. The kitchen can change as long as the menu stays the same.', 'fts');
    return S(720, 212, 'An API is like a menu and a waiter between the customer and a hidden kitchen', o);
  };
  FIG.apirestgql = function () {
    var o = T(190, 14, 'REST: three requests', 'ft ftb') + B(10, 100, 110, 60, 'Client', 's');
    ['/users/7', '/users/7/orders', '/books/42'].forEach(function (e, i) { var y = 30 + i * 76; o += B(230, y, 170, 42, e, 'm', { bold: false, mono: false }) + L(120, 130, 230, y + 21) + T(168, y + 10 + (i === 1 ? 6 : 0) + (i === 2 ? -4 : 0), String(i + 1), 'ft ftb'); });
    o += T(590, 14, 'GraphQL: one request', 'ft ftb') + B(440, 100, 110, 60, 'Client', 's') + B(630, 96, 120, 68, ['/graphql', 'one endpoint'], 'a') + L(550, 130, 630, 130);
    o += B(440, 186, 310, 64, ['The query', 'user { name orders { book { title } } }'], 'a', { mono: true });
    return S(770, 262, 'To show one screen, REST needs three requests but GraphQL needs one query', o);
  };
  FIG.apiws = function () {
    var o = T(190, 14, 'Request and response', 'ft ftb') + B(60, 26, 100, 32, 'Client', 's') + B(230, 26, 100, 32, 'Server', 'm') + life(110, 58, 280) + life(280, 58, 280);
    for (var i = 0; i < 3; i++) { var y = 92 + i * 76; o += L(110, y, 280, y) + T(195, y - 11, 'ask again?', 'fts') + L(280, y + 28, 110, y + 28, 'm') + T(195, y + 41, 'data', 'fts'); }
    o += T(580, 14, 'WebSocket', 'ft ftb') + B(450, 26, 100, 32, 'Client', 's') + B(620, 26, 100, 32, 'Server', 'a') + life(500, 58, 280) + life(670, 58, 280);
    [['JOIN room', 1], ['Message: Hello!', 1], ['New message pushed', 0], ['Another message pushed', 0]].forEach(function (m, i) { var y = 96 + i * 46; o += m[1] ? L(500, y, 670, y) : L(670, y, 500, y, 'g'); o += T(585, y - 12, m[0], 'fts'); });
    o += T(585, 306, 'one open connection, either side can speak at any time', 'fts');
    return S(760, 320, 'Request and response asks again and again; a WebSocket stays open and both sides can send at any time', o);
  };
  /* ---------- security ---------- */
  FIG.cia = function () {
    var o = '<polygon class="fb s" points="280,40 70,250 490,250"/>' + C(280, 40, 24, 'C', 'd') + C(70, 250, 24, 'I', 'd') + C(490, 250, 24, 'A', 'd') + T(280, 170, 'Your data', 'ft ftb');
    o += T(316, 30, 'Confidentiality', 'ft ftb', 'start') + T(316, 50, 'only the right people can read it', 'fts', 'start');
    o += T(10, 292, 'Integrity: nobody secretly changes it', 'ft', 'start') + T(550, 292, 'Availability: it works when you need it', 'ft', 'end');
    return S(560, 310, 'The CIA triad: confidentiality, integrity and availability', o);
  };
  FIG.authz = function () {
    var o = B(10, 62, 90, 56, 'You', 'm') + L(100, 90, 150, 90) + B(150, 50, 180, 80, ['Who are you?', 'Authentication', 'like an ID check'], 'w') + L(330, 90, 390, 90) + B(390, 50, 180, 80, ['What may you do?', 'Authorization', 'like a boarding pass'], 's') + L(570, 90, 610, 90) + B(610, 62, 130, 56, 'The data', 'g');
    o += L(240, 130, 240, 156, 'r', true) + B(150, 156, 180, 36, 'Denied: 401', 'r', { r: 8 }) + L(480, 130, 480, 156, 'r', true) + B(390, 156, 180, 36, 'Denied: 403', 'r', { r: 8 });
    o += T(240, 210, 'not logged in', 'fts') + T(480, 210, 'logged in but not allowed', 'fts');
    return S(750, 226, 'Authentication asks who you are, authorization asks what you may do', o);
  };
  FIG.pwhash = function () {
    var o = T(10, 14, 'Sign up', 'ft ftb', 'start') + B(10, 26, 130, 46, ['Password', 'hello123'], 's', { nobold: true }) + B(10, 84, 130, 46, ['Random salt', 'A7x92B'], 'w', { nobold: true }) + L(140, 49, 340, 80) + L(140, 107, 340, 90) + B(340, 52, 170, 70, ['Slow hash', 'Argon2id or bcrypt'], 'a') + L(510, 87, 570, 87) + B(570, 62, 160, 50, ['Store', 'salt + hash'], 'g');
    o += '<line class="fl m dash" x1="10" y1="152" x2="740" y2="152"/>';
    o += T(10, 172, 'Log in', 'ft ftb', 'start') + B(10, 184, 130, 46, ['Attempt', 'hello123'], 's', { nobold: true }) + B(10, 240, 130, 46, ['Stored salt', 'A7x92B'], 'w', { nobold: true }) + L(140, 207, 340, 240) + L(140, 263, 340, 250) + B(340, 212, 170, 70, ['Same slow hash', 'same salt and cost'], 'a') + L(510, 247, 570, 247) + B(570, 220, 160, 54, ['Compare', 'same as stored?'], 'g');
    return S(750, 300, 'A password is salted and run through a slow hash before it is stored; at login the same steps are repeated and compared', o);
  };
  FIG.session = function () {
    var o = B(90, 10, 120, 36, 'Browser', 's') + B(490, 10, 120, 36, 'Server', 'a') + life(150, 46, 270) + life(550, 46, 270);
    [['1  POST /login with username and password', 150, 550, 80], ['2  Set-Cookie: sid = a random ID', 550, 150, 130], ['3  Every request carries Cookie: sid', 150, 550, 180], ['4  The page for that user', 550, 150, 230]].forEach(function (a) { o += L(a[1], a[3], a[2], a[3], a[1] < a[2] ? '' : 'g') + T(350, a[3] - 14, a[0], 'fts'); });
    o += T(350, 292, 'The cookie holds only an ID. The login state stays on the server.', 'ft');
    return S(700, 310, 'A session: log in, receive a cookie with a random ID, send it with every request', o);
  };
  FIG.attacks4 = function () {
    var o = '';
    function panel(ox, oy, title, cap) { return '<rect class="fb m" x="' + ox + '" y="' + oy + '" width="370" height="165" rx="10"/>' + T(ox + 185, oy + 18, title, 'ft ftb') + T(ox + 185, oy + 148, cap, 'fts'); }
    o += panel(10, 8, 'Man-in-the-middle', 'reads and changes what passes through') + B(24, 62, 80, 44, 'You', 's') + L(104, 84, 150, 84) + B(150, 62, 90, 44, 'Attacker', 'r') + L(240, 84, 286, 84) + B(286, 62, 80, 44, 'Bank', 'g');
    o += panel(390, 8, 'DDoS', 'a flood of fake requests; real users cannot get in') + [0, 1, 2].map(function (i) { return B(404, 36 + i * 32, 70, 24, 'bot', 'r', { r: 6, bold: false }) + L(474, 48 + i * 32, 610, 90); }).join('') + B(610, 62, 130, 56, ['Server', 'overloaded'], 'w');
    o += panel(10, 186, 'XSS', 'the script runs in other people’s browsers') + B(24, 240, 90, 44, ['Attacker', 'plants a script'], 'r') + L(114, 262, 150, 262) + B(150, 240, 90, 44, ['The site', 'shows it to all'], 'w') + L(240, 262, 276, 262) + B(276, 240, 90, 44, ['Victim', 'script runs'], 's');
    o += panel(390, 186, 'CSRF', 'your browser sends a request you never meant') + B(404, 240, 90, 44, ['You', 'logged in'], 's') + L(494, 262, 520, 262) + B(520, 240, 90, 44, ['Evil page', 'hidden form'], 'r') + L(610, 262, 640, 262) + B(640, 240, 100, 44, ['Bank', 'cookie attached'], 'g');
    return S(760, 360, 'Four attacks drawn: man-in-the-middle, DDoS, XSS and CSRF', o);
  };
  FIG.sqli = function () {
    var o = T(10, 16, "The user types:   admin' --", 'ftm', 'start');
    o += B(10, 50, 222, 54, ['Fixed query', "... WHERE name = '"], 's', { nobold: true }) + B(232, 50, 90, 54, ['Typed', 'admin'], 'w', { nobold: true }) + B(322, 50, 80, 54, ['Comment', "' --"], 'r', { nobold: true }) + B(402, 50, 238, 54, ['Ignored', "AND pw = '...'"], 'm', { nobold: true });
    o += T(525, 126, 'everything after -- is a comment, so the password check disappears', 'fts');
    o += B(10, 148, 630, 36, 'Result: logged in as admin without knowing the password', 'r');
    return S(720, 198, 'SQL injection: typed text becomes part of the query and cancels the password check', o);
  };
  FIG.oauth = function () {
    var X = [80, 270, 480, 690], N = ['You', 'The app', 'Login service', 'The API'], o = '';
    N.forEach(function (n, i) { o += B(X[i] - 55, 8, 110, 36, n, i === 3 ? 'g' : (i === 2 ? 'w' : 's')) + life(X[i], 44, 336); });
    [[0, 1, 84, '1  Click Sign in'], [1, 2, 130, '2  Redirect to the login service'], [0, 2, 176, '3  Log in and approve the scopes'], [2, 1, 222, '4  A code, then a token'], [1, 3, 268, '5  Request with the token'], [3, 1, 314, '6  Your data']].forEach(function (a) { o += L(X[a[0]], a[2], X[a[1]], a[2], a[0] < a[1] ? '' : 'g') + T((X[a[0]] + X[a[1]]) / 2, a[2] - 12, a[3], 'fts'); });
    return S(780, 350, 'OAuth sign-in: you log in at the login service, the app receives a token and uses it to ask the API for your data', o);
  };
  FIG.jwt = function () {
    var o = B(10, 24, 220, 74, ['Header', 'algorithm and type'], 's') + T(245, 61, '.', 'ft ftb') + B(260, 24, 250, 74, ['Payload: the claims', 'who, for whom, until when'], 'w') + T(525, 61, '.', 'ft ftb') + B(540, 24, 210, 74, ['Signature', 'proof nothing changed'], 'g');
    o += B(10, 122, 740, 40, 'Signed, not encrypted: anyone can read the payload, but a change makes the signature fail', 'm', { bold: false }) + T(380, 188, 'So never put secrets inside a JWT.', 'ft ftb');
    return S(760, 204, 'A JWT has three parts separated by dots: header, payload and signature', o);
  };
  /* ---------- refactoring ---------- */
  FIG.refwhy = function () {
    var o = B(10, 16, 280, 190, '', 'r') + T(150, 36, 'Before: one tangled method', 'ft ftb');
    [150, 200, 120, 220, 170, 90, 210].forEach(function (w, i) { o += '<rect class="fb m" x="' + (30 + (i % 3) * 8) + '" y="' + (58 + i * 20) + '" width="' + w + '" height="10" rx="4"/>'; });
    o += B(430, 16, 280, 190, '', 'g') + T(570, 36, 'After: small, named methods', 'ft ftb') + B(450, 56, 240, 34, 'calculateTotal()', 's', { bold: false }) + B(450, 100, 240, 34, 'saveOrder()', 'a', { bold: false }) + B(450, 144, 240, 34, 'sendConfirmationSms()', 'w', { bold: false });
    o += L(290, 111, 430, 111) + T(360, 94, 'same behaviour', 'ft ftb');
    return S(720, 222, 'Refactoring: the same behaviour with a cleaner inside', o);
  };
  FIG.refextract = function () {
    var o = B(10, 16, 270, 230, '', 's') + T(145, 36, 'processOrder()', 'ft ftb') + B(26, 56, 238, 54, 'calculate the total', 'w', { bold: false }) + B(26, 120, 238, 54, 'save to the database', 'a', { bold: false }) + B(26, 184, 238, 48, 'send the SMS', 'g', { bold: false });
    o += L(280, 130, 420, 130) + T(350, 112, 'Extract Method', 'ft ftb');
    o += B(430, 16, 300, 46, 'processOrder()', 's') + L(580, 62, 580, 86) + B(430, 86, 300, 40, 'calculateTotal()', 'w', { bold: false }) + L(580, 126, 580, 142) + B(430, 142, 300, 40, 'saveOrder()', 'a', { bold: false }) + L(580, 182, 580, 198) + B(430, 198, 300, 40, 'sendConfirmationSms()', 'g', { bold: false });
    return S(750, 256, 'Extract Method: three jobs in one method become three small methods that processOrder calls', o);
  };
  FIG.refclass = function () {
    var o = B(10, 16, 270, 236, '', 's') + T(145, 36, 'Customer', 'ft ftb') + B(26, 56, 238, 56, ['personal details', 'name, phone, email'], 'w', { nobold: true }) + B(26, 122, 238, 56, ['billing', 'invoices, payments, total'], 'a', { nobold: true }) + B(26, 188, 238, 52, ['address formatting', 'format, print label'], 'g', { nobold: true });
    o += L(280, 134, 420, 134) + T(350, 116, 'Extract Class', 'ft ftb');
    o += B(430, 16, 300, 46, 'Customer', 's') + L(580, 62, 580, 80) + B(430, 80, 300, 48, 'PersonalDetails', 'w', { bold: false }) + L(580, 128, 580, 144) + B(430, 144, 300, 48, 'Billing', 'a', { bold: false }) + L(580, 192, 580, 208) + B(430, 208, 300, 44, 'AddressFormatter', 'g', { bold: false });
    return S(750, 268, 'Extract Class: one class doing three jobs becomes Customer plus three focused classes', o);
  };
  FIG.refmo = function () {
    var o = B(10, 16, 270, 200, '', 'r') + T(145, 36, 'price()', 'ft ftb') + T(145, 56, 'many tangled local variables', 'fts');
    [[60, 100], [140, 90], [220, 110], [90, 160], [190, 160], [150, 130]].forEach(function (p, i) { o += C(p[0], p[1], 15, ['a', 'b', 'c', 'd', 'e', 'f'][i], 'm'); });
    o += '<line class="fl m" x1="60" y1="100" x2="140" y2="90"/><line class="fl m" x1="140" y1="90" x2="220" y2="110"/><line class="fl m" x1="60" y1="100" x2="90" y2="160"/><line class="fl m" x1="220" y1="110" x2="190" y2="160"/><line class="fl m" x1="90" y1="160" x2="190" y2="160"/><line class="fl m" x1="150" y1="130" x2="60" y2="100"/><line class="fl m" x1="150" y1="130" x2="220" y2="110"/>';
    o += L(280, 116, 410, 116) + T(345, 98, 'Method Object', 'ft ftb');
    o += B(420, 16, 150, 46, ['Order', 'price()'], 's') + L(495, 62, 495, 86) + B(420, 86, 320, 130, ['PriceCalculator', 'fields: basePrice, discount, shipping', 'compute()', 'calculateDiscount()', 'calculateShipping()'], 'a', { nobold: false });
    return S(750, 232, 'Replace Method with Method Object: the method becomes a class whose fields are its old local variables', o);
  };
})();

/* Which figure goes after which explanation slide. after = the title of the Understand it slide; null = after the last one. */
var FIGS = {
  waterfall: [{ id: 'waterfall', t: 'Waterfall as a picture', after: 'Waterfall', lead: 'Seven phases down a staircase. You finish one, get it approved, and only then step down.' }],
  iterative: [{ id: 'iterincr', t: 'Iterative and incremental, drawn', after: 'The difference', lead: 'Four ways of delivering the same product.' }],
  agile: [{ id: 'agile', t: 'Waterfall against Agile delivery', after: 'Agile', lead: 'Same project, two ways of delivering it.' }],
  xp: [{ id: 'xpwheel', t: 'The twelve practices in one picture', after: 'What XP is' }, { id: 'tdd', t: 'The test-driven development loop', after: 'Habits about writing the code', lead: 'The habit that surprises people most: the test comes before the code.' }],
  scrum: [{ id: 'sprint', t: 'One sprint as a picture', after: 'What Scrum is', lead: 'Follow the arrows: the wish list goes in, a working increment comes out, and then the team shows it and improves.' }],
  kanban: [{ id: 'kanban', t: 'A Kanban board', after: 'What Kanban is', lead: 'Cards move left to right. In Progress is full, so nobody starts a new task until one moves on.' }],
  spiral: [{ id: 'spiral', t: 'The spiral as a picture', after: 'What the Spiral model is', lead: 'Each time round you plan, find the risks, build and review. The loops get bigger.' }],
  choose: [{ id: 'choose', t: 'Choosing a model as a flowchart', after: null, lead: 'Ask the questions in order and stop at the first yes.' }],
  requirements: [{ id: 'reqflow', t: 'The four steps as a picture', after: 'The four steps in order' }, { id: 'frnfr', t: 'Functional and non-functional, drawn', after: 'Two kinds of requirement' }, { id: 'vv', t: 'Verification and validation, drawn', after: 'Verification and validation' }],
  'git-concepts': [{ id: 'gitchain', t: 'A history is a chain of commits', after: 'Four words you will keep seeing' }, { id: 'gitplaces', t: 'The four places, drawn', after: 'The places a file passes through', lead: 'Three places are on your computer. The fourth is online.' }],
  'git-branch': [{ id: 'gitmerge', t: 'Fast-forward and three-way merges, drawn', after: 'Merging' }],
  'git-undo': [{ id: 'gitundo', t: 'Revert, reset and checkout, drawn', after: 'Going back' }],
  'git-remote': [{ id: 'gitsync', t: 'Push, pull, fetch and clone, drawn', after: 'Sharing work' }],
  'api-basics': [{ id: 'apirestaurant', t: 'An API as a restaurant', after: 'What an API is' }],
  'api-styles': [{ id: 'apirestgql', t: 'REST and GraphQL, drawn', after: 'GraphQL and WebSocket' }, { id: 'apiws', t: 'Asking again and again, or one open line', after: 'GraphQL and WebSocket' }],
  'sec-basics': [{ id: 'cia', t: 'The CIA triad, drawn', after: 'The CIA triad' }, { id: 'authz', t: 'Two gates, drawn', after: 'Who you are and what you may do' }],
  'sec-creds': [{ id: 'pwhash', t: 'How a password is stored and checked', after: 'Storing passwords safely' }, { id: 'session', t: 'How a session works', after: 'Staying logged in' }],
  'sec-attacks': [{ id: 'attacks4', t: 'Four attacks, drawn', after: 'Breaking in or knocking over' }, { id: 'sqli', t: 'SQL injection, drawn', after: 'Attacks on websites' }],
  'sec-tokens': [{ id: 'oauth', t: 'An OAuth sign-in, drawn', after: 'The four players' }, { id: 'jwt', t: 'What a JWT looks like', after: 'JWT and OpenID Connect' }],
  'refactor-why': [{ id: 'refwhy', t: 'Refactoring as a picture', after: 'What refactoring is' }],
  'refactor-catalog': [{ id: 'refextract', t: 'Extract Method, drawn', after: 'Three techniques for tidying a method' }, { id: 'refclass', t: 'Extract Class, drawn', after: 'Two bigger techniques' }, { id: 'refmo', t: 'Method Object, drawn', after: 'Two bigger techniques' }]
};
if (typeof module !== 'undefined') module.exports = { FIG: FIG, FIGS: FIGS };
