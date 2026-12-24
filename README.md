# Supertall Sway & Giant Pendulum Math

> **Why does a 500 m skyscraper hang a 660-tonne golden ball inside its attic — and how far does the penthouse sway?**

A 500 m tower sways naturally every ~10.9 seconds (0.09 Hz) — right inside human motion-sickness range! A Tuned Mass Damper triples damping, slicing peak wind acceleration by ~42%!

- **Live interactive site:** [https://sanh2o.github.io/skyscraper-wind-sway-tuned-mass-damper/](https://sanh2o.github.io/skyscraper-wind-sway-tuned-mass-damper/)
- **Study ID:** Tier 3 `#427` · Bizarre urban, transit & megaproject thought experiments · Parent: `ExecutableStandards`
- **Coverage:** AE, US, JP, IN, CN

## Practical takeaway

- When evaluating skyscrapers, always check the ISO 10137 peak acceleration limit (~10–15 milli-g for residential towers).
- A Tuned Mass Damper tuned to ~98% of the tower's natural frequency turns a queasy penthouse into solid ground.

## Reproduce locally

```bash
python3 scripts/build_data.py
node --test tests/model.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

Generated numbers and commentary are written deterministically to [`results/RESULTS.md`](results/RESULTS.md) and [`results/results.csv`](results/results.csv). Zero LLM calls run in this pipeline.

## What this calculation cannot say

- T ≈ H / 46 is an empirical rule of thumb; tapered aerodynamic crowns (like Burj Khalifa) shed vortices far better than flat prisms.

## License

MIT License — see [`LICENSE`](LICENSE).
