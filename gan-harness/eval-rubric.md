# CarTrace — Eval Rubric (pass ≥ 7.0)

Score each 1–10. Weighted total = Σ(score × weight).

| # | Criterion | Weight | 10 looks like | 1 looks like |
|---|-----------|--------|---------------|--------------|
| 1 | Visual design | 25% | Distinctive, coherent system: type scale, palette, spacing rhythm; looks like a funded product, not a template | Default Tailwind look, inconsistent spacing, clashing colors |
| 2 | Originality | 15% | Ownable concept (trace/route motif, instrument feel); not a generic car-check clone | Stock hero + 3 feature cards + gradient blob |
| 3 | Craft | 20% | Pixel-level detail: optical alignment, border/shadow consistency, hover/focus states, micro-interactions, empty/loading/error states | Rough edges, misaligned icons, broken hover, janky layout |
| 4 | Functionality | 20% | VIN decode works live, validation accurate, deep link + refresh works, print works, no console errors | Form does nothing, API errors unhandled, broken routes |
| 5 | Copy & credibility | 10% | Specific, honest French copy; Senegal context real (FCFA, Wave/Orange Money, import); demo data clearly labelled | Generic English-ish marketing filler, false claims |
| 6 | Accessibility & responsiveness | 10% | Keyboard complete, AA contrast, aria-live errors, 375→1280 flawless | Unlabelled inputs, invisible focus, mobile overflow |

**Hard fails (score 0 overall):** fabricated "official" government data presented as verified; secrets committed; `npm run build` fails.

## Evidence required per iteration
- Screenshots or DOM evidence of `/` and `/rapport/:vin` at 375 and 1280.
- Network evidence of a successful vPIC decode (or documented demo fallback).
- `npm test` + `npm run build` output.
