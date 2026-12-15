# Human Technology Atlas (working title)

A free public website about what research shows on how technology changes how we think, feel, relate and see the world.

## Start here
1. Open this folder in Claude Code (`cd` here, then `claude`). Claude reads `CLAUDE.md` automatically.
2. First time only: `git init && git add -A && git commit -m "Start: two Scrolling pages, plates, process"`
3. First time only, for screenshots: `pip3 install playwright && python3 -m playwright install chromium`
4. Ask Claude, for example: "Next page from the roadmap, follow the checklist."

## Build
`python3 scripts/build.py` → `dist/index.html` (for publishing) and `dist/Human Technology Atlas.html` (a single file to open offline).

## Where things are
- `CLAUDE.md`: rules for every session
- `docs/spec.md`: vision and decisions · `docs/roadmap.md` · `docs/page-checklist.md`
- `site/pages/`: one file per page · `research/`: sources per page
- Evidence tables and topic lists also live in claude.ai (Project "AI and safety"): the Sheets "Scrolling evidence table" and "Topics by life stage".
