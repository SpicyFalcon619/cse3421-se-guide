/* A tiny REST bookshop living in the page, to send requests to. */
SE_WIDGETS.api = function (el) {
  var books, nextId, log = [], done = {};
  var TOKENS = { 'Bearer admin': 'admin', 'Bearer student': 'student' };
  var TASKS = [
    ['read', 'Read the book with id 2', 'GET', '/books/2', '', ''],
    ['create', 'Create a new book (POST with a title)', 'POST', '/books', '{ "title": "Clean Code" }', ''],
    ['update', 'Change the title of book 1 (PATCH)', 'PATCH', '/books/1', '{ "title": "The Pragmatic Programmer, 2nd ed." }', ''],
    ['missing', 'Ask for a book that does not exist (404)', 'GET', '/books/99', '', ''],
    ['noauth', 'Try to delete a book with no token (401)', 'DELETE', '/books/3', '', ''],
    ['forbid', 'Delete with the student token: logged in but not allowed (403)', 'DELETE', '/books/3', '', 'Bearer student'],
    ['delete', 'Delete with the admin token (204)', 'DELETE', '/books/3', '', 'Bearer admin']
  ];
  function reset() { books = [{ id: 1, title: 'The Pragmatic Programmer' }, { id: 2, title: 'Refactoring' }, { id: 3, title: 'Domain-Driven Design' }]; nextId = 4; }
  function find(id) { return books.filter(function (b) { return b.id === id; })[0]; }
  function handle(method, url, body, auth) {
    var m = url.replace(/\/+$/, '').match(/^\/books(?:\/(\d+))?$/), id = m && m[1] ? +m[1] : null, data;
    if (!m) return [404, { error: 'No such endpoint: ' + url }, null];
    if (method === 'GET') { if (id === null) return [200, books, 'list']; var b = find(id); return b ? [200, b, 'read'] : [404, { error: 'Book ' + id + ' not found' }, 'missing']; }
    if (method === 'POST') {
      if (id !== null) return [405, { error: 'POST goes to /books, not to one book' }, null];
      try { data = JSON.parse(body); } catch (e) { return [400, { error: 'Body is not valid JSON' }, null]; }
      if (!data || typeof data.title !== 'string' || !data.title.trim()) return [400, { error: 'A title is required' }, null];
      var nb = { id: nextId++, title: data.title.trim() }; books.push(nb); return [201, nb, 'create'];
    }
    if (method === 'PATCH' || method === 'PUT') {
      if (id === null) return [405, { error: method + ' needs a book id, for example /books/1' }, null];
      var t = find(id); if (!t) return [404, { error: 'Book ' + id + ' not found' }, 'missing'];
      try { data = JSON.parse(body); } catch (e2) { return [400, { error: 'Body is not valid JSON' }, null]; }
      if (!data || typeof data.title !== 'string') return [400, { error: 'A title is required' }, null];
      t.title = data.title; return [200, t, 'update'];
    }
    if (method === 'DELETE') {
      if (id === null) return [405, { error: 'DELETE needs a book id' }, null];
      if (!auth) return [401, { error: 'Not logged in: send an Authorization header' }, 'noauth'];
      if (!TOKENS[auth]) return [401, { error: 'Token not recognised. Try Bearer admin or Bearer student' }, null];
      if (TOKENS[auth] !== 'admin') return [403, { error: 'Logged in as ' + TOKENS[auth] + ', but only an admin may delete' }, 'forbid'];
      var d = find(id); if (!d) return [404, { error: 'Book ' + id + ' not found' }, 'missing'];
      books.splice(books.indexOf(d), 1); return [204, null, 'delete'];
    }
    return [405, { error: 'Method ' + method + ' is not supported' }, null];
  }
  var TEXT = { 200: 'OK', 201: 'Created', 204: 'No Content', 400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden', 404: 'Not Found', 405: 'Method Not Allowed' };
  el.innerHTML = '<div class="card wd ap"><div class="ap-grid"><div class="ap-req">' +
    '<div class="ap-line"><select data-a="method" aria-label="HTTP method"><option>GET</option><option>POST</option><option>PATCH</option><option>DELETE</option></select><input type="text" data-a="url" value="/books" aria-label="Path" spellcheck="false"><button class="btn pri" type="button" data-a="send">Send</button></div>' +
    '<label class="ap-l">Authorization header <input type="text" data-a="auth" placeholder="Bearer admin" spellcheck="false" aria-label="Authorization header"></label>' +
    '<label class="ap-l">Body (JSON) <textarea data-a="body" rows="3" spellcheck="false" placeholder="{ &quot;title&quot;: &quot;Clean Code&quot; }"></textarea></label>' +
    '<div class="ap-res" data-a="res" aria-live="polite"><p class="gl-empty">Press Send. The server holds three books, ids 1 to 3.</p></div></div>' +
    '<div class="ap-side"><h4>Try these</h4><ul class="ap-tasks" data-a="tasks"></ul><button class="btn" type="button" data-a="reset">Reset the shop</button></div></div></div>';
  var A = {}; Array.prototype.forEach.call(el.querySelectorAll('[data-a]'), function (x) { A[x.dataset.a] = x; });
  function paintTasks() { A.tasks.innerHTML = TASKS.map(function (t, i) { return '<li class="' + (done[t[0]] ? 'ok' : '') + '"><i></i><button type="button" data-t="' + i + '">' + seEsc(t[1]) + '</button></li>'; }).join(''); }
  function send() {
    var method = A.method.value, url = A.url.value.trim(), body = A.body.value, auth = A.auth.value.trim(), r = handle(method, url, body, auth);
    if (r[2]) done[r[2]] = true;
    var cls = r[0] < 300 ? 'ok' : r[0] < 400 ? 'wa' : 'no';
    A.res.innerHTML = '<div class="ap-st ' + cls + '"><b>' + r[0] + '</b> ' + TEXT[r[0]] + '</div><div class="ap-rq">' + seEsc(method + ' ' + url) + (auth ? '\nAuthorization: ' + seEsc(auth) : '') + (body && method !== 'GET' ? '\n\n' + seEsc(body) : '') + '</div><pre class="ap-js">' + (r[1] === null ? '(empty body)' : seEsc(JSON.stringify(r[1], null, 2))) + '</pre>';
    paintTasks();
  }
  el.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a === 'send') send();
    else if (b.dataset.a === 'reset') { reset(); done = {}; A.res.innerHTML = '<p class="gl-empty">The shop is reset.</p>'; paintTasks(); }
    else if (b.dataset.t !== undefined) { var t = TASKS[+b.dataset.t]; A.method.value = t[2]; A.url.value = t[3]; A.body.value = t[4]; A.auth.value = t[5]; }
  });
  A.url.addEventListener('keydown', function (e) { if (e.key === 'Enter') send(); });
  reset(); paintTasks();
};
