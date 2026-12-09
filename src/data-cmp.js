/* Side-by-side comparisons. page id -> slides. head = column titles (first cell is the row label), rows = [label, ...cells], pick = one line to tell them apart.
   Rule: no straight single quotes inside the strings; use typographic ones. */
var CMP = {
  waterfall: [
    { t: 'Waterfall, Agile and Spiral side by side', lead: 'The three models the exam picks between most.', head: ['', 'Waterfall', 'Agile', 'Spiral'], rows: [
      ['How you work', 'One straight line, each stage signed off before the next', 'Many short cycles that each give something working', 'Loops of plan, check risks, build, review'],
      ['Customer sees it', 'Only at the end', 'After every cycle', 'After every loop'],
      ['If the needs change', 'Hard and costly', 'Welcome', 'Each loop can adjust'],
      ['Risk', 'Found late, in testing', 'Reduced by small steps', 'The main focus: fixed first, with prototypes'],
      ['Documents', 'A lot, at every stage', 'Light', 'Moderate, at each loop'],
      ['Cost and time', 'Predictable if nothing changes', 'Flexible', 'Expensive and slow'],
      ['Choose it when', 'Fixed needs and strict approvals', 'Needs unclear or changing', 'Big, risky or sensitive project with money and time']
    ], pick: 'Fixed and approved: Waterfall. Changing: Agile. Risky and big: Spiral.' }
  ],
  iterative: [
    { t: 'Waterfall, iterative, incremental and Agile', lead: 'Iterative and incremental are ideas. Agile, Scrum and Spiral use both.', head: ['', 'Waterfall', 'Iterative', 'Incremental', 'Agile, Scrum, Spiral (both)'], rows: [
      ['Main idea', 'One pass through all the phases', 'Repeat a cycle and improve each time', 'Build in finished pieces', 'Short cycles that add a working piece and improve with feedback'],
      ['After the first round', 'Nothing usable yet', 'A rough version of the whole thing', 'One finished, working piece', 'A small working piece, already improved by feedback'],
      ['What grows', 'Nothing until the end', 'Quality: the same product gets better', 'Size: more of the product exists', 'Both size and quality'],
      ['Customer feedback', 'At the end', 'After every iteration', 'After every increment', 'After every cycle'],
      ['If the needs change', 'Costly', 'Fix it in the next iteration', 'Add or change the next piece', 'Welcome'],
      ['In your slides', 'The seven phases', 'Spiral loops, Scrum sprints, XP iterations', 'The Scrum Increment, XP small releases', 'Agile, Scrum, XP and Spiral']
    ], pick: 'Iterative: repeat and refine. Incremental: add piece by piece. Agile uses both.' }
  ],
  agile: [
    { t: 'Agile against Waterfall', lead: 'Two opposite ways of thinking.', head: ['', 'Waterfall', 'Agile'], rows: [
      ['Delivery', 'One big delivery at the end', 'Small deliveries again and again'],
      ['Plan', 'Fixed up front', 'Adjusted all the time'],
      ['Customer', 'Involved at the start and the end', 'Involved throughout'],
      ['Mistakes in the needs', 'Found late, costly to fix', 'Found early, cheap to fix'],
      ['Best for', 'Stable, regulated projects', 'Projects where the needs move']
    ], pick: 'Ask: will the needs change? If yes, Agile.' }
  ],
  xp: [
    { t: 'XP against Scrum', lead: 'Both are Agile. They solve different problems.', head: ['', 'XP', 'Scrum'], rows: [
      ['What it is', 'Twelve engineering habits for programmers', 'A framework for organising the work'],
      ['Focus', 'How the code is written: tests, pairs, integration', 'How the project is run: roles, meetings, lists'],
      ['Roles', 'Programmers with an on-site customer', 'Product Owner, Scrum Master, Developers'],
      ['Cycle', 'Small releases', 'Sprints, usually a month'],
      ['Customer', 'Sits with the team every day', 'The Product Owner speaks for them; they see the Sprint Review'],
      ['Team', 'Small, in one place (about 2 to 12)', 'Small, self-managing'],
      ['Clue in a story', 'Writes a failing test first; two at one computer; merges several times a day', 'Fixed iterations; a 15-minute daily meeting; a backlog; a Review and a Retrospective']
    ], pick: 'Habits about code: XP. Rounds, roles and meetings: Scrum. They can be used together.' }
  ],
  scrum: [
    { t: 'Product Owner, Scrum Master and Developers', head: ['', 'Product Owner', 'Scrum Master', 'Developers'], rows: [
      ['Looks after', 'The product and its value', 'The process: is Scrum followed', 'Building the increment'],
      ['Owns', 'The Product Backlog', 'Nothing in the product; the way of working', 'The Sprint Backlog'],
      ['Speaks for', 'The customer and stakeholders', 'The team and the method', 'Themselves'],
      ['Typical job', 'Orders the wish list', 'Removes blockers, coaches', 'Designs, codes, tests'],
      ['Is NOT', 'A manager of people', 'A boss', 'Told how to do the work']
    ], pick: 'Product Owner: what to build. Scrum Master: how the team works. Developers: the building.' },
    { t: 'Daily Scrum against Sprint Planning', head: ['', 'Daily Scrum', 'Sprint Planning'], rows: [
      ['When', 'Every day', 'Once, at the start of the sprint'],
      ['Length', 'About 15 minutes', 'Longer, up to 8 hours'],
      ['Purpose', 'Check progress and plan the next day', 'Set the Sprint Goal and choose the work for the whole sprint'],
      ['Who', 'The developers', 'The whole Scrum team']
    ], pick: 'Daily is short and every day. Planning is long and once.' },
    { t: 'Sprint Review against Sprint Retrospective', head: ['', 'Sprint Review', 'Sprint Retrospective'], rows: [
      ['Looks at', 'The product: the increment', 'The process and the teamwork'],
      ['Who', 'The team and the stakeholders', 'The Scrum team only'],
      ['Result', 'Feedback that updates the Product Backlog', 'Improvements for the next sprint'],
      ['Order', 'First', 'Last event of the sprint'],
      ['Length', 'Up to 4 hours', 'Up to 3 hours']
    ], pick: 'Review improves the product. Retrospective improves the way of working.' },
    { t: 'Product Backlog, Sprint Backlog and Increment', head: ['', 'Product Backlog', 'Sprint Backlog', 'Increment'], rows: [
      ['What it is', 'Everything wanted in the product', 'The part chosen for this sprint, with a plan', 'The working result of the sprint'],
      ['Owner', 'Product Owner', 'Developers', 'The Scrum team'],
      ['Lasts', 'The life of the product', 'One sprint', 'Added to every sprint'],
      ['Commitment', 'Product Goal', 'Sprint Goal', 'Definition of Done']
    ], pick: 'Whole wish list, this round’s list, the finished result.' }
  ],
  kanban: [
    { t: 'Scrum, Kanban and Scrumban', head: ['', 'Scrum', 'Kanban', 'Scrumban'], rows: [
      ['Rounds', 'Fixed sprints', 'None, a continuous flow', 'Optional short cycles'],
      ['Roles', 'Three set roles', 'No new roles', 'Few'],
      ['Meetings', 'Five events', 'Only what the team needs', 'A light mix'],
      ['Changing priorities', 'Changed at the next planning', 'Can change any day', 'Flexible'],
      ['Work limit', 'The sprint backlog', 'A WIP limit per column', 'A WIP limit and a plan'],
      ['Best for', 'Regular delivery with structure', 'Support and maintenance streams', 'Structure plus flexibility']
    ], pick: 'Rounds: Scrum. Flow: Kanban. A bit of both: Scrumban.' }
  ],
  spiral: [
    { t: 'Spiral against Waterfall', lead: 'The exam asks how they handle risk differently.', head: ['', 'Waterfall', 'Spiral'], rows: [
      ['When risks are looked at', 'Not as a step; problems show up late, in testing', 'In every loop, before building'],
      ['Prototypes', 'No', 'Yes, to cut risk'],
      ['Customer feedback', 'At the end', 'At the end of every loop'],
      ['Changing the needs', 'Costly', 'Handled in the next loop'],
      ['Cost', 'Lower', 'Higher'],
      ['Choose it when', 'Needs are fixed', 'Risk is high']
    ], pick: 'Spiral checks risk every loop. Waterfall does not check it as a step.' }
  ],
  choose: [
    { t: 'All seven models side by side', lead: 'Read across a row to know a model. Read down a column to compare them.', head: ['Model', 'How it works', 'Customer sees it', 'Changing needs', 'Risk', 'Best for', 'Clue in the story'], rows: [
      ['Waterfall', 'One straight line, each stage signed off', 'Only at the end', 'Hard and costly', 'Found late', 'Fixed needs, strict approvals', 'strict approval at each stage, extensive documents, changes are costly'],
      ['Agile', 'Many short cycles', 'After every cycle', 'Welcome', 'Reduced by small steps', 'Unclear or changing needs', 'feedback after each release, quick regular updates'],
      ['XP', 'Agile plus 12 engineering habits', 'Sits with the team', 'Welcome', 'Tests and small releases', 'Small team in one place', 'a test first, pairs, merges several times a day, a client every day'],
      ['Scrum', 'Sprints with 3 roles, 5 events, 3 lists', 'At every Review', 'At each Planning', 'Reduced by short sprints', 'Structure plus regular delivery', 'fixed iterations, 15-minute daily meeting, backlog'],
      ['Kanban', 'A board with a WIP limit', 'When a card is done', 'Any day', 'Bottlenecks show', 'Continuous requests', 'no fixed sprints, limit work in progress'],
      ['Scrumban', 'Scrum structure plus Kanban board', 'Regularly', 'Flexible', 'Bottlenecks show', 'Structure and flexibility together', 'changing priorities and a need for both structure and flexibility'],
      ['Spiral', 'Loops: plan, risk analysis, build, review', 'After every loop', 'Each loop can adjust', 'The main focus', 'Large, risky, sensitive, costly', 'high risk, pilot projects, prototypes, ample funds, life-critical']
    ], pick: 'Find the clue in the story, find the row, name the model, then quote the clue as your reason.' }
  ],
  requirements: [
    { t: 'Functional against non-functional', head: ['', 'Functional', 'Non-functional'], rows: [
      ['It says', 'What the system does', 'How well it does it'],
      ['Covers', 'Features and behaviour', 'Speed, security, usability, reliability, availability'],
      ['Test', 'Can you name a button or an action?', 'Is it about speed, safety, ease or uptime?'],
      ['Example', 'A customer can reset a password by email', 'Every page loads in under two seconds'],
      ['If missing', 'The feature is not there', 'The feature works badly']
    ], pick: 'Functional: a thing it does. Non-functional: a quality it has.' },
    { t: 'Verification against validation', head: ['', 'Verification', 'Validation'], rows: [
      ['Question', 'Are we building the product right?', 'Are we building the right product?'],
      ['Checks against', 'The specification itself and the standards', 'What the customer really wants'],
      ['Who', 'The team and reviewers', 'The customer and users'],
      ['How', 'Reviews, inspections, checklists', 'Prototypes, acceptance tests, review with the client'],
      ['Finds', 'Contradictions and missing items', 'Wrong or unwanted requirements'],
      ['Example', 'Two requirements contradict each other', 'The client sees a prototype and says it is not what they need']
    ], pick: 'Verification: right against the document. Validation: right against the customer.' },
    { t: 'BRS, FRS and SRS', head: ['', 'BRS', 'FRS', 'SRS'], rows: [
      ['Full name', 'Business Requirement Specification', 'Functional Requirement Specification', 'Software Requirement Specification'],
      ['Level', 'High, business goals', 'Detailed functions', 'Complete'],
      ['Written for', 'The client and business', 'Developers', 'Both sides'],
      ['Contains', 'Why the project exists', 'What the system must do', 'Functional and non-functional requirements']
    ], pick: 'Why, then what, then everything together.' },
    { t: 'The four steps of requirements engineering', head: ['', 'Elicitation', 'Analysis', 'Specification', 'Validation'], rows: [
      ['Plain words', 'Ask people', 'Sort the answers', 'Write it down', 'Check it is right'],
      ['Output', 'A raw list of needs', 'A clean, ranked list', 'The requirements document', 'An approved document'],
      ['Example technique', 'Interviews, surveys', 'Prioritising, resolving clashes', 'ER and data flow diagrams, data dictionary', 'Prototypes, reviews']
    ], pick: 'Ask, sort, write, check.' },
    { t: 'Ways to find requirements', lead: 'Elicitation techniques. The exam asks you to name two and explain them.', head: ['', 'Good for', 'Weakness'], rows: [
      ['Interviews', 'Detail from one person', 'Slow with many people'],
      ['Questionnaires', 'Reaching many people quickly', 'No follow-up questions'],
      ['Observation', 'Needs people forget to mention', 'Takes time, people behave differently when watched'],
      ['Workshops', 'Settling conflicts and agreeing quickly', 'Needs everyone in one room'],
      ['Prototyping', 'Showing something real to react to', 'Time spent building a model']
    ], pick: 'Pick two from this table and give one line each.' }
  ],
  'git-concepts': [
    { t: 'Git against GitHub', head: ['', 'Git', 'GitHub (or GitLab)'], rows: [
      ['What it is', 'A version control program', 'A website that hosts Git projects'],
      ['Where it runs', 'On your own computer', 'Online'],
      ['Needs internet', 'No', 'Yes'],
      ['Job', 'Keeps the history of your files', 'Shares the project and helps a team work together'],
      ['Features', 'Commit, branch, merge, reset', 'Push, pull, pull requests, issues. GitLab and Bitbucket do the same job.']
    ], pick: 'Git is the tool. GitHub is the place to share.' },
    { t: 'The four places a file passes through', lead: 'The first three are on your computer. The remote is the online copy on GitHub, GitLab or a similar service.', head: ['', 'Working directory', 'Staging area', 'Local repository', 'Remote repository'], rows: [
      ['Where it is', 'Your computer', 'Your computer', 'Your computer', 'GitHub, GitLab or similar, online'],
      ['Plain words', 'Your normal folder', 'A waiting room', 'The saved history on your machine', 'The shared online copy'],
      ['What is there', 'Files you are editing', 'Changes chosen for the next save', 'All your commits', 'The commits you have pushed, which the whole team can see'],
      ['How a file gets in', 'You create or edit it', 'git add', 'git commit', 'git push (and git pull brings other people’s work down)'],
      ['If you stop here', 'Not saved by Git', 'Not yet saved', 'Safe on your computer, but teammates cannot see it', 'Safe and shared']
    ], pick: 'Edit, add, commit, then push. Down again with pull.' }
  ],
  'git-commands': [
    { t: 'init against clone', head: ['', 'git init', 'git clone'], rows: [
      ['Starts from', 'Nothing: a folder of your own', 'A project that already exists online'],
      ['Result', 'A new empty repository', 'A full copy with all its history'],
      ['Remote linked', 'No, add it yourself', 'Yes, origin is set for you'],
      ['Use when', 'Starting a brand new project', 'The exam says download a repository from a link']
    ], pick: 'New project: init. Existing project from a link: clone.' },
    { t: 'The everyday commands side by side', head: ['Command', 'Question it answers', 'Changes anything?'], rows: [
      ['git status', 'What has changed and what is waiting?', 'No, only looks'],
      ['git add', 'Which changes go in the next save?', 'Yes, fills the waiting room'],
      ['git commit', 'Save them now', 'Yes, makes a save point'],
      ['git log', 'What saves exist?', 'No, only looks'],
      ['git diff', 'What exactly changed?', 'No, only looks'],
      ['git rm', 'Delete this file and record it', 'Yes, then commit']
    ], pick: 'Only add, commit and rm change anything. The others just show.' }
  ],
  'git-branch': [
    { t: 'Fast-forward against three-way merge', head: ['', 'Fast-forward', 'Three-way'], rows: [
      ['Happens when', 'The branch you merge into has no new commits', 'Both branches have new commits'],
      ['What Git does', 'Slides the pointer forward', 'Combines using the common ancestor'],
      ['Merge commit', 'No', 'Yes, with two parents'],
      ['History', 'A straight line', 'Branches and a join'],
      ['Conflicts', 'Impossible', 'Possible']
    ], pick: 'One side moved: fast-forward. Both moved: three-way.' },
    { t: 'Ways to create and move to a branch', head: ['Command', 'Creates?', 'Moves you?'], rows: [
      ['git branch name', 'Yes', 'No'],
      ['git checkout name', 'No', 'Yes'],
      ['git switch name', 'No', 'Yes (the newer command)'],
      ['git checkout -b name', 'Yes', 'Yes'],
      ['git switch -c name', 'Yes', 'Yes (the newer command)']
    ], pick: 'Create and move in one go: checkout -b or switch -c.' }
  ],
  'git-undo': [
    { t: 'revert, reset and checkout', head: ['', 'git revert', 'git reset --hard', 'git checkout hash'], rows: [
      ['What it does', 'Makes a new commit that cancels an old one', 'Moves the branch back and throws the rest away', 'Lets you look at an old version'],
      ['History', 'Kept, and grows', 'Rewritten, later commits lost', 'Unchanged'],
      ['Safe for shared work', 'Yes', 'No', 'Yes'],
      ['Phrase in the question', '“revert”, “undo that commit”', '“delete all commits after”, “go back to the previous commit”', '“checkout to the commit”']
    ], pick: 'Cancel safely: revert. Delete the later commits: reset --hard. Just look: checkout.' },
    { t: 'The three kinds of reset', head: ['', 'reset --soft', 'reset --mixed', 'reset --hard'], rows: [
      ['Branch moves back', 'Yes', 'Yes', 'Yes'],
      ['Staging area', 'Kept', 'Emptied', 'Emptied'],
      ['Your files', 'Kept', 'Kept', 'Reset, changes lost'],
      ['Use when', 'Redo the save differently', 'Unstage and rethink', 'Throw it all away']
    ], pick: 'Soft keeps everything, mixed keeps files, hard keeps nothing.' }
  ],
  'git-remote': [
    { t: 'push, pull, fetch and clone', head: ['', 'git push', 'git pull', 'git fetch', 'git clone'], rows: [
      ['Direction', 'You to the remote', 'Remote to you', 'Remote to you', 'Remote to a new folder'],
      ['Changes your files', 'No', 'Yes, merges', 'No', 'Creates them'],
      ['Use when', 'Share your saves', 'Get your teammates’ latest changes', 'See what changed first', 'Start from an online project'],
      ['In the exam', '“upload your work to GitHub”', '“bring the recent version to your machine”', 'Rarely asked', '“download a repository from this link”']
    ], pick: 'Up: push. Down and merge: pull. Down only: fetch. Whole new copy: clone.' }
  ],
  'api-basics': [
    { t: 'Without an API against with an API', head: ['', 'Without an API layer', 'With an API layer'], rows: [
      ['Connections', 'Every app connects to every service', 'Every app connects to one interface'],
      ['Changing a service', 'Breaks the apps', 'Safe if the contract stays'],
      ['Security', 'Rules scattered everywhere', 'Rules in one place'],
      ['Reuse', 'Each app does its own thing', 'Web, mobile and desktop share it']
    ], pick: 'An API is one controlled doorway.' }
  ],
  'api-styles': [
    { t: 'All six API styles side by side', lead: 'Read across a row to know a style, down a column to compare.', head: ['Style', 'What it is', 'Message format', 'Connection', 'Strength', 'Weakness', 'Clue'], rows: [
      ['RPC', 'Call a remote function', 'Function name and arguments', 'Request and reply', 'Simple and fast', 'Clients depend on exact names', 'getTotal(42)'],
      ['SOAP', 'Formal XML messages', 'XML Envelope with Header and Body', 'Request and reply', 'Strict contract (WSDL), security, reliability', 'Heavy and complex', 'XML, Envelope, WSDL, enterprise'],
      ['REST', 'Resources with URLs and web verbs', 'Usually JSON', 'Request and reply, stateless', 'Simple, cacheable, everywhere', 'Many calls for a rich screen', 'GET /books/42, status codes'],
      ['GraphQL', 'Ask for exactly the fields you want', 'A query and JSON', 'Request and reply', 'One request, no extra data', 'Needs query limits, caching is harder', 'client chooses fields, one query'],
      ['WebSocket', 'A connection that stays open', 'Messages both ways', 'Persistent, two-way', 'Live updates, no repeated requests', 'Reconnects and ordering need care', 'live chat, push at any time'],
      ['gRPC', 'Fast calls from a shared contract file', 'Protocol Buffers', 'HTTP/2, with streaming', 'Fast and compact, typed code', 'Browsers need a gateway', '.proto, stubs, streaming']
    ], pick: 'Match the clue to the last column.' },
    { t: 'REST against GraphQL', head: ['', 'REST', 'GraphQL'], rows: [
      ['Endpoints', 'Many, one per resource', 'One'],
      ['Who decides the shape of the data', 'The server', 'The client'],
      ['One screen needing user, orders and books', 'Three calls', 'One query'],
      ['Caching', 'Simple, built into HTTP', 'Harder'],
      ['Extra data sent', 'Often, the whole resource', 'Never, only the fields asked'],
      ['Best for', 'Simple resource work', 'Varied, data-rich clients']
    ], pick: 'Simple resources: REST. Many related fields in one go: GraphQL.' },
    { t: 'Legacy against current', head: ['', 'Legacy: RPC and SOAP', 'Current: REST, GraphQL, WebSocket, gRPC'], rows: [
      ['Style', 'Calling functions or sending formal XML', 'Resources, queries, live connections, typed contracts'],
      ['Weight', 'Heavier', 'Lighter or faster'],
      ['Where you see them', 'Enterprise and older systems', 'Modern web, mobile and microservices']
    ], pick: 'RPC and SOAP are the older ones.' }
  ],
  'sec-basics': [
    { t: 'Confidentiality, integrity and availability', head: ['', 'Confidentiality', 'Integrity', 'Availability'], rows: [
      ['Protects', 'Reading', 'Changing', 'Reaching'],
      ['Plain words', 'A locked diary', 'A sealed letter', 'A shop that is open'],
      ['Broken by', 'A stolen database, plain-text passwords, SQL injection', 'A tampered price, an edited transaction', 'DDoS, ransomware, a freeze at rush hour'],
      ['Control', 'Encryption, access control', 'Signatures, validation', 'Rate limits, backups']
    ], pick: 'Read, change, reach.' },
    { t: 'Authentication, authorization and non-repudiation', head: ['', 'Authentication', 'Authorization', 'Non-repudiation'], rows: [
      ['Question', 'Who are you?', 'What may you do?', 'Can we prove who did it?'],
      ['Plain words', 'Showing your ID', 'A boarding pass for one flight', 'A CCTV record'],
      ['Broken when', 'Someone logs in as another person', 'You see or change someone else’s data', 'There is no record of who made a transfer'],
      ['Failure code', '401', '403', 'Not applicable']
    ], pick: 'Who, what may you do, and can it be proved.' }
  ],
  'sec-creds': [
    { t: 'Four ways to store passwords', head: ['', 'Plain text', 'Fast hash', 'Salted fast hash', 'Salted slow hash'], rows: [
      ['If the database leaks', 'Every password at once', 'Billions of guesses a second', 'No lookup tables, but guessing is still fast', 'Every guess is costly'],
      ['Example', 'password123 stored as is', 'MD5, SHA-256', 'SHA-256 with a salt', 'Argon2id, bcrypt'],
      ['Verdict', 'Never', 'Not enough', 'Better, still not enough', 'The right answer']
    ], pick: 'Always salted and slow.' },
    { t: 'Ways to prove who you are', head: ['', 'SMS code', 'Push approval', 'App code (TOTP)', 'Passkey'], rows: [
      ['Strength', 'Weakest', 'Better', 'Good', 'Strongest'],
      ['Weak spot', 'SIM swapping', 'MFA fatigue: you tap yes by mistake', 'Can be relayed by a fake site', 'Needs a recovery plan if you lose the device'],
      ['Factor', 'Something you have', 'Something you have', 'Something you have', 'Something you have or are']
    ], pick: 'Any second factor beats a password alone.' },
    { t: 'Session cookie against JWT', head: ['', 'Server-side session', 'JWT'], rows: [
      ['Where the login state lives', 'On the server, found by a cookie ID', 'Inside the token the user carries'],
      ['Revoking early', 'Easy, delete the session', 'Hard until it expires'],
      ['Many servers', 'Need a shared store', 'Each verifies the signature itself'],
      ['Best for', 'One website', 'Several services and domains']
    ], pick: 'Easy to revoke: session. Easy to scale: JWT.' }
  ],
  'sec-attacks': [
    { t: 'Every attack the papers name, side by side', lead: 'Read across a row, and find the clue in the story.', head: ['Attack', 'What it does', 'Breaks', 'Clue in the story', 'Defence'], rows: [
      ['Phishing', 'Fake email or site steals logins', 'Confidentiality', 'email, click to verify, fake login page', 'Check links, MFA, training'],
      ['Social engineering', 'Talks a person into giving up a secret', 'Confidentiality', 'phone call as an IT officer, asks for a password', 'Training, verify who is calling'],
      ['Keylogger', 'Records every key pressed', 'Confidentiality', 'hidden keystroke software, one computer only', 'Anti-malware, trusted devices'],
      ['Malware / trojan', 'Harmful program, often disguised', 'All three', 'an app from an unofficial site, then slow phone', 'Official stores, updates'],
      ['Ransomware', 'Encrypts files and demands money', 'Availability', 'encrypted files, ransom note, bitcoin', 'Backups, updates'],
      ['Logic bomb', 'Hidden code that waits for a date or event', 'Integrity, availability', 'data deleted on a certain date, nobody did it', 'Code review, least privilege'],
      ['Brute force', 'Guesses passwords again and again', 'Confidentiality', 'many login attempts, foreign IPs, account taken', 'Lockouts, rate limits, MFA'],
      ['Man-in-the-middle', 'Sits between you and the site, reads and edits', 'Confidentiality, integrity', 'free public Wi-Fi, interception', 'HTTPS, avoid public Wi-Fi'],
      ['DDoS', 'Floods a service so users cannot reach it', 'Availability', 'millions of automated requests, users locked out', 'Rate limits, traffic filtering'],
      ['SQL injection', 'Input becomes a database command', 'Confidentiality, integrity', 'data a user should not see leaks, login bypass', 'Parameterised queries'],
      ['XSS', 'A script runs in other users’ browsers', 'Confidentiality, integrity', 'a planted comment or profile text posts as everyone', 'Encode output, CSP, HttpOnly'],
      ['CSRF', 'A hidden request uses your login', 'Integrity', 'a hidden form posts to the bank', 'SameSite, anti-CSRF token']
    ], pick: 'Find the clue column first, then read left to the name.' },
    { t: 'Three attacks that sound alike', head: ['', 'Phishing', 'Social engineering', 'Keylogger'], rows: [
      ['Fools', 'A person, with a fake page', 'A person, in conversation', 'Nobody: it spies silently'],
      ['Medium', 'Email or website', 'Phone call or in person', 'Software or hardware on the machine'],
      ['Gets', 'Logins typed into the fake page', 'Secrets spoken aloud', 'Everything typed'],
      ['Clue', 'a link to a fake login page', 'someone pretending to be IT', 'only one computer is affected']
    ], pick: 'Fake page: phishing. Convincing talk: social engineering. Silent spy: keylogger.' },
    { t: 'The malware family', head: ['', 'Malware', 'Trojan', 'Ransomware', 'Logic bomb'], rows: [
      ['What it is', 'Any harmful program', 'Harmful program disguised as useful', 'Locks your files for money', 'Sleeps until a condition, then destroys'],
      ['How it arrives', 'Many ways', 'You install it yourself', 'Often a trick or a flaw', 'Hidden inside real software'],
      ['Goal', 'Any damage', 'Open the door for more', 'Payment', 'Damage at a chosen moment']
    ], pick: 'Malware is the family. The others are members.' },
    { t: 'SQL injection, XSS and CSRF', head: ['', 'SQL injection', 'XSS', 'CSRF'], rows: [
      ['Targets', 'The database', 'Other users’ browsers', 'A logged-in user’s actions'],
      ['How', 'Input is joined into a query', 'A script is planted in a page', 'A hidden request carries your cookie'],
      ['Needs the victim to', 'Nothing', 'Open the page', 'Be logged in and visit the evil page'],
      ['Fix', 'Parameterised queries', 'Encode output, CSP', 'SameSite cookies, anti-CSRF token']
    ], pick: 'Database: SQLi. Script in a page: XSS. Forged request: CSRF.' }
  ],
  'sec-tokens': [
    { t: 'OAuth 2.0, JWT and OpenID Connect', head: ['', 'OAuth 2.0', 'JWT', 'OpenID Connect'], rows: [
      ['What it is', 'A way to give an app limited access', 'A signed token format', 'A sign-in layer on top of OAuth'],
      ['Answers', 'What may the app do?', 'Carries facts, signed', 'Who is the user?'],
      ['Gives', 'Access and refresh tokens', 'Header, payload, signature', 'An ID token'],
      ['Plain words', 'A valet key', 'A stamped pass with facts on it', '“Sign in with Google”']
    ], pick: 'OAuth: permission. JWT: the pass. OIDC: identity.' },
    { t: 'Authorization code, access token and refresh token', head: ['', 'Authorization code', 'Access token', 'Refresh token'], rows: [
      ['Lives', 'Seconds, used once', 'Minutes', 'Days to months'],
      ['Goes to', 'Authorization server', 'The API', 'Authorization server only'],
      ['Used for', 'Proof you approved', 'Getting your data', 'Getting a new access token']
    ], pick: 'Short for the code, short for access, long for refresh.' },
    { t: 'HS256 against RS256', head: ['', 'HS256', 'RS256'], rows: [
      ['Keys', 'One shared secret signs and verifies', 'A private key signs, a public key verifies'],
      ['Who can verify', 'Only those holding the secret', 'Anyone with the public key'],
      ['Best for', 'One service', 'Many services']
    ], pick: 'One secret: HS256. Public and private: RS256.' }
  ],
  'refactor-catalog': [
    { t: 'The five techniques side by side', head: ['', 'Extract Method', 'Inline Method', 'Introduce Explaining Variable', 'Replace Method with Method Object', 'Extract Class'], rows: [
      ['You see', 'A long method, or a block with a comment', 'A tiny method that adds nothing', 'A hard-to-read expression or condition', 'A huge method with tangled local variables', 'A class doing two jobs'],
      ['You do', 'Move the block into a named method', 'Paste the body into the caller', 'Put it in a well-named variable', 'Turn the method into a class, locals become fields', 'Move related fields and methods to a new class'],
      ['Result', 'Shorter, clearer method', 'Less jumping around', 'Self-explaining code', 'A class you can split with Extract Method', 'Two focused classes'],
      ['Size of the change', 'Small', 'Small', 'Tiny', 'Medium', 'Large']
    ], pick: 'Block: Extract Method. Pointless method: Inline. Confusing expression: Explaining Variable. Tangled method: Method Object. Two-job class: Extract Class.' },
    { t: 'Extract Method, Extract Class and Method Object', head: ['', 'Extract Method', 'Extract Class', 'Method Object'], rows: [
      ['Moves code into', 'A new method', 'A new class', 'A new class made from one method'],
      ['Moves', 'A block of lines', 'Fields and methods', 'One whole method and its variables'],
      ['Use when', 'A method does several things', 'A class does several things', 'Extract Method is blocked by many locals'],
      ['Example', 'show() becomes calculateAverage() and printVerdict()', 'Student becomes Student and Address', 'netSalary() becomes a SalaryCalculator class']
    ], pick: 'Method too big: Extract Method. Class too big: Extract Class. Locals in the way: Method Object.' }
  ]
};
if (typeof module !== 'undefined') module.exports = { CMP: CMP };
