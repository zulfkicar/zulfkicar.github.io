"""Render two small, accessible diagrams from the published study tables.

python scripts/study-figures.py /path/to/photo-answerability /path/to/learned-query-optimization
Pass --check to compare the output with the committed SVGs.
"""
import argparse
import csv
import json
from html import escape
from pathlib import Path

DEST = Path(__file__).resolve().parents[1] / "assets/studies"


def svg(title, description, background, elements):
    return "\n".join([
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400"'
        ' role="img" aria-labelledby="t d">',
        f'<title id="t">{escape(title)}</title><desc id="d">{escape(description)}</desc>',
        f'<rect width="640" height="400" fill="{background}"/>',
        '<g font-family="Helvetica, Arial, sans-serif">',
        *elements, '</g>', '</svg>', ''
    ])


def label(x, y, value, color, size=24, weight=400, align="start"):
    return (f'<text x="{x}" y="{y}" fill="{color}" font-size="{size}" '
            f'font-weight="{weight}" text-anchor="{align}">{escape(str(value))}</text>')


def vision(repo):
    with (repo / "results/comparison.csv").open(encoding="utf8", newline="") as f:
        rows = {r["model"]: r for r in csv.DictReader(f)}
    selected = [("question", "Text only"), ("clip", "CLIP"), ("siglip", "SigLIP")]
    capacity = int(rows["question"]["k"])
    ink, muted, violet = "#2c2038", "#665971", "#723585"
    title = "Unanswerable requests found"
    parts = [label(36, 53, title, ink, 34, 700),
             label(36, 93, f"VizWiz  /  {capacity} reviews per model", muted, 24)]
    counts = []
    for i, (model, name) in enumerate(selected):
        hit = int(rows[model]["found"])
        assert hit + int(rows[model]["flagged_answerable"]) == capacity
        counts.append(hit)
        y = 133 + 70 * i
        width = 364 * hit / capacity
        parts.extend([label(36, y + 29, name, ink, 25, 600),
                      f'<rect x="174" y="{y}" width="364" height="41" fill="#dfd7e2"/>',
                      f'<rect x="174" y="{y}" width="{width:.2f}" height="41" fill="{violet}"/>',
                      label(606, y + 30, hit, violet, 28, 700, "end")])
    parts.append(label(36, 368, f"SigLIP found {counts[-1]-counts[0]} more than text alone.", ink, 25, 600))
    return svg(title, "Correct flags: " + ", ".join(f"{n}: {v}" for (_,n),v in zip(selected,counts)),
               "#faf7fa", parts)


def retail(repo):
    data = json.loads((repo / "retail/repeats.json").read_bytes())["volume"]
    weeks = sorted(data["weeks"].items())
    assert [day for day,_ in weeks] == [f"2011-02-{d:02d}" for d in (7,14,21,28)]
    savings = [row["rows_saved"] for _,row in weeks]
    assert sum(savings) == data["rows_saved"] and min(savings) >= -66 and max(savings) <= 171
    ink, muted = "#102f38", "#445f65"
    title = "Join rows saved by learning"
    parts = [label(36, 50, title, ink, 34, 700),
             label(36, 88, f"{data['planned']} searches  /  Weeks beginning in February 2011", muted, 22),
             '<path d="M36 260 H604" stroke="#668288" stroke-width="2"/>']
    for i, ((week, _), value) in enumerate(zip(weeks, savings)):
        x = 106 + i * 142
        y = 260 - value * 0.72
        fill = "#005f70" if value > 0 else "#a84420"
        parts.extend([f'<rect x="{x-38}" y="{min(y,260):.2f}" width="76" '
                      f'height="{abs(y-260):.2f}" fill="{fill}"/>',
                      label(x, round(y-10 if value>0 else y+27), f"{value:+d}", fill, 26, 700, "middle"),
                      label(x, 377, f"{int(week[-2:])} Feb", ink, 23, 500, "middle")])
    return svg(title, "Weekly difference: frequency minus learned rows. " +
               ", ".join(f"{v:+d}" for v in savings), "#f2f8f8", parts)


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("photos", type=Path)
    cli.add_argument("queries", type=Path)
    cli.add_argument("--check", action="store_true")
    args = cli.parse_args()
    for name, content in [("vizwiz-review", vision(args.photos)), ("retail-joins", retail(args.queries))]:
        target = DEST / (name + ".svg")
        if args.check:
            if target.read_text(encoding="utf8") != content:
                raise SystemExit(f"Stale figure: {name}")
        else:
            target.write_text(content, encoding="utf8", newline="\n")
