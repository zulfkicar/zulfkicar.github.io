// Every project on the home page carries a visual abstract and direct links.
export const sections = [
  {
    "id": "systems",
    "name": "Data & systems",
    "items": [
      {
        "title": "Learned query optimization",
        "type": "Databases · Join ordering",
        "summary": "Held an exact join-order planner fixed across 11 estimators on 9 unseen query topologies and real SQLite retail searches. Lower tail row-count error still yielded worse plans on unseen shapes, and one query flipped a four-week replay.",
        "repo": "https://github.com/zulfkicar/learned-query-optimization",
        "open": "https://github.com/zulfkicar/learned-query-optimization#repeating-the-searches-in-later-weeks",
        "action": "See the comparison",
        "image": "retail-joins.svg",
        "alt": "Weekly join rows saved compared with frequency estimates: −64, +42, −18 and +166."
      },
      {
        "title": "Process monitoring",
        "type": "Event logs · Offer linkage",
        "summary": "Tested whether linking 1.2M bank loan events to specific offers improves incomplete-application prediction under strict temporal replay—then checked it by rewiring events to other offers while preserving timestamps and valid histories.",
        "repo": "https://github.com/zulfkicar/process-monitoring",
        "open": "https://github.com/zulfkicar/process-monitoring/blob/main/RESULTS.md",
        "action": "Compare offers",
        "more": "https://github.com/zulfkicar/process-monitoring/blob/main/FORECAST.md",
        "moreLabel": "Weekly notices",
        "image": "process-offers.svg",
        "alt": "Two loan offers sent on Monday with one cancelled: changing which offer was cancelled shifts the open offer age from 61 to 63 hours."
      },
      {
        "title": "ICPC Author Studio",
        "type": "Agentic AI · Problem authoring",
        "summary": "Local workspace combining a LangGraph multi-stage owner, persistent run ledger, adversarial oracle and mutation verification, and exact-snapshot human approval before exporting a DOMjudge package.",
        "repo": "https://github.com/zulfkicar/icpc-author-studio",
        "open": "https://github.com/zulfkicar/icpc-author-studio/blob/main/docs/ARCHITECTURE.md",
        "action": "Read architecture",
        "image": "author-studio-flow.svg",
        "alt": "ICPC Author Studio architecture connecting a LangGraph stage owner, run ledger, adversarial verification, and human-approved DOMjudge ZIP export."
      },
      {
        "title": "Retirement Audit",
        "type": "Temporal ledger reconciliation",
        "summary": "Reconciles monthly payroll deductions against annual GP Fund statements in the browser via Pyodide. Separates genuine new gaps from carried-forward differences and withholds deltas across missing or partial years.",
        "repo": "https://github.com/zulfkicar/sindh-retirement-audit",
        "open": "https://zulfkicar.github.io/sindh-retirement-audit/",
        "action": "Open the audit",
        "image": "retirement-audit-concept.svg",
        "alt": "Temporal ledger reconciliation diagram separating consecutive full fiscal years (verified zero variance) from missing or partial years (null new-gap guard)."
      },
      {
        "title": "Engineering at Baam",
        "type": "Production case studies",
        "summary": "Seven sanitized architecture write-ups covering Slack-to-ticketing sync, Durable Object support monitoring, resumable SQLite reconciliation audits, and Cloudflare Worker activity analytics.",
        "repo": "https://github.com/zulfkicar/zulfkicar.github.io/tree/main/case-studies",
        "open": "/case-studies/",
        "action": "Read case studies",
        "image": "baam-systems-flow.svg",
        "alt": "Production architecture at Baam: Cloudflare Workers, Durable Objects, SQLite checkpointed audits, and TiDB SQL analytics cutting Zapier tasks by 50%."
      }
    ]
  },
  {
    "id": "forecast",
    "name": "Forecasting & spatial",
    "items": [
      {
        "title": "Smog Replay",
        "type": "Air quality · Pakistan",
        "summary": "Compared 2,096 archived PM₂.₅ forecasts against reference monitors across four cities. At a 50% cutoff, the model caught 94% of continuing smog events but only 42% of new onsets.",
        "repo": "https://github.com/zulfkicar/smog-replay",
        "open": "https://zulfkicar.github.io/smog-replay/warnings.html",
        "action": "Explore warnings",
        "more": "https://zulfkicar.github.io/smog-replay/?lang=en&d=044&day=2024-08-01#ask",
        "moreLabel": "Ask about Lahore",
        "image": "smog-replay-concept.svg",
        "alt": "PM2.5 time-series crossing 75 micrograms per cubic meter, showing 94% continuation recall versus 42% new-onset recall across 2,096 forecasts."
      },
      {
        "title": "After the Freeze",
        "type": "ICPC · Event-stream replay",
        "summary": "Replayed three ICPC regionals with strict pre-freeze cutoffs and future-mutation tests to pick ten teams to watch in the final hour. Of 30 picks across three contests, 20 solved again.",
        "repo": "https://github.com/zulfkicar/after-the-freeze",
        "open": "https://github.com/zulfkicar/after-the-freeze/blob/main/AfterTheFreeze.ipynb",
        "action": "Read notebook",
        "more": "https://github.com/zulfkicar/after-the-freeze#a-commentator-has-ten-screens",
        "moreLabel": "Try the replay",
        "image": "final-hour.svg",
        "alt": "Of 30 teams selected, 20 solved again. Recent attempts alone would have found about 18 and solved count alone 13."
      },
      {
        "title": "Household electricity forecasting",
        "type": "LUMS REWD-P · Energy demand",
        "summary": "Audited 30.7M minute readings across 59 Pakistani homes in six cities. Holding out entire cities in turn, gradient boosting beat a seven-day baseline by 9.4% on Brier score and cut P90 shortfalls from 814 to 316 evenings.",
        "repo": "https://github.com/zulfkicar/household-electricity",
        "open": "https://github.com/zulfkicar/household-electricity/blob/main/expansion/catalogue.ipynb",
        "action": "Read notebook",
        "more": "https://github.com/zulfkicar/household-electricity/blob/main/expansion/FORECAST.md",
        "moreLabel": "Offline forecast",
        "image": "electricity-transfer.png",
        "alt": "Brier scores across six held-out Pakistani cities and calibration bins for evening electricity demand."
      },
      {
        "title": "Lahore sensor selection",
        "type": "Air quality · Spatial statistics",
        "summary": "Ranked 2,436 candidate sites for a new PM₂.₅ monitor and tested uptime-aware vs. spatial subset selection across 1,547 winter station-days. Population weighting shifted the top site 26 km to Shalamar.",
        "repo": "https://github.com/zulfkicar/lahore-sensor-selection",
        "open": "https://github.com/zulfkicar/lahore-sensor-selection/blob/main/Lahore.ipynb",
        "action": "View the maps",
        "image": "lahore-footprint.svg",
        "alt": "Twenty-eight Lahore air-quality monitors grouped spatially with two ten-sensor selection designs."
      },
      {
        "title": "Indus River change",
        "type": "Satellite imagery · Missing-data bounds",
        "summary": "Compared monthly satellite water maps from 2000 to 2019 across four stretches of the Indus. Instead of silently imputing missing pixels, computed worst-case bounds proving at least 27.53 km² of water loss at Chashma.",
        "repo": "https://github.com/zulfkicar/indus-river-change",
        "open": "https://zulfkicar.github.io/indus-river-change/",
        "action": "Compare maps",
        "image": "indus-change.png",
        "alt": "Surface water gained and lost between 2000 and 2019 at four sites along the Indus River."
      },
      {
        "title": "Market declines",
        "type": "Crash Lab · Dated snapshots",
        "summary": "Interactive historical comparison of 17 US and Pakistan market drawdowns, checking how often warning signals misfire in quiet months without hiding missing coverage or censored horizons.",
        "repo": "https://github.com/zulfkicar/zulfkicar.github.io/tree/main/crash-lab",
        "open": "/crash-lab/",
        "action": "Compare declines",
        "image": "crash-lab-concept.svg",
        "alt": "Historical drawdown curve comparing pre-crash warning signals against quiet-month misfires with strict lag and censored incomplete horizons."
      }
    ]
  },
  {
    "id": "vision",
    "name": "Vision & algorithms",
    "items": [
      {
        "title": "DentalAI",
        "type": "BS AI Final-Year Project · GIK & AKUH",
        "summary": "Locates 19 cephalometric landmarks with Swin/ConvNeXt ensembles, client-side DICOM allowlist rebuilding (stripping metadata and masking high bits before upload), pixel-hash overlap checks, and live angle recalculation.",
        "repo": "https://github.com/zulfkicar/DentalAI",
        "open": "https://huggingface.co/spaces/zulfkicar/DentalAI",
        "action": "Try the workbench",
        "image": "dentalai-concept.svg",
        "alt": "DentalAI concept: browser Part 10 DICOM allowlist rebuilder, pixel-hash cohort checks, four-model Swin/ConvNeXt ensemble, and ANB sensitivity where a 2.5 mm A-point edit flips Class II to Class I."
      },
      {
        "title": "Visual question answerability",
        "type": "VizWiz · Assistive multimodal AI",
        "summary": "Trained 20 classifiers on 20,523 VizWiz requests to prioritize unanswerable photographs taken by blind users. In 863 reviews, SigLIP caught 710 unanswerable cases versus 518 for text alone.",
        "repo": "https://github.com/zulfkicar/photo-answerability",
        "open": "https://github.com/zulfkicar/photo-answerability/blob/main/study.ipynb",
        "action": "Read notebook",
        "image": "vizwiz-review.svg",
        "alt": "Of 863 requests flagged for review, 518 were unanswerable with E5, 673 with CLIP, and 710 with SigLIP."
      },
      {
        "title": "BP Draw",
        "type": "Combinatorial optimisation",
        "summary": "Joint min-cost flow and Hungarian solver for British Parliamentary debate pairings, reducing repeat-position cost by 7.4% across 96 simulated rounds and computing exact uniform draw odds over all minimum-cost solutions.",
        "repo": "https://github.com/zulfkicar/bp-draw",
        "open": "https://github.com/zulfkicar/bp-draw/blob/main/FINDINGS.md",
        "action": "See the findings",
        "image": "method.svg",
        "alt": "Ten optimal debate draws give two tied teams 40% and 60% promotion chances due to seating constraints in the other room."
      },
      {
        "title": "Between Moves",
        "type": "Game tree search · Web Worker",
        "summary": "Playable browser chess engine with alpha-beta pruning, transposition tables, exact 3-piece tablebases, and an inspectable search explorer showing candidate replies and pruning bounds.",
        "repo": "https://github.com/zulfkicar/between-moves",
        "open": "/playground/chess/",
        "action": "Play chess",
        "image": "chess-search-concept.svg",
        "alt": "Alpha-beta minimax search tree showing the principal variation, beta-cutoff pruned subtree, transposition table cache hit, and exact endgame tablebase lookups."
      }
    ]
  },
  {
    "id": "coursework",
    "name": "Coursework · GIK",
    "items": [
      {
        "title": "Plant disease classification",
        "type": "AI-319 · Computer Vision",
        "summary": "Evaluated ResNet-18 and a from-scratch CNN across 54,305 lab photos and 40,457 field photos. Supplying crop identity raised Mbeya field recognition from near-zero to 79.5% accuracy.",
        "repo": "https://github.com/zulfkicar/plant-disease-classification",
        "open": "https://github.com/zulfkicar/plant-disease-classification/blob/main/full/analysis.ipynb",
        "action": "Read notebook",
        "more": "https://github.com/zulfkicar/plant-disease-classification/tree/main/generalization",
        "moreLabel": "Field results",
        "image": "mbeya-predictions.png",
        "alt": "Field-photo plant disease classification results comparing unconditioned and known-crop recognition."
      },
      {
        "title": "RISC-V processor",
        "type": "CE-222 · Computer Organization",
        "summary": "Interactive single-cycle and five-stage pipelined RISC-V simulator with hazard detection and forwarding. Step through a 13-instruction countdown taking 22 pipelined cycles.",
        "repo": "https://github.com/zulfkicar/risc-v-processor",
        "open": "https://zulfkicar.github.io/risc-v-processor/",
        "action": "Run simulator",
        "image": "riscv-pipeline-concept.svg",
        "alt": "Five-stage RISC-V pipeline timing diagram showing IF, ID, EX, MEM, and WB stages, EX-to-EX data forwarding, and a hazard stall bubble across 22 cycles."
      },
      {
        "title": "Frequent itemset mining",
        "type": "CS-478 · Design & Analysis of Algorithms",
        "summary": "Benchmarked Apriori (natural vs. rare-first item ordering), SufRecInd, and Eclat across restaurant listings and chess boards—showing rare-first ordering nearly halved join proposals while keeping support checks identical.",
        "repo": "https://github.com/zulfkicar/frequent-itemset-mining",
        "open": "https://github.com/zulfkicar/frequent-itemset-mining/blob/main/study.ipynb",
        "action": "Read notebook",
        "image": "itemset-pruning.svg",
        "alt": "Frequent itemset pruning lattice illustrating how Apriori skips candidate combinations with rare subsets."
      },
      {
        "title": "Stock index forecasting",
        "type": "AI-341 · Deep Neural Networks",
        "summary": "Compared 19 statistical, tree, and deep sequence models on KSE-100 and KMI-30 returns across four forecast horizons, testing whether neural gains survive quarterly out-of-sample splits.",
        "repo": "https://github.com/zulfkicar/stock-index-forecasting",
        "open": "https://github.com/zulfkicar/stock-index-forecasting/blob/main/study.ipynb",
        "action": "Read notebook",
        "more": "/assets/studies/comparison.png",
        "moreLabel": "Compare errors",
        "image": "comparison.png",
        "alt": "Error comparison across 19 forecasting methods on the KSE-100 and KMI-30 stock indices."
      },
      {
        "title": "Pairs trading on the PSX",
        "type": "CS-439 · Data Science",
        "summary": "Tested whether within-sector stock pairs outperformed cross-sector pairs across 100 PSX equities after realistic brokerage fees, slippage, and borrowing costs.",
        "repo": "https://github.com/zulfkicar/psx-pairs-trading",
        "open": "https://github.com/zulfkicar/psx-pairs-trading/blob/main/study.ipynb",
        "action": "Read notebook",
        "image": "pairs-trade.svg",
        "alt": "Pairs trading spread diagram showing entry, exit, and transaction-cost thresholds."
      },
      {
        "title": "Matching vehicle trajectories",
        "type": "Assignment algorithms · US-101",
        "summary": "Hid vehicle IDs across 22,774 US-101 highway positions and compared greedy vs. global frame matching—exposing how missed and double-counted crossings cancel out to produce a deceptive total count.",
        "repo": "https://github.com/zulfkicar/traffic-trajectory-analysis",
        "open": "https://github.com/zulfkicar/traffic-trajectory-analysis/blob/main/study.ipynb",
        "action": "Read notebook",
        "image": "traffic-assignment.svg",
        "alt": "Vehicle trajectory assignment matching perturbed road positions across consecutive frames."
      }
    ]
  }
];
