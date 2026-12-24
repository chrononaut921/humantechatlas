# Human Tech Atlas: rules for every session

A free public website explaining what research shows about how technology (social media, messaging, AI chatbots) changes how people think, feel, relate and see the world. Domain: humantechatlas.org. Owner: Cristian. Read `docs/spec.md` for the full vision and decisions.

## Non-negotiable rules

1. **Integrity is the product.** A wrong or overstated claim is worse than a missing page.
2. **Pages rest on reviews** (meta-analyses, systematic reviews, consensus reports) that have been **read in full**. Single studies appear only as examples ("one experiment found…"), never as the basis for a claim.
   - **Sources beyond peer review are allowed, with a visible label.** Preprints get `<span class="tag">Not yet peer reviewed</span>`. Studies that a technology company did, paid for or took part in (including one author employed by a company or owning the tool) get `<span class="tag">Company research</span>`. For every source ask: who paid, can others check it, has anyone repeated it? A headline claim needs at least one independent source.
   - **Advertisements, headlines and social media posts are never evidence.** They can open a page as something the reader recognises.
3. **Never publish from an abstract alone.** In a draft, mark it visibly ("abstract read"). Before a page leaves draft, read it in full or remove it. For paywalled papers, ask the authors or leave them out.
4. **Cause = randomised experiment**, and only for what it measured, over the time it lasted. Surveys show links. Untested mechanisms are labelled "proposed".
5. **A null result is "no clear difference"**, never "the same" or "just as much".
6. **Search for counter-evidence for every headline claim** before writing it. Twice this project, a confident "surprise" turned out false.
7. **Codex checks every page and every plate before publishing**, both facts and design: `scripts/codex_check.sh <page> [screenshots]`. Fix what holds up. Run it again after big changes. Do not skip this step, even for "small" visual changes.
8. Treat Codex as a sparring partner. It can be wrong too; verify its claims before applying them.

## Tone and audience

- For curious people who like to read and browse. Educational and explanatory, with **no personal voice or personality**.
- Never shaming. Benefits get space too. Don't frame questions as if decline were already proven.
- Plain English. No jargon without a one-line explanation.

## Page format (template: `site/pages/scrolling.html`)

1. Coloured band with breadcrumb and question title.
2. An opening scene in italics: a moment the reader recognises.
3. **The short answer**: a ruled list (`.ledger`), 3–4 findings, each with a mark: ● tested, ◐ link or partial, ○ not shown.
4. Sections with a small label (`.kick`): one idea each ("The surprise", "Over what time?", "Chicken or egg?").
5. **One plate** (`.plate`): the page's signature visual, built from the finding itself. The frame is always the same: "Plate N", an italic title, a source footer. Plates are catalogues (Plate 1) or measurements (Plate 2, dot-and-whisker with confidence intervals). Drawings have equal visual weight; evidence is shown only by marks and labels.
6. **What you can try**: `.trylist`, each item with its own evidence mark.
7. **Go deeper**: folded `<details class="more">` for myths, By age, sources (each marked "read in full" or "abstract read"), and method.
8. Version line ("Version 0.x, draft · Not yet expert-reviewed").

Keep pages short: about half of what feels necessary. No rounded card grids, pastel categories or generic dashboard look.

## Design system

- Fonts (self-hosted in `site/fonts`): Space Grotesk (headings), Newsreader italic (questions, captions), Inter (body).
- Territory colours: Attention #FF5B3A, Emotions #2F5BEA, Relationships #FFCB45, Beliefs #1F8A62, Society #B78CF2, Your choices #1A1916. Use them only for territories, never as evidence colours.
- No tracking, no cookies, no external requests.
- No people in illustrations.

## Files

- `site/_top.html`: head, global styles and header. `site/_bottom.html`: footer and all JavaScript (routing, data arrays).
- `site/pages/*.html`: one file per page (a `<section class="view" id="v-NAME">`). `site/pages/ORDER` sets their order.
- Routing uses hashes (`#home`, `#scroll`, `#scrolling`, `#stop`). Add a new page to `ORDER`, the `V` array in `_bottom.html`, the anchor detection, and the `H` array (scrolling questions) if it belongs to that set.
- `docs/`: spec, roadmap, page checklist, Codex prompt. `research/`: evidence notes per page.

## Commands

- Build: `python3 scripts/build.py`. This writes `dist/index.html` and an offline single file, `dist/Human Tech Atlas.html`.
- Screenshots and JavaScript errors: `python3 scripts/screenshot.py scrolling stop`.
- Independent check: `scripts/codex_check.sh stop dist/shots/stop-desktop.png`.
- Commit after each finished step, with a clear message.

## How to work

One page per session. Follow `docs/page-checklist.md` step by step and tick off each step. Keep `research/<page>.md` up to date with every source and what was read. At the end of the session, update `docs/roadmap.md`.

## Saving usage

- One task per session. When a page or task is done, remind the user to type `/clear` before the next one.
- Always show a short plan first and wait for the user's "ok" before doing big work.
- Research: at most 2–3 reviews per page, plus at most 3 example studies. Do not read more unless asked.
- Read only the parts of files needed, not whole files when a section is enough.
- For routine work (layout fixes, building, commits, small text edits), tell the user to switch to a lighter model with `/model`.
- Use Codex (`scripts/codex_check.sh`) for checks: it does not use the user's Claude limit.
- At the start of each session and after each finished page, remind the user to check `/usage`.
- If a task is getting much bigger than planned, stop and ask the user before continuing.
