/* Shared helpers and the widget table that ui.js reads. */
window.SE_WIDGETS = {};
function seEsc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function seStore(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

/* Scenario trainer: a story, some choices, a check, and the reasons. Data comes from SCENARIOS. */
SE_WIDGETS.scenario = function (el) {
  var set = el.dataset.set, def = SCENARIOS[set], items = [], order, pos = 0, picks = {}, result = {};
  if (!def) { el.textContent = 'No scenarios for ' + set; return; }
  (def.mix || [set]).forEach(function (k) {
    var d = SCENARIOS[k];
    d.items.forEach(function (it) { items.push({ src: it.src, text: it.text, opts: it.opts || d.opts, multi: it.multi !== undefined ? it.multi : d.multi, ans: it.ans, alt: it.alt || [], why: it.why, ask: d.ask, group: d.title }); });
  });
  order = items.map(function (_, i) { return i; });
  el.innerHTML = '<div class="card wd sc"><div class="wd-bar"><b class="sc-count" data-s="count"></b><div class="sc-dots" data-s="dots" role="tablist"></div><span class="sc-sp"></span><button class="btn" type="button" data-s="shuffle">Shuffle</button></div>' +
    '<div class="sc-body"><div class="sc-meta"><span class="sc-src" data-s="src"></span><span class="sc-grp" data-s="grp"></span></div><p class="sc-text" data-s="text"></p><p class="sc-ask" data-s="ask"></p><div class="sc-opts" data-s="opts" role="group"></div>' +
    '<div class="gl-row"><button class="btn pri" type="button" data-s="check">Check</button><button class="btn" type="button" data-s="prev">Previous</button><button class="btn" type="button" data-s="next">Next</button><span class="sc-score" data-s="score" aria-live="polite"></span></div><div class="sc-res" data-s="res" aria-live="polite"></div></div></div>';
  var S = {}; Array.prototype.forEach.call(el.querySelectorAll('[data-s]'), function (x) { S[x.dataset.s] = x; });
  function cur() { return items[order[pos]]; }
  function draw() {
    var it = cur(), id = order[pos], r = result[id], p = picks[id] || (picks[id] = []);
    S.count.textContent = 'Scenario ' + (pos + 1) + ' of ' + items.length;
    S.src.textContent = it.src; S.grp.textContent = def.mix ? it.group : ''; S.text.textContent = it.text;
    S.ask.textContent = it.ask + (it.multi ? ' (more than one)' : '');
    S.opts.innerHTML = it.opts.map(function (o) {
      var on = p.indexOf(o) >= 0, cls = 'sc-o' + (on ? ' on' : '');
      if (r) { var isA = it.ans.indexOf(o) >= 0, isAlt = it.alt.indexOf(o) >= 0; cls += isA ? (on ? ' good' : ' miss') : (on ? (isAlt ? ' good' : ' bad') : (isAlt ? ' alt' : '')); }
      return '<button type="button" class="' + cls + '" data-o="' + seEsc(o) + '" aria-pressed="' + on + '"' + (r ? ' disabled' : '') + '>' + seEsc(o) + '</button>';
    }).join('');
    S.check.disabled = !!r || !p.length;
    S.res.innerHTML = r ? '<div class="sc-v ' + (r.ok ? 'ok' : 'no') + '">' + (r.ok ? 'Correct.' : 'Not quite.') + (it.alt.length ? ' Also accepted: ' + seEsc(it.alt.join(', ')) + '.' : '') + '</div><div class="sc-why"><b>Why</b><ul>' + it.why.map(function (w) { return '<li>' + seEsc(w) + '</li>'; }).join('') + '</ul></div>' : '';
    var done = Object.keys(result).length, good = Object.keys(result).filter(function (k) { return result[k].ok; }).length;
    S.score.textContent = done ? good + ' of ' + done + ' correct so far' : '';
    S.dots.innerHTML = order.map(function (id2, i) { var rr = result[id2]; return '<button type="button" class="sc-d' + (i === pos ? ' cur' : '') + (rr ? (rr.ok ? ' ok' : ' no') : '') + '" data-d="' + i + '" aria-label="Scenario ' + (i + 1) + '"></button>'; }).join('');
    S.prev.disabled = pos === 0; S.next.disabled = pos === items.length - 1;
  }
  function check() {
    var it = cur(), id = order[pos], p = picks[id] || [], ok;
    if (it.multi) ok = it.ans.every(function (a) { return p.indexOf(a) >= 0; }) && p.every(function (x) { return it.ans.indexOf(x) >= 0 || it.alt.indexOf(x) >= 0; });
    else ok = p.length === 1 && (it.ans.indexOf(p[0]) >= 0 || it.alt.indexOf(p[0]) >= 0);
    result[id] = { ok: ok }; draw();
  }
  el.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.o !== undefined) { var it = cur(), id = order[pos], p = picks[id] || (picks[id] = []), i = p.indexOf(b.dataset.o); if (result[id]) return; if (it.multi) { if (i >= 0) p.splice(i, 1); else p.push(b.dataset.o); } else picks[id] = i >= 0 ? [] : [b.dataset.o]; draw(); }
    else if (b.dataset.d !== undefined) { pos = +b.dataset.d; draw(); }
    else if (b.dataset.s === 'check') check();
    else if (b.dataset.s === 'next' && pos < items.length - 1) { pos++; draw(); }
    else if (b.dataset.s === 'prev' && pos > 0) { pos--; draw(); }
    else if (b.dataset.s === 'shuffle') { for (var i2 = order.length - 1; i2 > 0; i2--) { var j = Math.floor(Math.random() * (i2 + 1)), t = order[i2]; order[i2] = order[j]; order[j] = t; } pos = 0; picks = {}; result = {}; draw(); }
  });
  draw();
};
