/* JWT workbench (real HS256 in the browser) and the OAuth authorization code stepper. */
SE_WIDGETS.jwt = function (el) {
  var enc = new TextEncoder(), dec = new TextDecoder();
  function b64u(bytes) { var s = ''; for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64u(t) { t = t.replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; var s = atob(t), a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return dec.decode(a); }
  function sign(secret, data) {
    return crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']).then(function (k) { return crypto.subtle.sign('HMAC', k, enc.encode(data)); }).then(function (sig) { return b64u(new Uint8Array(sig)); });
  }
  if (!window.crypto || !crypto.subtle) { el.innerHTML = '<div class="card"><p>This workbench needs a secure page (https). Open the guide from its GitHub Pages address.</p></div>'; return; }
  var now = Math.floor(Date.now() / 1000);
  var DEF = { h: '{\n  "alg": "HS256",\n  "typ": "JWT"\n}', p: '{\n  "iss": "auth.example.edu",\n  "sub": "user-8421",\n  "aud": "grades-api",\n  "exp": ' + (now + 900) + ',\n  "scope": "grades:read",\n  "role": "student"\n}', s: 'my-secret' };
  var CLAIMS = { iss: 'Issuer: who created the token', sub: 'Subject: who it is about', aud: 'Audience: who may accept it', exp: 'Expiration: not valid after this time', nbf: 'Not before: not valid before this time', iat: 'Issued at', jti: 'JWT ID: unique ID (replay, denylist)', scope: 'Custom: what the app may do', role: 'Custom: the user\'s role' };
  el.innerHTML = '<div class="card wd jw"><div class="jw-grid"><div class="jw-col"><label class="ap-l">Header (JSON)<textarea data-j="h" rows="4" spellcheck="false"></textarea></label><label class="ap-l">Payload: the claims (JSON)<textarea data-j="p" rows="8" spellcheck="false"></textarea></label><label class="ap-l">Secret key (HS256)<input type="text" data-j="s" spellcheck="false"></label>' +
    '<div class="gl-row"><button class="btn" type="button" data-j="tamper">Tamper: make me admin</button><button class="btn" type="button" data-j="expire">Make it expired</button><button class="btn" type="button" data-j="reset">Reset</button></div></div>' +
    '<div class="jw-col"><div class="ap-l">The token (edit it to simulate an attacker)</div><textarea class="jw-tok" data-j="t" rows="6" spellcheck="false" aria-label="The JWT"></textarea><div class="jw-parts" data-j="parts"></div><div class="jw-ver" data-j="ver" aria-live="polite"></div><div data-j="claims"></div></div></div></div>';
  var J = {}; Array.prototype.forEach.call(el.querySelectorAll('[data-j]'), function (x) { J[x.dataset.j] = x; });
  function reset() { J.h.value = DEF.h; J.p.value = DEF.p; J.s.value = DEF.s; build(); }
  function build() {
    try { var h = JSON.stringify(JSON.parse(J.h.value)), p = JSON.stringify(JSON.parse(J.p.value)); } catch (e) { J.ver.innerHTML = '<div class="jw-v no">The header or payload is not valid JSON.</div>'; return; }
    var a = b64u(enc.encode(h)), b = b64u(enc.encode(p));
    sign(J.s.value, a + '.' + b).then(function (c) { J.t.value = a + '.' + b + '.' + c; verify(); });
  }
  function verify() {
    var t = J.t.value.trim(), parts = t.split('.');
    if (parts.length !== 3) { J.parts.innerHTML = ''; J.ver.innerHTML = '<div class="jw-v no">A JWT has exactly three parts joined by dots.</div>'; J.claims.innerHTML = ''; return; }
    J.parts.innerHTML = '<span class="jw-h">' + seEsc(parts[0]) + '</span>.<span class="jw-p">' + seEsc(parts[1]) + '</span>.<span class="jw-s">' + seEsc(parts[2]) + '</span>';
    var pay = null, hdr = null;
    try { hdr = JSON.parse(unb64u(parts[0])); pay = JSON.parse(unb64u(parts[1])); } catch (e) { J.ver.innerHTML = '<div class="jw-v no">The header or payload cannot be decoded.</div>'; J.claims.innerHTML = ''; return; }
    sign(J.s.value, parts[0] + '.' + parts[1]).then(function (c) {
      var ok = c === parts[2], rows = '', nowS = Math.floor(Date.now() / 1000), exp = pay && typeof pay.exp === 'number' ? pay.exp : null;
      var v = '<div class="jw-v ' + (ok ? 'ok' : 'no') + '"><b>Signature ' + (ok ? 'valid' : 'INVALID') + '.</b> ' + (ok ? 'Recomputing the signature with the secret gives the same value, so nothing was changed.' : 'Recomputing the signature with the secret gives a different value, so the token was changed or signed with another key. Reject it.') + '</div>';
      v += exp === null ? '<div class="jw-v wa">No <code>exp</code> claim: this token never expires, which is risky.</div>' : (exp < nowS ? '<div class="jw-v no"><b>Expired</b> ' + (nowS - exp) + ' seconds ago. Reject it even though the signature is fine.</div>' : '<div class="jw-v ok"><b>Not expired.</b> Valid for another ' + Math.round((exp - nowS) / 60) + ' minutes.</div>');
      if (hdr && hdr.alg !== 'HS256') v += '<div class="jw-v wa">This workbench verifies HS256 only; the header says ' + seEsc(String(hdr.alg)) + '.</div>';
      Object.keys(pay).forEach(function (k) { rows += '<tr><td><code>' + seEsc(k) + '</code></td><td><code>' + seEsc(JSON.stringify(pay[k])) + '</code></td><td>' + seEsc(CLAIMS[k] || '') + '</td></tr>'; });
      J.ver.innerHTML = v;
      J.claims.innerHTML = '<div class="scroll"><table class="ls-t"><thead><tr><th>Claim</th><th>Value</th><th>Meaning</th></tr></thead><tbody>' + rows + '</tbody></table></div><p class="sp-note">Anyone can decode the payload above. A JWT is signed, not encrypted.</p>';
    });
  }
  el.addEventListener('input', function (e) { var k = e.target.dataset.j; if (k === 'h' || k === 'p' || k === 's') build(); else if (k === 't') verify(); });
  el.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.j === 'reset') { DEF.p = DEF.p.replace(/"exp": \d+/, '"exp": ' + (Math.floor(Date.now() / 1000) + 900)); reset(); }
    else if (b.dataset.j === 'tamper') { var parts = J.t.value.trim().split('.'); if (parts.length !== 3) return; try { var p = JSON.parse(unb64u(parts[1])); p.role = 'admin'; parts[1] = b64u(enc.encode(JSON.stringify(p))); J.t.value = parts.join('.'); verify(); } catch (e2) {} }
    else if (b.dataset.j === 'expire') { try { var q = JSON.parse(J.p.value); q.exp = Math.floor(Date.now() / 1000) - 60; J.p.value = JSON.stringify(q, null, 2); build(); } catch (e3) {} }
  });
  reset();
};

