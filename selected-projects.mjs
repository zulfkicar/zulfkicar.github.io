// The home page includes studies and source-only projects. The workbench lists runnable demos.
export const sections = [
  {
    "id": "forecast",
    "name": "Forecasting",
    "items": [
      {
        "title": "Smog Replay",
        "type": "Air quality in Pakistan",
        "summary": "The warning model caught 94% of continuing smog events but only 42% of new ones. Change the cutoff to see the missed days and false alarms.",
        "repo": "https://github.com/zulfkicar/smog-replay",
        "open": "https://zulfkicar.github.io/smog-replay/warnings.html",
        "action": "Explore warnings",
        "image": "warning-explorer.png",
        "alt": "Warning cutoff, recorded pollution and forecast probability for one day"
      },
      {
        "title": "Stock index forecasting",
        "type": "AI-341 · Deep Neural Networks",
        "summary": "I compared 19 methods on the KSE-100 and KMI-30. The best model depended on both the index and the number of days ahead.",
        "repo": "https://github.com/zulfkicar/stock-index-forecasting",
        "open": "https://github.com/zulfkicar/stock-index-forecasting/blob/main/study.ipynb",
        "action": "Read notebook",
        "image": "comparison.png",
        "alt": "Forecast errors against a random walk across two indices and four horizons"
      },
      {
        "title": "Incomplete loan applications",
        "type": "AI-351 · Intro to Machine Learning",
        "summary": "I tested whether linking events to individual offers helped flag incomplete applications, then forecast how many would arrive each week.",
        "repo": "https://github.com/zulfkicar/process-monitoring",
        "open": "https://github.com/zulfkicar/process-monitoring/blob/main/FORECAST.md",
        "action": "See weekly forecasts"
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
        "title": "Between Moves",
        "type": "Game tree search",
        "summary": "I built a chess engine so I could pause after a move, look at the replies it considered and try another line.",
        "repo": "https://github.com/zulfkicar/between-moves",
        "open": "/playground/chess/",
        "action": "Play chess",
        "image": "public-demo.jpg",
        "alt": "A chess position alongside the replies examined by the engine"
      },
      {
        "title": "Learned query optimization",
        "type": "Databases · Join ordering",
        "summary": "Two plans returned the same 417 rows. Counting every join, one produced 760 rows and the other 7,038. The plans differed at just one step.",
        "repo": "https://github.com/zulfkicar/learned-query-optimization",
        "open": "https://github.com/zulfkicar/learned-query-optimization#how-one-estimate-changes-the-plan",
        "action": "Trace the plans"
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
        "title": "Vehicle tracking",
        "type": "Assignment algorithms",
        "summary": "In one test the counter missed two cars, counted two others twice and got the total right.",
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
        "summary": "We trained two networks on laboratory photos. On field images, the models often mistook one crop for another.",
        "repo": "https://github.com/zulfkicar/plant-disease-classification",
        "open": "https://github.com/zulfkicar/plant-disease-classification/blob/main/full/analysis.ipynb",
        "action": "Read notebook",
        "image": "mbeya-predictions.png",
        "alt": "Field photos of potato leaves with the two networks’ predictions"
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
      },
      {
        "title": "Recognising disease in a known crop",
        "type": "Computer vision study",
        "summary": "We kept the model scores fixed and tested what changed when we supplied the crop name.",
        "repo": "https://github.com/zulfkicar/plant-disease-classification/tree/main/generalization"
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
        "summary": "Trace the difference a missing monthly credit makes to a GP Fund statement.",
        "repo": "https://github.com/zulfkicar/sindh-retirement-audit",
        "open": "https://zulfkicar.github.io/sindh-retirement-audit/",
        "action": "Try the demo"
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
