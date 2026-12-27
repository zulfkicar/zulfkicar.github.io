# Zulfiqar Ali’s Portfolio

[Visit the site](https://zulfkicar.github.io/) · [Browse projects](https://zulfkicar.github.io/workbench/) · [Engineering case studies](https://zulfkicar.github.io/case-studies/)

I built this site so people could try a project and see how it works. You can play a move against my chess engine, compare two market declines or trace what happens when a reply goes from Slack to Jira.

The [workbench](workbench/) groups 13 projects by topic. Search by project name or technology. Each project page includes a demo or case study and a diagram. Select a part of the diagram to read what it does.

The workflow demos use simulated accounts. The workplace examples explain the systems without sharing company records. The financial projects show historical observations or clearly labelled examples.

## Run locally

From the repository root, run:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost](http://127.0.0.1:8000/). The site uses static files and needs no account or API key.

## Editing the site

- [Home page](index.html) and [featured projects](landing.mjs)
- [Project descriptions](workbench/content.mjs) and [project pages](workbench/project-page.mjs)
- [Case studies](case-studies/README.md) and [market study](crash-lab/README.md)

The current landing page and workbench are maintained directly. The older collection scripts are not the source for these pages.

## Checks

```sh
node scripts/check-site.mjs
node scripts/test-workbench.mjs
node scripts/test-portfolio.mjs
npm --prefix crash-lab test
```

These check links, navigation, diagrams, themes and market calculations. GitHub Pages serves the repository root on `main`.
