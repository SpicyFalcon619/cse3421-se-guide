/* Turns every lesson into a slide deck: numbered slides, Previous and Next, which of YOUR slides to open,
   an "In short" slide, a "Check yourself" slide, and the real exam questions on the topic as the last slide. */
(function () {
  var READ = {
    waterfall: 'Deck 02 (Waterfall and XP), slides 4 to 7', agile: 'Deck 02 (Waterfall and XP), slides 8 to 11', xp: 'Deck 02 (Waterfall and XP), slides 12 to 46',
    scrum: 'Deck 03 (Scrum, Kanban and Scrumban), slides 3 to 36', kanban: 'Deck 03 (Scrum, Kanban and Scrumban), slides 37 to 59', spiral: 'Deck 04 (Spiral Model), all slides',
    choose: 'No deck. This page ties the models together.', requirements: 'No slide deck for this in your folder. This page is the whole lesson.', docs: 'No slide deck for this in your folder. This page is the whole lesson.',
    'git-concepts': 'Deck 05 (Git and GitHub), slides 2 to 6', 'git-commands': 'Deck 05 (Git and GitHub), slides 7 to 11', 'git-branch': 'Deck 05 (Git and GitHub), slides 12 to 15', 'git-undo': 'Deck 05 (Git and GitHub), slide 11',
    'git-remote': 'Deck 05 (Git and GitHub), slides 16 to 21', 'git-exam': 'No deck. This is how to write the answer in the exam.',
    'api-basics': 'Deck 06 (API), slides 2 to 6', 'api-styles': 'Deck 06 (API), slides 7 to 18',
    'sec-basics': 'Deck 07 (Web Application Security), slides 2 to 6', 'sec-creds': 'Deck 07 (Web Application Security), slides 7 to 15', 'sec-attacks': 'Deck 07 (Web Application Security), slides 16 to 19, plus the attacks the papers name',
    'sec-tokens': 'Deck 07 (Web Application Security), slides 20 to 37',
    'refactor-why': 'Deck 08 (Code Refactoring), the first pages: what and why', 'refactor-catalog': 'Deck 08 (Code Refactoring), the pages on Extract Method, Inline Method, Introduce Explaining Variable, Replace Method with Method Object and Extract Class'
  };
  var TOPICQ = {
    waterfall: 'waterfall', agile: 'agile', xp: 'xp', scrum: 'scrum', kanban: 'kanban', spiral: 'spiral', choose: 'models', requirements: 'req', docs: 'docs',
    'git-concepts': 'git-theory', 'git-branch': 'git-theory', 'git-exam': 'git', 'sec-basics': 'principles', 'sec-attacks': 'attacks', 'refactor-why': 'refactor-theory', 'refactor-catalog': 'refactor-code'
  };
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  [].slice.call(document.querySelectorAll('article.page')).forEach(function (p, pi, all) {
    var lesson = p.querySelector('.lesson'); if (!lesson) return;
    var beats = [].slice.call(lesson.querySelectorAll('.ls-main > .beat')), slides = [];
    beats.forEach(function (b) {
      var inner = b.querySelector(':scope > div'), h = inner.querySelector(':scope > h3'), s = el('article', 'slide');
      var title = h ? h.textContent : 'Slide'; if (h) h.remove();
      while (inner.firstChild) s.appendChild(inner.firstChild);
      slides.push({ title: title, node: s });
    });
    var side = [].slice.call(lesson.querySelectorAll('.ls-side .ls-card'));
    if (side.length) { var sm = el('article', 'slide sum'); var grid = el('div', 'sum-grid'); side.forEach(function (c) { grid.appendChild(c); }); sm.appendChild(grid); slides.push({ title: 'In short', node: sm }); }
    var chk = lesson.querySelector('.ls-check');
    if (chk) { var cs = el('article', 'slide chk'); var k = chk.querySelector('.k'); if (k) k.remove(); cs.appendChild(el('p', 'sl-lead', 'Cover the answer, say it out loud, then open it.')); while (chk.firstChild) cs.appendChild(chk.firstChild); slides.push({ title: 'Check yourself', node: cs }); }
    var tq = TOPICQ[p.id], tw = null;
    if (tq) { var qs = el('article', 'slide qs'); qs.appendChild(el('p', 'sl-lead', 'The real questions from the past papers on this topic, with answers. Try each one on paper first.')); var w = el('div'); w.dataset.widget = 'topicq'; w.dataset.topic = tq; qs.appendChild(w); tw = w; slides.push({ title: 'Real exam questions', node: qs }); }

    var deck = el('section', 'deck'), top = el('div', 'dk-top'), read = READ[p.id];
    top.appendChild(el('div', 'dk-read', '<b>Read first</b><span>' + esc(read || 'This page') + '</span>' + (read && read.indexOf('No ') !== 0 ? '<em>Skim your slides first, then go through the slides below one at a time.</em>' : '<em>Go through the slides below one at a time.</em>')));
    var steps = el('ol', 'dk-steps'); slides.forEach(function (s, i) { var li = el('li'); li.innerHTML = '<button type="button" data-i="' + i + '"><i>' + (i + 1) + '</i><span>' + esc(s.title) + '</span></button>'; steps.appendChild(li); });
    var stage = el('div', 'dk-stage'), nav = el('div', 'dk-nav');
    slides.forEach(function (s, i) { var k2 = el('div', 'sl-k', 'Slide ' + (i + 1) + ' of ' + slides.length); var t = el('h2', 'sl-t', esc(s.title)); s.node.insertBefore(t, s.node.firstChild); s.node.insertBefore(k2, s.node.firstChild); stage.appendChild(s.node); });
    var nx = p.querySelector('.pager .nx');
    nav.innerHTML = '<button type="button" class="btn" data-d="prev">&#8592; Previous</button><span class="dk-count"></span><button type="button" class="btn pri" data-d="next">Next &#8594;</button>';
    top.appendChild(el('button', 'btn dk-allbtn', 'Show all slides on one page')); top.lastChild.type = 'button'; top.lastChild.dataset.d = 'all';
    deck.appendChild(top); deck.appendChild(steps); deck.appendChild(stage); deck.appendChild(nav);
    lesson.parentNode.replaceChild(deck, lesson);
    if (tw && window.SE_WIDGETS && SE_WIDGETS.topicq) SE_WIDGETS.topicq(tw);

    var cur = 0, nodes = slides.map(function (s) { return s.node; }), btns = [].slice.call(steps.querySelectorAll('button'));
    var prevB = nav.querySelector('[data-d=prev]'), nextB = nav.querySelector('[data-d=next]'), cnt = nav.querySelector('.dk-count');
    function show(i, scroll) {
      cur = Math.max(0, Math.min(nodes.length - 1, i));
      nodes.forEach(function (n, k) { n.classList.toggle('on', k === cur); });
      btns.forEach(function (b, k) { b.classList.toggle('on', k === cur); b.classList.toggle('seen', k < cur); });
      prevB.disabled = cur === 0; cnt.textContent = (cur + 1) + ' / ' + nodes.length;
      if (cur === nodes.length - 1 && nx) nextB.innerHTML = 'Next topic: ' + nx.querySelector('b').textContent + ' &#8594;'; else nextB.innerHTML = 'Next &#8594;';
      if (scroll) { var r = deck.getBoundingClientRect(); if (r.top < 70 || r.top > 300) window.scrollTo({ top: window.scrollY + r.top - 80, behavior: 'smooth' }); }
    }
    deck.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !deck.contains(b)) return;
      if (b.dataset.i !== undefined && b.closest('.dk-steps')) show(+b.dataset.i, true);
      else if (b.dataset.d === 'prev') show(cur - 1, true);
      else if (b.dataset.d === 'next') { if (cur === nodes.length - 1 && nx) { location.hash = nx.getAttribute('href'); } else show(cur + 1, true); }
      else if (b.dataset.d === 'all') {
        var on = deck.classList.toggle('all'); b.textContent = on ? 'Back to one slide at a time' : 'Show all slides on one page';
        deck.querySelector('.dk-read em').textContent = on ? 'Showing all ' + nodes.length + ' slides on one page. Scroll down through them.' : 'Go through the slides below one at a time.';
        var r = deck.getBoundingClientRect(); window.scrollTo({ top: window.scrollY + r.top - 80, behavior: 'smooth' });
      }
    });
    document.addEventListener('keydown', function (e) {
      if (p.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
      var t = e.target; if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      if (e.key === 'ArrowRight' && cur < nodes.length - 1) { show(cur + 1, true); } else if (e.key === 'ArrowLeft' && cur > 0) { show(cur - 1, true); }
    });
    show(0);
  });
})();
