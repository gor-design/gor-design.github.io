# Handoff

Notes for whoever (person or AI agent) continues this project on another computer.
Read [README.md](README.md) first for the file structure and how to edit content.

## Where things stand (17 December 2026)

- Live site: https://gor-design.github.io/
- Repo: https://github.com/gor-design/gor-design.github.io (public, branch `main`)
- Every push to `main` publishes to the live site through `.github/workflows/deploy.yml`.
  There is no staging step, so check changes locally and get the owner's OK before pushing.
- No work is known to be unfinished.

## Set up on a new computer

Needs Git and Node.js 18 or newer (the deploy uses Node 22).

```bash
git clone https://github.com/gor-design/gor-design.github.io.git
cd gor-design.github.io
npm ci
npm run dev
```

Pushing needs a GitHub sign-in with write access to the repo. With GitHub's `gh` tool:

```bash
gh auth login --hostname github.com --git-protocol https --web --scopes workflow
```

The `workflow` scope is needed to push changes to the deploy workflow.

Git identity is set per clone, so set it again. The repo is public, and commits so far use
GitHub's no-reply address to keep the owner's real email out of the history:

```bash
git config user.name "Gor Karapetyan"
git config user.email "370236412+gor-design@users.noreply.github.com"
```

## Things to know

- **The repo name must stay `gor-design.github.io`.** The short address depends on it.
- **Asset paths are relative.** `base: './'` is set in `vite.config.js`; write
  `assets/...` in the code, never `/assets/...`.
- **Almost everything is in `src/Portfolio.jsx`**, with inline styles. Values that change by
  screen size are computed in `renderVals()` from the page width:
  phone is under 720px, tablet is 720 to 1023px, desktop is 1024px and up.
- **Sections fade in on scroll.** When taking screenshots, scroll to the section and wait a
  few seconds, or it can look empty.
- There are no automated tests. Check with `npm run build` and by looking at phone, tablet
  and desktop widths.

## Design decisions made so far

| Area | Current state |
| --- | --- |
| Hero "Open to new opportunities" dot | Lighter green `#4ADE80`, including its pulse |
| Other green accents, such as the Profile card's status dot | Still `#1E9E5A`; only the hero dot was asked for |
| "Selected work" cards | Sideways scroll. Lined up with the games grid from 464px up: 4 visible on desktop, 3 on tablet, 2 on large phones. Below 464px about 1 and a half show (`cardW`) |
| "Games I helped build" | 4 per row on desktop, 3 on tablet, 2 on phone (`gCols`). Cards use the same tinted gradient as "Selected work" (`tintBg`), from each game's `bgTint` |
| Profile | Skills list sits full width below the intro and card, so the card has no empty space. Skill text is right-aligned on tablet and desktop, left-aligned on phone. Each group title has a 20px accent line icon (the third item in `skillGroups`) |
| Header contact icons | Call then email at every size, 16px apart (22px icons, 38px wide tap areas). Below 720px the menu button follows. Main menu gap goes from 20px at 720px to 32px at 780px and up |
| Footer email and phone | 16px on all sizes, no icons on the left; copy and call buttons stay on the right |
| Gap between home page sections | 160px on desktop, 80px on tablet and phone (`secY`) |
| Hero bottom padding and Swob case study chapters | 80px on all sizes (`caseY`) |
| Design principle cards ("How I think") | Always equal height: equal grid rows on tablet and desktop, 92px closed cards on phone. On tablet and desktop the panel beside them also keeps one fixed height for all five options |
| Gap between blocks inside one section (Profile, "How I think") | 80px on desktop, 24 to 32px on tablet and phone (`subGap`) |
| Section titles with intro text ("How I think", Profile, Swob case study chapters) | Title and text share one 800px max width on tablet; phone and desktop keep their own widths (`headW`) |
| Divider lines | 1px, `#282829` (`divider`, color from the theme's `line`). The lines above section titles are 1px in the primary color (`titleDivider`). The cream Experience card keeps its own 1px dividers (`dividerLight`) so they show on a light background |
| Hero buttons | From 464px up: side by side at one fixed, equal width (the longer label plus 24px on each side). Below 464px: stacked, each filling the row (`smallPhone`, `heroBtns`) |
| CV | "Download résumé" and "CV" both open `public/assets/Gor-Karapetyan-CV.pdf`. To update the CV, replace that file and keep its name |
| Experience | Double Coconut is split into Junior, Mid-Level and Senior, each collapsible. A row with no bullets shows no arrow and does not open. Wording matches the owner's CV; keep both in sync |
| Page grid | Header, hero and all sections share the same side edges: 1240px of content plus `padX` on each side |
| "AI accelerates / I decide" cards | Both cards keep one fixed height for all five stages: every stage's text is stacked in the same grid cell and only the selected one is visible. The stage cards and these cards share one grid with equal rows, so all are the same height on every screen (134px on desktop). "AI role" sits beside "I decide" on tablet and desktop, and at the bottom of the card on phone |
