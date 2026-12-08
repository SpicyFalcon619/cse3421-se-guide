/* Side-by-side comparison tables: inside each deck (Compare part) and on the All comparisons page. */
function seCmpHTML(c) {
  var o = c.lead ? '<p class="sl-lead">' + seEsc(c.lead) + '</p>' : '';
  o += '<div class="scroll cmp"><table class="cmp-t cols' + c.head.length + '"><thead><tr>' + c.head.map(function (h) { return '<th scope="col">' + seEsc(h) + '</th>'; }).join('') + '</tr></thead><tbody>';
  o += c.rows.map(function (r) { return '<tr><th scope="row">' + seEsc(r[0]) + '</th>' + r.slice(1).map(function (x) { return '<td>' + seEsc(x) + '</td>'; }).join('') + '</tr>'; }).join('');
  o += '</tbody></table></div>';
  if (c.pick) o += '<p class="cmp-pick"><b>How to tell them apart</b>' + seEsc(c.pick) + '</p>';
  return o;
}
SE_WIDGETS.compare = function (el) {
  var TOPICS = [
    ['Process models', ['waterfall', 'agile', 'xp', 'scrum', 'kanban', 'spiral', 'choose']],
    ['Requirements and docs', ['requirements', 'docs']],
    ['Git', ['git-concepts', 'git-commands', 'git-branch', 'git-undo', 'git-remote']],
    ['API', ['api-basics', 'api-styles']],
    ['Security', ['sec-basics', 'sec-creds', 'sec-attacks', 'sec-tokens']],
    ['Refactoring', ['refactor-catalog']]
  ], cur = 0;
  function draw() {
    var out = '';
    TOPICS[cur][1].forEach(function (id) { (CMP[id] || []).forEach(function (c) { out += '<section class="cmp-blk"><h3>' + seEsc(c.t) + '</h3>' + seCmpHTML(c) + '</section>'; }); });
    el.innerHTML = '<div class="qp-bar" role="tablist">' + TOPICS.map(function (t, i) { return '<button type="button" class="sc-o' + (i === cur ? ' on' : '') + '" data-c="' + i + '" aria-pressed="' + (i === cur) + '">' + seEsc(t[0]) + '</button>'; }).join('') + '</div>' + out;
  }
  el.addEventListener('click', function (e) { var b = e.target.closest('button[data-c]'); if (b) { cur = +b.dataset.c; draw(); } });
  draw();
};
