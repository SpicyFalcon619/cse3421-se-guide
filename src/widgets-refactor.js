/* Refactoring lab: read real exam code, pick the techniques, write your own, compare with a compiled model answer. */
SE_WIDGETS.refactor = function (el) {
  var LIST = REFACTOR.filter(function (r) { return !r.out; });
  function opts() { function o(r, i) { return '<option value="' + i + '">' + seEsc(r.src + (r.marks ? ' (' + r.marks + ' marks)' : '')) + '</option>'; } var a = '', b = ''; LIST.forEach(function (r, i) { if (r.easy) a += o(r, i); else b += o(r, i); }); return '<optgroup label="Warm-ups: start here">' + a + '</optgroup><optgroup label="Real past-paper questions">' + b + '</optgroup>'; }
  var idx = 0, picks = {}, checked = {}, shown = {};
  el.innerHTML = '<div class="card wd rf"><div class="wd-bar"><label class="f">QUESTION <select data-r="sel" aria-label="Choose a question">' + opts() + '</select></label></div>' +
    '<div class="rf-grid"><div class="rf-col"><div class="rf-h">1. The code to refactor</div><pre class="rf-code" data-r="code" tabindex="0"></pre></div>' +
    '<div class="rf-col"><div class="rf-h">2. Which refactorings does it need?</div><div class="sc-opts" data-r="chips"></div><div class="gl-row"><button class="btn pri" type="button" data-r="check">Check my picks</button></div><div data-r="res" aria-live="polite"></div>' +
    '<div class="rf-h">3. Write your refactoring</div><textarea data-r="mine" rows="9" spellcheck="false" placeholder="Write your refactored code here. It is kept in this browser." aria-label="Your refactored code"></textarea>' +
    '<div class="gl-row"><button class="btn" type="button" data-r="model">Show the model answer</button></div><div data-r="mod"></div></div></div></div>';
  var R = {}; Array.prototype.forEach.call(el.querySelectorAll('[data-r]'), function (x) { R[x.dataset.r] = x; });
  function cur() { return LIST[idx]; }
  function key() { return 'cse3421-rf-' + cur().id; }
  function draw() {
    var r = cur(), p = picks[r.id] || (picks[r.id] = []), done = checked[r.id];
    R.sel.value = idx; R.code.textContent = r.code;
    var need = r.needs.map(function (n) { return n[0]; });
    R.chips.innerHTML = RF_TECH.map(function (t) {
      var on = p.indexOf(t) >= 0, cls = 'sc-o' + (on ? ' on' : '');
      if (done) cls += need.indexOf(t) >= 0 ? (on ? ' good' : ' miss') : (on ? ' bad' : '');
      return '<button type="button" class="' + cls + '" data-t="' + seEsc(t) + '" aria-pressed="' + on + '"' + (done ? ' disabled' : '') + '>' + seEsc(t) + '</button>';
    }).join('');
    var hit = p.filter(function (t) { return need.indexOf(t) >= 0; }).length, wrong = p.length - hit;
    R.res.innerHTML = done ? '<div class="sc-v ' + (hit === need.length && !wrong ? 'ok' : 'no') + '">' + hit + ' of ' + need.length + ' needed techniques found' + (wrong ? ', ' + wrong + ' not needed' : '') + '.</div><div class="sc-why"><b>What this code needs</b><ul>' + r.needs.map(function (n) { return '<li><b>' + seEsc(n[0]) + ':</b> ' + seEsc(n[1]) + '</li>'; }).join('') + '</ul></div><div class="rf-ret"><button class="btn" type="button" data-r="again">Try again</button></div>' : '';
    var saved = seStore(key()); R.mine.value = saved || '';
    R.mod.innerHTML = shown[r.id] ? '<pre class="rf-code rf-model" tabindex="0">' + seEsc(r.model) + '</pre><p class="sc-why">' + seEsc(r.note) + '</p>' : '';
    R.model.textContent = shown[r.id] ? 'Hide the model answer' : 'Show the model answer';
  }
  el.addEventListener('change', function (e) { if (e.target.dataset.r === 'sel') { idx = +e.target.value; draw(); } });
  el.addEventListener('input', function (e) { if (e.target.dataset.r === 'mine') seStore(key(), e.target.value); });
  el.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var r = cur(), p = picks[r.id] || (picks[r.id] = []);
    if (b.dataset.t !== undefined) { var i = p.indexOf(b.dataset.t); if (checked[r.id]) return; if (i >= 0) p.splice(i, 1); else p.push(b.dataset.t); draw(); }
    else if (b.dataset.r === 'check') { checked[r.id] = true; draw(); }
    else if (b.dataset.r === 'again') { checked[r.id] = false; picks[r.id] = []; draw(); }
    else if (b.dataset.r === 'model') { shown[r.id] = !shown[r.id]; draw(); }
  });
  draw();
};
