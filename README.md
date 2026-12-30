# Zulfiqar Ali · Forecasting, algorithms and software

[Visit the site](https://zulfkicar.github.io/) · [Browse projects](https://zulfkicar.github.io/workbench/) · [Engineering case studies](https://zulfkicar.github.io/case-studies/)

I studied artificial intelligence at GIK and competed in the ICPC. My projects range from forecasting smog in Pakistan to finding a fair assignment of teams to debate rooms. This repository contains my portfolio site, including the interactive projects and engineering case studies.

The [selected projects](selected-projects.mjs) link to the experiments, notebooks and source code. For a practical example, [replay a smog warning](https://zulfkicar.github.io/smog-replay/warnings.html) or [trace a RISC-V program](https://zulfkicar.github.io/risc-v-processor/).

In [Forecasting](https://zulfkicar.github.io/#projects/forecast), [After the Freeze](https://github.com/zulfkicar/after-the-freeze) uses the first four hours of ICPC submissions to pick ten teams for a commentator to follow in the final hour. The [notebook](https://github.com/zulfkicar/after-the-freeze/blob/main/AfterTheFreeze.ipynb) shows the picks before revealing the results. [Household electricity forecasting](https://github.com/zulfkicar/household-electricity) tests evening demand probabilities and upper-bound allowances across 59 homes in six Pakistani cities, with an [executed notebook](https://github.com/zulfkicar/household-electricity/blob/main/expansion/catalogue.ipynb) and an offline CLI.

In [Vision & maps](https://zulfkicar.github.io/#projects/vision), my [VizWiz notebook](https://github.com/zulfkicar/photo-answerability/blob/main/study.ipynb) compares which questions a reviewer would see with and without the photograph. In [Algorithms](https://zulfkicar.github.io/#projects/algorithms), the [retail experiment](https://github.com/zulfkicar/learned-query-optimization#repeating-the-searches-in-later-weeks) shows how one search can change whether a learned estimate pays off.

The [workbench](workbench/) has a separate set of 13 demos and case studies. You can run them in the browser and inspect how each one works.

The workflow demos use simulated accounts. The workplace examples explain the systems without sharing company records. The financial projects show historical observations or clearly labelled examples.

## Run locally

From the repository root, run:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost](http://127.0.0.1:8000/). The site uses static files and needs no account or API key.

## Editing the site

- [Home page](index.html) and [featured projects](selected-projects.mjs) and [tab navigation](landing.mjs)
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
