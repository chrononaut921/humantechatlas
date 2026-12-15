# Checklist: one new page

Copy this list into `research/<page>.md` and tick off each step.

## 1. Research
- [ ] Write the question in plain words. Check that it doesn't presuppose harm.
- [ ] Search for reviews: meta-analyses, systematic reviews, consensus reports (for example National Academies, WHO). Note each one found.
- [ ] Read the 2–4 best reviews **in full**. Record in `research/<page>.md` for each: what was pooled, effect sizes with confidence intervals, study designs, populations, the authors' own limitations, and what was "read in full" vs "abstract read".
- [ ] Pick at most 3 single studies as examples (not as proof).
- [ ] For each candidate headline claim, **search for counter-evidence** (experiments that found nothing, replications, critiques).

## 2. Claims list
- [ ] Write the 3–4 short-answer claims, each with its mark (● tested / ◐ link or partial / ○ not shown), source and exact wording.
- [ ] Check every claim against the rules in `CLAUDE.md` (cause vs link, no "the same" for nulls, sample size per outcome, hints labelled as hints).

## 3. Page
- [ ] Build `site/pages/<page>.html` from the template (`scrolling.html`).
- [ ] Design the plate: what single picture is this finding? A catalogue or a measurement? Visual encoding must never claim more than the evidence.
- [ ] Wire up routing (`ORDER`, `V` array, anchor detection, `H` array if relevant).
- [ ] `python3 scripts/build.py` and `python3 scripts/screenshot.py <page>`: look at phone and desktop and fix layout problems. There must be no JavaScript errors.

## 4. Independent check
- [ ] `scripts/codex_check.sh <page> dist/shots/<page>-desktop.png`
- [ ] Verify each Codex point yourself, apply what holds up, and note what you rejected and why in `research/<page>.md`.
- [ ] After changes to claims or the plate, run the check again until there are no important issues.

## 5. Finish
- [ ] Every source in "Go deeper" is marked "read in full" or "abstract read".
- [ ] Commit. Update `docs/roadmap.md`.
- [ ] Copy `dist/Human Technology Atlas.html` wherever it's needed.