SE_WIDGETS.oauth = function (el) {
  var L = ['User', 'Client app', 'Auth server', 'API'], X = [70, 200, 330, 460], step = 0;
  var S = [
    [0, 1, 'Click "Sign in"', 'The user asks the client app to sign in with their university account. The app never asks for the password.'],
    [1, 2, 'Redirect + PKCE challenge', 'The client redirects the browser to the authorization server with the scopes it wants and a PKCE challenge, which protects the code later.'],
    [0, 2, 'Sign in (MFA) + consent', 'The user proves who they are to the authorization server only, using a password and MFA, then approves the scopes on the consent screen.'],
    [2, 1, 'Redirect back with code', 'The server sends the browser back to the client with a short-lived, single-use authorization code.'],
    [1, 2, 'Send code + verifier', 'The client swaps the code for tokens, proving with the PKCE verifier that it is the app that started the flow.'],
    [2, 1, 'Access + refresh tokens', 'The server issues an access token (minutes) and a refresh token (days to months).'],
    [1, 3, 'Call API + Bearer token', 'The client calls the resource server with Authorization: Bearer and the access token.'],
    [3, 1, 'Data, if token valid', 'The API checks the token and its scope. If valid, it returns the data; if not, 401 or 403.']
  ];
  function draw() {
    var h = 70 + S.length * 38, svg = '<svg class="oa-svg" viewBox="0 0 540 ' + h + '" role="img" aria-label="OAuth sequence diagram">';
    L.forEach(function (n, i) { svg += '<rect class="oa-b" x="' + (X[i] - 48) + '" y="8" width="96" height="28" rx="6"/><text class="oa-t" x="' + X[i] + '" y="26" text-anchor="middle">' + n + '</text><line class="oa-l" x1="' + X[i] + '" y1="36" x2="' + X[i] + '" y2="' + (h - 8) + '"/>'; });
    S.forEach(function (s, i) {
      if (i > step) return;
      var y = 66 + i * 38, a = X[s[0]], b = X[s[1]], dir = b > a ? 1 : -1, cur = i === step;
      svg += '<g class="oa-s' + (cur ? ' cur' : '') + '"><line x1="' + a + '" y1="' + y + '" x2="' + (b - dir * 6) + '" y2="' + y + '"/><path d="M' + b + ' ' + y + ' l' + (-dir * 9) + ' -5 v10 z"/><text x="' + ((a + b) / 2) + '" y="' + (y - 7) + '" text-anchor="middle">' + (i + 1) + '. ' + seEsc(S[i][2]) + '</text></g>';
    });
    el.innerHTML = '<div class="card wd oa"><div class="oa-grid">' + svg + '</svg><div class="oa-info"><div class="sp-loop">Step ' + (step + 1) + ' of ' + S.length + '</div><h4>' + seEsc(S[step][2]) + '</h4><p>' + seEsc(S[step][3]) + '</p><div class="gl-row"><button class="btn" type="button" data-o="prev"' + (step === 0 ? ' disabled' : '') + '>Previous</button><button class="btn pri" type="button" data-o="next"' + (step === S.length - 1 ? ' disabled' : '') + '>Next</button><button class="btn" type="button" data-o="reset">Start again</button></div><p class="sp-note">The password never reaches the client app. The app holds tokens, not your password.</p></div></div></div>';
  }
  el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.o === 'next' && step < S.length - 1) step++; else if (b.dataset.o === 'prev' && step > 0) step--; else if (b.dataset.o === 'reset') step = 0; else return; draw(); });
  draw();
};
