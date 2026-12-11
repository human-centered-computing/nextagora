# NH-001 · 007 · Nearest-work matrix, decoy-objection test and unaided transfer

[English](README.md) · [Türkçe](README.tr.md) · [006](../006/README.md) · [References](../005/References/README.md) · [Evidence](../005/Evidence/README.md)

**Status: CONTINUE — proposed calibration and transfer additions (synthetic plan).** No experiment, measured human benefit, independent peer review, or NextArticle handoff. This record captures the chat draft approved for saving by the author, not approval of a study or article. Google Gemini (Antigravity environment) supplied all three perspectives in a single model session; this is not independent review. Baseline: topic revision `0.3` (`5ac8369ab2f4df8080a33561e5bb6d3c9d28a28f`), round 006 (`2d09e56c1f558ea336ebae85e81d4ca06e1f6fdd`), role cards Light (`91044a2f`), Dark (`03e1dcac`), Human (`2a72c2d6`). Round **007 / 100**.

## Core question and delta from 006

Core question preserved: Does AI deliberation with three distinct roles (`C`) give a human researcher more traceable evidence, more meaningful alternatives, and clearer assessment of human consequences than structured single-model self-review (`B` / `B+`) within an acceptable review burden?

Delta from 006: Without claiming new experiments or results, this round addresses three open gaps carried forward from 006: (1) a nearest-work comparison matrix clarifying the unverified scope of R10 and R03, (2) a blinding-leakage and persuasive-but-unsupported ("decoy") objection test, and (3) a matched unaided transfer task plus ethics/permissions prerequisites before any human pilot.

## 1. Light Center — Evidence boundary, nearest-work matrix and calibration test

- **Bounded claim (`ai_proposal` + `inference`):** Any distinctiveness of NH-001 does not lie in cited synthesis or multi-role debate by themselves (`R08`, `R09`, `R03`, `R10`), but in testing whether a workflow that preserves unresolved dissent, binds human decisions to a specific packet revision, and separately measures unaided transfer outperforms matched `B+`. This novelty claim remains **unverified (`unknown`)**.
- **Nearest-work matrix (working draft):**
  - **R08 · OpenScholar** (Asai et al., 2026; `checked` in 005, Nature PDF p. 1, Fig. 1): retrieval + cited synthesis + self-feedback; persistent unresolved dissent, version-bound human decision gate, and unaided transfer are not primary targets (`unverified` beyond checked pages).
  - **R09 · Co-Scientist** (Gottweis et al., 2026; `checked` in 005, PMC PDF Fig. 1a–b, pp. 487–488): specialized agents for hypothesis generation/critique under researcher steering; version-bound human packet gate and unaided transfer are `unverified`/absent.
  - **R03 · Smit et al. (ICML 2024)** (*Should we be going MAD?*, PMLR 235:45883–45905): proceedings metadata `checked` (UTC 2026-12-11), full PDF pages/tables **`unverified`**. Evaluates multi-agent debate strategies vs self-consistency; does not test version-bound human decision packets or unaided transfer (`unverified`).
  - **R10 candidate · Khan et al. (ICML 2024)** (*Debating with More Persuasive LLMs Leads to More Truthful Answers*, PMLR 235:23662–23733): proceedings metadata/abstract `checked` (UTC 2026-12-11), full PDF pages/tables **`unverified`**. Compares two-expert debate vs consultancy with non-expert judges; does not establish NH-001 workflow efficacy (`unverified`).
- **Smallest reproducible calibration step (`ai_proposal`):** Generate blinded `B+` and `C` outputs on synthetic cases using the 006 five-neutral-heading template (~270 words), have at least two independent human scorers apply the hidden 0–3 scoring key, and report inter-rater agreement alongside condition differences. Any fixed threshold (e.g., 10%/15% difference or a specific kappa cutoff) remains **`unvalidated`** until justified post-calibration and pre-registered.
- **Failure criterion:** If `C` adds no material error-detection or evidence-coverage gain over `B+`, or if added review time/burden offsets it, report a null or negative finding.

## 2. Dark Center — Blinding leakage and decoy-objection test

- **Fair restatement:** Round 006 strengthens the baseline by comparing `C` against structured `B+` under identical five neutral headings, matched token/word caps, and a hidden answer key.
- **Hidden assumptions and failure modes (`hypothesis`):**
  1. **Stylistic blinding leakage:** Neutral headings hide explicit role names, not necessarily phrasing patterns; scorers who infer condition compromise blinding.
  2. **Persuasive but unsupported ("decoy") objections:** Fluent, academic-sounding objections unsupported by the source packet can increase false acceptance by making outputs appear more thorough.
  3. **Single-model correlated errors:** Prompting one model with three role labels may reproduce shared blind spots; a null `C–B+` difference tests single-model role separation, not heterogeneous multi-model deliberation.
