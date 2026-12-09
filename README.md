# CSE 3421 Software Engineering: midterm guide

**A step-by-step study guide for the CSE 3421 midterm at United International University. Every idea is explained simply, with the exam wording built in, before the exam details. It has the real questions from eleven past midterms with answers, side-by-side comparisons, and simulators you can practise in.**

### [Open the guide: spicyfalcon619.github.io/cse3421-se-guide](https://spicyfalcon619.github.io/cse3421-se-guide/)

[![Live site](https://img.shields.io/badge/live%20site-open%20the%20guide-2F5BD3)](https://spicyfalcon619.github.io/cse3421-se-guide/)
[![Test and deploy](https://github.com/SpicyFalcon619/cse3421-se-guide/actions/workflows/pages.yml/badge.svg)](https://github.com/SpicyFalcon619/cse3421-se-guide/actions/workflows/pages.yml)
![Pages](https://img.shields.io/badge/pages-37-8EADFF)
![Diagrams](https://img.shields.io/badge/diagrams-32-6B5BD3)
![Past questions](https://img.shields.io/badge/past%20questions-99-2D766E)
![Comparison tables](https://img.shields.io/badge/comparison%20tables-43-A4640A)

It needs nothing else: no lecture slides, no sign-up, no install. Open the link and start at the first topic.

![The start page](docs/screenshots/start.png)

## Quick links for the exam

| I want to&hellip; | Go to |
| --- | --- |
| Learn a topic from zero | [Process models](https://spicyfalcon619.github.io/cse3421-se-guide/#waterfall) (with [requirements](https://spicyfalcon619.github.io/cse3421-se-guide/#requirements)), [Git](https://spicyfalcon619.github.io/cse3421-se-guide/#git-concepts), [API](https://spicyfalcon619.github.io/cse3421-se-guide/#api-basics), [Security](https://spicyfalcon619.github.io/cse3421-se-guide/#sec-basics), [Refactoring](https://spicyfalcon619.github.io/cse3421-se-guide/#refactor-why) |
| See the real exam questions | [By topic](https://spicyfalcon619.github.io/cse3421-se-guide/#q-topic), [by trimester](https://spicyfalcon619.github.io/cse3421-se-guide/#q-trimester), [the last five trimesters](https://spicyfalcon619.github.io/cse3421-se-guide/#q-last5) |
| Judge between two things | [All comparisons](https://spicyfalcon619.github.io/cse3421-se-guide/#compare) |
| Practise Git commands | [Git terminal](https://spicyfalcon619.github.io/cse3421-se-guide/#git-lab) |
| Sit a timed paper | [Mock midterm](https://spicyfalcon619.github.io/cse3421-se-guide/#mock) |
| Revise the night before | [Revision sheet](https://spicyfalcon619.github.io/cse3421-se-guide/#cheat) |

## How each topic is taught

All the slides of a topic are visible by default, so you can scroll through them or jump with the numbered buttons. A switch at the top shows one slide at a time instead (Previous and Next, or the arrow keys), and the choice is remembered. Each topic has four parts:

1. **Understand it**: one idea per card, explained simply the way a teacher would say it, with the exam terms, when to use it and an example woven in, plus a drawn diagram wherever a picture makes it click (32 of them: the Scrum sprint, the four places a file passes through in Git, merges, reset against revert, the spiral, security attack flows, OAuth, Extract Method and more). This covers every concept: each model, each XP practice, each Scrum role and event, each Git command, each API style, each attack, each refactoring technique.
2. **Compare**: side-by-side tables that make things easy to judge: all seven process models, all six API styles, every attack, merge types, revert against reset, push against pull, verification against validation, and more.
3. **Exam details**: the fuller tables and the wording the exam wants, ending with a **Strengths and weaknesses** slide for every method and tool (each point marked as coming from your slides or being a standard textbook point).
4. **Finish**: In short, Check yourself, and the real exam questions on that topic with answers.

![A topic: each idea explained simply](docs/screenshots/understand.png)

![A diagram: one Scrum sprint](docs/screenshots/diagram.png)

![Side-by-side comparison of all seven process models](docs/screenshots/compare.png)

## What is inside

| Topic | What it covers |
| --- | --- |
| Process models and requirements | Waterfall, iterative and incremental, Agile, XP (all twelve practices), Scrum, Kanban, Scrumban, Spiral, how to choose one for a scenario, and requirements: functional and non-functional, elicitation, specification, verification and validation, BRS, FRS and SRS |
| Git and GitHub | Version control, every exam command, branches and merging, undoing, remotes, and how to write the Q1 answer |
| API | What an API is, REST, GraphQL, WebSocket, gRPC, SOAP, RPC |
| Web and application security | CIA and the principles, logins and passwords, every attack the papers name, SQL injection, XSS, CSRF, OAuth 2.0, JWT, OpenID Connect |
| Code refactoring | What it is, and the five techniques on the syllabus: Extract Method, Inline Method, Introduce Explaining Variable, Replace Method with Method Object, Extract Class |
| Questions | All eleven midterms, Spring 2023 to Summer 2026, with answers, plus a table of what repeats in the last five |

Final-half topics (design patterns, architecture, testing, ethics, project management) are deliberately left out. Past questions that need techniques outside the syllabus, or that ask about software documentation (no longer examined), are flagged "not in your syllabus".

## Simulators

- **Git terminal**: a working Git in the browser, with a live file list and a commit graph. It checks eleven past Q1 tasks by the final state of the repository, so any valid order of commands passes.
- **Kanban board** with a WIP limit and flow numbers, and a **spiral model** walk-through.
- **Scenario trainers** for process models, XP practices, Scrum events and artifacts, requirements, attacks and security principles, using the real story texts.
- **HTTP inspector**, **JWT workbench** (real HS256 through the browser's crypto API) and an **OAuth** sequence stepper.
- **Refactoring lab**: five easy warm-ups (one for each technique, on student marks, a cinema ticket, a salary slip and an address), then eight real exam questions. Every model answer is compiled and shown to print exactly what the original code printed.
- **Quiz** and a **mock midterm** (90-minute clock, a fresh paper each time, self-marking).

![The Git terminal checking a past paper task](docs/screenshots/git-terminal.png)

![What repeated in the last five trimesters](docs/screenshots/questions.png)

## Honest notes on the content

- Only the Summer 2025 paper has an official solution. Every other model answer is worked out from the lecture slides and standard definitions, and is labelled as such.
- There is no lecture deck for requirements, and the slides do not name phishing, keyloggers, logic bombs, ransomware and similar attacks that the papers ask for. Those pages use standard definitions and say so.
- Spring 2024 Q3a refers to a figure that is not in the paper text this guide was built from; that answer says so.
- Pages marked "practice" are stories written for this guide, not taken from a paper.
- If your lecturer words something differently from the guide, trust the lecturer.

## Build and test

```
python build.py               # writes dist/index.html
node tests/git.test.js
node tests/git-tasks.test.js
node tests/refactor.test.js   # compiles every model answer and compares output with the original code (needs javac)
node tests/site.test.js       # data, links, widgets, and every question of every paper resolves to an answer
```

Pushing to `main` runs the workflow: all tests, the build, then deploy to GitHub Pages. The whole site is one self-contained HTML file with no dependencies to install.

## Layout

```
src/shell.html          page frame and navigation
src/pages/*.html        the lessons (each beat becomes a slide)
src/deck.js             turns lessons into slide decks
src/data-ez.js          the plain-language explanation cards: every concept explained simply
src/data-cmp.js         the side-by-side comparison tables
src/data-pc.js          the strengths and weaknesses slides
src/figs.js             the 32 diagrams, drawn as SVG that follows the theme
src/data-papers.js      every question of the eleven papers, pointing at its answer
src/widgets-*.js        the simulators and the question and comparison browsers
src/git-engine.js       the Git engine
src/data-*.js           tasks, scenarios, quiz, theory, refactoring data
src/style.css, se.css   design system and widget styles
src/ui.js               navigation, progress, themes
docs/screenshots/       the images used in this README
```

Progress ticks, the theme and your refactoring drafts are stored in your own browser only.

## Related

- [CSE 3811 Artificial Intelligence guide](https://spicyfalcon619.github.io/cse3811-ai-guide/): search, CSP and games with visualisers and solved midterms.
- [CSE 3313 Computer Architecture guide](https://spicyfalcon619.github.io/cse3313-ca-guide/): MIPS, performance and arithmetic, with runnable listings.

Made by [Ahmad Maruf Hossain](https://github.com/SpicyFalcon619), CSE, United International University.
