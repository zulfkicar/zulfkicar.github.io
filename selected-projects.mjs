// The home page includes studies and source-only projects. The workbench lists runnable demos.
export const sections = [
  {
    "id": "forecast",
    "name": "Forecasting",
    "items": [
      {
        "title": "Smog Replay",
        "type": "Air quality in Pakistan",
        "summary": "At a 50% cutoff, my model caught 94% of continuing smog events but only 42% of new ones. Explore the misses or ask about an archived forecast.",
        "repo": "https://github.com/zulfkicar/smog-replay",
        "open": "https://zulfkicar.github.io/smog-replay/warnings.html",
        "action": "Explore warnings",
        "image": "warning-explorer.png",
        "alt": "Warning cutoff, recorded pollution and forecast probability for one day",
        "more": "https://zulfkicar.github.io/smog-replay/?lang=en&d=044&day=2024-08-01#ask",
        "moreLabel": "Ask about Lahore"
      },
      {
        "title": "After the Freeze",
        "type": "ICPC · Contest forecasting",
        "summary": "I replayed three ICPC regionals and used the first four hours of submissions to pick ten teams to watch in each contest. Of the 30 picks, 20 solved again.",
        "repo": "https://github.com/zulfkicar/after-the-freeze",
        "open": "https://github.com/zulfkicar/after-the-freeze/blob/main/AfterTheFreeze.ipynb",
        "action": "Read notebook",
        "more": "https://github.com/zulfkicar/after-the-freeze#a-commentator-has-ten-screens",
        "moreLabel": "Try the replay",
        "image": "final-hour.svg",
        "alt": "Of 30 teams selected, 20 solved again. Recent attempts alone would have found about 18 and solved count alone 13, averaging over ties."
      },
      {
        "title": "Household electricity forecasting",
        "type": "LUMS REWD-P · Energy forecasting",
        "summary": "I tested evening demand forecasts across 59 Pakistani households in six cities. Holding out each city in turn, gradient boosting beat a seven-day baseline by 9.4% on Brier score and cut P90 shortfalls from 814 to 316 evenings.",
        "repo": "https://github.com/zulfkicar/household-electricity",
        "open": "https://github.com/zulfkicar/household-electricity/blob/main/expansion/catalogue.ipynb",
        "action": "Read notebook",
        "more": "https://github.com/zulfkicar/household-electricity/blob/main/expansion/FORECAST.md",
        "moreLabel": "Offline forecast"
      },
      {
        "title": "Stock index forecasting",
        "type": "AI-341 · Deep Neural Networks",
        "summary": "I compared 19 methods on the KSE-100 and KMI-30. The best model depended on both the index and the number of days ahead.",
        "repo": "https://github.com/zulfkicar/stock-index-forecasting",
        "open": "https://github.com/zulfkicar/stock-index-forecasting/blob/main/study.ipynb",
        "action": "Read notebook",
        "more": "/assets/studies/comparison.png",
        "moreLabel": "Compare errors"
      },
      {
        "title": "Incomplete loan applications",
        "type": "AI-351 · Intro to Machine Learning",
        "summary": "Does it matter which loan offer a bank cancels? I changed the links between offers and events to test whether they helped predict incomplete applications.",
        "repo": "https://github.com/zulfkicar/process-monitoring",
        "open": "https://github.com/zulfkicar/process-monitoring/blob/main/RESULTS.md",
        "action": "Compare offers",
        "more": "https://github.com/zulfkicar/process-monitoring/blob/main/FORECAST.md",
        "moreLabel": "Weekly notices"
      },
      {
        "title": "Pairs trading on the PSX",
        "type": "CS-439 · Data Science",
        "summary": "We tested whether stocks in the same sector made better trading pairs.",
        "repo": "https://github.com/zulfkicar/psx-pairs-trading"
      },
      {
        "title": "Market declines",
        "type": "Crash Lab",
        "summary": "Compare 17 historical declines and see how often a warning also appeared in quiet months.",
        "repo": "https://github.com/zulfkicar/zulfkicar.github.io/tree/main/crash-lab",
        "open": "/crash-lab/",
        "action": "Compare declines"
      }
    ]
  },
  {
    "id": "algorithms",
    "name": "Algorithms",
    "items": [
      {
        "title": "BP Draw",
        "type": "Combinatorial optimisation",
        "summary": "Two teams are tied for one place in the top debate room. Counting all the best draws gives them different odds. The reason lies in the other room.",
        "repo": "https://github.com/zulfkicar/bp-draw",
        "open": "https://github.com/zulfkicar/bp-draw/blob/main/FINDINGS.md",
        "action": "See the example",
        "image": "method.svg",
        "alt": "Ten optimal debate draws give tied teams four and six promotion chances"
      },
      {
        "title": "Learned query optimization",
        "type": "Databases · Join ordering",
        "summary": "I compared five join orders on retail data. Learning saved 126 rows across 430 popular searches. One search alone saved 141.",
        "repo": "https://github.com/zulfkicar/learned-query-optimization",
        "open": "https://github.com/zulfkicar/learned-query-optimization#repeating-the-searches-in-later-weeks",
        "action": "See the comparison",
        "image": "retail-joins.svg",
        "alt": "Weekly join rows saved compared with frequency estimates: −64, +42, −18 and +166."
      },
      {
        "title": "Between Moves",
        "type": "Game tree search",
        "summary": "I built a chess engine so I could pause after a move, look at the replies it considered and try another line.",
        "repo": "https://github.com/zulfkicar/between-moves",
        "open": "/playground/chess/",
        "action": "Play chess"
      },
      {
        "title": "Frequent itemset mining",
        "type": "CS478 · Algorithms",
        "summary": "Changing the order of the items nearly halved the number of joins Apriori proposed.",
        "repo": "https://github.com/zulfkicar/frequent-itemset-mining",
        "open": "https://github.com/zulfkicar/frequent-itemset-mining/blob/main/study.ipynb",
        "action": "Read notebook"
      },
      {
        "title": "Matching vehicle trajectories",
        "type": "Assignment algorithms",
        "summary": "I hid the vehicle IDs and matched positions across frames on US-101. The counter missed two cars and counted two others twice, yet the total was right.",
        "repo": "https://github.com/zulfkicar/traffic-trajectory-analysis",
        "open": "https://github.com/zulfkicar/traffic-trajectory-analysis/blob/main/study.ipynb",
        "action": "Read notebook"
      }
    ]
  },
  {
    "id": "vision",
    "name": "Vision & maps",
    "items": [
      {
        "title": "Visual question answerability",
        "type": "VizWiz · Assistive AI",
        "summary": "Can a photo answer the question a blind person asked about it? In 863 reviews, SigLIP found 710 unanswerable requests. A text-only model found 518.",
        "repo": "https://github.com/zulfkicar/photo-answerability",
        "open": "https://github.com/zulfkicar/photo-answerability/blob/main/study.ipynb",
        "action": "Read notebook",
        "image": "vizwiz-review.svg",
        "alt": "Of 863 requests flagged for review, 518 were unanswerable with E5, 673 with CLIP and 710 with SigLIP."
      },
      {
        "title": "DentalAI",
        "type": "Final-year group project",
        "summary": "Our team built a tool that locates 19 landmarks on a dental X-ray. Move one point and see which angles change.",
        "repo": "https://github.com/zulfkicar/DentalAI",
        "open": "https://huggingface.co/spaces/zulfkicar/DentalAI",
        "action": "Try the example",
        "image": "synthetic-workbench.png",
        "alt": "DentalAI workbench with synthetic landmarks and a selected point"
      },
      {
        "title": "Plant disease classification",
        "type": "AI-319 · Computer Vision",
        "summary": "We trained two networks on leaf photos. In the field, supplying the crop name helped the same model recognise disease in potato leaves.",
        "repo": "https://github.com/zulfkicar/plant-disease-classification",
        "open": "https://github.com/zulfkicar/plant-disease-classification/blob/main/full/analysis.ipynb",
        "action": "Read notebook",
        "more": "https://github.com/zulfkicar/plant-disease-classification/tree/main/generalization",
        "moreLabel": "Field results"
      },
      {
        "title": "Lahore sensor selection",
        "type": "Air quality · Spatial statistics",
        "summary": "I ranked 2,436 possible locations for a new monitor. Weighting the map by population moved the top choice 26 km, to the Shalamar area.",
        "repo": "https://github.com/zulfkicar/lahore-sensor-selection",
        "open": "https://github.com/zulfkicar/lahore-sensor-selection/blob/main/Lahore.ipynb",
        "action": "View the maps"
      },
      {
        "title": "Indus River change",
        "type": "Satellite imagery",
        "summary": "Compare the same stretch of the river in two years and see where the water moved.",
        "repo": "https://github.com/zulfkicar/indus-river-change",
        "open": "https://zulfkicar.github.io/indus-river-change/",
        "action": "Compare maps"
      }
    ]
  },
  {
    "id": "systems",
    "name": "Software",
    "items": [
      {
        "title": "ICPC Author Studio",
        "type": "Programming contests",
        "summary": "A solution passes the sample but fails on a ring of just three lights. I built a workspace for creating and testing problems like this.",
        "repo": "https://github.com/zulfkicar/icpc-author-studio",
        "open": "https://github.com/zulfkicar/icpc-author-studio/blob/main/examples/beacon_ring/README.md",
        "action": "Inspect the test",
        "image": "beacon-ring-verified.png",
        "alt": "The Beacon Ring problem and a test that distinguishes two solutions"
      },
      {
        "title": "RISC-V processor",
        "type": "CE-222 · Computer Organization",
        "summary": "A countdown takes 13 instructions and 22 pipeline cycles. Step through it to see when the processor waits or discards work.",
        "repo": "https://github.com/zulfkicar/risc-v-processor",
        "open": "https://zulfkicar.github.io/risc-v-processor/",
        "action": "Run the simulator",
        "image": "pipeline.png",
        "alt": "A countdown moving through the five pipeline stages"
      },
      {
        "title": "Retirement Audit",
        "type": "Record reconciliation",
        "summary": "Compare payslip deductions with annual GP Fund statements. The audit separates a new gap from a difference carried forward and marks years it can’t compare.",
        "repo": "https://github.com/zulfkicar/sindh-retirement-audit",
        "open": "https://zulfkicar.github.io/sindh-retirement-audit/",
        "action": "Open the audit"
      },
      {
        "title": "Engineering at Baam",
        "type": "Case studies",
        "summary": "How I kept task records, reports and support conversations in sync across different tools.",
        "repo": "https://github.com/zulfkicar/zulfkicar.github.io/tree/main/case-studies",
        "open": "/case-studies/",
        "action": "Read case studies"
      }
    ]
  }
];
