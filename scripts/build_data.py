#!/usr/bin/env python3
"""Generate web/data/study.json for skyscraper-wind-sway-tuned-mass-damper."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"

RAW_JSON = r"""{
  "meta": {
    "num": 427,
    "slug": "skyscraper-wind-sway-tuned-mass-damper",
    "title": "Supertall Sway & Giant Pendulum Math",
    "question": "Why does a 500 m skyscraper hang a 660-tonne golden ball inside its attic — and how far does the penthouse sway?",
    "parent": "ExecutableStandards",
    "section": "W",
    "section_name": "Bizarre urban, transit & megaproject thought experiments",
    "places": [
      "AE",
      "US",
      "JP",
      "IN",
      "CN"
    ],
    "note": "Parameters from published literature, engineering standards, or exact math; scenario presets are illustrative."
  },
  "measured_note": "Taipei 101 design period is 6.8 s (measured ~6.7 s, Academia Sinica 2016), giving an 11.5 m pendulum cable spanning Floors 87–92 — far stiffer than the naive H/46 = 11.0 s (30.3 m cable) estimate. Burj Khalifa measured fundamental period is ~11.3 s; Empire State Building is ~8.2 s.",
  "towers": [
    {
      "name": "30-storey apartment",
      "h_m": 100,
      "measured_s": null
    },
    {
      "name": "World One (Mumbai)",
      "h_m": 280,
      "measured_s": null
    },
    {
      "name": "Empire State Bldg",
      "h_m": 381,
      "measured_s": 8.2
    },
    {
      "name": "Taipei 101",
      "h_m": 508,
      "measured_s": 6.8
    },
    {
      "name": "Burj Khalifa",
      "h_m": 828,
      "measured_s": 11.3
    }
  ]
}"""


def main() -> None:
    data = json.loads(RAW_JSON)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