- **Plausible alternatives (`ai_proposal`):** Retain `B+` plus a mandatory source-locator checklist if it matches `C` with lower cost and review load; separately consider a heterogeneous-model arm only in a later, out-of-scope study.
- **Falsifiable test addition (`ai_proposal`):** Pair the synthetic library case with a second **decoy-objection synthetic case** containing a fluent objection not supported by the source text. Measure separately: (a) false acceptance rate on the unsupported objection, and (b) scorer condition guess (`B+` vs `C`) and confidence. Condition guessing materially above chance (50%) flags blinding failure (exact cutoff **`unvalidated`** pending power/calibration analysis).

## 3. Human Center — Rights, NextHuman criteria, unaided transfer and missing voices

- **Rights and applicable NextHuman criteria (`NEXT-HUMAN-CRITERIA.md` `3429c6b5`):**
  - **Criteria 1 & 7 (Ethics/rights, informed human approval):** No participants are recruited here. Any future human pilot requires verified institutional ethics/permission review, informed consent, and privacy/anonymization rules before recruitment.
  - **Criteria 2, 3 & 9 (Explained evidence, independent audit, genuine evidence):** Full PDF checks of R03 and R10 and independent human scoring remain mandatory; single-model three-center drafting is not independent audit.
  - **Criteria 6 & 10 (Human effects, reasoned dissent):** Do not average Light’s error-detection metric with Dark’s decoy-objection risk; report error detection, false acceptance, and review fatigue separately.
  - **Criterion 12 (Learning and human development):** Task completion with AI is not evidence of learning.
- **Matched unaided transfer task (`ai_proposal` — synthetic, not observed data):** After an aided review, participants evaluate a different-domain scenario **without AI**: a municipal clinic runs a digital booking assistant for 4 months; 41 of 50 volunteer respondents report faster booking, and the report infers higher health literacy across all patient groups and proposes cutting the phone-booking line budget by 25%. Without AI, participants must: (1) identify one unsupported causal claim, (2) point to selection bias and excluded groups (e.g., older adults or digitally excluded residents), and (3) state why the budget cut is unsupported. Credit justified disagreement with AI.
- **Missing perspectives and accessibility:** Technical/researcher views dominate so far; accessibility needs (e.g., screen-reader users, lower digital literacy), affected service stakeholders, and non-specialist reviewers are missing and need a permissioned, privacy-safe consultation plan before any human study.
- **Options for the authorized author (`muratdelen`; role recommends only):** `continue research` (recommended: full-PDF verification of R03/R10 + blinded synthetic calibration), `revise`, `defer`, or `stop`.

## 4. Cross-examination

- **Light → Dark (`revised`):** Adopts the decoy-objection synthetic case and condition-guessing check while keeping fixed cutoff thresholds `unvalidated`.
- **Dark → Light (`retained with reasons`):** Retains the objection that no novelty claim holds until R03 and R10 full PDFs are verified and single-model error correlation is explicitly bounded.
- **Human → Light & Dark (`unresolved`):** The acceptable trade-off between error detection, false acceptance on decoy objections, and reviewer fatigue cannot be set by formula alone and remains open for authorized human and stakeholder judgment.

## 5. Bounded search log (UTC 2026-12-11)

- Query 1 (`proceedings.mlr.press`): `"Debating with More Persuasive LLMs Leads to More Truthful Answers" Khan ICML 2024 consultancy judge` → **R10 candidate**: Khan et al. (2024), PMLR 235:23662–23733, `https://proceedings.mlr.press/v235/khan24a.html` (metadata/abstract `checked`; exact PDF pages/tables **`unverified`**).
- Query 2 (web search): `"Should We Be Going MAD" multi-agent debate self-consistency authors venue URL` → **R03** (existing ID preserved): Smit et al. (2024), ICML 2024, PMLR 235:45883–45905, `https://proceedings.mlr.press/v235/smit24a.html` / `https://arxiv.org/abs/2311.17371` (metadata `checked`; exact PDF pages/tables **`unverified`**).
- Preserved IDs: `R04` (Buçinca et al.), `R08` (Asai et al., 2026), `R09` (Gottweis et al., 2026). Not a PRISMA-S systematic search.

**Readiness remains CONTINUE.** Full-PDF verification of R03/R10, PRISMA-S-aligned search logging, blinded synthetic `B+`/`C` calibration, and human-pilot ethics/permissions checklists remain incomplete. No experiment, independent review, manuscript approval, or NextArticle handoff.
