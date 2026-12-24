#!/usr/bin/env python3
"""Domain invariants and privacy/CDN hygiene check for skyscraper-wind-sway-tuned-mass-damper."""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

STUDY = Path(__file__).resolve().parent.parent
DATA = STUDY / "web" / "data" / "study.json"
_HOME_TOK = "/ho" + "me/" + "dev/"
FORBIDDEN = [
    ("local path", re.compile(re.escape(_HOME_TOK))),
    ("tailscale", re.compile(r"\b100\.(?:6[4-9]|[7-9]\d|1[0-1]\d|12[0-7])\.\d+\.\d+\b")),
    ("frontdoor", re.compile(r"\bfrontdoor\b", re.I)),
    ("gmail", re.compile(r"[A-Za-z0-9._%+-]+@gmail\.com", re.I)),
]
CDN = re.compile(r"https?://(?:cdn\.|fonts\.googleapis\.com|fonts\.gstatic\.com|unpkg\.com|jsdelivr\.net|cdnjs\.)", re.I)


def main() -> None:
    d = json.loads(DATA.read_text(encoding="utf-8"))
    assert len(d['towers']) == 5
    issues: list[str] = []
    for p in sorted(STUDY.rglob("*")):
        if not p.is_file() or ".git" in p.parts or p.name == "qa_domain.py":
            continue
        if p.suffix.lower() not in {".py", ".js", ".mjs", ".html", ".css", ".json", ".md", ".sh"}:
            continue
        t = p.read_text(encoding="utf-8", errors="ignore")
        for label, rx in FORBIDDEN:
            if rx.search(t):
                issues.append(f"{p.relative_to(STUDY)}: {label}")
        if "web" in p.parts and p.suffix.lower() in {".html", ".css", ".js"} and CDN.search(t):
            issues.append(f"{p.relative_to(STUDY)}: CDN")
    if issues:
        sys.exit("FAILED:\n" + "\n".join(issues))
    print("OK: 5 iconic supertall heights, 0 leaks")


if __name__ == "__main__":
    main()
