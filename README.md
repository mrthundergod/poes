# Thundergod Tools

Home page for my fan-made browser tools.

**Live site:** https://mrthundergod.github.io/poes/ (will move to https://poe.mrthundergod.com once the domain is set up)

## Tools
| Section | Tool | Path |
|---|---|---|
| Path of Exile | Atlas Tree Planner | [`tools/atlas-planner/`](tools/atlas-planner/) |
| Path of Exile | Timeless Jewel Calculator | [`tools/timeless-jewels/`](tools/timeless-jewels/) |

## Adding a tool
1. Put the tool in `tools/<slug>/` with its own `index.html`. Use relative paths for its files.
2. Add an entry to the right section in [`tools.js`](tools.js) (`status: 'live'`). Add a new section object for a new game.
3. Commit and push. GitHub Pages serves it at `/tools/<slug>/`.
