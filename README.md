# Rank One

Rank One is a daily search-ranking puzzle. One fictional website, one target query, and five edits stand between you and the top of the results.

## Play

Open `index.html` in a browser. For a local web address, run from this folder:

```sh
python -m http.server 8765 --bind 127.0.0.1
```

Then open [the local game](http://127.0.0.1:8765/).

1. Inspect the results and your page audit.
2. Preview an edit card. Play it to spend a move and see how the results change.
3. Play five different edits. Your best position is your score. Answer selection and AI citation are bonus outcomes.

The daily board changes at midnight Manila time. The calendar has 1,047 distinct topics, with seven handcrafted boards and 1,040 specific search queries. Everyone gets the same topic each day. Every topic appears once before the pool reshuffles, and the same topic never appears on consecutive days. Your daily progress and completed score are saved in the current browser when local storage is available. Practice uses its own replayable board.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Game screen and markup |
| `styles.css` | Responsive layout and visual design |
| `puzzles.js` | Seven handcrafted daily boards and a practice board |
| `topics.js` and `topic-puzzle.js` | Topic catalog and puzzle variations |
| `rules.js` | Date rotation, edit combinations, and scoring |
| `game.js` | Interaction, evidence views, progress, and sharing |
| `build.cjs` and `vercel.json` | Static build and Vercel project settings |
| `verify.cjs` | Solver and regression checks |

The game uses plain HTML, CSS, and JavaScript. It runs without an API or build step. Positions, answer selections, and citations come from the game’s authored simulation.

Run `node verify.cjs` after editing a board. The solver checks every set of up to five moves and verifies that each board has multiple winning routes and a route that earns both bonuses.

## Deploy on Vercel

Import the GitHub repository into Vercel and use the repository root as the project directory. The committed settings select the Other framework preset, skip dependency installation, run `node build.cjs`, and serve `dist`. The game uses browser storage and needs no environment variables.

To preview the same output locally, run `node build.cjs` and then `python -m http.server 8765 --bind 127.0.0.1 --directory dist`.
