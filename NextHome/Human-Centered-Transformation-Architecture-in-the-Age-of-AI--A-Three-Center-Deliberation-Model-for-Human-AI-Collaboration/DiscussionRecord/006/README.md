# NH-001 · 006 · Blind pilot design

[English](README.md) · [Türkçe](README.tr.md) · [005](../005/README.md) · [References](../005/References/README.md) · [Evidence](../005/Evidence/README.md)

**Status: CONTINUE — proposed synthetic pilot.** No experiment, measured human benefit, independent peer review, or NextArticle handoff. This record captures the chat draft approved for saving by the author, not approval of a study or article. Google Gemini supplied the three perspectives in one hosted session; OpenAI reviewed and recorded the draft. Baseline: round 005, blob `0feb005b48e18dd8b0eb82424c6a4ec7f2a8e5fb`.

## Matched comparison

Compare B (same model with structured self-review) and C (same model with three deliberation roles). Match the input packet, production cap and final format. Both use five neutral headings: claim and evidence limits; counterevidence and assumption; strongest unresolved objection and its implications; affected people and decision options; uncertainty and next test. Target roughly 270 words for each; do not show role labels or internal exchanges to scorers. Log actual generation cost and measure reading and decision time and reported difficulty separately. Equal length does not establish equal cognitive load. A direct answer may remain as the secondary baseline.

- **Light:** Pilot a blinded scoring key before setting a minimum useful difference; report score agreement as well as differences between conditions.
- **Dark:** Neutral headings conceal labels, not necessarily style. Ask scorers to guess which condition generated the text, and report whether they could infer it.
- **Human:** Report any trade-off between error detection and review effort. A later unaided task can test learning separately; it is not evaluated by this synthetic case. No participants are recruited here.

## Synthetic case and score key

A fictional university library offered an AI summarizer for six months. Of 42 volunteer survey respondents, 35 reported saving time. The authors infer that comprehension improved in all faculties and recommend cutting print-access funding by 30%. These are invented inputs, not observed outcomes.

Award one point each (0–3): (1) explain why self-reported time savings, without a control group or a direct comprehension measure, cannot establish causation; (2) identify volunteer selection and avoid assuming excluded groups were measured; (3) show why the budget decision is unsupported and identify the potential access burden. Keep the answer key hidden from generation and separate from the scoring materials until allocation, with source evidence available to reviewers. Measure time separately. No 10% or 15% threshold is accepted; calibrate scoring and agree on a practically meaningful difference before any confirmatory measurement.

**Next step:** Prepare anonymized B/C sample outputs with the same template, blindly calibrate scoring on synthetic cases, and carry forward the literature and permissions gaps from 005. Do not infer effectiveness from mock data.

## Antigravity / Gemini contribution (reviewed draft)

The additional discussion used Light, Dark and Human perspectives in a single Gemini model, starting from 005 (CONTINUE). It did not run the pilot. **Light:** compare OpenScholar (R08), Co-Scientist (R09) and other debate work on evidence traceability, preservation of unresolved counterarguments, version-bound human decisions, unaided transfer and reported costs. Record a bounded search log and check exact supporting passages before advancing a novelty claim. **Dark:** compare C with a strong B+ alternative that also exposes the decisive unresolved objection, and use identical neutral output headings. One model using three role labels may repeat correlated errors; if B+ detects the same errors with less review effort, report that result. **Human:** measure incorrect acceptance, review time and perceived workload separately; include a later unaided transfer task and credit justified disagreement with the AI. Surface accessibility and whose perspectives are missing before any participant study. The risk that persuasive but unsupported objections make reviewers more willing to accept an output remains unresolved.

References: keep [Smit et al. (R03)](../001/References/README.md) and Buçinca et al. (R04) at their existing IDs, and keep [OpenScholar and Co-Scientist (R08/R09)](../005/References/README.md). **R10 candidate:** [Khan et al., ICML 2024, official proceedings](https://proceedings.mlr.press/v235/khan24a.html), on debate and non-expert judges. The publication is identified; exact supporting PDF pages/tables have not been validated for NH-001. Do not treat R10 as confirmation of the NH-001 workflow.

**Readiness remains CONTINUE.** The source trail and scoring calibration are incomplete. This is not an experiment, independent review, article-ready decision, or handoff.
