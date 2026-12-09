/* "Understand it" slides: each idea explained the way a good teacher would say it, simply, with the exam wording built in.
   card: n = name, a = also called, x = the explanation (HTML allowed: b, code, br). No straight single quotes inside the strings. */
var EZ = {
  waterfall: [
    { t: 'What a methodology is', cards: [
      { n: 'Methodology', a: 'software development model, process model', x: 'You would not start building a house without deciding what comes first. Software is the same. A <b>methodology</b> is a formalised process, or set of practices, for creating software: a set of rules and conventions that the organisation agrees to follow, a systematic, engineering approach to organising a software project. It is also called a <b>software development model</b> or <b>process model</b>.<br>The <b>SDLC</b>, the software development life cycle, is the list of stages a project goes through, and each model arranges those stages differently. Every model in this section is a different answer to that question, and the exam gives you a short story about a project and asks which model fits and why.' }
    ] },
    { t: 'Waterfall', cards: [
      { n: 'Waterfall', x: 'In <b>Waterfall</b> you work in one straight line through seven phases: system requirements, software requirements, analysis, program design, coding, testing and operations. Each phase is finished, with its documents and a formal approval, before the next one starts, like water falling down a set of steps. In theory you never go back up.<br>It works when the requirements are clear and will not change, and the client wants strict approval at every stage and lots of documentation. A government tax-records system is the classic example.' },
      { n: 'The seven phases in plain words', x: '<b>1 System requirements:</b> what the whole system must do, hardware and software together.<br><b>2 Software requirements:</b> what the software part must do, written down as the SRS.<br><b>3 Analysis:</b> study those requirements closely and work out the problem to solve.<br><b>4 Program design:</b> plan how the program will be built.<br><b>5 Coding:</b> write the program.<br><b>6 Testing:</b> check that it works and meets the requirements.<br><b>7 Operations:</b> the finished software is used and looked after.' },
      { n: 'Where Waterfall hurts', x: 'The customer sees nothing until the very end. If a mistake was made early, you find out in testing, and in practice that forces the team back up through the earlier phases, which is slow and expensive. So when a story mentions high risk or requirements that keep changing, Waterfall is the wrong answer.' }
    ] }
  ],
  iterative: [
    { t: 'Iterative: repeat and improve', cards: [
      { n: 'Iterative', x: '<b>Iterative</b> means you repeat a cycle of plan, build, test and review, and each pass makes what you already have better. Think of writing an essay: you write a rough draft of the whole thing, then revise it again and again. The first version is rough, and every round improves it.<br>Each repeat is called an <b>iteration</b>. In Spiral it is a loop, in Scrum it is a sprint. The point is that you learn from every round instead of trying to get everything right in one go, as Waterfall does.' }
    ] },
    { t: 'Incremental: build piece by piece', cards: [
      { n: 'Incremental', x: '<b>Incremental</b> means you build the product in pieces, called <b>increments</b>, and each piece is finished and working before you start the next. Think of building a house room by room: after the first increment there is already a room someone can use. Each increment adds new working features, so the customer gets something usable early.<br>In Scrum the <b>Increment</b> is the working result of each sprint.' }
    ] },
    { t: 'The difference', lead: 'Same cycle, two different questions.', cards: [
      { n: 'Iterative asks: how good is it?', x: 'You repeat and <b>refine</b>. The same product gets better each round: a rough version, then a better one, then a good one. What grows is the <b>quality</b>.' },
      { n: 'Incremental asks: how much of it exists?', x: 'You <b>add</b> finished pieces. The product gets bigger each round: one piece, then two, then three. What grows is the <b>size</b>.' },
      { n: 'Agile, Scrum and Spiral do both', x: 'In every short cycle they add a new working piece <b>and</b> use feedback to improve what already exists. That is why your slides call Spiral &ldquo;iterative and incremental&rdquo; and Agile &ldquo;incremental&rdquo; and &ldquo;adaptive&rdquo;. Waterfall does neither: it goes through the phases once and delivers once.' }
    ] }
  ],
  agile: [
    { t: 'Agile', cards: [
      { n: 'Agile', x: '<b>Agile</b> means building a little, showing it to the customer, listening to them, adjusting, and repeating. Instead of one big delivery at the end you deliver small working pieces again and again (the technical words are <b>iterative and incremental</b>). Think of building one room of a house, letting the owner live in it, then planning the next room.<br>Choose it when the customer is not sure what they want, the requirements keep changing, or the client wants quick regular updates.' }
    ] },
    { t: 'The four Agile values', lead: 'The left side matters more, but the right side is not thrown away.', cards: [
      { n: 'People over process', x: 'Talking to each other is worth more than following rules and tools. The exam wording is <b>individuals and interactions over processes and tools</b>.' },
      { n: 'Working software over paperwork', x: 'A program that runs is worth more than a thick folder of documents. In the manifesto it is <b>working software over comprehensive documentation</b>.' },
      { n: 'Customer over contract', x: 'Work with the client during the project, instead of only arguing about the contract. This is <b>customer collaboration over contract negotiation</b>.' },
      { n: 'Change over plan', x: 'It is fine to change the plan when things change. This is <b>responding to change over following a plan</b>.' }
    ] },
    { t: 'Agile methods you must know', lead: 'Agile is a way of thinking. These three are ready-made ways of doing it.', cards: [
      { n: 'Extreme Programming (XP)', x: 'A list of twelve good habits for programmers, such as writing tests first and working in pairs.' },
      { n: 'Scrum', x: 'Work in short rounds called sprints, with set roles and meetings.' },
      { n: 'Kanban', x: 'A board of task cards with a limit on how many can be in progress at once.' }
    ] }
  ],
  xp: [
    { t: 'What XP is', cards: [
      { n: 'Extreme Programming', x: '<b>Extreme Programming</b>, or <b>XP</b>, is an Agile method made of twelve good habits that a small team follows together. It is called extreme because it turns good habits up to the maximum: if testing is good, test all the time; if code review is good, review constantly with a partner; if joining everyone&rsquo;s work is good, do it several times a day.<br>It suits a small team (about 2 to 12 programmers) working in one place, with requirements that change and a customer who can join them. The exam either gives you a story and asks which practices you can see in it, or asks for one advantage and one disadvantage of a practice.' }
    ] },
    { t: 'Habits about the customer and the plan', lead: 'We take the twelve practices in four groups.', cards: [
      { n: 'Planning Game', x: 'Before each round the customer writes what they want on cards and ranks them by importance, and the developers say how long each will take. In a story, look for <b>user stories, priorities and estimates</b>.' },
      { n: 'Small Releases', x: 'Give the customer a working version every few weeks instead of one big delivery at the end, so they can react early. Story clue: <b>a release every few weeks</b>.' },
      { n: 'On-Site Customer', x: 'A real person from the client sits with the team and answers questions straight away, so developers never have to guess. Story clue: <b>a client representative works with the team every day</b>.' }
    ] },
    { t: 'Habits about design and clean code', cards: [
      { n: 'Simple Design', x: 'Build only what is needed now, in the simplest way that works, and improve it later. The slogan is &ldquo;do the simplest thing that could possibly work&rdquo;. There is no big design up front.' },
      { n: 'Metaphor', x: 'Describe the whole system with one easy picture that everyone shares, so everybody understands how the parts fit. Story clue: <b>&ldquo;describe it as a parking lot with gates and cars&rdquo;</b>.' },
      { n: 'Refactoring', x: 'Tidy the code as you go, without changing what it does. Story clue: someone <b>improves names and splits big functions while the behaviour stays the same</b>.' },
      { n: 'Coding Standards', x: 'Everyone writes code in the same style, with the same naming and layout rules, so anyone can read anyone&rsquo;s code.' }
    ] },
    { t: 'Habits about writing the code', cards: [
      { n: 'Pair Programming', x: 'Two programmers share one computer. One (the <b>driver</b>) types while the other (the <b>navigator</b>) watches, thinks and reviews, and they swap often. Mistakes are caught as they happen and knowledge is shared. Story clue: <b>two developers at the same computer</b>.' },
      { n: 'Test-Driven Development (TDD)', x: 'Write the test first, so it fails, and only then write just enough code to make it pass. Story clue: <b>a small check that fails first, then minimal passing code</b>.' },
      { n: 'Collective Ownership', x: 'Nobody owns a file. Anyone on the team may fix or change any part of the code, because the code belongs to the whole team. Story clue: <b>any developer can modify any part; no module is assigned to one person</b>.' }
    ] },
    { t: 'Habits about the team', cards: [
      { n: 'Continuous Integration', x: 'Join everyone&rsquo;s work together once or several times a day, let the computer run all the tests automatically, and fix any break straight away. Story clue: <b>merges into the main branch several times a day with automated tests</b>.' },
      { n: '40-Hour Week', x: 'No long overtime, because tired people make mistakes. The technical name is a <b>sustainable pace</b>. Its downside, which the exam likes to ask about, is that it can delay an urgent deadline.' }
    ] }
  ],
  scrum: [
    { t: 'What Scrum is', cards: [
      { n: 'Scrum', x: '<b>Scrum</b> is a way to run a project in short rounds, usually a month long, called <b>sprints</b>. Every sprint ends with something that works. It is a <b>framework</b>: it tells you the roles, meetings and lists to use, but not how to write the code.<br>There are three roles, five events and three artifacts, and the next slides take them one group at a time. Use it when requirements change and the client gives feedback after each round.' }
    ] },
    { t: 'The three roles', cards: [
      { n: 'Product Owner', x: 'The person who decides <b>what</b> to build and in what order. They speak for the customer, own the Product Backlog and are responsible for the value of the product.' },
      { n: 'Scrum Master', x: 'A coach, not a boss. They make sure the team understands and follows Scrum, remove whatever is blocking the team, and make sure the meetings happen.' },
      { n: 'Developers', x: 'The people who actually build it: design, code and test. They plan the sprint work among themselves and deliver the working result.' }
    ] },
    { t: 'The sprint and its first two meetings', lead: 'The five events, part 1.', cards: [
      { n: 'Sprint', x: 'One round of work with a fixed length, usually one month. The length does not change once it starts, and the round ends with a usable <b>increment</b>.' },
      { n: 'Sprint Planning', x: 'The first meeting of the sprint, where the team decides what to do and how. They agree a <b>Sprint Goal</b> and pick items from the Product Backlog. It takes up to 8 hours for a one-month sprint.' },
      { n: 'Daily Scrum', x: 'A 15-minute stand-up every day: what I did, what I will do, and what is blocking me. It keeps the team in step and brings blockers into the open early.' }
    ] },
    { t: 'The last two meetings', lead: 'Remember it this way: the Review improves the product, the Retrospective improves the way of working.', cards: [
      { n: 'Sprint Review', x: 'At the end of the sprint the team shows what it built to the stakeholders and collects feedback, which updates the Product Backlog. It looks at the <b>product</b>. It takes up to 4 hours.' },
      { n: 'Sprint Retrospective', x: 'The last event. The team talks about how it worked together, what went well and what to do better next sprint. It looks at the <b>process and the teamwork</b>, not the product. It takes up to 3 hours.' }
    ] },
    { t: 'The three lists', lead: 'These are the artifacts, the things Scrum produces and keeps.', cards: [
      { n: 'Product Backlog', x: 'The ordered wish list of <b>everything</b> wanted in the product: features, fixes and tasks. The Product Owner owns and orders it, and it lasts as long as the product. Its commitment is the <b>Product Goal</b>.' },
      { n: 'Sprint Backlog', x: 'The part of the wish list the team picked for <b>this sprint</b>, plus their plan for doing it. The developers own it. Its commitment is the <b>Sprint Goal</b>.' },
      { n: 'Increment', x: 'The working result at the end of the sprint, something you could actually release. It must meet the <b>Definition of Done</b>, which is a checklist that says when work counts as complete.' }
    ] }
  ],
  kanban: [
    { t: 'What Kanban is', cards: [
      { n: 'Kanban', x: '<b>Kanban</b> is a board with columns such as To Do, In Progress and Done, and a card for every task. You move cards across as the work moves along, and everyone can see the state of the project at a glance. It is a <b>pull system</b>: you pull a new task in only when you have room for it.<br>It suits a continuous stream of tasks, like support requests, where priorities change daily and there are no fixed rounds.' },
      { n: 'WIP limit', a: 'work-in-progress limit', x: 'The rule that makes Kanban work: a cap on how many cards may be in progress at once, for example 3. If the column is full, nobody starts a new task until something moves on. It stops the team being overloaded and shows where work gets stuck.' }
    ] },
    { t: 'Measuring a board', lead: 'Kanban uses three simple numbers.', cards: [
      { n: 'Cycle time', x: 'How long one task takes from the moment you start it to the moment it is done.' },
      { n: 'Throughput', x: 'How many tasks you finish in a week, or in any period.' },
      { n: 'WIP count', x: 'How many tasks are in progress right now, checked against the limit.' }
    ] },
    { t: 'Scrum, Kanban and Scrumban', cards: [
      { n: 'Scrum', x: 'Fixed rounds with set roles and meetings. Pick it when you want structure and regular delivery.' },
      { n: 'Kanban', x: 'A continuous flow with no rounds, just a board and a limit. Pick it when work arrives all the time and priorities change daily.' },
      { n: 'Scrumban', x: 'A mix of both: Scrum&rsquo;s structure with Kanban&rsquo;s board and limits. Pick it when the story says you need <b>both structure and flexibility</b>.' }
    ] }
  ],
  spiral: [
    { t: 'What the Spiral model is', cards: [
      { n: 'Spiral model', x: 'The <b>Spiral model</b>, by Barry Boehm, builds a project in loops. Every loop has four steps: plan, check the risks, build, review. The product grows a little with each loop, and the big focus is spotting and fixing the dangers before you build.<br>It is the answer when a story says the project is large, risky, sensitive or life-critical, there is plenty of money and time, and the needs may change. Think of a national voting system, a medical system, or software that controls a machine.' }
    ] },
    { t: 'The four steps of every loop', cards: [
      { n: '1. Planning', x: 'Work out what this loop should achieve: clarify the aims, gather requirements and propose alternative solutions.' },
      { n: '2. Risk analysis', x: 'The most important step. Look at what could go wrong and deal with it, usually by building a small test version called a <b>prototype</b>, before you commit to building.' },
      { n: '3. Development', x: 'Now build and test the next version of the software.' },
      { n: '4. Review', x: 'The customer tries that version and gives feedback, and planning for the next loop begins.' }
    ] },
    { t: 'Why it is called a meta-model', lead: 'A meta-model is a model made from other models. This is a favourite short question.', cards: [
      { n: 'It borrows from Waterfall', x: 'The steps inside each loop follow the stepwise Waterfall order.' },
      { n: 'It borrows from Prototyping', x: 'It builds a prototype at the start of each phase as its way of handling risk.' },
      { n: 'It borrows from Evolutionary development', x: 'Each loop is a level through which the complete system evolves.' },
      { n: 'The price you pay', x: 'It is expensive, complex, hard to schedule, and depends on people who are good at judging risk, so it is wrong for small, low-risk projects.' }
    ] }
  ],
  choose: [
    { t: 'Choosing a model in one minute', lead: 'Read the story, ask these four questions in order, and stop at the first yes.', cards: [
      { n: 'Is it risky, big or sensitive, with plenty of money and time?', x: 'Choose <b>Spiral</b>, because every loop checks the risks and builds prototypes. Clues: high risk, life-critical, pilot projects, prototypes, ample funds.' },
      { n: 'Is everything fixed, with strict approvals and lots of documents?', x: 'Choose <b>Waterfall</b>, because each stage is signed off before the next. Clues: strict approval at each stage, extensive documentation, changes are costly.' },
      { n: 'Will the needs change, or does the client want quick regular updates?', x: 'Choose <b>Agile</b>: Scrum if it talks about rounds, roles and backlogs, XP if it talks about testing, pairing and integration. Clues: feedback after each release, a working version each cycle, only a rough idea at the start.' },
      { n: 'Is it a stream of tasks with no rounds?', x: 'Choose <b>Kanban</b>. Clue: continuous requests and priorities that change daily.' }
    ] }
  ],
  requirements: [
    { t: 'What a requirement is', cards: [
      { n: 'Requirement', x: 'A <b>requirement</b> is something the customer needs the software to do, or a quality it must have. <b>Requirements engineering</b> is the job of finding those needs, sorting them out, writing them down and checking them.' },
      { n: 'Why it comes first', x: 'It is the first step of every process model: in Waterfall it is the first two phases (system requirements and software requirements), and in Agile the backlog keeps collecting them. Most failed projects built the wrong thing, rather than building the right thing badly. A misunderstanding found in the requirements costs one conversation; the same misunderstanding found after delivery costs a rebuild.' }
    ] },
    { t: 'The four steps in order', cards: [
      { n: 'Elicitation', x: 'Ask people what they need. This means gathering requirements from the <b>stakeholders</b>, the people who care about the system.' },
      { n: 'Analysis', x: 'Sort what you heard: remove clashes, decide what matters most and check it can be done.' },
      { n: 'Specification', x: 'Write it all down in a way that is <b>clear, consistent and unambiguous</b>. Models used here include ER diagrams, data flow diagrams, function decomposition diagrams and data dictionaries.' },
      { n: 'Validation', x: 'Check that what you wrote is correct and is what the customer really wants.' }
    ] },
    { t: 'Ways to find out what people need', lead: 'These are elicitation techniques. The exam asks you to name two and explain them.', cards: [
      { n: 'Interviews', x: 'Talk to people one at a time. Good for detail, slow if there are many people.' },
      { n: 'Questionnaires', x: 'Send the same questions to lots of people. Good for reaching many, but you cannot ask follow-ups.' },
      { n: 'Observation', x: 'Watch people do their real work. It finds needs they forget to mention.' },
      { n: 'Workshops', x: 'Put a group in one room to brainstorm and agree. It settles conflicts early.' },
      { n: 'Prototyping', x: 'Show a rough version so people react to something real, and the missing requirements appear.' }
    ] },
    { t: 'Two kinds of requirement', lead: 'Think of a restaurant.', cards: [
      { n: 'Functional requirement', x: 'What the system <b>does</b>, like the dishes on the menu. You can check it with a yes or no.<br>Example: &ldquo;a customer can reset a forgotten password by email&rdquo;.' },
      { n: 'Non-functional requirement', x: 'How <b>well</b> it does it, like how fast, clean and friendly the service is. It covers performance, security, usability, reliability and availability.<br>Example: &ldquo;every page loads in under two seconds&rdquo;.' }
    ] },
    { t: 'The three requirement documents', lead: 'The same project written at three levels of detail.', cards: [
      { n: 'BRS', a: 'Business Requirement Specification', x: 'Why the business wants the project: its goals and needs in business language, from the client&rsquo;s point of view.' },
      { n: 'FRS', a: 'Functional Requirement Specification', x: 'What the system must do, in detail: its inputs, outputs and processing. It comes from the BRS and is written for developers.' },
      { n: 'SRS', a: 'Software Requirement Specification', x: 'The full agreed document, with the functional and the non-functional requirements together. It is the basis of agreement between the client and the developers.' }
    ] },
    { t: 'Verification and validation', lead: 'Two checks that sound alike and are asked in four papers.', cards: [
      { n: 'Verification', x: 'Are we building the product <b>right</b>? You check the requirements against the specification itself, with reviews and inspections, looking for contradictions and missing items.<br>Example: requirement 3 says the app works offline, requirement 7 needs the internet, and a review spots the clash.' },
      { n: 'Validation', x: 'Are we building the <b>right</b> product? You check the requirements against the customer, with prototypes and acceptance tests.<br>Example: the client sees a prototype and says they need weekly reports, not daily ones.' }
    ] }
  ],
  'git-concepts': [
    { t: 'Version control, Git and GitHub', cards: [
      { n: 'Version control', x: 'Think of save points in a video game. You can save at any moment and go back to any earlier save, and the system also records who changed what. That is <b>version control</b>.' },
      { n: 'Git', x: '<b>Git</b> is a free program on your computer that keeps those save points for your project. It is a <b>distributed version control system</b>, which means every copy holds the whole history.' },
      { n: 'GitHub', x: '<b>GitHub</b> is a website that keeps a copy of your Git project online so a team can share it, with extras like pull requests and issues. <b>GitLab</b> and <b>Bitbucket</b> do the same job, so the exam answer applies to all of them. The one-line difference: Git is the tool, GitHub is the place you put the project to share it.' }
    ] },
    { t: 'Four words you will keep seeing', cards: [
      { n: 'Repository', a: 'repo', x: 'Your project folder together with the whole history of its saves.' },
      { n: 'Commit', x: 'One save point, with a short message saying what you did.' },
      { n: 'Branch', x: 'A separate line of work, so you can try something without touching the main version.' },
      { n: 'Merge', x: 'Bringing two lines of work back together.' }
    ] },
    { t: 'The places a file passes through', lead: 'Three places are on your computer. The fourth is online.', cards: [
      { n: 'Working directory', x: 'Your normal folder, where you create and edit files.' },
      { n: 'Staging area', x: 'A waiting room where you choose which changes go into the next save. You fill it with <code>git add</code>.' },
      { n: 'Local repository', x: 'The saved history on your own computer. You fill it with <code>git commit</code>. Until you push, only you can see it.' },
      { n: 'Remote repository', x: 'The shared copy of the project online, on <b>GitHub</b>, <b>GitLab</b> or a similar service. You send your commits to it with <code>git push</code> and bring your teammates&rsquo; work down with <code>git pull</code>, so the whole team works on the same project. The exam phrase is &ldquo;upload everything to GitHub&rdquo;.' }
    ] },
    { t: 'Why have a waiting room?', cards: [
      { n: 'Staging', x: 'You might have changed five files but want one save for just two of them. Staging lets you pick exactly what goes into each commit, so every commit is one clear change and you can review it before saving. That is the answer to &ldquo;why is staging required?&rdquo;.' }
    ] }
  ],
  'git-commands': [
    { t: 'Starting a project', lead: 'Every Git project begins with one of two commands, plus telling Git who you are.', cards: [
      { n: 'git init', x: 'Starts keeping save points for the folder you are in. It creates a new, empty repository.<br><code>git init</code>' },
      { n: 'git clone', x: 'Downloads a copy of a project that is already online, with all its history. The exam says &ldquo;download a repository from this link&rdquo;.<br><code>git clone https://github.com/ShoeMart/ShopEase.git</code>' },
      { n: 'git config', x: 'Tells Git your name and email so your saves say who made them. <code>--global</code> means for every project on this computer.<br><code>git config --global user.name "ShopOps"</code><br><code>git config --global user.email "ops@shoemart.com"</code>' }
    ] },
    { t: 'Saving your work', lead: 'The loop you repeat all day: change, add, commit.', cards: [
      { n: 'git add', x: 'Puts a file in the waiting room, which is called <b>staging</b> it.<br><code>git add Alpha.txt</code>' },
      { n: 'git commit', x: 'Saves everything in the waiting room as one save point. <code>-m</code> gives the message.<br><code>git commit -m "Add login page"</code>' },
      { n: 'git status', x: 'Shows what has changed and what is waiting to be saved. It only looks; it changes nothing.<br><code>git status</code>' }
    ] },
    { t: 'Looking back and removing files', cards: [
      { n: 'git log', x: 'Shows the list of saves, newest first. Add a file name to see only the commits that touched that file.<br><code>git log</code><br><code>git log text.txt</code>' },
      { n: 'git diff', x: 'Shows exactly what changed between two versions, line by line.<br><code>git diff a11111 a22222</code>' },
      { n: 'git rm', x: 'Deletes a file and tells Git you deleted it. You then commit that deletion.<br><code>git rm coupons.md</code><br><code>git commit -m "Remove coupons draft"</code>' }
    ] }
  ],
  'git-branch': [
    { t: 'Branches', cards: [
      { n: 'Branch', x: 'A <b>branch</b> is a separate line of work where you can experiment safely. If it goes well you bring it back; if not you throw it away. The default branch is called <b>main</b> or <b>master</b>.' },
      { n: 'git branch name', x: 'Makes a new branch but leaves you where you are. <code>git branch -d name</code> deletes it.<br><code>git branch Eagle</code>' },
      { n: 'git checkout name', a: 'git switch name', x: 'Moves you to that branch, so your next saves go there.<br><code>git checkout Eagle</code>' },
      { n: 'git checkout -b name', a: 'git switch -c name', x: 'Makes the branch and moves to it in one go, which is what &ldquo;create and switch in a single command&rdquo; means.<br><code>git checkout -b login</code>' }
    ] },
    { t: 'Merging', cards: [
      { n: 'git merge name', x: 'First stand on the branch that should <b>receive</b> the work, then merge the other one into it.<br><code>git checkout master</code><br><code>git merge Eagle</code>' },
      { n: 'Fast-forward merge', x: 'If nothing new happened on the branch you are merging into, Git simply slides its pointer forward. The history stays a straight line and no extra save is made.' },
      { n: 'Three-way merge', x: 'If both branches have new work, Git combines them using their common ancestor and makes a new <b>merge commit</b> with two parents.' },
      { n: 'Merge conflict', x: 'If both sides changed the same line, Git cannot decide. It marks the clash in the file, you choose the right version by hand, then add and commit.' }
    ] }
  ],
  'git-undo': [
    { t: 'Going back', lead: '&ldquo;Go back to the previous commit&rdquo; can mean different things. Learn these three.', cards: [
      { n: 'git revert', x: 'Makes a <b>new</b> commit that cancels an old one, so the history is kept. It is safe for shared work.<br><code>git revert abc123</code>' },
      { n: 'git reset --hard', x: 'Jumps the branch back to an old save and <b>throws away</b> everything after it, including your changes. This is the answer to &ldquo;delete all the commits after it&rdquo;.<br><code>git reset --hard f00d1123</code>' },
      { n: 'git checkout hash', x: 'Lets you look at an old version without changing anything, which puts you in a state called a detached HEAD.<br><code>git checkout d7b7953</code>' }
    ] },
    { t: 'The three kinds of reset', lead: 'All three move the branch back. They differ in what happens to your work.', cards: [
      { n: 'reset --soft', x: 'Goes back but keeps all your changes staged and ready to save again.' },
      { n: 'reset --mixed', x: 'The default. Goes back and keeps your files, but empties the waiting room.' },
      { n: 'reset --hard', x: 'Goes back and resets the files too, so your changes are lost.' }
    ] }
  ],
  'git-remote': [
    { t: 'The online copy', cards: [
      { n: 'Remote and origin', x: 'A <b>remote</b> is another copy of the project, usually on GitHub. Git gives the main one the nickname <b>origin</b>.' },
      { n: 'git remote add origin url', x: 'Links your local project to an online address. The exam phrase is &ldquo;link it to this URL&rdquo;.<br><code>git remote add origin https://www.github.com/dev/PROJECT-X.git</code>' }
    ] },
    { t: 'Sharing work', lead: 'Four ways to move saves between your computer and the online copy.', cards: [
      { n: 'git push', x: 'Uploads your saves to the online copy. The first time, <code>-u origin master</code> also links your branch to it.<br><code>git push -u origin master</code>' },
      { n: 'git pull', x: 'Downloads other people&rsquo;s saves and joins them into your work. It is fetch followed by merge. Use it for &ldquo;get the latest changes of the project&rdquo;.<br><code>git pull origin master</code>' },
      { n: 'git fetch', x: 'Downloads other people&rsquo;s saves but does <b>not</b> join them yet, so you can look first.' },
      { n: 'git clone', x: 'Downloads the whole online project to start from, and sets origin for you.' }
    ] }
  ],
  'api-basics': [
    { t: 'What an API is', cards: [
      { n: 'API', a: 'Application Programming Interface', x: 'Think of a restaurant. You order from a fixed menu, the waiter takes your order to the kitchen and brings back your food, and you never see the kitchen. An <b>API</b> is that menu and waiter for software: a <b>contract</b> that says what you can ask a program to do, how to ask, and what the answer will look like, while the inside stays hidden.<br>Web and mobile apps use APIs to talk to servers, and one service uses them to talk to another.' }
    ] },
    { t: 'A request and its response', lead: 'Every API call has two halves.', cards: [
      { n: 'Request', x: 'Your order. It names what you want and where to ask: a <b>method</b> and an <b>endpoint</b>, sometimes with headers, parameters, a body and credentials.' },
      { n: 'Endpoint', x: 'The address you send the order to, such as <code>/books/42</code>.' },
      { n: 'Response', x: 'What comes back: your data, or an error, together with a status code.' },
      { n: 'Status code', x: 'A number that says how it went: 200 means OK, 404 not found, 401 not logged in, 403 not allowed.' }
    ] },
    { t: 'Why use an API', cards: [
      { n: 'Abstraction', x: 'You use it without knowing how it works inside.' },
      { n: 'Reuse', x: 'One API can serve the website, the phone app and a desktop app.' },
      { n: 'Security', x: 'The API decides who may ask for what, in one controlled place.' },
      { n: 'Easy to change', x: 'The kitchen can change as long as the menu stays the same, so services can change behind a stable contract.' }
    ] }
  ],
  'api-styles': [
    { t: 'The two older styles', lead: 'You will meet these, but they are the legacy way.', cards: [
      { n: 'RPC', a: 'Remote Procedure Call', x: 'You call a function on another computer as if it were on yours, for example <code>getTotal(42)</code>. It is simple and fast, but the client depends on exact function names, so a change can break it.' },
      { n: 'SOAP', a: 'Simple Object Access Protocol', x: 'You send formal, strictly formatted letters made of <b>XML</b>: an Envelope with an optional Header and a Body, described by a contract called <b>WSDL</b>. It is heavy and complicated, but strong on security and reliability, so big enterprises still use it.' }
    ] },
    { t: 'REST, the most common style', cards: [
      { n: 'REST', x: 'Every thing has its own address, a URL, and you use ordinary web actions on it. It is stateless, which means every request carries everything the server needs, and it usually answers in JSON. Use it for web and mobile services.<br>Example: <code>GET /books/42</code> returns book 42.' },
      { n: 'The four actions', x: '<b>GET</b> reads, <b>POST</b> creates, <b>PATCH</b> updates and <b>DELETE</b> removes.' }
    ] },
    { t: 'GraphQL and WebSocket', cards: [
      { n: 'GraphQL', x: 'You ask for exactly the pieces of information you want, in one request. The server has a typed schema, and <b>resolvers</b> fetch the data; <b>queries</b> read and <b>mutations</b> change.<br>A screen that needs a user, their orders and each book title takes three REST calls but one GraphQL query.' },
      { n: 'WebSocket', x: 'A phone call that stays open: after one handshake either side can send a message at any time, with no new request each time. It is secured as <b>WSS</b>. Use it for live chat, live dashboards and games.' }
    ] },
    { t: 'gRPC, and which one to pick', cards: [
      { n: 'gRPC', a: 'Google Remote Procedure Call', x: 'Two programs agree a shared contract file (a <b>.proto</b>), code is generated for both sides, and then they call each other quickly using compact <b>Protocol Buffers</b> over HTTP/2, with streaming. Use it for fast server-to-server calls; browsers need a gateway.' },
      { n: 'Which one?', x: 'Resource addresses and web verbs: REST. Choose your own fields: GraphQL. Live two-way chat: WebSocket. Fast server-to-server: gRPC. XML letters: SOAP. Calling a remote function: RPC.' }
    ] }
  ],
  'sec-basics': [
    { t: 'Why security matters', cards: [
      { n: 'Ordinary mistakes', x: 'Most big breaches did not need a clever hacker. Equifax (2017) left a known flaw unpatched, Capital One (2019) had a misconfigured firewall, Log4Shell (2021) was a flaw in a popular library, and Uber (2022) had admin credentials written in a script. Attackers simply walked through open doors.' }
    ] },
    { t: 'The CIA triad', lead: 'Three things security protects. A trick to remember them: read it, change it, reach it.', cards: [
      { n: 'Confidentiality', x: 'Only the right people can <b>read</b> the data, like a locked diary. It is broken by a stolen database, plain-text passwords or SQL injection.' },
      { n: 'Integrity', x: 'Nobody can secretly <b>change</b> the data, like a sealed letter. It is broken by a tampered price or an edited transaction.' },
      { n: 'Availability', x: 'The system works when people need to <b>reach</b> it, like a shop that is open. It is broken by a DDoS attack, ransomware, or a freeze at rush hour.' }
    ] },
    { t: 'Who you are and what you may do', cards: [
      { n: 'Authentication', x: 'Proving who you are, like showing your ID, with a password, a code, a key or a fingerprint. It is broken when someone logs in as another person.' },
      { n: 'Authorization', x: 'What you are allowed to do once you are in, like a boarding pass that is valid for one flight. It is broken when you can see or change someone else&rsquo;s data.' },
      { n: 'Non-repudiation', a: 'accountability', x: 'Being able to prove who did what, so nobody can deny it, like a CCTV record. It is broken when there is no log of who made a transfer. It is not in the slides, but the Summer 2026 paper asks it.' }
    ] },
    { t: 'Five good habits', lead: 'The slide says every weakness breaks at least one of these.', cards: [
      { n: 'Least privilege', x: 'Give each person and each program only the access they need, and nothing more. Then a mistake, or a stolen account, can do less damage.' },
      { n: 'Defence in depth', x: 'Use many layers of protection, not one lock. If an attacker gets past one layer, the next one still stands in the way.' },
      { n: 'Never trust input', x: 'Check everything a user sends before you use it. Attacks such as SQL injection and XSS work because a site trusted what it was given.' },
      { n: 'Secure by default', x: 'The safe setting should be the one you get without doing anything, so nobody has to remember to switch security on.' },
      { n: 'Fail closed', x: 'If something goes wrong, the system should deny access instead of allowing it. A broken lock should stay shut, not swing open.' }
    ] }
  ],
  'sec-creds': [
    { t: 'Roles and the ownership check', cards: [
      { n: 'RBAC', a: 'Role-Based Access Control', x: 'You give each person a <b>role</b>, such as student or teacher, and the role decides what they can do. Users have roles and roles hold permissions. It is simple and easy to audit, but it cannot say &ldquo;only their own data&rdquo;.' },
      { n: 'IDOR', a: 'Insecure Direct Object Reference', x: 'You change a number in the web address and see someone else&rsquo;s data, because the site never checked who owns it. For example <code>/orders/1001</code> becomes <code>/orders/1002</code>. The fix is to check ownership on every request. The Summer 2026 e-statement case is exactly this.' }
    ] },
    { t: 'Storing passwords safely', lead: 'Always assume the database will leak one day. What does the attacker get?', cards: [
      { n: 'Plain text', x: 'Storing the real password. The worst choice: a leak gives away every password at once.' },
      { n: 'Hash', x: 'Scrambling the password one way into a code. You can check a password against the code but cannot unscramble it. A fast hash such as MD5 or SHA-256 still lets attackers guess billions of passwords a second.' },
      { n: 'Salt', x: 'A random extra added before scrambling, so two people with the same password get different codes. It defeats pre-made lookup tables called rainbow tables.' },
      { n: 'Slow hash', x: 'A scrambler that is deliberately slow, such as <b>Argon2id</b> or <b>bcrypt</b>, used with a salt. Every guess becomes expensive. This is the correct answer.' }
    ] },
    { t: 'More than one proof', cards: [
      { n: 'MFA', a: 'multi-factor authentication', x: 'You prove who you are in two different ways, so a stolen password is not enough. The three kinds of factor are something you <b>know</b> (a password), something you <b>have</b> (a phone or key) and something you <b>are</b> (a fingerprint).' },
      { n: 'Stronger and weaker', x: 'From weakest to strongest: an SMS code (weak spot: SIM swapping), a push approval (MFA fatigue), an app code (can be relayed by a fake site), and a passkey (needs a recovery plan if you lose the device).' }
    ] },
    { t: 'Staying logged in', cards: [
      { n: 'Session', x: 'The website remembers that you logged in, so you do not retype your password on every page. The server keeps your login state under a random ID.' },
      { n: 'Cookie', x: 'A tiny note your browser keeps and sends back with every request, holding that random ID.' },
      { n: 'Safe cookie settings', x: '<b>HttpOnly</b> hides it from scripts, so XSS cannot steal it. <b>Secure</b> sends it only over HTTPS. <b>SameSite</b> stops other sites using it, which blunts CSRF. <b>Max-Age</b> limits how long it lasts.<br><code>Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax; Max-Age=3600</code>' }
    ] }
  ],
  'sec-attacks': [
    { t: 'Tricking people', lead: 'These attacks fool a person instead of breaking software.', cards: [
      { n: 'Phishing', x: 'A fake email or website that looks real and tricks you into typing your password. Story clue: an email asking you to click a link to &ldquo;verify your account&rdquo;, leading to a fake login page.' },
      { n: 'Social engineering', a: 'vishing when done by phone', x: 'A person is talked into giving up a secret, for example by a caller pretending to be the IT office. It attacks the human, not the software.' },
      { n: 'Keylogger', x: 'A hidden spy program that records every key you press, including passwords. Story clue: hidden keystroke-recording software, or trouble on one particular computer.' }
    ] },
    { t: 'Harmful programs', cards: [
      { n: 'Malware', x: 'Any program made to do harm. The rest of this slide are kinds of malware.' },
      { n: 'Trojan', x: 'A harmful program disguised as something useful, like the wooden horse. Story clue: an app installed from an unofficial site, after which the phone slows and strange apps run.' },
      { n: 'Ransomware', x: 'Locks your files by encrypting them and demands money, often bitcoin, to unlock them. Story clue: encrypted files and a ransom note.' },
      { n: 'Logic bomb', x: 'Harmful code that sleeps until a date or an event, then destroys data. Story clue: a database wiped on 1 January with nobody doing anything.' }
    ] },
    { t: 'Breaking in or knocking over', cards: [
      { n: 'Brute force', x: 'Guessing passwords again and again, automatically, until one works. Story clue: many login attempts, often from foreign IP addresses, and then an account is taken over.' },
      { n: 'Man-in-the-middle', x: 'Someone secretly sits between you and the website and reads, or even changes, what passes through. Story clue: free public Wi-Fi and transaction details modified in transit.' },
      { n: 'DDoS', a: 'Distributed Denial of Service', x: 'A flood of fake visitors from thousands of computers so real users cannot get in. It breaks <b>availability</b>. Story clue: millions of automated requests and genuine customers locked out.' }
    ] },
    { t: 'Attacks on websites', lead: 'The three from your security deck.', cards: [
      { n: 'SQL injection', x: 'Typing database commands into a form so the website runs them as if they were its own. The input is joined into a query and becomes code. Typing <code>admin&#39; --</code> as the username makes the rest of the query a comment, so the password check disappears. The fix is <b>parameterised queries</b>.' },
      { n: 'XSS', a: 'Cross-Site Scripting', x: 'Planting a script in a page, for example in a comment, so it runs in other people&rsquo;s browsers with their rights. The fix is to encode output, use a content security policy, and set HttpOnly cookies.' },
      { n: 'CSRF', a: 'Cross-Site Request Forgery', x: 'A hidden page makes your browser send a request to a site you are logged in to, and your cookie is attached automatically, so you never knew. The fix is SameSite cookies and anti-CSRF tokens.' }
    ] }
  ],
  'sec-tokens': [
    { t: 'OAuth 2.0: the valet key', cards: [
      { n: 'OAuth 2.0', x: 'Think of a valet key. It opens only what you allow, only for a while, and you can take it back. <b>OAuth 2.0</b> is an authorization framework that lets an app get limited access to your data on another service <b>without ever seeing your password</b>. Example: &ldquo;allow this calendar app to read your timetable&rdquo;.' },
      { n: 'Scope', x: 'The list of things you allow the app to do, for example <code>timetable:read</code>. An app should ask only for what it needs.' },
      { n: 'Access token', x: 'The temporary pass the app shows to get your data. It lives for minutes and is sent as a Bearer token.' },
      { n: 'Refresh token', x: 'A longer-lasting pass the app uses to get a fresh access token when the old one runs out, without asking you to log in again.' }
    ] },
    { t: 'The four players', lead: 'Who is who in an OAuth sign-in.', cards: [
      { n: 'Resource owner', x: 'You, the owner of the data, who approves or denies on a consent screen.' },
      { n: 'Client', x: 'The app that wants access, such as a calendar app.' },
      { n: 'Authorization server', x: 'The login service that checks you and hands out tokens, such as the university login.' },
      { n: 'Resource server', x: 'Where your data actually lives, behind an API that checks the token, such as the grades API.' }
    ] },
    { t: 'JWT and OpenID Connect', cards: [
      { n: 'JWT', a: 'JSON Web Token', x: 'A pass with facts written on it, such as who you are and when it expires. It has three parts, <code>header.payload.signature</code>. It is <b>signed</b>, so nobody can alter it without being detected, but it is <b>not encrypted</b>, so anyone can read it and you must never put secrets inside.' },
      { n: 'OpenID Connect', a: 'OIDC', x: 'The &ldquo;Sign in with Google&rdquo; idea. It sits on top of OAuth 2.0 and adds an <b>ID token</b>, so an app learns <b>who</b> logged in. The easy way to separate them: OAuth answers what the app may do, OIDC answers who the user is.' }
    ] }
  ],
  'refactor-why': [
    { t: 'What refactoring is', cards: [
      { n: 'Refactoring', x: '<b>Refactoring</b> is tidying code without changing what it does, like tidying a kitchen: everything still works and you still cook the same food, but now you can find things. The exam wording is: changing the internal structure of software to make it easier to understand and cheaper to modify, without changing its behaviour.<br>Do it when the same code appears for the third time (the <b>rule of three</b>), before adding a hard feature, while fixing a hard bug, and in code review.' },
      { n: 'When not to', x: 'Do not do it right before a deadline, because the benefit arrives after it, or when the code is so bad that rewriting it is easier.' }
    ] }
  ],
  'refactor-catalog': [
    { t: 'Three techniques for tidying a method', lead: 'These come from the composing-methods part of your syllabus.', cards: [
      { n: 'Extract Method', x: 'Cut a chunk out of a long method, give it its own name, and call it instead. Use it when one method does two jobs. For example <code>show()</code> works out a student&rsquo;s average and prints Pass or Fail: it becomes <code>calculateAverage()</code> and <code>printVerdict()</code>. This is the technique you will use most.' },
      { n: 'Inline Method', x: 'The opposite. If a tiny method adds nothing, paste its body back where it is called and delete it. For example <code>canVote()</code> only calls <code>isAdult()</code>, which only says <code>age &gt;= 18</code>: put that line straight into <code>canVote()</code>.' },
      { n: 'Introduce Explaining Variable', x: 'Give a confusing calculation or condition a clear name. For example <code>if (age &gt;= 18 &amp;&amp; hasTicket &amp;&amp; !isBanned)</code> becomes <code>boolean oldEnough = age &gt;= 18;</code> and <code>boolean allowed = hasTicket &amp;&amp; !isBanned;</code>, then <code>if (oldEnough &amp;&amp; allowed)</code>.' }
    ] },
    { t: 'Two bigger techniques', lead: 'For methods and classes that have grown too big.', cards: [
      { n: 'Replace Method with Method Object', x: 'When a long method has so many shared variables that you cannot use Extract Method, turn the method into its own small class and make its variables the fields. For example <code>netSalary()</code> shares bonus, gross, tax and pension between its steps: it becomes a <code>SalaryCalculator</code> class with those four as fields. Then you can use Extract Method inside it freely.' },
      { n: 'Extract Class', x: 'A class doing two jobs becomes two classes, each doing one. For example a <code>Student</code> class that also holds street and city becomes <code>Student</code> plus <code>Address</code>: everything about addresses moves into the new class and the student just has one.' }
    ] }
  ]
};
if (typeof module !== 'undefined') module.exports = { EZ: EZ };
