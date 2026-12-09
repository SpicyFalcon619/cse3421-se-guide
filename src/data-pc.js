/* Strengths and weaknesses, one slide at the end of each method or tool topic.
   item: n = name, a = also called, s = where the points come from: 'deck' (your lecture slides), 'mix' (slides plus standard points), 'std' (standard textbook points),
   pros / cons = short points. Waterfall and Spiral keep their own existing slides (moved to the end of their pages). No straight single quotes in the strings. */
var PC_SRC = { deck: 'from your slides', mix: 'your slides and standard points', std: 'standard textbook points' };
var PC = {
  iterative: { lead: 'Both are ideas, not separate models, so these points apply to any model that uses them.', items: [
    { n: 'Iterative', s: 'std', pros: ['The product improves every round, using real feedback', 'Mistakes and wrong ideas are found early, when they are cheap to fix', 'Easy to adapt when the needs change'], cons: ['Planning, building and testing are repeated every round', 'Without a clear goal it can keep going and never finish', 'Hard to predict the total cost and time up front'] },
    { n: 'Incremental', s: 'std', pros: ['A working product exists early, so the customer sees value sooner', 'Small pieces are easier to build and to test', 'Risk is spread over many small deliveries'], cons: ['Needs a good overall plan so the pieces fit together', 'Early pieces may need rework when later ones arrive', 'The total cost can creep up piece by piece'] }
  ] },
  agile: { items: [
    { n: 'Agile', s: 'mix', pros: ['Working software early and often, so the customer sees real progress', 'Changing requirements are welcome', 'The customer is involved, so the product matches what they need', 'Problems are found early'], cons: ['Cost, time and scope are harder to predict', 'Needs a customer who can stay involved', 'Light documentation can hurt large or long-lived projects (your slides say written documentation works well for large projects)', 'Needs a capable team that organises itself'] }
  ] },
  xp: { lead: 'The advantage and disadvantage of each of the twelve practices are in the table above. This is XP as a whole.', items: [
    { n: 'Extreme Programming as a whole', s: 'mix', pros: ['High code quality from tests, pairing and constant integration', 'Fast feedback from the on-site customer and small releases', 'Copes well with changing requirements', 'Knowledge is shared, because nobody owns a module'], cons: ['Needs an on-site customer and a small team in one place; it cannot be used with a large team (your slides)', 'Demands discipline: tests first, pairing, daily integration', 'Pair programming costs more people-time', 'Very little formal documentation'] }
  ] },
  scrum: { items: [
    { n: 'Scrum', s: 'std', pros: ['A working increment at the end of every sprint', 'Clear roles, events and lists, so everyone knows what to do', 'Transparency, inspection and adaptation through regular reviews and retrospectives', 'Priorities can change between sprints'], cons: ['Needs discipline and an engaged Product Owner', 'Hard to change the scope once a sprint has started', 'Time-boxes can create pressure, and a weak Definition of Done lets quality slip', 'Less suited to a continuous stream of small tasks'] }
  ] },
  kanban: { items: [
    { n: 'Kanban', s: 'std', pros: ['Very flexible: no fixed rounds, and priorities can change any day', 'A visual board shows the state of the work at a glance', 'WIP limits stop overload and show where work gets stuck', 'Easy to start: no new roles'], cons: ['No time-boxes, so no natural rhythm or deadlines', 'The board goes stale if nobody keeps it up to date', 'WIP limits only work if the team respects them', 'Little help with long-term planning'] },
    { n: 'Scrumban', s: 'mix', pros: ['Scrum structure with Kanban flexibility (your slides)', 'No team hierarchy: everyone can decide and suggest (your slides)', 'Flexible time frames, often two-week cycles (your slides)', 'WIP limits keep work moving'], cons: ['Can be unclear which rules come from which method', 'The team has to agree its own rules, or it gets the benefits of neither', 'Less standard guidance than Scrum or Kanban alone'] }
  ] },
  'api-basics': { items: [
    { n: 'Using an API', s: 'mix', pros: ['Abstraction: use it without knowing the inside', 'Reuse: one API can serve web, mobile and desktop', 'Security and integration: access rules sit in one place', 'Scalability and maintenance: services can change behind a stable contract'], cons: ['The contract must stay stable, or clients break', 'An extra layer to build, document, secure and version', 'Each call adds some delay compared with calling code directly'] }
  ] },
  'api-styles': { lead: 'Each style is a trade-off. Match the strength to what the story needs.', items: [
    { n: 'RPC', s: 'deck', pros: ['Simple programming model', 'Efficient communication', 'Natural for service-to-service calls'], cons: ['The client depends on method names and signatures', 'Less natural for varied web clients', 'Many operations make the API surface large'] },
    { n: 'SOAP', s: 'deck', pros: ['Formal contract through WSDL', 'Standards for security, transactions and reliability', 'Established in enterprise systems'], cons: ['XML messages add size and processing overhead', 'More complex to implement than most alternatives'] },
    { n: 'REST', s: 'mix', pros: ['Simple: resource URLs and web verbs', 'Straightforward HTTP caching (your slides)', 'Stateless, so it scales easily', 'Works everywhere'], cons: ['A rich screen may need several calls (your slides)', 'Fixed response shapes can send more data than needed'] },
    { n: 'GraphQL', s: 'mix', pros: ['The client picks the fields, often in one request (your slides)', 'A typed schema describes the data', 'Subscriptions can deliver live updates'], cons: ['Needs query-cost limits and resolver batching (your slides)', 'Caching is harder than with REST'] },
    { n: 'WebSocket', s: 'mix', pros: ['A persistent, two-way connection', 'No new request for each message', 'Ideal for chat, live dashboards and games'], cons: ['Needs reconnects, authorization, heartbeats and message ordering (your slides)', 'An open connection keeps using server resources'] },
    { n: 'gRPC', s: 'mix', pros: ['Compact Protocol Buffers over HTTP/2 make it fast', 'Typed code is generated for both sides', 'Supports streaming'], cons: ['Browser clients may need a gateway (your slides)', 'Binary messages are harder to read and debug'] }
  ] },
  'git-concepts': { items: [
    { n: 'Git', s: 'std', pros: ['Keeps the full history, so you can go back to any save', 'Branches let people work in parallel without clashing', 'Works offline, because every copy holds the whole history'], cons: ['Takes time to learn: staging, branches, merge conflicts', 'Merge conflicts have to be fixed by hand', 'Handles large binary files poorly'] },
    { n: 'GitHub (or GitLab)', s: 'std', pros: ['A shared online copy, which is also a backup', 'Teamwork tools: pull requests, issues and automation', 'Easy to share and to show your work'], cons: ['Needs the internet to share', 'Depends on a third-party service', 'Public repositories expose your code to everyone'] }
  ] },
  'git-branch': { items: [
    { n: 'Fast-forward merge', s: 'std', pros: ['A clean, straight history', 'No extra merge commit'], cons: ['Hides that the work was done on a branch', 'Only possible when the other branch has no new commits'] },
    { n: 'Three-way merge', s: 'std', pros: ['The history shows that the work was done on a branch and then merged', 'Works when both branches have moved on'], cons: ['Adds a merge commit', 'Can produce conflicts to fix by hand', 'The history becomes branchy'] }
  ] },
  'git-undo': { items: [
    { n: 'git revert', s: 'std', pros: ['Safe: it keeps the history', 'Fine for branches that other people use'], cons: ['Adds another commit', 'Undoing an old commit can cause conflicts with later work'] },
    { n: 'git reset --hard', s: 'std', pros: ['Removes the unwanted commits cleanly', 'The exam command for deleting all the commits after one'], cons: ['Destroys the later commits and your uncommitted changes', 'Rewriting shared history causes trouble for teammates'] },
    { n: 'git checkout hash', s: 'std', pros: ['A safe way to look at an old version'], cons: ['It is a detached HEAD, so new commits can be lost unless you make a branch'] }
  ] },
  'sec-creds': { items: [
    { n: 'RBAC', s: 'deck', pros: ['Simple to understand', 'Easy to audit: who can do X?', 'Supports least privilege'], cons: ['Roles multiply over time (role explosion)', 'Too coarse for "only their own data", so you still need an ownership check', 'Permissions drift without review'] },
    { n: 'Salted slow hash', s: 'mix', pros: ['Every guess is costly for an attacker', 'The salt defeats rainbow tables and hides repeated passwords'], cons: ['Costs the server time and memory on every login', 'The cost has to be tuned as computers get faster'] },
    { n: 'Multi-factor authentication', s: 'deck', pros: ['A stolen password is not enough', 'Passkeys are the strongest option'], cons: ['An extra step for the user', 'Every method has a weak spot: SMS (SIM swapping), push approval (MFA fatigue), app code (relayed by a fake site), passkey (needs a recovery plan)'] },
    { n: 'Server-side session', s: 'deck', pros: ['Can be revoked instantly', 'The cookie is tiny and holds no data'], cons: ['Needs a shared store when the site runs on many servers', 'The session ID must be protected with HttpOnly, Secure and SameSite'] }
  ] },
  'sec-tokens': { items: [
    { n: 'OAuth 2.0', s: 'deck', pros: ['The password stays at the login server', 'Only the scopes you approve', 'Short-lived and revocable', 'A common standard supported by most platforms'], cons: ['A framework with many options, not one fixed protocol, so it is easy to get wrong', 'A bearer token works for whoever holds it, so it must be protected'] },
    { n: 'JWT', s: 'deck', pros: ['Stateless scaling', 'Works across services and domains', 'Carries identity and permissions'], cons: ['Hard to revoke before it expires', 'Signed, not encrypted, so anyone can read the payload'] },
    { n: 'OpenID Connect', s: 'deck', pros: ['Single sign-on', 'No passwords stored in your app', 'Multi-factor login and breach checks come from the provider', 'One standard instead of custom APIs'], cons: ['Depends on the identity provider being up', 'Switching providers costs effort', 'The provider sees each sign-in'] }
  ] },
  'refactor-catalog': { lead: 'Every technique helps, and every one can be overdone.', items: [
    { n: 'Extract Method', s: 'mix', pros: ['Clearer code and less repetition', 'The method name explains the purpose'], cons: ['Too many tiny methods make the code harder to follow', 'Local variables need care (your slides: beware of local variables)'] },
    { n: 'Inline Method', s: 'mix', pros: ['Removes needless indirection'], cons: ['Loses a helpful name', 'Not possible if other code depends on the method'] },
    { n: 'Introduce Explaining Variable', s: 'mix', pros: ['Breaks a complex expression into readable parts'], cons: ['Adds extra variables', 'A good name is needed, or it adds nothing'] },
    { n: 'Replace Method with Method Object', s: 'std', pros: ['Lets you split a method that Extract Method cannot'], cons: ['Adds a new class and more indirection', 'Only worth it for a large, tangled method'] },
    { n: 'Extract Class', s: 'mix', pros: ['One job per class, so it is easier to read and test', 'Large classes are hard to understand (your slides)'], cons: ['More classes and links between them', 'Can be overdone, leaving many tiny classes'] }
  ] }
};
if (typeof module !== 'undefined') module.exports = { PC: PC, PC_SRC: PC_SRC };
