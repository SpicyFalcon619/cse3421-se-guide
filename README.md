# CSE 3421 Software Engineering: midterm guide

A study guide for the CSE 3421 midterm at United International University, built as one static page with simulators for free practice.

Live site: https://spicyfalcon619.github.io/cse3421-se-guide/

## What it covers

Only what the midterm asks, taken from the lecture slides and the eleven past midterms (Spring 2023 to Summer 2026):

| Part | Pages |
| --- | --- |
| Process models | Waterfall, Agile, XP, Scrum, Kanban and Scrumban, Spiral, choosing a model |
| Requirements | Requirements engineering, software documentation |
| Git | Concepts, commands, branches, undoing, remotes, writing the answer, a working terminal |
| API | What an API is, REST, GraphQL, WebSocket, gRPC, SOAP, RPC, an HTTP inspector |
| Security | CIA and principles, authentication, attacks, OAuth, JWT, OIDC, a JWT workbench |
| Refactoring | Why and when, the technique catalogue, a lab on real exam code |
| Exam | All theory questions with model answers, scenario trainer, quiz, timed mock midterm, revision sheet |

Final-half topics (design patterns, architecture, testing, ethics, project management) are deliberately left out.

## Simulators

- **Git terminal**: an in-browser Git engine (init, clone, config, remote, add, commit, log, diff, branch, checkout, switch, merge with conflicts, reset, revert, push, pull, fetch). It draws the files and the commit graph, and checks eleven past Q1 tasks by the final state of the repository, so any valid order of commands passes.
- **Kanban board** with a WIP limit and flow metrics, and a **spiral model** walk-through.
- **Scenario trainers** for process models, XP practices, Scrum events and artifacts, documentation types, attacks and security principles, using the real story texts.
- **HTTP inspector**, **JWT workbench** (real HS256 through the browser's crypto API) and an **OAuth** sequence stepper.
- **Refactoring lab** with ten real exam questions and model answers that have been compiled with `javac`.
- **Quiz** and a **mock midterm** (90-minute clock, a fresh paper each time, self-marking).

## Honest notes on the content

- Only the Summer 2025 paper has an official solution. Every other model answer is worked out from the slides and standard definitions, and is labelled as such on the page.
- Your slide folder has no requirements or documentation deck, and the slides do not name phishing, keyloggers, logic bombs, ransomware and similar attacks that the papers ask for. Those pages use standard definitions and say so.
- Pages marked "practice" are stories written for this guide, not taken from a paper.

## Build and test

```
python build.py          # writes dist/index.html
node tests/git.test.js
node tests/git-tasks.test.js
node tests/refactor.test.js   # compiles every model answer if javac is installed
node tests/site.test.js
```

Pushing to `main` runs the workflow: all tests, the build, then deploy to GitHub Pages.

## Layout

```
src/shell.html        page frame and navigation
src/pages/*.html      the pages
src/style.css         design system (shared look with the AI guide)
src/se.css            widget styles
src/git-engine.js     the Git engine
src/data-*.js         tasks, scenarios, quiz, theory, refactoring data
src/widgets-*.js      the simulators
src/ui.js, ui-meta.js navigation, progress, themes
```

Progress ticks, the theme and your refactoring drafts are stored in your own browser only.
