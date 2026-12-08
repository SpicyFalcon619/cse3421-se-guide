# CSE 3421 Software Engineering: midterm guide

A step-by-step study guide for the CSE 3421 midterm at United International University, with the real past-paper questions and answers, and simulators for free practice.

Live site: https://spicyfalcon619.github.io/cse3421-se-guide/

## How it works

Every topic is a short **slide deck**, and the guide is fully self-contained: you do not need the lecture slides. All the slides of a topic are visible by default, so you can scroll through them or jump with the numbered buttons. A switch at the top of each topic shows one slide at a time instead (Previous and Next, or the arrow keys), and the choice is remembered. Each deck has four parts:

1. **Understand it**: one idea per card, in everyday words first, then the technical meaning, when to use it, and an example (for every concept: each model, each XP practice, each Scrum role and event, each Git command, each API style, each attack, each refactoring technique).
2. **Compare**: side-by-side tables that make the things easy to judge (all seven models, all six API styles, every attack, merge types, revert against reset, push against pull, verification against validation, and more: 43 tables).
3. **Exam details**: the fuller tables and the wording the exam wants.
4. **Finish**: In short, Check yourself, and the real exam questions on that topic with answers.

| Part | Pages |
| --- | --- |
| Process models | Waterfall, Agile, XP, Scrum, Kanban and Scrumban, Spiral, choosing a model |
| Requirements | Requirements engineering, software documentation |
| Git | Concepts, commands, branches, undoing, remotes, writing the answer, a working terminal |
| API | What an API is, REST, GraphQL, WebSocket, gRPC, SOAP, RPC, an HTTP inspector |
| Security | CIA and principles, authentication, attacks, OAuth, JWT, OIDC, a JWT workbench |
| Refactoring | What it is, and the five techniques on the syllabus, with a lab |
| Questions | All eleven midterms (Spring 2023 to Summer 2026): by topic, by trimester, and the last five trimesters with a "what repeats" table |
| Practice | Scenario trainer, quiz, timed mock midterm, every comparison on one page, one-page revision sheet |

Final-half topics (design patterns, architecture, testing, ethics, project management) are deliberately left out. Refactoring is limited to the lecturer's list: Extract Method, Inline Method, Introduce Explaining Variable, Replace Method with Method Object and Extract Class. Past questions that need other techniques are flagged "not in your syllabus".

## Simulators

- **Git terminal**: an in-browser Git engine with a live file list and commit graph. It checks eleven past Q1 tasks by the final state of the repository, so any valid order of commands passes.
- **Kanban board** with a WIP limit and flow metrics, and a **spiral model** walk-through.
- **Scenario trainers** for process models, XP practices, Scrum events and artifacts, documentation types, attacks and security principles, using the real story texts.
- **HTTP inspector**, **JWT workbench** (real HS256 through the browser's crypto API) and an **OAuth** sequence stepper.
- **Refactoring lab**: eight real exam questions with model answers that are compiled and shown to print exactly what the original code printed.
- **Quiz** and a **mock midterm** (90-minute clock, a fresh paper each time, self-marking).

## Honest notes on the content

- Only the Summer 2025 paper has an official solution. Every other model answer is worked out from the slides and standard definitions, and is labelled as such.
- There is no slide deck for requirements or documentation in the course folder, and the slides do not name phishing, keyloggers, logic bombs, ransomware and similar attacks that the papers ask for. Those pages use standard definitions and say so.
- Spring 2024 Q3a refers to a figure that is not in the paper text this guide was built from; that answer says so.
- Pages marked "practice" are stories written for this guide, not taken from a paper.

## Build and test

```
python build.py               # writes dist/index.html
node tests/git.test.js
node tests/git-tasks.test.js
node tests/refactor.test.js   # compiles every model answer and compares output with the original code (needs javac)
node tests/site.test.js       # data, links, widgets, and every question of every paper resolves to an answer
```

Pushing to `main` runs the workflow: all tests, the build, then deploy to GitHub Pages.

## Layout

```
src/shell.html          page frame and navigation
src/pages/*.html        the lessons (each beat becomes a slide)
src/deck.js             turns lessons into slide decks (Understand it, Exam details, Finish)
src/data-ez.js          the plain-language slides: every concept in everyday words and technical terms
src/data-cmp.js         the side-by-side comparison tables
src/data-papers.js      every question of the eleven papers, pointing at its answer
src/widgets-papers.js   the question browsers (by topic, by trimester, inside each deck)
src/git-engine.js       the Git engine
src/data-*.js           tasks, scenarios, quiz, theory, refactoring data
src/widgets-*.js        the simulators
src/style.css, se.css   design system and widget styles
src/ui.js               navigation, progress, themes
```

Progress ticks, the theme and your refactoring drafts are stored in your own browser only.
