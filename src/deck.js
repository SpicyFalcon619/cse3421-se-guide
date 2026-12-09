/* Turns every lesson into a slide deck in three parts:
   1. Understand it: one idea at a time, explained simply with the exam wording built in (from EZ).
   2. Exam details: the fuller tables and the wording the exam wants.
   3. Finish: In short, Check yourself, and the real exam questions on the topic.
   Nothing here asks the reader to open anything else. */
(function () {
  var SRC = {
    waterfall: 'lecture deck 02', iterative: 'lecture decks 02, 03 and 04, which use the two words without defining them', agile: 'lecture deck 02', xp: 'lecture deck 02', scrum: 'lecture deck 03', kanban: 'lecture deck 03', spiral: 'lecture deck 04',
    'git-concepts': 'lecture deck 05', 'git-commands': 'lecture deck 05', 'git-branch': 'lecture deck 05', 'git-undo': 'lecture deck 05', 'git-remote': 'lecture deck 05',
    'api-basics': 'lecture deck 06', 'api-styles': 'lecture deck 06', 'sec-basics': 'lecture deck 07', 'sec-creds': 'lecture deck 07', 'sec-tokens': 'lecture deck 07',
    'sec-attacks': 'lecture deck 07, plus the attacks that the past papers name', 'refactor-why': 'lecture deck 08', 'refactor-catalog': 'lecture deck 08 (only the five techniques on your syllabus)',
    requirements: 'standard textbook definitions and the past-paper solutions, because there is no lecture deck for this',
    choose: 'the past papers'
  };
  var TOPICQ = {
    waterfall: 'waterfall', agile: 'agile', xp: 'xp', scrum: 'scrum', kanban: 'kanban', spiral: 'spiral', choose: 'models', requirements: 'req',
    'git-concepts': 'git-theory', 'git-branch': 'git-theory', 'git-exam': 'git', 'sec-basics': 'principles', 'sec-attacks': 'attacks', 'refactor-why': 'refactor-theory', 'refactor-catalog': 'refactor-code'
  };
  /* Every slide is visible by default. The reader can switch to one at a time, and the choice is remembered. */
  var decks = [], MODE_KEY = 'cse3421-deck-mode';
  function wantAll() { try { return localStorage.getItem(MODE_KEY) !== 'one'; } catch (e) { return true; } }
  function setAll(on) { try { localStorage.setItem(MODE_KEY, on ? 'all' : 'one'); } catch (e) { } decks.forEach(function (f) { f(on); }); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function ezCard(c, title, only) {
    var same = only && c.n === title && !c.a;
    return '<div class="ez-c">' + (same ? '' : '<h3>' + c.n + (c.a ? '<small>also called ' + c.a + '</small>' : '') + '</h3>') + '<div class="ez-x">' + c.x + '</div></div>';
  }

  [].slice.call(document.querySelectorAll('article.page')).forEach(function (p) {
    var lesson = p.querySelector('.lesson'); if (!lesson) return;
    var slides = [];
    (window.EZ && EZ[p.id] || []).forEach(function (z) {
      var s = el('article', 'slide ez');
      if (z.lead) s.appendChild(el('p', 'sl-lead', z.lead));
      s.appendChild(el('div', 'ez-g n' + z.cards.length, z.cards.map(function (c) { return ezCard(c, z.t, z.cards.length === 1); }).join('')));
      slides.push({ title: z.t, node: s, part: 'Understand it' });
    });
    (window.FIGS && FIGS[p.id] || []).forEach(function (f) {
      var s = el('article', 'slide fig-slide'); if (f.lead) s.appendChild(el('p', 'sl-lead', f.lead));
      s.appendChild(el('div', 'figwrap', FIG[f.id]()));
      var node = { title: f.t, node: s, part: 'Understand it' }, at = -1;
      if (f.after) slides.forEach(function (x, i) { if (x.part === 'Understand it' && x.title === f.after && !x.isFig) at = i; });
      var last = -1; slides.forEach(function (x, i) { if (x.part === 'Understand it') last = i; });
      var idx = at >= 0 ? at + 1 : last + 1; while (idx < slides.length && slides[idx].isFig && slides[idx].part === 'Understand it' && at >= 0) idx++;
      node.isFig = true; slides.splice(idx, 0, node);
    });
    (window.CMP && CMP[p.id] || []).forEach(function (c) {
      var s = el('article', 'slide cmpslide'); s.innerHTML = seCmpHTML(c);
      slides.push({ title: c.t, node: s, part: 'Compare' });
    });
    [].slice.call(lesson.querySelectorAll('.ls-main > .beat')).forEach(function (b) {
      var inner = b.querySelector(':scope > div'), h = inner.querySelector(':scope > h3'), s = el('article', 'slide');
      var title = h ? h.textContent : 'Slide'; if (h) h.remove();
      while (inner.firstChild) s.appendChild(inner.firstChild);
      slides.push({ title: title, node: s, part: 'Exam details' });
    });
    if (window.PC && PC[p.id]) {
      var pcs = el('article', 'slide pc-slide'), pc = PC[p.id]; if (pc.lead) pcs.appendChild(el('p', 'sl-lead', pc.lead));
      pcs.appendChild(el('div', 'pc-g' + (pc.items.length === 1 ? ' one' : ''), pc.items.map(function (it) {
        return '<div class="pc-c"><div class="pc-h"><h3>' + it.n + '</h3><span class="pc-tag src-' + it.s + '">' + esc(PC_SRC[it.s]) + '</span></div><div class="pc-cols"><div class="pc-p"><b>Strengths</b><ul>' + it.pros.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div><div class="pc-n"><b>Weaknesses</b><ul>' + it.cons.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div></div>';
      }).join('')));
      slides.push({ title: 'Strengths and weaknesses', node: pcs, part: 'Exam details' });
    }
    var side = [].slice.call(lesson.querySelectorAll('.ls-side .ls-card'));
    if (side.length) { var sm = el('article', 'slide sum'), grid = el('div', 'sum-grid'); side.forEach(function (c) { grid.appendChild(c); }); sm.appendChild(grid); slides.push({ title: 'In short', node: sm, part: 'Finish' }); }
    var chk = lesson.querySelector('.ls-check');
    if (chk) { var cs = el('article', 'slide chk'), k = chk.querySelector('.k'); if (k) k.remove(); cs.appendChild(el('p', 'sl-lead', 'Cover the answer, say it out loud, then open it.')); while (chk.firstChild) cs.appendChild(chk.firstChild); slides.push({ title: 'Check yourself', node: cs, part: 'Finish' }); }
    var tq = TOPICQ[p.id], tw = null;
    if (tq) { var qs = el('article', 'slide qs'); qs.appendChild(el('p', 'sl-lead', 'The real questions from the past papers on this topic, with answers. Try each one on paper first.')); var w = el('div'); w.dataset.widget = 'topicq'; w.dataset.topic = tq; qs.appendChild(w); tw = w; slides.push({ title: 'Real exam questions', node: qs, part: 'Finish' }); }

    var hasEz = slides.some(function (s) { return s.part === 'Understand it'; }), hasCmp = slides.some(function (s) { return s.part === 'Compare'; });
    var deck = el('section', 'deck'), top = el('div', 'dk-top');
    top.appendChild(el('div', 'dk-read', '<b>Start here</b><span>' + (hasEz ? 'Begin at slide 1 and press Next.' : 'Press Next to go through the slides.') + '</span><em>' + (hasEz ? (hasCmp ? 'Part 1 explains every idea simply. Part 2 compares them side by side. Part 3 has the exam details.' : 'Part 1 explains every idea simply, so you can understand it first. Part 2 has the exam details.') : 'Everything you need is on this page.') + ' You do not need your lecture slides.</em>'));
    var steps = el('ol', 'dk-steps'), last = '';
    slides.forEach(function (s, i) {
      if (s.part !== last && hasEz) { steps.appendChild(el('li', 'dk-sep', esc(s.part))); last = s.part; }
      var li = el('li'); li.innerHTML = '<button type="button" data-i="' + i + '"><i>' + (i + 1) + '</i><span>' + esc(s.title) + '</span></button>'; steps.appendChild(li);
    });
    var stage = el('div', 'dk-stage'), nav = el('div', 'dk-nav');
    slides.forEach(function (s, i) {
      var kk = el('div', 'sl-k', (hasEz ? esc(s.part) + ' &middot; ' : '') + 'Slide ' + (i + 1) + ' of ' + slides.length), t = el('h2', 'sl-t', esc(s.title));
      s.node.insertBefore(t, s.node.firstChild); s.node.insertBefore(kk, s.node.firstChild); stage.appendChild(s.node);
    });
    var nx = p.querySelector('.pager .nx');
    nav.innerHTML = '<button type="button" class="btn" data-d="prev">&#8592; Previous</button><span class="dk-count"></span><button type="button" class="btn pri" data-d="next">Next &#8594;</button>';
    var allBtn = el('button', 'btn dk-allbtn', 'Show all slides on one page'); allBtn.type = 'button'; allBtn.dataset.d = 'all'; top.appendChild(allBtn);
    deck.appendChild(top); deck.appendChild(steps); deck.appendChild(stage); deck.appendChild(nav);
    if (SRC[p.id]) deck.appendChild(el('p', 'dk-src', 'Built from ' + esc(SRC[p.id]) + ' and what the past midterms need. You do not need to open any of it.'));
    lesson.parentNode.replaceChild(deck, lesson);
    if (tw && window.SE_WIDGETS && SE_WIDGETS.topicq) SE_WIDGETS.topicq(tw);

    var cur = 0, nodes = slides.map(function (s) { return s.node; }), btns = [].slice.call(steps.querySelectorAll('button'));
    var prevB = nav.querySelector('[data-d=prev]'), nextB = nav.querySelector('[data-d=next]'), cnt = nav.querySelector('.dk-count');
    function show(i, scroll) {
      cur = Math.max(0, Math.min(nodes.length - 1, i));
      nodes.forEach(function (n, k) { n.classList.toggle('on', k === cur); });
      btns.forEach(function (b, k) { b.classList.toggle('on', k === cur); b.classList.toggle('seen', k < cur); });
      prevB.disabled = cur === 0; cnt.textContent = (cur + 1) + ' / ' + nodes.length;
      if (cur === nodes.length - 1 && nx) { nextB.innerHTML = 'Next topic &#8594;'; nextB.title = 'Next topic: ' + nx.querySelector('b').textContent; } else { nextB.innerHTML = 'Next &#8594;'; nextB.title = ''; }
      /* The Previous and Next bar is docked at the bottom of the screen, so it never moves. Scroll only when the new slide starts above the visible area. */
      if (scroll) { var r = nodes[cur].getBoundingClientRect(); if (r.top < 60) window.scrollTo({ top: window.scrollY + r.top - 80, behavior: 'auto' }); }
    }
    function apply(on) {
      deck.classList.toggle('all', on);
      allBtn.textContent = on ? 'Show one slide at a time' : 'Show all slides on one page';
      deck.querySelector('.dk-read span').textContent = on ? 'All the slides are shown below. Scroll down, or jump with the numbered buttons.' : (hasEz ? 'Begin at slide 1 and press Next.' : 'Press Next to go through the slides.');
    }
    decks.push(apply);
    function jump(i) { var r = nodes[i].getBoundingClientRect(); window.scrollTo({ top: window.scrollY + r.top - 80, behavior: 'smooth' }); }
    deck.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !deck.contains(b)) return;
      if (b.dataset.i !== undefined && b.closest('.dk-steps')) { if (deck.classList.contains('all')) jump(+b.dataset.i); else show(+b.dataset.i, true); }
      else if (b.dataset.d === 'prev') show(cur - 1, true);
      else if (b.dataset.d === 'next') { if (cur === nodes.length - 1 && nx) { location.hash = nx.getAttribute('href'); } else show(cur + 1, true); }
      else if (b.dataset.d === 'all') {
        setAll(!deck.classList.contains('all'));
        var r = deck.getBoundingClientRect(); window.scrollTo({ top: window.scrollY + r.top - 80, behavior: 'smooth' });
      }
    });
    document.addEventListener('keydown', function (e) {
      if (p.hidden || deck.classList.contains('all') || e.altKey || e.ctrlKey || e.metaKey) return;
      var t = e.target; if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      if (e.key === 'ArrowRight' && cur < nodes.length - 1) { show(cur + 1, true); } else if (e.key === 'ArrowLeft' && cur > 0) { show(cur - 1, true); }
    });
    show(0);
    apply(wantAll());
    if (window.IntersectionObserver) new IntersectionObserver(function (en) { nav.classList.toggle('off', !en[0].isIntersecting); }, { rootMargin: '0px 0px -60px 0px' }).observe(stage);
  });
})();
