/* "Understand it" slides: one idea at a time, in everyday words first, then the technical term.
   card: n = name, a = also called, p = in everyday words, t = the technical meaning, u = use it when, e = example (ul = label for u). */
var EZ = {
  waterfall: [
    { t: 'Why a project needs a plan', lead: 'Before you can understand any model below, you need to know what a model is.', cards: [
      { n: 'Software development model', a: 'process model, methodology, SDLC', p: 'A plan for the order in which a team does its work. Like deciding whether to design the whole house first, or build it one room at a time.', t: 'A defined set of stages for building software, and rules for how the team moves from one stage to the next. SDLC stands for software development life cycle.', u: 'Every project picks one. The exam gives you a story and asks you to pick the right one and say why.' }
    ] },
    { t: 'Waterfall', lead: 'The oldest and simplest model.', cards: [
      { n: 'Waterfall', p: 'Do the work in one straight line. Finish one stage completely, then start the next. You never go back up, like water falling down steps.', t: 'A sequential, plan-driven model. The stages are requirements, design, building, testing, delivery and maintenance. Each stage ends with documents and an approval.', u: 'The requirements are clear and will not change, and the client wants strict approvals and lots of documents.', e: 'A government tax-records system where nothing may move forward without sign-off.' },
      { n: 'Its weakness', p: 'The customer sees nothing until the very end. If they wanted something different, fixing it is slow and expensive.', t: 'Feedback comes late, changes are costly, and risks are found late, often only in testing.', u: 'Do not choose it for risky projects or projects where the needs keep changing.' }
    ] }
  ],
  agile: [
    { t: 'Agile', lead: 'The opposite way of thinking from Waterfall.', cards: [
      { n: 'Agile', p: 'Build a little, show it to the customer, listen, change, and repeat. Instead of one big delivery at the end, you make many small ones.', t: 'An iterative and incremental approach. The work is split into short cycles, and each cycle produces something that works.', u: 'The customer is unsure what they want, the needs change, or the client wants quick regular updates.', e: 'Build one room of the house, let the owner live in it, then plan the next room.' }
    ] },
    { t: 'The four Agile values', lead: 'Agile is built on four ideas. The left side matters more, but the right side is not thrown away.', cards: [
      { n: 'People over process', p: 'Talking to each other beats hiding behind rules and tools.', t: 'Individuals and interactions over processes and tools.' },
      { n: 'Working software over paperwork', p: 'A program that runs is worth more than a thick folder of documents.', t: 'Working software over comprehensive documentation.' },
      { n: 'Customer over contract', p: 'Work with the client during the project, not only argue about the contract.', t: 'Customer collaboration over contract negotiation.' },
      { n: 'Change over plan', p: 'It is fine to change the plan when things change.', t: 'Responding to change over following a plan.' }
    ] },
    { t: 'Agile methods you must know', lead: 'Agile is a way of thinking. These are ready-made ways to do it.', cards: [
      { n: 'Extreme Programming (XP)', p: 'A set of 12 habits for programmers, like testing first and working in pairs.', t: 'An Agile method made of twelve engineering practices.' },
      { n: 'Scrum', p: 'Work in short rounds with set roles and meetings.', t: 'An Agile framework built on sprints, roles, events and artifacts.' },
      { n: 'Kanban', p: 'A board of task cards with a limit on how many can be in progress.', t: 'An Agile method that pulls work through columns with a work-in-progress limit.' }
    ] }
  ],
  xp: [
    { t: 'What XP is', lead: 'Extreme Programming, or XP, is a list of twelve good habits that a small team follows together.', cards: [
      { n: 'Extreme Programming', p: 'It is called extreme because it turns good habits up to the maximum. If testing is good, test all the time. If checking code is good, check it constantly with a partner.', t: 'An Agile method with twelve practices for a small team of about 2 to 12 programmers who work in one place.', u: 'Requirements change and a customer can join the team.' }
    ] },
    { t: 'Habits about the customer and the plan', lead: 'XP practices 1 to 3. We take the twelve in groups of three or four.', cards: [
      { n: 'Planning Game', p: 'The customer writes what they want on cards and ranks them. The developers say how long each one will take.', t: 'The customer writes and prioritises user stories. Developers estimate time and risk. Repeated every round.', ul: 'Spot it in a story', u: 'user stories, priorities, estimates' },
      { n: 'Small Releases', p: 'Give the customer a working version every few weeks, not one big delivery at the end.', t: 'Time-boxed releases as small as possible that still have business value.', ul: 'Spot it in a story', u: 'a release every few weeks' },
      { n: 'On-Site Customer', p: 'A real person from the client sits with the team and answers questions straight away.', t: 'A customer representative is available at all times to clarify stories and make business decisions.', ul: 'Spot it in a story', u: 'a client representative works with the team every day' }
    ] },
    { t: 'Habits about design and clean code', lead: 'XP practices 4 to 7.', cards: [
      { n: 'Simple Design', p: 'Build only what is needed now, in the simplest way that works. Do not design for the far future.', t: '“Do the simplest thing that could possibly work.” No big design up front.', ul: 'Spot it in a story', u: 'only what is needed now' },
      { n: 'Metaphor', p: 'Describe the whole system with one easy picture that everyone shares.', t: 'A simple shared story of how the system works. Names in the code come from it.', ul: 'Spot it in a story', u: '“describe it as a parking lot with gates and cars”' },
      { n: 'Refactoring', p: 'Tidy the code as you go, without changing what it does.', t: 'Improving the structure of working code without changing its behaviour.', ul: 'Spot it in a story', u: 'cleans names, splits big functions, behaviour the same' },
      { n: 'Coding Standards', p: 'Everyone writes code in the same style, with the same naming and layout rules.', t: 'Agreed rules for naming and formatting so anyone can read anyone’s code.', ul: 'Spot it in a story', u: 'naming conventions, formatting rules' }
    ] },
    { t: 'Habits about writing the code', lead: 'XP practices 8 to 10.', cards: [
      { n: 'Pair Programming', p: 'Two programmers share one computer. One types while the other watches and thinks, then they swap.', t: 'The driver types and the navigator reviews. Mistakes are caught as they happen and knowledge is shared.', ul: 'Spot it in a story', u: 'two developers at one computer' },
      { n: 'Test-Driven Development (TDD)', p: 'Write the test first (it fails), then write just enough code to make it pass.', t: 'A unit test is written before the code. Write the minimum code to pass, and keep all tests passing.', ul: 'Spot it in a story', u: 'a test that fails first, then minimal code' },
      { n: 'Collective Ownership', p: 'Nobody owns a file. Anyone on the team can fix any part of the code.', t: 'Any engineer may change any code. The code belongs to the whole team.', ul: 'Spot it in a story', u: 'anyone can fix any part, no module is owned' }
    ] },
    { t: 'Habits about the team', lead: 'XP practices 11 and 12.', cards: [
      { n: 'Continuous Integration', p: 'Join everyone’s work together several times a day and let the computer run all the tests.', t: 'Integrate once or twice a day, run all tests, and fix any break at once.', ul: 'Spot it in a story', u: 'merges several times a day, automatic tests' },
      { n: '40-Hour Week', p: 'No long overtime. Tired people make mistakes.', t: 'A sustainable pace: work the amount that can be kept up.', ul: 'Spot it in a story', u: 'no overtime, regular hours' }
    ] }
  ],
  scrum: [
    { t: 'What Scrum is', lead: 'Scrum is a way to run a project in short rounds.', cards: [
      { n: 'Scrum', p: 'The team works in rounds that last about a month. Every round ends with something that works. There are three roles, five meetings and three lists to learn.', t: 'An Agile framework built on fixed-length sprints. A framework gives roles, events and artifacts, but does not say how to write the code.', u: 'Requirements change and the client gives feedback after each round.' }
    ] },
    { t: 'The three roles', lead: 'Who is on a Scrum team.', cards: [
      { n: 'Product Owner', p: 'The person who decides what to build and in what order. The voice of the customer.', t: 'Owns and orders the Product Backlog and is responsible for the value of the product.' },
      { n: 'Scrum Master', p: 'A coach who helps the team follow Scrum and clears away whatever is blocking them. Not a boss.', t: 'Responsible for Scrum being understood and followed. Removes obstacles and makes sure the events happen.' },
      { n: 'Developers', p: 'The people who actually build it: design, code and test.', t: 'Deliver the working increment and plan their own sprint work.' }
    ] },
    { t: 'The sprint and its first two meetings', lead: 'The five events, part 1.', cards: [
      { n: 'Sprint', p: 'One round of work with a fixed length. The length does not change once it starts.', t: 'A time-boxed period, usually one month, that holds all the other events and ends with a usable increment.' },
      { n: 'Sprint Planning', p: 'The first meeting of the round. The team decides what to do and how.', t: 'Sets the Sprint Goal and picks items from the Product Backlog. Up to 8 hours for a one-month sprint.' },
      { n: 'Daily Scrum', p: 'A 15-minute stand-up every day: what I did, what I will do, what is blocking me.', t: 'A 15-minute event for the developers to check progress and plan the next 24 hours.' }
    ] },
    { t: 'The last two meetings', lead: 'The five events, part 2. Remember: the Review improves the product; the Retrospective improves the way of working.', cards: [
      { n: 'Sprint Review', p: 'At the end, show what you built to the stakeholders and get their opinion on the product.', t: 'The team and stakeholders inspect the increment and update the Product Backlog. Up to 4 hours.' },
      { n: 'Sprint Retrospective', p: 'The team talks about how they worked together and what to do better next time.', t: 'Inspects the process and teamwork and plans improvements for the next sprint. Up to 3 hours. The last event.' }
    ] },
    { t: 'The three lists', lead: 'The artifacts: the things Scrum produces and keeps.', cards: [
      { n: 'Product Backlog', p: 'Everything anyone wants in the product, in order of importance. One long wish list for the whole product.', t: 'The ordered list of all features, fixes and tasks, owned by the Product Owner. Its commitment is the Product Goal.' },
      { n: 'Sprint Backlog', p: 'The part of the wish list the team picked for this round, plus their plan for doing it.', t: 'A subset of the Product Backlog plus a delivery plan. Its commitment is the Sprint Goal.' },
      { n: 'Increment', p: 'The working result at the end of the round, something you could release.', t: 'The usable output that meets the Definition of Done, which is a checklist that says when work counts as complete.' }
    ] }
  ],
  kanban: [
    { t: 'What Kanban is', lead: 'Kanban means “visual card” in Japanese.', cards: [
      { n: 'Kanban', p: 'A board with columns such as To Do, In Progress and Done, and a card for every task. You move cards across as work moves along. The key rule: do not start too much at once.', t: 'A visual pull system. Work is pulled through the columns, and the work in progress is limited.', u: 'Tasks arrive continuously, like support requests, and there are no fixed rounds.' },
      { n: 'WIP limit', a: 'work-in-progress limit', p: 'A cap on how many cards may be “in progress” at once, for example 3. If it is full, finish something before you start something new.', t: 'Stops the team being overloaded and shows where work gets stuck.' }
    ] },
    { t: 'Measuring a board', lead: 'Kanban uses three simple numbers.', cards: [
      { n: 'Cycle time', p: 'How long one task takes from the moment you start it to the moment it is done.', t: 'Time for a card to go from In Progress to Done.' },
      { n: 'Throughput', p: 'How many tasks you finish in a week.', t: 'The number of cards completed per period.' },
      { n: 'WIP count', p: 'How many tasks are in progress right now.', t: 'Cards currently in progress, checked against the limit.' }
    ] },
    { t: 'Scrum, Kanban and Scrumban', lead: 'Three ways to organise work, side by side.', cards: [
      { n: 'Scrum', p: 'Fixed rounds with set roles and meetings.', t: 'Sprints, three roles, five events.', u: 'You want structure and regular delivery.' },
      { n: 'Kanban', p: 'A continuous flow. No rounds. Just a board and a limit.', t: 'Pull system with WIP limits.', u: 'Work arrives all the time and priorities change daily.' },
      { n: 'Scrumban', p: 'A mix: keep Scrum’s structure, add Kanban’s board and limits.', t: 'Scrum roles and events with a Kanban board and WIP limits.', u: 'You need both structure and flexibility.' }
    ] }
  ],
  spiral: [
    { t: 'What the Spiral model is', lead: 'Big idea: find the dangers first.', cards: [
      { n: 'Spiral model', p: 'Build in loops. Every loop has four steps: plan, check the dangers, build, and review. The product grows a bit more each loop. The big focus is spotting and fixing risks before building.', t: 'A risk-driven model by Barry Boehm that combines Waterfall’s steps with repeating loops and prototypes.', u: 'The project is large, risky or sensitive, there is plenty of time and money, and the needs may change.', e: 'A national voting system, a medical system, or software that controls a machine.' }
    ] },
    { t: 'The four steps of every loop', lead: 'Each time round the spiral you do all four.', cards: [
      { n: '1. Planning', p: 'Work out what this loop should achieve and what options exist.', t: 'Clarify aims, gather requirements, propose alternative solutions.' },
      { n: '2. Risk analysis', p: 'Look for what could go wrong and deal with it, often by building a small test version first. This is the most important step.', t: 'Evaluate options, identify and resolve risks, usually with a prototype.' },
      { n: '3. Development', p: 'Now build and test the next version.', t: 'Code, integrate and test. The result is the next version.' },
      { n: '4. Review', p: 'The customer tries it and gives feedback, then the next loop starts.', t: 'The customer evaluates the version; planning for the next loop begins.' }
    ] },
    { t: 'Why it is called a meta-model', lead: 'A meta-model is a model made from other models.', cards: [
      { n: 'It borrows from Waterfall', p: 'The steps in each loop follow the Waterfall order.', t: 'It uses the stepwise approach of the classical Waterfall model.' },
      { n: 'It borrows from Prototyping', p: 'It builds a small test version to cut risk.', t: 'It uses the Prototyping model as its risk-handling technique.' },
      { n: 'It borrows from Evolutionary', p: 'The product grows loop by loop.', t: 'Each loop is an evolutionary level through which the system is built.' },
      { n: 'The price', p: 'It is expensive and hard to manage, and needs people who are good at judging risk.', t: 'Drawbacks: complex, expensive, depends on risk expertise, hard to schedule.' }
    ] }
  ],
  choose: [
    { t: 'Choosing a model in one minute', lead: 'Ask these four questions about the story. The first “yes” usually gives the answer.', cards: [
      { n: 'Is it risky, big or sensitive, with plenty of money and time?', p: 'Choose Spiral.', t: 'Every loop checks the risks and builds prototypes. Clues: high risk, life-critical, pilot projects, ample funds.' },
      { n: 'Is everything fixed, with strict approvals and lots of documents?', p: 'Choose Waterfall.', t: 'Each stage is signed off before the next. Clues: strict approval at each stage, extensive documentation, changes are costly.' },
      { n: 'Will the needs change, or does the client want quick regular updates?', p: 'Choose Agile: Scrum (rounds and roles) or XP (testing, pairing, integration).', t: 'Clues: feedback after each release, a working version each cycle, rough idea at the start.' },
      { n: 'Is it a stream of tasks with no rounds?', p: 'Choose Kanban.', t: 'Clue: a continuous flow of requests and changing daily priorities.' }
    ] }
  ],
  requirements: [
    { t: 'What a requirement is', lead: 'Before anyone builds anything, they must find out what to build.', cards: [
      { n: 'Requirement', p: 'Something the customer needs the software to do, or a quality it must have.', t: 'A statement of what the system must do or how well it must do it.' },
      { n: 'Requirements engineering', p: 'The job of finding the needs, sorting them out, writing them down and checking them.', t: 'Feasibility, then elicitation and analysis, then specification, then validation.', u: 'Always at the start. Most failed projects built the wrong thing, so this saves the most money.' }
    ] },
    { t: 'The four steps in plain words', lead: 'They happen in this order.', cards: [
      { n: 'Elicitation', p: 'Ask people what they need.', t: 'Gathering requirements from stakeholders.' },
      { n: 'Analysis', p: 'Sort the answers: remove clashes, decide what matters most.', t: 'Classifying, prioritising and resolving conflicts.' },
      { n: 'Specification', p: 'Write it all down clearly.', t: 'Documenting the requirements in a clear, consistent, unambiguous way.' },
      { n: 'Validation', p: 'Check that what you wrote is right.', t: 'Checking the requirements are correct and are what the customer wants.' }
    ] },
    { t: 'Ways to find out what people need', lead: 'These are the techniques of elicitation. The exam asks you to name two.', cards: [
      { n: 'Interviews', p: 'Talk to people one at a time.', t: 'Structured or open questions to individual stakeholders. Good for detail.' },
      { n: 'Questionnaires', p: 'Send the same questions to lots of people.', t: 'Surveys. Good for reaching many people, but no follow-up.' },
      { n: 'Observation', p: 'Watch people do their real work.', t: 'Finds needs they forget to mention.' },
      { n: 'Workshops', p: 'Get a group in one room to agree.', t: 'Brainstorming and group meetings that settle conflicts early.' },
      { n: 'Prototypes', p: 'Show a rough version so people can react to something real.', t: 'Missing requirements appear when users see a model.' }
    ] },
    { t: 'Two kinds of requirement', lead: 'Think of a restaurant.', cards: [
      { n: 'Functional requirement', p: 'What the software does. In a restaurant, the dishes on the menu.', t: 'A feature or behaviour you could check with yes or no.', e: '“A customer can reset a forgotten password by email.”' },
      { n: 'Non-functional requirement', p: 'How well it does it. In a restaurant, how fast, clean and friendly the service is.', t: 'A quality: performance, security, usability, reliability, availability.', e: '“Every page loads in under two seconds.”' }
    ] },
    { t: 'The three requirement documents', lead: 'Same project, three levels of detail.', cards: [
      { n: 'BRS', a: 'Business Requirement Specification', p: 'Why the business wants this. Goals in business language.', t: 'The business needs and objectives, written from the client’s point of view.' },
      { n: 'FRS', a: 'Functional Requirement Specification', p: 'What the system must do, in detail.', t: 'The functions the system must perform: inputs, outputs and processing. Comes from the BRS.' },
      { n: 'SRS', a: 'Software Requirement Specification', p: 'The full agreed document, including quality needs.', t: 'Functional and non-functional requirements together. The basis of agreement between client and developer.' }
    ] },
    { t: 'Verification and validation', lead: 'Two checks that sound alike.', cards: [
      { n: 'Verification', p: 'Did we write the requirements correctly? No mistakes, no clashes, nothing missing.', t: 'Are we building the product right? Checked against the specification, by reviews and inspections.', e: 'Requirement 3 says offline, requirement 7 needs internet: a clash found in review.' },
      { n: 'Validation', p: 'Did we write the right thing? Is this what the customer truly wants?', t: 'Are we building the right product? Checked against the customer, by prototypes and acceptance.', e: 'The client sees a prototype and says they need weekly reports, not daily.' }
    ] }
  ],
  docs: [
    { t: 'Documentation for people who use and build', lead: 'Different readers need different documents. Ask: who would read this sentence?', cards: [
      { n: 'User-end documentation', p: 'Instructions for the people using the software. Like the manual that comes with a gadget.', t: 'How to install and use it.', e: 'User manual, quick-start guide, FAQ, “connect the cable to the port”.' },
      { n: 'Technical documentation', p: 'Notes for programmers about how the software is built, part by part.', t: 'How it works inside and how to change it.', e: 'Code comments, API reference, “this function returns the device ID”.' },
      { n: 'Architectural documentation', p: 'The big picture: a map of the main parts and how they connect.', t: 'The high-level structure: components, how they connect, where they run.', e: 'A diagram of web app, API gateway, order service and database.' }
    ] },
    { t: 'Documentation for the deal and the sale', lead: 'Two more types.', cards: [
      { n: 'Requirements documentation', p: 'The written agreement between the client and the team about what the software must do.', t: 'The SRS, use cases and user stories. The basis of agreement.' },
      { n: 'Marketing documentation', p: 'Material that tries to make people want to buy it.', t: 'Brochures and product pages that promote benefits.', e: '“Pay in seconds and grab attractive cashbacks.”' },
      { n: 'The easy test', p: 'User: how to use it. Technical: how it is built. Architectural: how the parts fit. Requirements: what it must do. Marketing: why buy it.', t: 'Decide who the reader is.' }
    ] }
  ],
  'git-concepts': [
    { t: 'Version control and Git', lead: 'Start with the problem Git solves.', cards: [
      { n: 'Version control', p: 'Like save points in a video game. You can save at any moment and go back to any earlier save. It also records who changed what.', t: 'A system that tracks changes to files over time.' },
      { n: 'Git', p: 'A free program on your computer that keeps those save points for your project.', t: 'A distributed version control system.' },
      { n: 'GitHub', p: 'A website that keeps a copy of your Git project online, so a team can share it.', t: 'A cloud service that hosts Git repositories and adds push, pull, pull requests and issues.', u: 'Git is the tool. GitHub is the place you put the project to share it.' }
    ] },
    { t: 'Four words you will keep seeing', lead: 'Learn these and the commands will make sense.', cards: [
      { n: 'Repository', a: 'repo', p: 'Your project folder together with its whole history of saves.', t: 'The place where Git stores the project and every version of it.' },
      { n: 'Commit', p: 'One save point, with a short message saying what you did.', t: 'A recorded snapshot of the staged files.' },
      { n: 'Branch', p: 'A separate line of work, so you can try something without touching the main version.', t: 'A movable pointer to a line of commits.' },
      { n: 'Merge', p: 'Bring two lines of work back together.', t: 'Combining the changes of one branch into another.' }
    ] },
    { t: 'The three places', lead: 'A file passes through three places on its way to being saved.', cards: [
      { n: 'Working directory', p: 'Your normal folder, where you create and edit files.', t: 'The files on your disk that you are changing.' },
      { n: 'Staging area', p: 'A waiting room. You choose which changes will go into the next save.', t: 'Also called the index. Filled with git add.' },
      { n: 'Repository', p: 'The saved history.', t: 'Filled with git commit.' },
      { n: 'Why have a waiting room?', p: 'You may have changed five files but want one save for just two of them. Staging lets you choose exactly what goes into each save.', t: 'Each commit stays one logical change, and you can review it before saving.' }
    ] }
  ],
  'git-commands': [
    { t: 'Starting a project', lead: 'Every Git project begins with one of two commands.', cards: [
      { n: 'git init', p: 'Start keeping save points for this folder.', t: 'Creates a new, empty repository here.', e: '<code>git init</code>' },
      { n: 'git clone', p: 'Download a copy of a project that is online, with all its history.', t: 'Copies a remote repository to your machine.', e: '<code>git clone https://github.com/ShoeMart/ShopEase.git</code>' },
      { n: 'git config', p: 'Tell Git your name and email, so your saves say who made them.', t: 'Sets the author identity. <code>--global</code> means for every project on this computer.', e: '<code>git config --global user.name "ShopOps"</code><br><code>git config --global user.email "ops@shoemart.com"</code>' }
    ] },
    { t: 'Saving your work', lead: 'The loop you repeat all day: change, add, commit.', cards: [
      { n: 'git add', p: 'Put a file in the waiting room.', t: 'Stages the file for the next commit.', e: '<code>git add Alpha.txt</code>' },
      { n: 'git commit', p: 'Save everything in the waiting room as one save point.', t: 'Records a snapshot. <code>-m</code> gives the message.', e: '<code>git commit -m "Add login page"</code>' },
      { n: 'git status', p: 'Show what has changed and what is waiting.', t: 'Lists modified, staged and untracked files.', e: '<code>git status</code>' }
    ] },
    { t: 'Looking back and removing files', lead: 'Three commands for seeing and tidying.', cards: [
      { n: 'git log', p: 'Show the list of all saves, newest first.', t: 'Lists commits. Add a file name to see only the commits that touched it.', e: '<code>git log</code><br><code>git log text.txt</code>' },
      { n: 'git diff', p: 'Show exactly what changed between two versions.', t: 'Compares files or commits line by line.', e: '<code>git diff a11111 a22222</code>' },
      { n: 'git rm', p: 'Delete a file and tell Git you deleted it.', t: 'Removes the file and stages the removal. Then you commit.', e: '<code>git rm coupons.md</code><br><code>git commit -m "Remove coupons draft"</code>' }
    ] }
  ],
  'git-branch': [
    { t: 'Branches', lead: 'A branch lets you work on something new without touching the main version.', cards: [
      { n: 'Branch', p: 'A copy of the line of work where you can experiment safely. If it goes well, you bring it back; if not, you throw it away.', t: 'A movable pointer to a line of commits. The default is main or master.' },
      { n: 'git branch name', p: 'Make a new branch. You stay where you are.', t: 'Creates the branch. <code>git branch -d name</code> deletes it.', e: '<code>git branch Eagle</code>' },
      { n: 'git checkout name', a: 'git switch name', p: 'Move to that branch, so your next saves go there.', t: 'Switches the current branch.', e: '<code>git checkout Eagle</code>' },
      { n: 'git checkout -b name', a: 'git switch -c name', p: 'Make a branch and move to it in one go.', t: 'Create and switch in a single command.', e: '<code>git checkout -b login</code>' }
    ] },
    { t: 'Merging', lead: 'Bringing the work of one branch into another.', cards: [
      { n: 'git merge name', p: 'Stand on the branch that should receive the work, then merge the other one in.', t: 'Combines the named branch into the current branch.', e: '<code>git checkout master</code><br><code>git merge Eagle</code>' },
      { n: 'Fast-forward merge', p: 'Nothing new happened on your branch, so Git just slides forward. A straight line, no extra save.', t: 'The target has no new commits, so its pointer moves forward. No merge commit.' },
      { n: 'Three-way merge', p: 'Both branches have new work, so Git joins them and makes a new save for the join.', t: 'Uses the common ancestor and creates a merge commit with two parents.' },
      { n: 'Merge conflict', p: 'Both sides changed the same line, so Git cannot decide. You pick the right version by hand.', t: 'Git marks the clash in the file; you fix it, add and commit.' }
    ] }
  ],
  'git-undo': [
    { t: 'Going back', lead: '“Go back to the previous commit” can mean different things. Learn the three.', cards: [
      { n: 'git revert', p: 'Make a new save that cancels an old one. The old save stays in the history.', t: 'Creates a new commit that undoes a chosen commit. Safe for shared work.', e: '<code>git revert abc123</code>' },
      { n: 'git reset --hard', p: 'Jump back to an old save and throw away everything after it.', t: 'Moves the branch back and resets the files. Later commits are lost. This is the answer to “delete the later commits”.', e: '<code>git reset --hard f00d1123</code>' },
      { n: 'git checkout hash', p: 'Look at an old version without changing anything.', t: 'Puts you on an old commit (a detached HEAD).', e: '<code>git checkout d7b7953</code>' }
    ] },
    { t: 'The three kinds of reset', lead: 'All three move the branch back. They differ in what happens to your work.', cards: [
      { n: 'reset --soft', p: 'Go back, but keep your changes ready to save again.', t: 'Moves the branch only. Changes stay staged.' },
      { n: 'reset --mixed', p: 'Go back, and keep your changes but take them out of the waiting room.', t: 'The default. Moves the branch and unstages. Files are kept.' },
      { n: 'reset --hard', p: 'Go back and throw everything away.', t: 'Moves the branch and resets the files. Changes are lost.' }
    ] }
  ],
  'git-remote': [
    { t: 'The online copy', lead: 'A remote is just another copy of the project, usually on GitHub.', cards: [
      { n: 'Remote', p: 'The online copy of your project.', t: 'A repository hosted elsewhere that you share work with.' },
      { n: 'origin', p: 'The nickname Git gives to the online copy.', t: 'The default name of the main remote.' },
      { n: 'git remote add origin url', p: 'Link your local project to an online address.', t: 'Registers the remote.', e: '<code>git remote add origin https://www.github.com/dev/PROJECT-X.git</code>' }
    ] },
    { t: 'Sharing work', lead: 'Four ways to move saves between your computer and the online copy.', cards: [
      { n: 'git push', p: 'Upload your saves to the online copy.', t: 'Sends your commits to the remote. The first time, <code>-u origin master</code> also links your branch to it.', e: '<code>git push -u origin master</code>' },
      { n: 'git pull', p: 'Download other people’s saves and join them into your work.', t: 'Fetch followed by merge.', e: '<code>git pull origin master</code>' },
      { n: 'git fetch', p: 'Download other people’s saves but do not join them yet.', t: 'Updates your view of the remote without merging.' },
      { n: 'git clone', p: 'Download the whole online project to start from.', t: 'Copies the repository and sets origin for you.' }
    ] }
  ],
  'api-basics': [
    { t: 'What an API is', lead: 'Think of a restaurant.', cards: [
      { n: 'API', a: 'Application Programming Interface', p: 'A menu and a waiter. You order from a fixed menu, the waiter takes it to the kitchen and brings back your food. You never see the kitchen.', t: 'A defined contract that lets one piece of software ask another to do something. It fixes the operations, the request format and the response format. The inside stays hidden.', u: 'Web and mobile apps talking to a server, or one service talking to another.' }
    ] },
    { t: 'A request and its response', lead: 'Every API call has two halves.', cards: [
      { n: 'Request', p: 'Your order: what you want and where to ask.', t: 'A method and an endpoint, with headers, parameters, a body and credentials.' },
      { n: 'Endpoint', p: 'The address you send the order to.', t: 'A URL such as <code>/books/42</code>.' },
      { n: 'Response', p: 'What comes back: your food, or an apology.', t: 'A status code and the data, or an error.' },
      { n: 'Status code', p: 'A number that says how it went.', t: '200 OK, 404 not found, 401 not logged in, 403 not allowed.' }
    ] },
    { t: 'Why use an API', lead: 'Four reasons.', cards: [
      { n: 'Abstraction', p: 'You use it without knowing how it works inside.', t: 'Clients use an interface and never see the implementation.' },
      { n: 'Reuse', p: 'One API can serve the website, the phone app and more.', t: 'Web, mobile and desktop clients share one service.' },
      { n: 'Security', p: 'The API decides who may ask for what.', t: 'Access rules control how systems connect.' },
      { n: 'Easy to change', p: 'The kitchen can change as long as the menu stays the same.', t: 'Services can change behind a stable contract.' }
    ] }
  ],
  'api-styles': [
    { t: 'The two older styles', lead: 'You will meet these, but they are the legacy way.', cards: [
      { n: 'RPC', a: 'Remote Procedure Call', p: 'Call a function on another computer as if it were on yours.', t: 'The client invokes a named operation on a remote service, such as <code>getTotal(42)</code>.', ul: 'Weakness', u: 'The client depends on exact function names, so changes can break it.' },
      { n: 'SOAP', a: 'Simple Object Access Protocol', p: 'Send formal, strictly formatted letters made of XML.', t: 'An XML message with an Envelope, an optional Header and a Body, described by a contract called WSDL.', ul: 'Weakness', u: 'Heavy and complicated, but strong on security and reliability, so it is common in big enterprises.' }
    ] },
    { t: 'REST, the most common style', lead: 'Used by most websites and apps.', cards: [
      { n: 'REST', p: 'Every thing has its own address (a URL). You use ordinary web actions on it.', t: 'Resource URLs, HTTP methods as actions, stateless requests and JSON replies.', u: 'Web and mobile services with clear resources.', e: '<code>GET /books/42</code> returns book 42.' },
      { n: 'The four actions', p: 'Read, create, change, remove.', t: 'GET reads. POST creates. PATCH updates. DELETE removes.' },
      { n: 'Stateless', p: 'Each request carries everything the server needs. The server does not remember you between requests.', t: 'No session state is kept on the server between calls.' }
    ] },
    { t: 'GraphQL and WebSocket', lead: 'Two newer styles for particular needs.', cards: [
      { n: 'GraphQL', p: 'You ask for exactly the pieces of information you want, all in one go.', t: 'A typed schema; the client selects the fields; resolvers fetch the data. Queries read, mutations change.', u: 'Screens that need data from many places.', e: 'One query for a user, their orders and each book title, instead of three calls.' },
      { n: 'WebSocket', p: 'A phone call that stays open. Either side can speak at any time.', t: 'A persistent two-way connection started by an HTTP upgrade. Secured as WSS.', u: 'Live chat, live dashboards, games.' }
    ] },
    { t: 'gRPC', lead: 'The fast one for servers talking to servers.', cards: [
      { n: 'gRPC', a: 'Google Remote Procedure Call', p: 'Two programs agree a shared contract file, and then call each other quickly in a compact format.', t: 'The contract is a .proto file, code is generated for both sides, and Protocol Buffers travel over HTTP/2 with streaming.', u: 'Efficient service-to-service calls. Browsers may need a gateway.' },
      { n: 'Which one?', p: 'Resource addresses and web verbs: REST. Choose your fields: GraphQL. Live two-way chat: WebSocket. Fast server-to-server: gRPC. XML letters: SOAP. Calling a remote function: RPC.', t: 'Match the clue in the question to the style.' }
    ] }
  ],
  'sec-basics': [
    { t: 'Why security matters', lead: 'Most big breaches did not need a clever hacker.', cards: [
      { n: 'Ordinary mistakes', p: 'Software nobody updated, a wrong setting, a password written in the code. Attackers walk through these open doors.', t: 'Equifax 2017 (an unpatched flaw), Capital One 2019 (a misconfigured firewall), Log4Shell 2021 (a flaw in a popular library), Uber 2022 (hard-coded admin credentials).' }
    ] },
    { t: 'The CIA triad', lead: 'Three things security protects. Read it, change it, reach it.', cards: [
      { n: 'Confidentiality', p: 'Only the right people can read it. Like a locked diary.', t: 'Only authorised parties can read data. Broken by a stolen database or plain-text passwords.' },
      { n: 'Integrity', p: 'Nobody can secretly change it. Like a sealed letter.', t: 'Data is not changed without permission. Broken by a tampered price or a changed transaction.' },
      { n: 'Availability', p: 'It works when you need it. Like a shop that is open.', t: 'The system is reachable when people need it. Broken by a DDoS attack or ransomware.' }
    ] },
    { t: 'Who you are and what you may do', lead: 'Three more ideas the exam uses.', cards: [
      { n: 'Authentication', p: 'Proving who you are. Like showing your ID.', t: 'Password, code, key or fingerprint.', u: 'Broken when someone logs in as another person.' },
      { n: 'Authorization', p: 'What you are allowed to do once you are in. Like a boarding pass for one flight.', t: 'Roles, permissions, ownership.', u: 'Broken when you can see or change someone else’s data.' },
      { n: 'Non-repudiation', a: 'accountability', p: 'Proof of who did what, so nobody can deny it. Like a CCTV record.', t: 'Logging who did an action, from which device and when.', u: 'Broken when there is no record to prove who made a transfer.' }
    ] },
    { t: 'Five good habits', lead: 'The slide says every weakness breaks at least one of these.', cards: [
      { n: 'Least privilege', p: 'Give people only the keys they need.', t: 'Minimum access for each user or program.' },
      { n: 'Defence in depth', p: 'Use many locks, not one.', t: 'Layered controls.' },
      { n: 'Never trust input', p: 'Check everything a user sends.', t: 'Validate all input.' },
      { n: 'Secure by default', p: 'The safe setting should be the one you get without doing anything.', t: 'Safe configuration out of the box.' },
      { n: 'Fail closed', p: 'If something goes wrong, say no.', t: 'On error, deny access.' }
    ] }
  ],
  'sec-creds': [
    { t: 'Roles and the ownership check', lead: 'Deciding who may do what.', cards: [
      { n: 'RBAC', a: 'Role-Based Access Control', p: 'Give each person a role such as student or teacher. The role decides what they can do.', t: 'Users are given roles, and roles hold permissions. Simple and easy to audit.', u: 'Large systems with a few clear types of user.' },
      { n: 'IDOR', a: 'Insecure Direct Object Reference', p: 'Changing a number in the web address and seeing someone else’s data, because the site never checked the owner.', t: 'For example <code>/orders/1001</code> becomes <code>/orders/1002</code>. The fix is to check ownership on every request.', e: 'A customer changes one number in the address and sees another customer’s statement.' }
    ] },
    { t: 'Storing passwords safely', lead: 'Assume the database will leak one day.', cards: [
      { n: 'Plain text', p: 'Storing the real password. The worst choice: a leak gives away every password.', t: 'Never do this.' },
      { n: 'Hash', p: 'Scramble the password one-way into a code. You can check a password against it, but not unscramble it.', t: 'A fast hash like MD5 or SHA-256 can still be guessed billions of times a second.' },
      { n: 'Salt', p: 'A random extra added before scrambling, so two people with the same password get different codes.', t: 'Stops pre-made lookup tables (rainbow tables).' },
      { n: 'Slow hash', p: 'A scrambler that is deliberately slow, so guessing is very expensive. This is the right answer.', t: 'Argon2id or bcrypt, with a salt.' }
    ] },
    { t: 'More than one proof', lead: 'A stolen password should not be enough.', cards: [
      { n: 'MFA', a: 'multi-factor authentication', p: 'Prove who you are in two different ways.', t: 'Something you know (password), something you have (phone or key), something you are (fingerprint).' },
      { n: 'Stronger and weaker ways', p: 'From weak to strong: an SMS code, a push approval, an app code, then a passkey.', t: 'Weak spots: SIM swapping, MFA fatigue, a fake site relaying the code, and a lost device needing a recovery plan.' }
    ] },
    { t: 'Staying logged in', lead: 'How a website remembers you.', cards: [
      { n: 'Session', p: 'The website remembers that you logged in, so you do not type your password on every page.', t: 'The server keeps your login state under a random ID.' },
      { n: 'Cookie', p: 'A tiny note your browser keeps and sends back, holding that random ID.', t: 'Set by the server and sent with every request.' },
      { n: 'Safe cookie settings', p: 'HttpOnly hides it from scripts. Secure sends it only on safe connections. SameSite stops other sites using it. Max-Age limits how long it lasts.', t: '<code>Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax; Max-Age=3600</code>' }
    ] }
  ],
  'sec-attacks': [
    { t: 'Tricking people', lead: 'These attacks fool a person instead of breaking software.', cards: [
      { n: 'Phishing', p: 'A fake email or website that looks real and tricks you into typing your password.', t: 'A deceptive message leading to a fake login page.', ul: 'Look for', u: 'an email asking you to click a link to “verify your account”' },
      { n: 'Social engineering', a: 'vishing when done by phone', p: 'A person is talked into giving up a secret, for example by a caller pretending to be IT.', t: 'Manipulating people rather than software.', ul: 'Look for', u: 'a phone call from a “technician” asking for a password' },
      { n: 'Keylogger', p: 'A hidden spy program that records every key you press, including passwords.', t: 'Software or hardware that records keystrokes.', ul: 'Look for', u: 'hidden keystroke software, or trouble on one particular computer' }
    ] },
    { t: 'Harmful programs', lead: 'Programs that do damage once they are on a computer.', cards: [
      { n: 'Malware', p: 'Any program made to do harm.', t: 'Malicious software of any kind.' },
      { n: 'Trojan', p: 'A harmful program disguised as something useful, like the wooden horse.', t: 'A kind of malware hidden inside an app that looks helpful.', ul: 'Look for', u: 'an app from an unofficial site, then the phone slows and strange apps run' },
      { n: 'Ransomware', p: 'Locks your files and demands money to unlock them.', t: 'Malware that encrypts data and demands payment, often in bitcoin.', ul: 'Look for', u: 'files encrypted and a ransom note' },
      { n: 'Logic bomb', p: 'Harmful code that sleeps until a date or event, then destroys data.', t: 'Malicious code triggered by a condition.', ul: 'Look for', u: 'data deleted on a certain date with nobody doing anything' }
    ] },
    { t: 'Breaking in or knocking over', lead: 'Three ways to attack accounts and services.', cards: [
      { n: 'Brute force', p: 'Guessing passwords again and again until one works.', t: 'Trying many username and password combinations automatically.', ul: 'Look for', u: 'many login attempts, often from foreign IPs, then an account is taken' },
      { n: 'Man-in-the-middle', p: 'Someone secretly sits between you and the website, reading and even changing what passes.', t: 'The attacker intercepts and may alter communication.', ul: 'Look for', u: 'free public Wi-Fi, intercepted and modified transactions' },
      { n: 'DDoS', a: 'Distributed Denial of Service', p: 'A flood of fake visitors from thousands of computers so real users cannot get in.', t: 'Overloads a service so it becomes unavailable. This breaks availability.', ul: 'Look for', u: 'millions of automated requests, genuine users locked out' }
    ] },
    { t: 'Attacks on websites', lead: 'The three from your security deck.', cards: [
      { n: 'SQL injection', p: 'Typing database commands into a form, so the website runs them as if they were its own.', t: 'User input is joined into a database query and becomes code. The fix is parameterised queries.', e: 'Typing <code>admin&#39; --</code> as the username skips the password check.' },
      { n: 'XSS', a: 'Cross-Site Scripting', p: 'Planting a script in a page, such as in a comment, so it runs in other people’s browsers.', t: 'A script runs in the victim’s browser with the victim’s rights. Fix: encode output, CSP, HttpOnly cookies.' },
      { n: 'CSRF', a: 'Cross-Site Request Forgery', p: 'A hidden page makes your browser send a request to a site you are logged in to, without you knowing.', t: 'The browser attaches your cookie to the forged request. Fix: SameSite cookies, anti-CSRF tokens.' }
    ] }
  ],
  'sec-tokens': [
    { t: 'OAuth 2.0: the valet key', lead: 'How an app can use your account without ever seeing your password.', cards: [
      { n: 'OAuth 2.0', p: 'A valet key for your data. It opens only what you allow, only for a while, and you can take it back.', t: 'An authorization framework that lets an app get limited access to your data on another service without your password.', e: '“Allow this calendar app to read your timetable.”' },
      { n: 'Scope', p: 'The list of things you allow the app to do.', t: 'A named slice of access, such as <code>timetable:read</code>.' },
      { n: 'Access token', p: 'The temporary pass the app shows to get your data.', t: 'Short-lived, sent as a Bearer token to the API.' },
      { n: 'Refresh token', p: 'A longer-lasting pass for getting a fresh access token when the old one runs out.', t: 'Lasts days to months and goes only to the authorization server.' }
    ] },
    { t: 'The four players', lead: 'Who is who in an OAuth sign-in.', cards: [
      { n: 'Resource owner', p: 'You, the owner of the data.', t: 'Approves or denies on a consent screen.' },
      { n: 'Client', p: 'The app that wants access.', t: 'A calendar app registered with a client ID.' },
      { n: 'Authorization server', p: 'The login service that checks you and hands out tokens.', t: 'Signs the user in, asks for consent, issues tokens. The university login.' },
      { n: 'Resource server', p: 'Where your data actually lives.', t: 'Hosts the protected API and checks tokens. The grades API.' }
    ] },
    { t: 'JWT and OpenID Connect', lead: 'A signed pass, and “Sign in with Google”.', cards: [
      { n: 'JWT', a: 'JSON Web Token', p: 'A pass with facts written on it, such as who you are and when it expires. It is stamped so nobody can alter it, but anyone can read it.', t: 'Three parts: header.payload.signature. Signed, not encrypted, so never put secrets in it.', e: 'It travels as <code>Authorization: Bearer eyJ...</code>' },
      { n: 'OpenID Connect', a: 'OIDC', p: 'The “Sign in with Google” idea: it tells an app who you are, using a service you already trust.', t: 'An identity layer on top of OAuth 2.0 that adds an ID token, so the app learns who logged in.', u: 'OAuth answers what the app may do. OIDC answers who the user is.' }
    ] }
  ],
  'refactor-why': [
    { t: 'What refactoring is', lead: 'Tidying code without changing what it does.', cards: [
      { n: 'Refactoring', p: 'Like tidying a kitchen. Everything still works and you still cook the same food, but now you can find things.', t: 'Changing the internal structure of software to make it easier to understand and cheaper to modify, without changing its behaviour.', u: 'When the same code appears a third time, before adding a hard feature, while fixing a hard bug, and in code review.', ul: 'Do it' },
      { n: 'When not to', p: 'Do not do it right before a deadline, or when the code is so bad that rewriting is easier.', t: 'The benefit comes after the deadline, and a rewrite can be cheaper than a clean-up.' }
    ] }
  ],
  'refactor-catalog': [
    { t: 'Three techniques for tidying a method', lead: 'These come from the “composing methods” part of your syllabus.', cards: [
      { n: 'Extract Method', p: 'Cut a chunk out of a long method, give it its own name, and call it instead.', t: 'A fragment of code becomes a new method named for its purpose.', u: 'A long method, or a block with a comment saying what it does.', e: '“// factorial” becomes <code>factorial(n)</code>.' },
      { n: 'Inline Method', p: 'The opposite. If a tiny method is pointless, paste its body back where it is called.', t: 'The method body goes into the caller and the method is removed.', u: 'A method that only says what the line already says.' },
      { n: 'Introduce Explaining Variable', p: 'Give a confusing calculation or condition a clear name.', t: 'Put part of a complex expression into a well-named variable.', u: 'A hard-to-read condition.', e: '<code>boolean isLargeOrder = total &gt; 5000;</code>' }
    ] },
    { t: 'Two bigger techniques', lead: 'For methods and classes that have grown too big.', cards: [
      { n: 'Replace Method with Method Object', p: 'A huge method with many tangled variables becomes its own small class, so you can finally split it up.', t: 'The method becomes a class and its local variables become fields. Then you use Extract Method inside it.', u: 'You cannot use Extract Method because too many local variables are in the way.' },
      { n: 'Extract Class', p: 'A class doing two jobs becomes two classes, each doing one.', t: 'Move a group of related fields and methods into a new class and let the old one use it.', u: 'A class with too many fields, or unrelated methods.', e: 'A Customer class with billing and address formatting becomes Customer, Billing and AddressFormatter.' }
    ] }
  ]
};
if (typeof module !== 'undefined') module.exports = { EZ: EZ };
