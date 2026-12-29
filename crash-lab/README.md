# Crash Lab: Comparing Market Declines and Early Warning Signals

A warning sign can look convincing if we only check it just before a crash. I wanted to see how often the same warning appeared in months when the market didn’t fall.

I compared 17 historical US market declines, lining up their peaks to see how far prices fell and how long they took to recover. The **Signal bench** tests the warning rules across all eligible months, including quiet ones.

[Compare the declines](https://zulfkicar.github.io/crash-lab/) · [Signal experiment](#signal-experiment) · [Pakistan view](https://zulfkicar.github.io/crash-lab/#pakistan)

![Historical market declines aligned at their peaks](docs/comparison.jpg)

Each line starts at the peak of a different decline. Aligning them this way lets me compare the speed of the fall and the recovery, even when the events happened decades apart. I use the full monthly series for the warning experiment because these 17 examples alone leave out the false alarms.

## US health

The [US health page](https://zulfkicar.github.io/crash-lab/#health) starts with the last complete month in the saved data. It shows market prices, valuations, the yield curve, expected volatility and financial stress. Check the date next to each reading. You can require the same month for all indicators or allow readings up to one month older.

Choose a decline to compare conditions before the peak, at the peak or at the low point. The dashboard checks how many signals were on or off in both periods. It skips missing readings. The comparison uses the same time gap for each indicator on both dates.

A close match doesn’t tell us the chance of another crash. The historical examples were chosen because prices fell. The chart also shows what happened afterwards, but those later prices aren’t part of the match.

## Run

Serve the site from the portfolio root so the browser can load the data and shared files. [Local setup](../README.md#run-locally). Run `npm test` inside `crash-lab` to check the calculations.

## Pakistan / PSX

[The Pakistan view](https://zulfkicar.github.io/crash-lab/#pakistan) adds adjustable stock-breadth summaries, reported KSE100 concentration, currency and reserve changes, and recorded policy-event context from read-only PakMarkets tables. It displays the supported cohort and each source cutoff. The full upstream dataset is not included here. See [Pakistan methods and rebuild instructions](docs/PAKISTAN.md).

The imported constituent snapshots are not a continuous KSE100 level series. Market-wide Pakistani crash and future-index tests need a verified index-level source. No unofficial index substitute is constructed.

## US data and attribution

| Source                                                                                            | Fields and aggregation                                                                                                                                                                                            |
| ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Robert Shiller’s current data site](https://shillerdata.com/)                                    | Nominal S&P composite monthly price, CAPE, and long rate from the original workbook.                                                                                                                              |
| [Yahoo Finance, S&P 500 history](https://finance.yahoo.com/quote/%5EGSPC/history/)                | Complete-month mean of daily index closes, used only after completed workbook coverage. September 2026 contains all 21 expected NYSE sessions and was independently cross-checked against a local FRED reference. |
| [Cboe VIX history](https://www.cboe.com/tradable_products/vix/vix_historical_data)                | Monthly mean of daily CLOSE values, at least 10 valid observations.                                                                                                                                               |
| [Federal Reserve Bank of St. Louis, T10Y3M via FRED](https://fred.stlouisfed.org/series/T10Y3M)   | Monthly mean of the daily 10-year minus 3-month Treasury spread, at least 10 valid observations.                                                                                                                  |
| [Federal Reserve Bank of St. Louis, STLFSI4 via FRED](https://fred.stlouisfed.org/series/STLFSI4) | Monthly mean of the weekly financial-stress index, at least 3 valid observations.                                                                                                                                 |

Raw files were retrieved October 5, 2026. Download URLs, original byte counts, SHA-256 fingerprints, and coverage are in data/snapshot.json. Data retains its source attribution and terms.

The old Yale endpoint served a workbook frozen in 2023. The current publisher at shillerdata.com supplies completed monthly averages through August 2026, plus a provisional September 1 observation. That provisional row is excluded before applying the analysis cutoff. Complete daily index closes provide the September 2026 monthly price average. CAPE and the workbook long rate remain unavailable for September rather than being extrapolated.

Price coverage starts in January 1871, CAPE in January 1881, the curve spread in January 1982, VIX in January 1990, and aligned financial stress in January 1994. Older composite prices are a predecessor series rather than today's 500 constituents. Missing indicators are not filled or treated as zero.

## Rebuild and refresh the snapshot

```sh
python -m pip install -r scripts/requirements.txt
python scripts/build_data.py --as-of 2026-10-05 --require-fresh
npm test
python -m unittest discover -s test -p test_refresh.py
```

Python and xlrd 2.0.2 are needed only for data maintenance. The builder reads checked-in files without network requests. Source dates describe retrievals, independently of the chosen analysis cutoff.

To refresh public sources and discover the publisher’s current workbook link:

```sh
python scripts/refresh_data.py --as-of 2026-10-05 --recent-prices data/raw/sp500-recent.csv
```

The supplied CSV above is the verified September extract. For a new CSV, also provide --recent-source with its public source URL. Without a supplied CSV, the command attempts the public Yahoo chart endpoint when the workbook lags. That endpoint was rate-limited during this release, so the verified CSV path was exercised end to end instead.

The refresh stages downloads, validates the workbook schema, checks every expected NYSE trading day, requires coverage through the last completed month, and rejects coverage regression before replacing files. The derived snapshot is replaced last. It does not commit, push, or schedule itself. Review the diff and run both suites before publishing.

The checked exchange calendar covers 2026–2028 and comes from [NYSE](https://www.nyse.com/trade/hours-calendars). A missing calendar year or unexpected market closure requires a reviewed calendar update. Calendar months after the supplied as-of date are excluded. Future outcome windows that have not finished remain censored.

## Episode measurement

Peak = highest monthly price in the declared peak window. Trough = lowest subsequent monthly price through the declared trough-window end. Recovery = the first later month at or above that selected local peak. If the price had not recovered by the last observation, the recovery date stays blank.

The list includes major crashes and smaller corrections. Its historical windows can overlap and are not independent events. The 1937 local decline, for example, falls within the longer 1929 all-time-high drawdown. The separate automatic catalogue detects drawdowns from a running all-time high across the full price record.

Comparisons normalize each local peak to 100, showing 12 preceding and 60 following months. The table may report a recovery beyond the plotted window. Missing later history stays blank.

Prices are nominal monthly averages. They exclude dividend reinvestment and inflation adjustment. Fast daily shocks such as 1987 and 2020 appear shallower on this measure. A recovered price does not imply a recovered real or total-return portfolio.

## Signal experiment

![With a one-month lag, September 2007 CAPE gave no alert in October. The index fell more than 20% by September 2008 and 37.1% by October 2008.](docs/signal-window.svg)

In October 2007 the valuation rule used September’s cyclically adjusted price-to-earnings ratio (CAPE). At 26.73, it was below the trigger of 30. The index still fell more than 20% within a year, so [the evaluator](analysis.js) counts this as a missed event. The [monthly data](data/snapshot.json) include the quiet months as well as the crashes.

By default, the rule reads the previous month’s indicator. I use the current month’s price as the starting point and check whether any of the next 12 monthly prices falls at least 20% below it. You can change the delay, the number of months and the size of the decline. Later prices are used only to score the rule.

A complete calendar horizon is required. I left out months without the full follow-up period, even when prices had already crossed the threshold. Otherwise a recent month could count as a hit but never as a false alarm.

Illustrative defaults: CAPE at least 30, curve spread below zero, VIX at least 25, financial stress at least 1. These rules are transparent choices, not fitted or preregistered thresholds. Every eligible month is evaluated, rather than only selected catalogue episodes. Common coverage is enabled by default for identical comparison samples.

Precision = TP/(TP+FP). Recall = TP/(TP+FN). Base rate = (TP+FN)/N. Undefined ratios remain unavailable. False-alarm stretches group consecutive alerted decision months without the specified target. They do not imply an absence of market stress.

The era comparison groups decisions through 2009 versus 2010 onward. Outcome windows can cross that boundary. No model is fitted and this is not a holdout test. CSV exports include decision and feature dates, observed values, outcomes, threshold, horizon, decline target, lag, and snapshot identifier.

## Limits and next research

Current-vintage observations are not an archive of what was known at each date. STLFSI4 is revised and normalized over a larger sample. The lag is a convention, not a verified publication schedule. The yield curve is commonly studied for recessions, which are a different target from equity-price declines. [New York Fed explanation](https://www.newyorkfed.org/research/capital_markets/ycfaq).

Monthly outcomes overlap and a small number of crises can dominate the counts. Threshold changes after inspecting results are exploratory selection. No calibrated crash probability, independent-sample significance, trading performance, or predictive edge is claimed.

A defensible follow-on study needs a frozen task, point-in-time data or strictly past-derived features, event-aware chronological splits with purged overlapping horizons, simple baselines, and robustness across regimes. This release is the reproducible exploratory stage.

## Verification

The 13 original JavaScript tests exercise known-value drawdowns and recoveries, open recovery censoring, strict future windows, exact threshold boundaries, delayed features, common coverage, no-alert ratios, pre-peak evidence, peak normalization, continuous source coverage, original byte fingerprints, independent VIX aggregation, exported experiment settings, and era partitioning.

Nine Python tests additionally cover month boundaries, exchange-session completeness, missing and duplicate daily observations, stale refresh rejection, provisional-row ordering, publisher-link discovery, and quote-symbol validation. The full refresh with the verified September CSV was exercised against the live publisher, FRED, and Cboe downloads.

Five additional JavaScript checks verify Pakistan denominators, threshold monotonicity, study windows and exports. Eight additional Python checks exercise monthly eligibility, gaps, adjustment-segment continuity, turnover gates, macro units, and separation of classic versus price-return index sheets. The complete release has 18 JavaScript and 17 Python tests.

Six additional health tests check bounded dated observations, no future leakage, missing-state denominators, matched historical offsets, aligned path censoring, comparison CSVs, and the shipped September/August distinction. The complete suite now has 24 JavaScript and 17 Python tests.

## Layout

```text
analysis.js       shared pure calculations, also used by the tests
app.js            connected research views and controls
health-analysis.js bounded observation and episode comparison calculations
health.js         dated current US dashboard and historical context
charts.js         original SVG plots with pointer and keyboard inspection
lab.css           responsive research interface
data/             raw sources, aligned monthly snapshot, episode definitions
scripts/          deterministic monthly builder
test/             behavior, arithmetic, timing, and source checks
```
